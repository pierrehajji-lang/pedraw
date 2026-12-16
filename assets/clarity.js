// Microsoft Clarity (cartes de clics, visites rejouées), chargé seulement après un « Accepter »
(() => {
  const ID = 'ztz0c0jgvb';   // identifiant du projet Clarity ; vide = rien ne se charge, aucun bandeau
  if (!ID) return;
  const KEY = 'pdw-clarity', SIX_MOIS = 182 * 864e5;
  const read = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return c && Date.now() - c.t < SIX_MOIS ? c.ok : null; } catch { return null; } };
  const keep = ok => { try { localStorage.setItem(KEY, JSON.stringify({ok, t: Date.now()})); } catch {} };
  const consent = v => window.clarity('consentv2', {ad_Storage: 'denied', analytics_Storage: v});

  function start(){
    // Dans les outils, textes et images peuvent venir du visiteur : Clarity les reçoit masqués
    if (document.querySelector('main.work')) document.body.dataset.clarityMask = 'true';
    window.clarity = window.clarity || function(){ (clarity.q = clarity.q || []).push(arguments); };
    consent('granted');
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.clarity.ms/tag/' + ID;
    document.head.append(s);
  }
  function choose(ok){
    const was = read(); keep(ok); box.remove(); link.focus({preventScroll: true});
    if (ok && !was) window.clarity ? (consent('granted'), clarity('start')) : start();
    if (!ok && window.clarity){ consent('denied'); clarity('stop'); }
  }

  const css = document.createElement('style');
  css.textContent = `
.ck{position:fixed;left:16px;bottom:16px;z-index:90;width:min(400px,calc(100vw - 32px));padding:16px;background:#000;color:#fff;border:1px solid #fff;font:16px/1.35 "Roboto Condensed","Arial Narrow",Arial,sans-serif}
.ck p{margin:0 0 12px}.ck a{color:inherit;text-decoration:underline}
.ck div{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ck button{min-height:44px;background:#fff;color:#000;border:0;border-radius:99px;font:inherit;font-weight:600;cursor:pointer}
.ck button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.ck-link{background:none;border:0;padding:12px 16px;color:inherit;font:inherit;cursor:pointer}
.social .ck-link{padding:0}`;
  const box = document.createElement('section');
  box.className = 'ck'; box.setAttribute('aria-label', 'Cookies');
  box.innerHTML = `<p>Je peux voir comment tu utilises le site (clics, défilement) pour l'améliorer ? Ça passe par Microsoft Clarity, qui pose des cookies. Tu peux changer d'avis avec le lien « Cookies » en bas de page. <a href="/portfolio/confidentialite">En savoir plus</a></p><div><button type="button">Refuser</button><button type="button">Accepter</button></div>`;
  const [no, yes] = box.querySelectorAll('button');
  no.onclick = () => choose(false); yes.onclick = () => choose(true);
  const link = document.createElement('button');
  link.type = 'button'; link.className = 'ck-link'; link.textContent = 'Cookies';
  link.onclick = () => { document.body.append(box); no.focus(); };

  document.head.append(css);
  (document.querySelector('.footer .social') || document.body).append(link);
  const ok = read();
  if (ok) start(); else if (ok === null) document.body.append(box);
})();
