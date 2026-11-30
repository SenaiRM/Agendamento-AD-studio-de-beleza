/* Roteador por hash: funciona abrindo o index.html direto do disco. */
(async () => {
  const app = $('#app');
  const home = u => u.role === 'gestora' ? '#/painel' : '#/agendar';
  let pending = '';                                   // destino pedido antes do login

  function route() {
    Store.load();
    const [path, query = ''] = (location.hash || '#/').split('?');
    const user = Store.user();
    const needs = { '#/agendar': 'cliente', '#/minha-agenda': 'cliente', '#/painel': 'gestora' }[path];
    if (needs && !user) { pending = location.hash; return location.replace('#/login'); }
    if (needs && user.role !== needs) return location.replace(home(user));
    if (user && (path === '#/login' || path === '#/cadastro')) return location.replace(home(user));

    const done = u => { const to = u.role === 'cliente' && pending.startsWith('#/agendar') ? pending : home(u); pending = ''; location.hash = to; };
    if (path === '#/login' || path === '#/cadastro') Auth.render(app, path === '#/cadastro', done);
    else if (path === '#/agendar') {
      const q = new URLSearchParams(query);
      if (query) { Booking.reset({ category: q.get('categoria') || '', serviceId: q.get('servico') || '' }); history.replaceState(null, '', '#/agendar'); }
      Booking.render(app);
    }
    else if (path === '#/minha-agenda') Booking.mine(app);
    else if (path === '#/painel') Admin.render(app);
    else Home.render(app);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.addEventListener('click', e => {
    if (e.target.closest('[data-logout]')) { Store.logout(); Booking.reset(); pending = ''; location.hash = '#/'; }
  });
  /* Atualização "ao vivo" do painel, sem apagar o que está sendo digitado. */
  const refresh = () => { if (location.hash === '#/painel' && Store.user() && !app.querySelector('form')) { Store.load(); Admin.render(app); } };
  setInterval(refresh, 15000);
  addEventListener('storage', e => { if (e.key === Store.KEY) refresh(); });

  await Store.init();
  addEventListener('hashchange', route);
  route();
})();
