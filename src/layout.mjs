import { firma, leistungen, anrufen } from './parts.mjs'

const alt = 'https://aura-pflegedienst.com'
const recht = [['Impressum', `${alt}/impressum/`], ['Datenschutz', `${alt}/datenschutz/`], ['Barrierefreiheit', `${alt}/barrierefreiheit/`]]

export function layout(page, root) {
  const aktiv = s => (s === page.slug ? ' aria-current="page"' : '')
  const href = s => `${root}${s ? s + '/' : ''}index.html`
  const ld = {
    '@context': 'https://schema.org', '@type': 'MedicalBusiness', name: 'AURA Pflegedienst GmbH',
    url: alt + '/', telephone: '+4951189949100', email: firma.mail,
    address: { '@type': 'PostalAddress', streetAddress: firma.strasse, postalCode: '30165', addressLocality: 'Hannover', addressCountry: 'DE' },
    openingHours: 'Mo-Fr 08:00-16:00'
  }
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<link rel="canonical" href="${alt}/${page.slug ? page.slug + '/' : ''}">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:locale" content="de_DE">
<meta name="theme-color" content="#061c2e">
<link rel="icon" href="${root}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/fonts/parkinsans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css">
<script>(function(d,r){try{var s=localStorage.getItem('aura-schrift');if(s)d.dataset.schrift=s;var v=localStorage.getItem('aura-ruhe');if(v)r=v==='1'}catch(e){}d.classList.add(r?'ruhig':'bewegt')})(document.documentElement,matchMedia('(prefers-reduced-motion:reduce)').matches)</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="kopf">
  <div class="rahmen kopf-zeile">
    <a class="logo" href="${href('')}"><img src="${root}assets/img/logo.svg" alt="AURA Pflegedienst, zur Startseite" width="755" height="282"></a>
    <button class="menue-knopf" type="button" aria-expanded="false" aria-controls="menue">Menü</button>
    <nav class="menue" id="menue" aria-label="Hauptmenü">
      <div class="unter">
        <button type="button" class="unter-knopf" aria-expanded="false" aria-controls="leistungen-menue">Leistungen <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1.500 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <ul id="leistungen-menue">${leistungen.map(l => `<li><a href="${href(l.slug)}"${aktiv(l.slug)}>${l.name}</a></li>`).join('')}</ul>
      </div>
      <a href="${href('ueber-uns')}"${aktiv('ueber-uns')}>Über uns</a>
      <a href="${href('karriere')}"${aktiv('karriere')}>Karriere</a>
      <a href="${href('kontakt')}"${aktiv('kontakt')}>Kontakt</a>
      <button type="button" class="schrift" aria-pressed="false" title="Schrift vergrößern"><span aria-hidden="true">A<b>A</b></span><span class="nur-vorlesen">Schrift vergrößern</span></button>
      <button type="button" class="ruhe" aria-pressed="false" title="Animationen anhalten"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4v12M14 4v12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><span class="nur-vorlesen">Animationen anhalten</span></button>
    </nav>
    ${anrufen('knopf knopf-kopf')}
  </div>
</header>
<main id="inhalt">
${page.body(root, href)}
</main>
<footer class="fuss">
  <div class="rahmen fuss-raster">
    <div class="fuss-marke">
      <img src="${root}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy">
      <p>Pflege, Begleitung und Beratung in Hannover.</p>
    </div>
    <div><h2>Leistungen</h2><ul>${leistungen.map(l => `<li><a href="${href(l.slug)}">${l.name}</a></li>`).join('')}</ul></div>
    <div><h2>Unternehmen</h2><ul><li><a href="${href('ueber-uns')}">Über uns</a></li><li><a href="${href('karriere')}">Karriere</a></li><li><a href="${href('kontakt')}">Kontakt</a></li></ul></div>
    <div><h2>Kontakt</h2><ul><li><a href="${firma.telHref}">${firma.tel}</a></li><li><a href="mailto:${firma.mail}">${firma.mail}</a></li><li>${firma.strasse}, ${firma.ort}</li><li>${firma.zeiten}</li></ul></div>
  </div>
  <div class="rahmen fuss-ende"><p>© 2026 AURA Pflegedienst GmbH</p><ul>${recht.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></div>
  <p class="riese" aria-hidden="true"><span>A</span><span>U</span><span>R</span><span>A</span></p>
</footer>
<div class="daumen"><a class="knopf" href="${firma.telHref}">Anrufen</a><a class="knopf knopf-still" href="${page.kontaktUnten === false ? href('kontakt') : '#nachricht'}">Nachricht</a></div>
<button type="button" class="weg-knopf" aria-haspopup="dialog"><span class="kugel" aria-hidden="true"></span><span>Wegweiser</span></button>
<dialog class="weg" aria-labelledby="weg-t" data-lenis-prevent>
  <div class="weg-kopf"><span class="kugel" aria-hidden="true"></span><div><h2 id="weg-t">Wegweiser</h2><p>In zwei Fragen zur passenden Hilfe</p></div><button type="button" class="weg-zu" aria-label="Wegweiser schließen"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg></button></div>
  <div class="weg-verlauf" aria-live="polite"></div>
  <p class="weg-hinweis">Geführte Auswahl, es wird nichts gespeichert. Bei Lebensgefahr: <a href="tel:112">112</a></p>
</dialog>
<script type="application/json" id="weg-ziele">${JSON.stringify(Object.fromEntries([...leistungen.map(l => [l.slug, [l.name.replace('&shy;', ''), href(l.slug)]]), ['karriere', ['Karriere bei AURA', href('karriere')]]]))}</script>
${['gsap', 'ScrollTrigger', 'SplitText', 'lenis'].map(n => `<script src="${root}assets/lib/${n}.min.js" defer></script>`).join('\n')}
<script src="${root}assets/main.js" defer></script>
</body>
</html>
`
}
