const Home = (() => {
  const CATEGORIES = [
    ['Corte', '✂&#xFE0E;', 'Corte & Escova'], ['Coloração', '◈', 'Coloração & Mechas'],
    ['Tratamento', '◇', 'Tratamentos'], ['Penteado', '✦', 'Penteados']];
  const STEPS = [
    ['Crie sua conta', 'Cadastre-se com e-mail ou número de WhatsApp em menos de 1 minuto.'],
    ['Escolha o serviço', 'Selecione o serviço, a profissional de sua preferência e o melhor horário.'],
    ['Confirme e pronto!', 'Receba a confirmação e apareça no horário. Sem filas, sem ligações.']];

  function render(app) {
    const { services, pros } = Store.db;
    const active = services.filter(s => s.active);
    const book = (query = '') => `#/agendar${query}`;
    app.innerHTML = `
    <section class="hero">
      <header class="hero-bar">${logo('#/')}<a class="btn btn-gold" href="${book()}">Agendar</a></header>
      <div class="hero-body">
        <p class="eyebrow">Anápolis, GO</p>
        <h1>Beleza que <em>transforma.</em></h1>
        <p>Agende seu horário online, escolha sua profissional e venha viver uma experiência feita para você.</p>
        <a class="btn btn-gold cta" href="${book()}">Agendar agora</a>
      </div>
      <button class="scroll-hint" data-scroll="passos">Scroll</button>
    </section>

    <section class="steps" id="passos"><div class="wrap">
      <h2>Agendamento em <em>3 passos simples</em></h2>
      <ol>${STEPS.map(([t, d], i) => `<li><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
    </div></section>

    <section class="offer"><div class="wrap">
      <div class="offer-head"><h2>O que oferecemos</h2><button class="link-all" data-all>Ver todos →</button></div>
      <div class="cats">${CATEGORIES.map(([key, icon, title]) => {
        const prices = active.filter(s => s.category === key).map(s => s.price);
        return `<a class="cat" href="${book('?categoria=' + encodeURIComponent(key))}"><i aria-hidden="true">${icon}</i><h3>${title}</h3>
          <span>${prices.length ? 'a partir de ' + money(Math.min(...prices), false) : 'indisponível'}</span></a>`;
      }).join('')}</div>
    </div></section>

    <section class="about"><div class="wrap">
      <p class="eyebrow">Quem somos</p>
      <h2>Duas irmãs, <em>um só sonho</em></h2>
      <p>Dayane Souza atua na área há 20 anos, começando em salões pequenos e com pouca variedade de serviços, em Anápolis. Alessandra, sua irmã, começou um pouco mais tarde e hoje tem 15 anos de profissão, iniciada em Abadiânia. Em 2023, as duas tiveram a ideia do AD Studio de Beleza: ser proprietárias do próprio salão, com a sua própria equipe.</p>
      <div class="team">${pros.filter(p => p.active).map(p => `<article class="member">
        <div class="avatar" aria-hidden="true">${esc(p.initials)}</div><h3>${esc(p.name)}</h3>
        <p class="role">${esc(p.role)} · ${esc(p.specialty)}</p>
        ${p.phone ? `<a href="tel:+55${p.phone.replace(/\D/g, '')}">${esc(p.phone)}</a>` : ''}</article>`).join('')}</div>
    </div></section>

    <dialog id="catalog" aria-label="Todos os serviços">
      <div class="dialog-head"><h2>Todos os serviços</h2><button class="btn btn-ghost" data-close>Fechar</button></div>
      <ul class="catalog">${active.map(s => `<li><div><b>${esc(s.name)}</b>
        <small>${esc(s.category)} · ${s.minutes} min · ${money(s.price)}</small>${s.description ? `<small>${esc(s.description)}</small>` : ''}</div>
        <a class="btn btn-gold" href="${book('?servico=' + s.id)}">Agendar</a></li>`).join('')}</ul>
    </dialog>`;

    const dialog = $('#catalog');
    $('[data-all]').onclick = () => dialog.showModal();
    $('[data-close]').onclick = () => dialog.close();
    dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
    $('[data-scroll]').onclick = () => $('#passos').scrollIntoView();
  }
  return { render };
})();
