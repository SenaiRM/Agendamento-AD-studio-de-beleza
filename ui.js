const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const money = (v, cents = true) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: cents ? 2 : 0 });
const fmtDate = (key, opts) => new Date(key + 'T12:00').toLocaleDateString('pt-BR', opts);
const shortDate = key => fmtDate(key, { day: '2-digit', month: 'short' });
const STATUS = { confirmado: 'Confirmado', concluido: 'Concluído', cancelado: 'Cancelado' };

const logo = href => `<a class="logo" href="${href}">AD Studio<small>de Beleza</small></a>`;
const topbar = links => `<header class="topbar">${logo('#/')}<nav class="topnav">${links.map(([href, label]) =>
  `<a class="navlink" href="${href}" ${location.hash === href ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
  <button class="btn btn-ghost" data-logout>Sair</button></nav></header>`;

let toastTimer;
function toast(message, error = false) {
  const el = $('#toast'); el.textContent = message;
  el.className = 'show' + (error ? ' error' : '');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.className = '', 3200);
}
