const Admin = (() => {
  const state = { tab: 'agenda', sub: 'servicos', day: '' };
  const tabs = (key, options) => options.map(([v, label]) =>
    `<button type="button" data-set="${key}" data-value="${v}" aria-pressed="${state[key] === v}">${label}</button>`).join('');
  const metric = (title, icon, value, sub) =>
    `<article class="metric"><h2>${title}</h2><i aria-hidden="true">${icon}</i><strong>${value}</strong><small>${sub}</small></article>`;
  const price = a => Store.find('services', a.serviceId).price;

  function until(date) {
    const min = Math.round((date - new Date()) / 60000);
    return min < 60 ? `em ${min} min` : min < 1440 ? `em ${Math.round(min / 60)}h` : `em ${Math.round(min / 1440)} dia(s)`;
  }

  function agenda() {
    const { appointments, pros, users } = Store.db, today = Store.addDays(0);
    const live = appointments.filter(a => a.status !== 'cancelado');
    const todays = appointments.filter(a => a.date === today), count = s => todays.filter(a => a.status === s).length;
    const active = todays.filter(a => a.status !== 'cancelado');
    const next = appointments.filter(a => a.status === 'confirmado' && Store.at(a.date, a.time) > new Date())
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
    const week = Array.from({ length: 7 }, (_, i) => Store.addDays(i - new Date().getDay()));
    const day = state.day || today;
    const name = (list, id) => esc(Store.find(list, id).name);

    return `<div class="metrics">
        ${metric('Agend. hoje', 'AG', active.length, `${count('confirmado')} confirmados`)}
        ${metric('Concluídos', '✓', count('concluido'), `de ${active.length} hoje`)}
        ${metric('Fat. estimado', 'R$', money(active.reduce((t, a) => t + price(a), 0)), 'serviços de hoje')}
        ${metric('Cancelamentos', '×', count('cancelado'), 'no dia de hoje')}
        ${metric('Clientes ativos', 'CL', users.filter(u => u.role === 'cliente').length, 'cadastrados')}
      </div>
      <section class="next"><div><p class="eyebrow">Próximo agendamento</p>${next ?
        `<h2>${name('users', next.clientId)} · ${name('services', next.serviceId)}</h2>
         <p>Com ${name('pros', next.proId)} · ${next.time} · ${until(Store.at(next.date, next.time))}</p>` : '<h2>Nenhum agendamento futuro</h2>'}</div>
        ${next ? '<span class="badge">Confirmado</span>' : ''}</section>
      <span class="eyebrow section-label">Agenda por dia</span>
      <div class="days">${week.map(d => {
        const n = live.filter(a => a.date === d).length;
        return `<button class="day" data-set="day" data-value="${d}" aria-pressed="${d === day}">
          <small>${d === today ? 'Hoje' : fmtDate(d, { weekday: 'short' })}</small><span>${shortDate(d)}</span>${n ? `<small>${n} ag.</small>` : ''}</button>`;
      }).join('')}</div>
      <div class="board">${pros.filter(p => p.active || appointments.some(a => a.proId === p.id && a.date === day)).map(p => {
        const list = appointments.filter(a => a.proId === p.id && a.date === day).sort((a, b) => a.time.localeCompare(b.time));
        return `<section class="column"><header><div class="avatar" aria-hidden="true">${esc(p.initials)}</div>
          <div><h3>${esc(p.name)}</h3><small>${esc(p.specialty)}</small></div><b>${list.filter(a => a.status !== 'cancelado').length}</b></header>
          ${list.length ? `<ul>${list.map(a => `<li class="appt ${a.status}">
            <div class="appt-top">${a.time}<span>${STATUS[a.status]}</span></div><p>${name('users', a.clientId)}</p>
            <small>${name('services', a.serviceId)} · ${money(price(a))}</small>
            ${a.status === 'confirmado' ? `<div class="appt-actions"><button class="btn btn-dark" data-status="concluido" data-id="${a.id}">Concluir</button>
              <button class="btn btn-danger" data-status="cancelado" data-id="${a.id}">Cancelar</button></div>` : ''}</li>`).join('')}</ul>`
          : '<p class="empty">Nenhum agendamento</p>'}</section>`;
      }).join('')}</div>`;
  }

  const toggleBtn = (list, x) => `<button class="toggle" data-toggle="${list}" data-id="${x.id}" aria-pressed="${x.active}"
    aria-label="${x.active ? 'Desativar' : 'Ativar'} ${esc(x.name)}">${x.active ? 'Ativo' : 'Inativo'}</button>`;
  const item = (title, sub, action) => `<li class="item"><div><h3>${esc(title)}</h3><small>${esc(sub)}</small></div>${action}</li>`;
  const text = (name, placeholder, extra = 'type="text"') =>
    `<input class="field" ${extra} name="${name}" placeholder="${placeholder}" aria-label="${placeholder}" required>`;

  const SECTIONS = {
    servicos: () => ['Serviços', 'Gerencie o catálogo exibido no fluxo de agendamento.',
      `<form class="form-card form-service" data-form="services">${text('name', 'Nome do serviço')}
        <select class="field" name="category" aria-label="Categoria"><option>Corte</option><option>Coloração</option><option>Tratamento</option><option>Penteado</option></select>
        ${text('price', 'Valor (R$)', 'type="number" min="1" step="0.01"')}${text('minutes', 'Duração (min)', 'type="number" min="15" max="600" step="5"')}
        <button class="btn btn-dark">Adicionar</button>
        <textarea class="field" name="description" placeholder="Descrição breve para o catálogo" aria-label="Descrição"></textarea></form>`,
      Store.db.services.map(s => item(s.name, `${s.category} · ${s.minutes} min · ${money(s.price)}`, toggleBtn('services', s))).join('')],
    equipe: () => ['Profissionais', 'Cadastre colaboradoras e controle quem recebe novos agendamentos.',
      `<form class="form-card form-pro" data-form="pros">${text('name', 'Nome completo')}${text('specialty', 'Especialidade')}<button class="btn btn-dark">Adicionar</button></form>`,
      Store.db.pros.map(p => item(p.name, p.specialty, toggleBtn('pros', p))).join('')],
    bloqueios: () => ['Bloqueios de agenda', 'Registre folgas, intervalos, indisponibilidades e feriados.',
      `<form class="form-card form-block" data-form="blocks"><select class="field" name="proId" aria-label="Profissional"><option value="all">Toda a equipe</option>
        ${Store.db.pros.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
        ${text('start', 'Início', 'type="datetime-local"')}${text('end', 'Fim', 'type="datetime-local"')}${text('reason', 'Motivo')}
        <button class="btn btn-dark">Bloquear</button></form>`,
      Store.db.blocks.map(b => {
        const when = v => new Date(v).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
        return item(`${b.proId === 'all' ? 'Toda a equipe' : Store.find('pros', b.proId).name} — ${b.reason}`, `${when(b.start)} até ${when(b.end)}`,
          `<button class="btn btn-danger" data-remove="${b.id}">Remover</button>`);
      }).join('') || '<li class="empty empty-box">Nenhum bloqueio cadastrado.</li>']
  };

  function manage() {
    const [title, lead, form, items] = SECTIONS[state.sub]();
    return `<nav class="subtabs">${tabs('sub', [['servicos', 'Catálogo de serviços'], ['equipe', 'Equipe'], ['bloqueios', 'Bloqueios de agenda']])}</nav>
      <div class="manage"><h2>${title}</h2><p>${lead}</p>${form}<ul class="items">${items}</ul></div>`;
  }

  function render(app) {
    app.innerHTML = `${topbar([['#/painel', 'Agenda']])}<main class="panel">
      <div class="panel-head"><div><p class="eyebrow">Painel de gestão</p><h1>AD Studio de Beleza</h1></div>
        ${state.tab === 'agenda' ? '<p class="live">Ao vivo · atualiza a cada 15s</p>' : ''}</div>
      <div class="tabs">${tabs('tab', [['agenda', 'Agenda e métricas'], ['cadastros', 'Cadastros e bloqueios']])}</div>
      ${state.tab === 'agenda' ? agenda() : manage()}</main>`;

    const again = () => render(app);
    $$('[data-set]').forEach(b => b.onclick = () => { state[b.dataset.set] = b.dataset.value; again(); });
    $$('[data-status]').forEach(b => b.onclick = () => {
      if (b.dataset.status === 'cancelado' && !confirm('Cancelar este agendamento?')) return;
      Store.setStatus(b.dataset.id, b.dataset.status); again();
    });
    $$('[data-toggle]').forEach(b => b.onclick = () => { Store.toggle(b.dataset.toggle, b.dataset.id); again(); });
    $$('[data-remove]').forEach(b => b.onclick = () => { Store.remove('blocks', b.dataset.remove); again(); });
    $$('[data-form]').forEach(form => form.onsubmit = e => {
      e.preventDefault();
      const list = form.dataset.form, data = Object.fromEntries(new FormData(form));
      for (const k in data) data[k] = data[k].trim();
      if (['name', 'specialty', 'reason'].some(k => k in data && !data[k])) return toast('Preencha todos os campos.', true);
      if (list === 'services') Object.assign(data, { price: +data.price, minutes: +data.minutes, active: true });
      if (list === 'pros') Object.assign(data, { role: 'Parceira', phone: '', active: true,
        initials: data.name.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() });
      if (list === 'blocks' && data.end <= data.start) return toast('O fim precisa ser depois do início.', true);
      const clash = list === 'blocks' && Store.db.appointments.filter(a => {
        const from = Store.at(a.date, a.time), to = new Date(+from + Store.find('services', a.serviceId).minutes * 60000);
        return a.status === 'confirmado' && (data.proId === 'all' || data.proId === a.proId) && from < new Date(data.end) && to > new Date(data.start);
      }).length;
      Store.add(list, data); again();
      toast(clash ? `Bloqueio salvo. Atenção: ${clash} agendamento(s) já marcado(s) nesse período.` : 'Salvo com sucesso.', !!clash);
    });
  }
  return { render };
})();
