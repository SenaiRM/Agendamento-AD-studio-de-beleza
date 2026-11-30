const Auth = (() => {
  const password = (placeholder, autocomplete) => `<div class="password">
    <input class="field" type="password" name="password" placeholder="${placeholder}" aria-label="Senha" autocomplete="${autocomplete}" required minlength="6">
    <button type="button" data-eye>Mostrar</button></div>`;
  const input = (type, name, placeholder, label, auto) =>
    `<input class="field" type="${type}" name="${name}" placeholder="${placeholder}" aria-label="${label}" autocomplete="${auto}" required>`;

  const maskPhone = v => v.replace(/\D/g, '').slice(0, 11)
    .replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{4,5})(\d{4})$/, '$1-$2');

  function render(app, signup, onSuccess) {
    app.innerHTML = `<div class="auth">
      <aside class="auth-side">${logo('#/')}
        <blockquote>"Cada visita é uma experiência única criada para você."</blockquote>
        <cite>Dayane Souza &amp; Alessandra Dutra — Proprietárias</cite></aside>
      <main class="auth-main"><form class="auth-form" novalidate>
        <h1 class="sr-only">${signup ? 'Criar conta' : 'Entrar'}</h1>
        <p class="lead">${signup ? 'Cadastro rápido e gratuito para clientes.' : 'Entre para agendar ou gerenciar a agenda.'}</p>
        ${signup ? input('text','name','Seu nome completo','Nome completo','name') + input('tel','phone','(62) 99999-0000','WhatsApp','tel') : ''}
        ${input('email','email','seu@email.com','E-mail','email')}
        ${password(signup ? 'Mínimo de 6 caracteres' : '········', signup ? 'new-password' : 'current-password')}
        ${signup ? `<label class="consent"><input type="checkbox" name="consent"><span>Li e aceito o aviso de privacidade. Autorizo o uso dos meus dados exclusivamente para cadastro, agendamentos e comunicações do AD Studio, conforme a LGPD.</span></label>` : ''}
        <p class="error-msg" role="alert"></p>
        <button class="btn btn-gold">${signup ? 'Criar conta' : 'Entrar'}</button>
        <p class="auth-alt">${signup ? 'Já tem uma conta? <a href="#/login">Entrar</a>' : 'Ainda não tem conta? <a href="#/cadastro">Criar conta</a>'}</p>
        <a class="back" href="#/">← Voltar ao site</a>
      </form></main></div>`;

    const form = $('form'), error = $('.error-msg');
    $('[data-eye]').onclick = e => {
      const field = form.elements.password, show = field.type === 'password';
      field.type = show ? 'text' : 'password'; e.target.textContent = show ? 'Ocultar' : 'Mostrar';
    };
    if (signup) form.elements.phone.oninput = e => e.target.value = maskPhone(e.target.value);

    form.onsubmit = async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const problem =
        signup && data.name.trim().split(/\s+/).length < 2 ? 'Informe seu nome completo.' :
        signup && data.phone.replace(/\D/g, '').length < 10 ? 'Informe um WhatsApp com DDD.' :
        !/^\S+@\S+\.\S+$/.test(data.email.trim()) ? 'Informe um e-mail válido.' :
        data.password.length < 6 ? 'A senha precisa ter pelo menos 6 caracteres.' :
        signup && !data.consent ? 'Aceite o aviso de privacidade para continuar.' : '';
      error.textContent = problem;
      if (problem) return;
      try { onSuccess(await Store[signup ? 'register' : 'login'](...(signup ? [data] : [data.email, data.password]))); }
      catch (err) { error.textContent = err.message; }
    };
  }
  return { render };
})();
