/* Área da cliente (não aparece nas capturas; segue o mesmo padrão visual). */
const Booking = (() => {
  let sel = {};
  const reset = (extra = {}) => sel = { serviceId: '', proId: 'any', date: Store.addDays(1), time: '', rescheduleId: '', category: '', ...extra };
  reset();
  const LINKS = [['#/agendar', 'Agendar'], ['#/minha-agenda', 'Minha agenda']];
  const choice = (key, value, title, sub = '') =>
    `<button type="button" class="choice" data-pick="${key}" data-value="${esc(value)}" aria-pressed="${sel[key] === value}">${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;

  function render(app) {
    const { services, pros } = Store.db;
    const list = services.filter(s => s.active && (!sel.category || s.category === sel.category));
    const service = services.find(s => s.id === sel.serviceId && s.active);
    if (!service) sel.serviceId = '';
    const free = Store.slots(sel.serviceId, sel.proId, sel.date, sel.rescheduleId);
    if (!free[sel.time]) sel.time = '';
    const assigned = sel.time && Store.find('pros', free[sel.time]);

    app.innerHTML = `${topbar(LINKS)}<main class="panel">
      <div class="panel-head"><div><p class="eyebrow">${sel.rescheduleId ? 'Reagendamento' : 'Agendamento online'}</p>
        <h1>Olá, ${esc(Store.user().name.split(' ')[0])}</h1></div></div>
      <section class="step-card"><h2>1. Serviço</h2>
        ${sel.category ? `<p><button class="btn btn-ghost" data-pick="category" data-value="">Mostrar todos</button></p><br>` : ''}
        <div class="choices">${list.map(s => choice('serviceId', s.id, s.name, `${s.minutes} min · ${money(s.price)}`)).join('') || '<p class="empty">Nenhum serviço disponível.</p>'}</div></section>
      <section class="step-card"><h2>2. Profissional</h2><div class="choices">${choice('proId', 'any', 'Qualquer', 'Primeira disponível')}
        ${pros.filter(p => p.active).map(p => choice('proId', p.id, p.name, p.specialty)).join('')}</div></section>
      <section class="step-card"><h2>3. Data e horário</h2>
        <input class="field date-field" type="date" aria-label="Data" min="${Store.addDays(0)}" value="${sel.date}">
        ${!service ? '<p class="empty">Escolha um serviço para ver os horários.</p>' :
          Object.keys(free).length ? `<div class="slots">${Object.keys(free).map(t => choice('time', t, t)).join('')}</div>` :
          '<p class="empty">Sem horários livres nesta data. Tente outro dia ou outra profissional.</p>'}</section>
      <section class="step-card summary"><p>${sel.time ? `<b>${esc(service.name)}</b> com ${esc(assigned.name)}<br>${shortDate(sel.date)} às ${sel.time} · ${money(service.price)}` : 'Selecione serviço, data e horário.'}</p>
        <button class="btn btn-gold" data-confirm ${sel.time ? '' : 'disabled'}>Confirmar agendamento</button></section>
    </main>`;

    $$('[data-pick]').forEach(b => b.onclick = () => { sel[b.dataset.pick] = b.dataset.value; render(app); });
    $('.date-field').onchange = e => { sel.date = e.target.value; render(app); };
    $('[data-confirm]').onclick = () => {
      try {
        Store.book({ ...sel, clientId: Store.user().id });
        toast(sel.rescheduleId ? 'Agendamento remarcado!' : 'Agendamento confirmado!');
        reset(); location.hash = '#/minha-agenda';
      } catch (err) { toast(err.message, true); render(app); }
    };
  }

  function mine(app) {
    const me = Store.user();
    const list = Store.db.appointments.filter(a => a.clientId === me.id)
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    app.innerHTML = `${topbar(LINKS)}<main class="panel">
      <div class="panel-head"><div><p class="eyebrow">Sua conta</p><h1>Minha agenda</h1></div></div>
      <ul class="items">${list.map(a => {
        const s = Store.find('services', a.serviceId), p = Store.find('pros', a.proId);
        const open = a.status === 'confirmado' && Store.at(a.date, a.time) > new Date();
        return `<li class="appt ${a.status}"><div class="appt-top">${shortDate(a.date)} · ${a.time}<span>${STATUS[a.status]}</span></div>
          <p>${esc(s.name)}</p><small>Com ${esc(p.name)} · ${money(s.price)}</small>
          ${open ? `<div class="appt-actions"><button class="btn btn-dark" data-move="${a.id}">Reagendar</button>
          <button class="btn btn-danger" data-cancel="${a.id}">Cancelar</button></div>` : ''}</li>`;
      }).join('') || '<li class="empty empty-box">Você ainda não tem agendamentos.</li>'}</ul></main>`;

    $$('[data-cancel]').forEach(b => b.onclick = () => {
      if (confirm('Cancelar este agendamento?')) { Store.setStatus(b.dataset.cancel, 'cancelado'); mine(app); }
    });
    $$('[data-move]').forEach(b => b.onclick = () => {
      const a = Store.find('appointments', b.dataset.move);
      reset({ serviceId: a.serviceId, proId: a.proId, date: a.date, rescheduleId: a.id });
      location.hash = '#/agendar';
    });
  }
  return { render, mine, reset };
})();
