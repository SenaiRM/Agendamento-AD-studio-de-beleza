/* Camada de dados: tudo fica no localStorage deste navegador. */
const Store = (() => {
  const KEY = 'adstudio:v1', SESSION = 'adstudio:session';
  const OPEN = 9 * 60, CLOSE = 19 * 60, STEP = 30;   // horário de funcionamento (premissa)
  let memory = {}, db;

  const read = k => { try { return localStorage.getItem(k); } catch { return memory[k] ?? null; } };
  const write = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { memory[k] = v; } };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };

  async function hash(text) {
    if (globalThis.crypto?.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 5381; for (const c of text) h = (h * 33 ^ c.charCodeAt(0)) >>> 0;
    return 'x' + h.toString(16);
  }

  async function seed() {
    const svc = (id, name, category, minutes, price) => ({ id, name, category, minutes, price, description: '', active: true });
    const pro = (id, name, initials, specialty, role, phone = '') => ({ id, name, initials, specialty, role, phone, active: true });
    const client = async (id, name, email, pass) => ({ id, name, email, phone: '', role: 'cliente', hash: await hash(pass) });
    const appt = (clientId, serviceId, proId, offset, time) => ({ id: uid(), clientId, serviceId, proId, date: addDays(offset), time, status: 'confirmado' });
    const data = {
      services: [
        svc('s1','Corte Feminino','Corte',60,120), svc('s2','Corte + Escova','Corte',90,180),
        svc('s3','Coloração Global','Coloração',120,280), svc('s4','Mechas / Balayage','Coloração',180,380),
        svc('s5','Hidratação Profunda','Tratamento',90,180), svc('s6','Botox Capilar','Tratamento',120,250),
        svc('s7','Penteado Festa','Penteado',90,200), svc('s8','Penteado Noiva','Penteado',180,450)],
      pros: [
        pro('p1','Dayane Souza Machado','DM','Cabelo & Depilação','Proprietária','(62) 99110-1020'),
        pro('p2','Alessandra Souza Dutra','AD','Cabelo & Depilação','Proprietária','(62) 9912-0029'),
        pro('p3','Disse Maciel','DM','Manicure','Parceira'),
        pro('p4','Clara Mariana','CM','Procedimentos Faciais','Parceira')],
      users: [
        { id:'g1', name:'Gestora', email:'gestora@adstudio.com', phone:'', role:'gestora', hash: await hash('gestora123') },
        await client('c1','Ana Paula Ferreira','cliente@demo.com','cliente123'),
        await client('c2','Mariana Souza','mariana@demo.com', uid()),
        await client('c3','Juliana Mendes','juliana@demo.com', uid()),
        await client('c4','Camila Rocha','camila@demo.com', uid())],
      appointments: [
        appt('c4','s1','p2',-1,'15:00'),
        appt('c1','s3','p1',0,'09:00'), appt('c2','s5','p2',0,'10:00'), appt('c3','s1','p1',0,'11:00'),
        appt('c1','s7','p3',1,'14:00'), appt('c4','s2','p1',2,'13:00')],
      blocks: []
    };
    return data;
  }

  const save = () => write(KEY, JSON.stringify(db));
  function load() { try { const d = JSON.parse(read(KEY)); if (d?.users) { db = d; return true; } } catch {} return false; }
  async function init() { if (!load()) { db = await seed(); save(); } }

  const find = (list, id) => db[list].find(x => x.id === id);
  const user = () => find('users', read(SESSION));
  const logout = () => write(SESSION, null);

  async function login(email, password) {
    load();
    const h = await hash(password);
    const u = db.users.find(x => x.email === email.trim().toLowerCase() && x.hash === h);
    if (!u) throw new Error('E-mail ou senha incorretos.');
    write(SESSION, u.id); return u;
  }
  async function register({ name, phone, email, password }) {
    load();
    email = email.trim().toLowerCase();
    if (db.users.some(u => u.email === email)) throw new Error('Já existe uma conta com esse e-mail.');
    const u = { id: uid(), name: name.trim(), phone, email, role: 'cliente', hash: await hash(password) };
    db.users.push(u); save(); write(SESSION, u.id); return u;
  }

  const minutes = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const at = (date, time) => new Date(`${date}T${time}:00`);

  function isFree(proId, date, start, length, ignoreId) {
    const from = at(date, `${pad(Math.floor(start / 60))}:${pad(start % 60)}`), to = new Date(+from + length * 60000);
    const busy = db.appointments.some(a => a.id !== ignoreId && a.proId === proId && a.date === date && a.status !== 'cancelado'
      && start < minutes(a.time) + (find('services', a.serviceId)?.minutes || 60) && start + length > minutes(a.time));
    const blocked = db.blocks.some(b => (b.proId === 'all' || b.proId === proId) && from < new Date(b.end) && to > new Date(b.start));
    return from > new Date() && !busy && !blocked;
  }

  /* Horários livres: { "09:00": idDaProfissional } — proId "any" = qualquer uma. */
  function slots(serviceId, proId, date, ignoreId) {
    const s = find('services', serviceId), out = {};
    if (!s?.active || !date) return out;
    const pros = db.pros.filter(p => p.active && (proId === 'any' || p.id === proId));
    for (let t = OPEN; t + s.minutes <= CLOSE; t += STEP) {
      const p = pros.find(p => isFree(p.id, date, t, s.minutes, ignoreId));
      if (p) out[`${pad(Math.floor(t / 60))}:${pad(t % 60)}`] = p.id;
    }
    return out;
  }

  function book({ clientId, serviceId, proId, date, time, rescheduleId }) {
    load();                                           // revalida contra outras abas
    const chosen = slots(serviceId, proId, date, rescheduleId)[time];
    if (!chosen) throw new Error('Esse horário acabou de ficar indisponível.');
    const data = { clientId, serviceId, proId: chosen, date, time, status: 'confirmado' };
    const old = rescheduleId && find('appointments', rescheduleId);
    old ? Object.assign(old, data) : db.appointments.push({ id: uid(), ...data });
    save();
  }
  function setStatus(id, status) { load(); const a = find('appointments', id); if (a) { a.status = status; save(); } }
  function add(list, item) { load(); db[list].push({ id: uid(), ...item }); save(); }
  function toggle(list, id) { load(); const x = find(list, id); x.active = !x.active; save(); }
  function remove(list, id) { load(); db[list] = db[list].filter(x => x.id !== id); save(); }

  return { init, load, get db() { return db; }, find, user, login, logout, register, slots, book, setStatus, add, toggle, remove, dayKey, addDays, at, KEY };
})();
