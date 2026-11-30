# AD Studio de Beleza: código completo

## index.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>AD Studio de Beleza</title>
  <meta name="description" content="Agende seu horário online no AD Studio de Beleza, em Anápolis, GO.">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/home.css">
  <link rel="stylesheet" href="css/auth.css">
  <link rel="stylesheet" href="css/panel.css">
</head>
<body>
  <div id="app"></div>
  <div id="toast" role="status" aria-live="polite"></div>
  <noscript>Ative o JavaScript para usar o site.</noscript>
  <script src="js/store.js"></script>
  <script src="js/ui.js"></script>
  <script src="js/home.js"></script>
  <script src="js/auth.js"></script>
  <script src="js/booking.js"></script>
  <script src="js/admin.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

## css/base.css

```css
@font-face{font-family:'Playfair Display';font-style:normal;font-weight:400;font-display:swap;src:url(../assets/fonts/playfair-display-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Playfair Display';font-style:normal;font-weight:500;font-display:swap;src:url(../assets/fonts/playfair-display-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Playfair Display';font-style:normal;font-weight:600;font-display:swap;src:url(../assets/fonts/playfair-display-latin-600-normal.woff2) format('woff2')}
@font-face{font-family:'Playfair Display';font-style:italic;font-weight:400;font-display:swap;src:url(../assets/fonts/playfair-display-latin-400-italic.woff2) format('woff2')}
@font-face{font-family:'Jost';font-style:normal;font-weight:300;font-display:swap;src:url(../assets/fonts/jost-latin-300-normal.woff2) format('woff2')}
@font-face{font-family:'Jost';font-style:normal;font-weight:400;font-display:swap;src:url(../assets/fonts/jost-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:'Jost';font-style:normal;font-weight:500;font-display:swap;src:url(../assets/fonts/jost-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Jost';font-style:normal;font-weight:600;font-display:swap;src:url(../assets/fonts/jost-latin-600-normal.woff2) format('woff2')}

:root{
  --ink:#1b1a1a; --cream:#f5f1ea; --sand:#ede4d8; --white:#fff;
  --gold:#f2d675; --gold-deep:#c9a634; --gold-text:#b08d1c;
  --muted:#8c8378; --line:#e8e1d6; --field:#ddd5c9;
  --green:#15803d; --red:#a33a3a;
  --serif:'Playfair Display',Georgia,serif; --sans:'Jost',system-ui,sans-serif;
  --pad:clamp(16px,3.4vw,32px); --wrap:1180px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scrollbar-color:var(--gold) transparent}
body{background:var(--cream);color:var(--ink);font:400 15px/1.5 var(--sans);-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:var(--serif);font-weight:400;line-height:1.25}
a{color:inherit}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer}
button:disabled{cursor:not-allowed;opacity:.45}
:focus-visible{outline:2px solid var(--gold-deep);outline-offset:2px}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.wrap{max-width:calc(var(--wrap) + var(--pad)*2);margin:0 auto;padding-inline:var(--pad)}
.eyebrow{font-size:11px;letter-spacing:.34em;text-transform:uppercase;color:var(--gold-deep)}

.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border:1px solid transparent;border-radius:10px;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;transition:filter .2s,transform .2s,background .2s}
.btn:not(:disabled):hover{filter:brightness(.95);transform:translateY(-1px)}
.btn-gold{background:var(--gold);color:var(--ink)}
.btn-dark{background:var(--ink);color:#fff}
.btn-ghost{border-color:var(--field);background:transparent;color:var(--muted)}
.btn-danger{border-color:#e5c4bd;background:transparent;color:var(--red)}

.field{width:100%;min-height:44px;padding:0 13px;border:1px solid var(--field);border-radius:10px;background:#fff}
textarea.field{padding-block:10px;min-height:62px;resize:vertical}
.field::placeholder{color:#99938b}

.topbar{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:12px;height:57px;padding:0 15px;background:rgba(245,241,234,.95);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.logo{display:block;text-decoration:none;font:600 19px/1.1 var(--serif)}
.logo small{display:block;font:400 9px/1.8 var(--sans);letter-spacing:.34em;text-transform:uppercase;color:var(--gold)}
.topnav{display:flex;align-items:center;gap:16px}
.navlink{padding:12px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;color:var(--muted);border-bottom:1px solid transparent}
.navlink[aria-current]{color:var(--gold-text);border-color:var(--gold)}
.topnav .btn{min-height:34px;padding:0 16px;font-size:11px}

#toast{position:fixed;left:50%;bottom:24px;z-index:60;width:max-content;max-width:calc(100% - 32px);padding:12px 20px;border-radius:10px;background:var(--ink);color:#fff;font-size:14px;opacity:0;pointer-events:none;transform:translate(-50%,12px);transition:.25s}
#toast.show{opacity:1;transform:translate(-50%,0)}
#toast.error{background:var(--red)}

dialog{margin:auto;width:min(560px,calc(100% - 32px));max-height:85vh;padding:24px;border:0;border-radius:14px;background:var(--cream);color:var(--ink)}
dialog::backdrop{background:rgba(0,0,0,.55)}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
```

## css/home.css

```css
.hero{position:relative;min-height:max(498px,100svh);max-height:900px;background:#1c2222 url(../assets/img/hero.jpg) center/cover;color:#fff}
.hero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.2),transparent 65%)}
.hero>*{position:relative}
.hero-bar{display:flex;justify-content:space-between;align-items:flex-start;padding:18px 32px 0 29px}
.hero .logo{font-size:20px}
.hero .logo small{margin-top:2px}
.hero-bar .btn{min-height:34px;font-size:11px}
.hero-body{padding:57px 29px 9px}
.hero .eyebrow{color:var(--gold);font-size:11px}
.hero h1{margin-top:19px;font-size:clamp(46px,7.1vw,84px);line-height:1.1}
.hero h1 em{display:block}
.hero p:not(.eyebrow){max-width:410px;margin-top:19px;font-weight:300;font-size:16px;line-height:1.8;color:rgba(255,255,255,.82)}
.hero .cta{margin-top:41px;min-height:50px;padding:0 40px}
.scroll-hint{position:absolute!important;left:50%;bottom:0;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;border:0;background:none;color:rgba(255,255,255,.55);font-size:10px;letter-spacing:.3em;text-transform:uppercase}
.scroll-hint::after{content:"";width:1px;height:22px;background:var(--gold);animation:drop 1.8s ease-in-out infinite;transform-origin:top}
@keyframes drop{0%{transform:scaleY(0);opacity:0}50%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}

.steps{padding:27px 0 115px}
.steps h2{text-align:center;font-size:clamp(30px,4.1vw,44px)}
.steps ol{display:grid;grid-template-columns:repeat(3,1fr);gap:48px;margin-top:94px;list-style:none;text-align:center}
.steps .num{display:block;font:400 52px/1 var(--serif);color:#d4bb70}
.steps h3{margin-top:20px;font-size:20px;font-weight:500}
.steps p{max-width:240px;margin:13px auto 0;font-weight:300;font-size:14px;line-height:1.65;color:var(--muted)}

.offer{background:var(--sand);padding:27px 0 80px}
.offer-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px}
.offer h2{font-size:clamp(30px,4.1vw,44px)}
.link-all{margin-bottom:0;padding:0 0 4px;border:0;border-bottom:1px solid var(--gold-deep);background:none;color:var(--gold-deep);font-size:12px;letter-spacing:.16em;text-transform:uppercase}
.cats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:47px}
.cat{display:block;min-height:191px;padding:33px 24px 24px;border-radius:12px;background:var(--cream);text-decoration:none;transition:transform .25s,box-shadow .25s}
.cat:hover{transform:translateY(-4px);box-shadow:0 12px 24px rgba(80,60,20,.1)}
.cat i{display:block;height:31px;font-style:normal;font-size:21px;line-height:1.2;color:#cfa718}
.cat h3{margin-top:12px;font-size:18px;font-weight:500;line-height:1.5}
.cat span{display:block;margin-top:8px;font-size:12.5px;color:#cfa718}

.about{padding:80px 0}
.about h2{margin-top:23px;font-size:clamp(32px,4.2vw,46px)}
.about>.wrap>p:not(.eyebrow){max-width:740px;margin-top:24px;font-weight:300;line-height:1.9;color:var(--muted)}
.team{display:grid;grid-template-columns:repeat(3,1fr);gap:17px;margin-top:49px}
.member{padding:28px 24px 24px;border:1px solid var(--line);border-radius:12px;background:#fff}
.avatar{display:grid;place-items:center;flex:none;width:52px;height:52px;border-radius:50%;background:var(--gold);font:600 18px var(--serif)}
.member h3{margin-top:19px;font-size:18px;font-weight:500}
.member .role{margin-top:3px;font-size:12px;letter-spacing:.03em;color:var(--gold-deep)}
.member a{display:inline-block;margin-top:9px;font-size:13px;color:var(--muted);text-decoration:none}
.member a:hover{text-decoration:underline}

.catalog li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);list-style:none}
.catalog small{display:block;color:var(--muted)}
.dialog-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}

@media (max-width:860px){.cats,.team{grid-template-columns:repeat(2,1fr)}.steps ol{gap:24px}}
@media (max-width:620px){
  .steps ol{grid-template-columns:1fr;margin-top:48px;gap:40px}
  .steps{padding-block:48px 64px}
  .team{grid-template-columns:1fr}
  .cats{gap:12px}.cat{padding:24px 16px;min-height:165px}
  .hero-bar,.hero-body{padding-inline:16px}
  .hero{background-position:62% center}
  .hero::before{background:rgba(0,0,0,.35)}
}
@media (max-height:600px) and (max-width:620px){.scroll-hint{display:none}}
@media (max-width:620px){.hero-body{padding-bottom:80px}}
```

## css/auth.css

```css
.auth{display:grid;grid-template-columns:42% 1fr;min-height:100vh;min-height:100svh}
.auth-side{position:relative;display:flex;flex-direction:column;justify-content:flex-end;padding:49px;background:#444 url(../assets/img/login.jpg) center/cover;color:#fff}
.auth-side::before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 35%,rgba(0,0,0,.5))}
.auth-side>*{position:relative}
.auth-side .logo{font-size:23px}
.auth-side blockquote{max-width:300px;margin-top:51px;font:italic 400 24px/1.5 var(--serif)}
.auth-side cite{display:block;max-width:250px;margin-top:17px;font-style:normal;font-size:12px;letter-spacing:.09em;line-height:1.5;color:var(--gold)}
.auth-main{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:32px var(--pad)}
.auth-form{display:flex;flex-direction:column;gap:18px;width:100%;max-width:440px}
.auth-form>p.lead{margin-bottom:5px;font-weight:300;font-size:14px;color:var(--muted)}
.auth-form .field{min-height:54px;padding-inline:16px;font-size:16px}
.password{position:relative}
.password .field{padding-right:92px}
.password button{position:absolute;right:6px;top:50%;transform:translateY(-50%);padding:10px;border:0;background:none;font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.consent{display:flex;gap:10px;font-size:12px;line-height:1.5;color:var(--muted)}
.consent input{flex:none;width:16px;height:16px;margin-top:2px;accent-color:var(--gold-deep)}
.auth-form .btn-gold{min-height:50px;margin-top:4px;font-weight:600;letter-spacing:.2em}
.auth-alt{text-align:center;font-size:14px;color:var(--muted)}
.auth-alt a{margin-left:5px;font-weight:500;color:var(--gold-text)}
.back{align-self:center;margin-top:8px;font-size:12px;color:var(--muted)}
.error-msg{font-size:13px;color:var(--red)}
.error-msg:empty{display:none}
@media (max-width:720px){
  .auth{grid-template-columns:1fr;grid-template-rows:auto 1fr}
  .auth-side{min-height:230px;padding:24px 16px;background-position:center 30%}
  .auth-side blockquote{margin-top:14px;font-size:19px}
  .auth-side cite{max-width:none;margin-top:8px}
}
```

## css/panel.css

```css
.panel{padding:0 23px 56px;max-width:1226px;margin:0 auto}
.panel-head{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;padding-top:34px}
.panel-head .eyebrow{color:var(--gold)}
.panel-head h1{margin-top:8px;font-size:clamp(25px,3.2vw,30px)}
.live{display:flex;align-items:center;gap:12px;font-size:11px;letter-spacing:.1em;color:var(--muted)}
.live::before{content:"";width:8px;height:8px;border-radius:50%;background:#5fd08a;animation:pulse 2s infinite}
@keyframes pulse{50%{opacity:.35}}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}
.tabs button{min-height:36px;padding:0 18px;border:1px solid var(--field);border-radius:9px;background:none;font-size:11px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.tabs button[aria-pressed=true]{border-color:var(--ink);background:var(--ink);color:#fff}

.metrics{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:17px;margin-top:36px}
.metric{position:relative;min-height:126px;padding:21px 24px;border:1px solid var(--line);border-radius:12px;background:#fff}
.metric h2{font:400 11px var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.metric i{position:absolute;top:22px;right:24px;font-style:normal;font-size:22px;color:#77716a}
.metric strong{display:block;margin-top:9px;font:500 26px/1.5 var(--serif)}
.metric small{font-size:11px;color:var(--muted)}

.next{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-top:26px;padding:20px 28px;border-radius:12px;background:var(--ink);color:#fff}
.next .eyebrow{color:var(--gold);letter-spacing:.2em}
.next h2{margin-top:4px;font:500 16px var(--sans)}
.next p:not(.eyebrow){margin-top:2px;font-size:13px;color:#a29d98}
.badge{display:inline-block;padding:6px 15px;border-radius:9px;background:var(--gold);color:var(--ink);font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase}

.section-label{display:block;margin:33px 0 11px;color:var(--gold)}
.days{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}
.day{flex:0 0 96px;min-height:80px;border:1px solid var(--field);border-radius:10px;background:#fff;font-size:13px;font-weight:500}
.day small{display:block;font-size:10px;font-weight:400;color:var(--muted)}
.day small:first-child{letter-spacing:.08em;text-transform:uppercase}
.day span{display:block;margin:3px 0}
.day[aria-pressed=true]{border-color:var(--ink);background:var(--ink);color:#fff}
.day[aria-pressed=true] small{color:#bbb}
.day[aria-pressed=true] small:last-child{color:var(--gold)}

.board{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px;margin-top:24px;align-items:stretch}
.column{overflow:hidden;border:1px solid var(--line);border-radius:12px;background:#fff}
.column header{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:2px solid var(--gold)}
.column header .avatar{width:36px;height:36px;font:600 13px var(--sans)}
.column header h3{font:500 14px var(--sans)}
.column header small{display:block;font-size:11px;color:var(--muted)}
.column header b{margin-left:auto;font:500 20px var(--serif);color:var(--gold-deep)}
.column ul{display:grid;gap:8px;padding:12px;list-style:none}
.appt{padding:12px 14px;border:1px solid #e6d9bc;border-radius:11px;background:#f9f5ec}
.appt-top{display:flex;justify-content:space-between;font-weight:600;font-size:13px}
.appt-top span{font-size:10px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:#8a6d2a}
.appt p{margin-top:8px;font-size:13px}
.appt small{display:block;font-size:11px;color:var(--muted)}
.appt.concluido{background:#f2f9f4;border-color:#c9e4d2}
.appt.concluido .appt-top span{color:var(--green)}
.appt.cancelado{opacity:.6}
.appt.cancelado .appt-top span{color:var(--red)}
.appt-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:11px}
.appt-actions .btn{min-height:28px;padding:0 6px;font-size:10px;border-radius:9px}
.empty{padding:28px 12px;text-align:center;font-size:13px;color:#b4aca1}

.subtabs{display:flex;overflow-x:auto;gap:8px;margin-top:34px;border-bottom:1px solid var(--field)}
.subtabs button{flex:none;padding:12px 16px;border:0;border-bottom:2px solid transparent;border-radius:0 0 12px 12px;background:none;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.subtabs button[aria-pressed=true]{border-color:var(--gold);color:var(--ink)}
.manage>h2{margin-top:32px;font-size:24px}
.manage>p{margin-top:3px;font-size:14px;color:var(--muted)}
.form-card{display:grid;gap:12px;margin-top:20px;padding:20px;border-radius:12px;background:#fff}
.form-card .btn{font-weight:600}
.form-service{grid-template-columns:repeat(4,1fr) auto}
.form-service textarea{grid-column:1/-1}
.form-pro{grid-template-columns:1fr 1fr auto}
.form-block{grid-template-columns:repeat(4,1fr) auto}
.form-card>*{min-width:0}
.items{display:grid;grid-template-columns:1fr 1fr;gap:13px;margin-top:24px;list-style:none}
.item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px;border:1px solid var(--line);border-radius:12px;background:#fff}
.item h3{font:500 14px var(--sans)}
.item small{font-size:12px;color:var(--muted)}
.toggle{flex:none;min-height:30px;padding:0 12px;border:1px solid #bfe3cc;border-radius:9px;background:#f1faf4;color:var(--green);font-size:10px;font-weight:500;letter-spacing:.08em;text-transform:uppercase}
.toggle[aria-pressed=false]{border-color:var(--field);background:#f4f2ee;color:var(--muted)}
.empty-box{grid-column:1/-1;border:1px dashed var(--field);border-radius:12px}

.step-card{margin-top:20px;padding:20px;border:1px solid var(--line);border-radius:12px;background:#fff}
.step-card h2{font-size:20px;margin-bottom:14px}
.choices{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.choice{padding:12px 14px;border:1px solid var(--field);border-radius:10px;background:#fff;text-align:left}
.choice small{display:block;color:var(--muted);font-size:12px}
.choice[aria-pressed=true]{border-color:var(--gold-deep);background:#fdf6dd;box-shadow:0 0 0 1px var(--gold-deep)}
.slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px;margin-top:14px}
.slots .choice{text-align:center}
.date-field{max-width:240px}
.summary{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px}

@media (max-width:860px){
  .board{grid-template-columns:repeat(2,minmax(0,1fr))}
  .form-service,.form-block{grid-template-columns:1fr 1fr}
  .form-card .btn{grid-column:1/-1}
}
@media (max-width:620px){
  .panel{padding-inline:16px}
  .metrics{grid-template-columns:1fr 1fr;gap:10px}
  .metric{padding:16px}.metric i{top:14px;right:14px;font-size:17px}.metric h2{padding-right:24px}
  .metric strong{font-size:22px}
  .board,.items,.form-service,.form-pro,.form-block{grid-template-columns:1fr}
  .topbar .logo{font-size:17px}.topnav{gap:6px}.navlink{padding:10px 6px;font-size:11px}
}
.logo{white-space:nowrap}@media (max-width:420px){.topbar{padding:0 10px;gap:6px}.topbar .logo{font-size:15px}.topbar .logo small{letter-spacing:.2em}.topnav{gap:2px}.navlink{padding:8px 4px;font-size:10px;letter-spacing:.05em;white-space:nowrap}.topnav .btn{padding:0 9px}}
```

## js/store.js

```javascript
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
```

## js/ui.js

```javascript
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
```

## js/home.js

```javascript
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
```

## js/auth.js

```javascript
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
```

## js/booking.js

```javascript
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
```

## js/admin.js

```javascript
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
```

## js/app.js

```javascript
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
```

