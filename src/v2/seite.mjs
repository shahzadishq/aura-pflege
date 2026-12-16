import { firma, icon, anrufen, bild, leistungen } from '../parts.mjs'
import { stimmen, team, stern } from '../pages.mjs'
import { trichter } from '../formular.mjs'

/* Gezeichnete Stadt: jede Station hat ein Haus in der Farbe ihrer Tageszeit */
const fenster = (x, y, b, h, an, rahmen) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="2" fill="${an ? '#ffd27a' : rahmen}"/><path d="M${x + b / 2} ${y}v${h}M${x} ${y + h * .38}h${b}" stroke="rgb(255 255 255/.55)" stroke-width="2"/>`
function haus({ b, h, farbe, dach, form = 'giebel', spalten, reihen, licht = [], glas, tuer = true, extra = '' }) {
  const H = 340, oben = H - h, sp = b / spalten, rh = (h - 62) / reihen
  const dachweg = { giebel: `M-8 ${oben}L${b / 2} ${oben - b * .34}L${b + 8} ${oben}Z`, walm: `M-8 ${oben}L${b * .14} ${oben - 48}H${b * .86}L${b + 8} ${oben}Z`, flach: `M-6 ${oben - 12}H${b + 6}V${oben}H-6Z` }[form]
  let f = '', n = 0
  for (let r = 0; r < reihen; r++) for (let s = 0; s < spalten; s++, n++) f += fenster(sp * s + sp * .24, oben + 20 + rh * r, sp * .52, rh * .62, licht === true || licht.includes?.(n), glas)
  return `<g><path d="${dachweg}" fill="${dach}"/><rect y="${oben}" width="${b}" height="${h}" fill="${farbe}"/>${f}${tuer ? `<rect x="${b / 2 - 15}" y="${H - 50}" width="30" height="50" rx="3" fill="${dach}"/>` : ''}${extra}</g>`
}
const baum = (x, g, f) => `<g transform="translate(${x} 340) scale(${g})"><path d="M0 0V-46" stroke="#5b4a3a" stroke-width="7"/><path d="M0-34C-44-44-42-104 0-128C42-104 44-44 0-34Z" fill="${f}"/></g>`
const szene = (inhalt, b) => `<svg class="haus" viewBox="-20 0 ${b + 40} 340" aria-hidden="true">${inhalt}</svg>`
const versetzt = (x, g) => `<g transform="translate(${x} 0)">${g}</g>`

const stationen = [
  { zeit: '07:00', name: 'Ambulante Tourenpflege', text: leistungen[0].kurz, img: 'zuhause', pos: '30% 40%', alt: 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', betreff: 'Ambulante Tourenpflege',
    haus: szene(haus({ b: 190, h: 250, farbe: '#c8694a', dach: '#7d3b2b', spalten: 3, reihen: 4, glas: '#f3d9c0', licht: [4, 8] }) + versetzt(196, haus({ b: 130, h: 200, farbe: '#efd9b8', dach: '#a6553b', form: 'walm', spalten: 2, reihen: 3, glas: '#9fc3d9', licht: [1] })) + baum(350, .9, '#98be25'), 380) },
  { zeit: '08:00', name: 'Kita- und Schulbegleitung', text: leistungen[1].kurz, img: 'schule', pos: '50% 40%', alt: 'Begleiterin und Schulkind packen gemeinsam eine Brotdose', betreff: 'Kita- und Schulbegleitung',
    haus: szene(haus({ b: 330, h: 150, farbe: '#f6e3bd', dach: '#1b6090', form: 'flach', spalten: 6, reihen: 2, glas: '#8fc1df', extra: '<rect x="130" y="130" width="70" height="60" fill="#f6e3bd"/><path d="M122 132L165 96L208 132Z" fill="#1b6090"/><circle cx="165" cy="158" r="17" fill="#fff"/><path d="M165 158V147M165 158h8" stroke="#0b2c45" stroke-width="3" stroke-linecap="round"/>' }) + baum(365, .75, '#86ab1c'), 390) },
  { zeit: '10:00', name: 'Medizinische Schulbegleitung', text: 'Kinder und Jugendliche mit chronischer Erkrankung oder Behinderung kommen sicher durch den Schultag.', img: 'hausaufgaben', pos: '50% 20%', alt: 'Schulkind schreibt, eine Begleiterin hilft ihm dabei', betreff: 'Kita- und Schulbegleitung',
    haus: szene(baum(20, .8, '#98be25') + versetzt(50, haus({ b: 230, h: 130, farbe: '#ffffff', dach: '#ec7327', form: 'walm', spalten: 4, reihen: 1, glas: '#8fc1df' })) + baum(310, 1, '#86ab1c'), 340) },
  { zeit: '12:00', name: 'Gesundheitsberatung', text: 'Fachkundiger Rat zu Vorbeugung, Gesundheit und Wohlbefinden. Am Telefon, im Büro oder bei Ihnen.', img: 'vertrauen', pos: '45% 25%', alt: 'Pflegefachkraft umarmt einen lächelnden älteren Mann', betreff: 'Etwas anderes',
    haus: szene(haus({ b: 210, h: 220, farbe: '#ffffff', dach: '#0f3d5e', form: 'flach', spalten: 4, reihen: 3, glas: '#9ccbe6', extra: '<rect x="45" y="270" width="120" height="0" fill="none"/>' }) + '<rect x="58" y="92" width="94" height="22" rx="4" fill="#1b6090"/><text x="105" y="108" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="15" fill="#fff">AURA</text>' + versetzt(216, haus({ b: 120, h: 170, farbe: '#d9744f', dach: '#8a3f2a', spalten: 2, reihen: 2, glas: '#f3d9c0' })), 340) },
  { zeit: '15:00', name: 'Seniorenbetreuung', text: 'Persönliche Begleitung für ein aktives und selbstbestimmtes Leben im Alter. Im Gespräch, beim Spaziergang, im Alltag.', img: 'spaziergang', pos: '52% 30%', alt: 'Pflegerin hält lächelnd die Hand eines älteren Herrn', betreff: 'Ambulante Tourenpflege',
    haus: szene(baum(40, 1.5, '#86ab1c') + baum(130, 1.1, '#98be25') + '<path d="M170 300h90M170 316h90M182 300v40M248 300v40M170 282h90" stroke="#7a4a2e" stroke-width="7" stroke-linecap="round"/>' + baum(310, 1.7, '#7a9e16') + baum(390, 1.2, '#98be25'), 420) },
  { zeit: '18:00', name: 'Ambulante psychiatrische Pflege', text: leistungen[3].kurz, img: 'gespraech', pos: '4% 50%', alt: 'Zwei Frauen im ruhigen Gespräch in einem hellen Raum', betreff: 'Ambulante psychiatrische Pflege', neu: true,
    haus: szene(haus({ b: 150, h: 215, farbe: '#a9553f', dach: '#5c2a26', spalten: 2, reihen: 3, glas: '#5d6b8a', licht: [0, 3] }) + versetzt(156, haus({ b: 190, h: 265, farbe: '#d69a6e', dach: '#6d3430', form: 'walm', spalten: 3, reihen: 4, glas: '#6d7896', licht: [1, 5, 6, 9] })), 350) },
  { zeit: '22:00', name: 'Intensivpflege zu Hause', text: leistungen[2].kurz, img: 'intensiv', pos: '50% 45%', alt: 'Pflegefachkraft legt einem Mann im Rollstuhl die Hand auf die Schulter', betreff: 'Intensivpflege zu Hause',
    haus: szene(baum(20, 1, '#1c4a3c') + versetzt(60, haus({ b: 210, h: 190, farbe: '#24486a', dach: '#0a2136', spalten: 3, reihen: 2, glas: '#163450', licht: [1] })) + baum(320, 1.2, '#1c4a3c'), 350) }
]

const auto = `<svg class="auto" viewBox="0 0 260 112" aria-hidden="true">
  <ellipse cx="130" cy="106" rx="118" ry="5" fill="rgb(6 28 46/.25)"/>
  <path d="M14 86C9 86 7 81 8 74L12 60C14 54 20 51 30 49L60 44C71 28 88 17 110 15H150C173 15 188 24 204 41L233 48C245 51 251 59 251 71L250 80C249 84 246 86 241 86Z" fill="#fff"/>
  <path d="M14 86C9 86 7 81 8 74L9 70H251L250 80C249 84 246 86 241 86Z" fill="#dfe8ef"/>
  <path d="M73 43C82 31 94 24 110 23H121V44ZM129 23H150C168 23 180 31 191 43L129 44Z" fill="#23475f"/><path d="M129 23H140L133 44H129ZM96 27L88 43H80C85 35 90 30 96 27Z" fill="#4d7892"/>
  <path d="M125 46V84M72 46C68 58 69 74 74 84" stroke="#c4d2dd" stroke-width="2" fill="none"/><path d="M132 54h11" stroke="#9fb3c2" stroke-width="3" stroke-linecap="round"/>
  <path d="M238 55l11 5v7l-9-3Z" fill="#ffd98a"/><path d="M10 64l8-3v9H9Z" fill="#d9452f"/>
  <path d="M30 79H222" stroke="#1b6090" stroke-width="3"/><path d="M96 79H160" stroke="#ec7327" stroke-width="3"/>
  <image href="../assets/img/favicon.svg" x="82" y="46" width="36" height="29"/>
  ${[58, 202].map(x => `<g transform="translate(${x} 87)"><circle r="18.5" fill="#12222f"/><g class="rad"><circle r="11" fill="#c9d5de"/><path d="M0-10V10M-9.500-3.500L9.500 3.500M-6 8L6-8" stroke="#70838f" stroke-width="2.500"/></g></g>`).join('')}
  <path class="kegel" d="M250 62L420 38V104L250 70Z" fill="url(#strahl)"/><defs><linearGradient id="strahl"><stop stop-color="#ffe6a6" stop-opacity=".75"/><stop offset="1" stop-color="#ffe6a6" stop-opacity="0"/></linearGradient></defs>
</svg>`

const huegel = (d, klasse) => `<svg class="huegel ${klasse}" viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`
// Stadtsilhouette mit Rathauskuppel und Türmen
const skyline = `<svg class="skyline" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 200V128h44V96l26-22 26 22v40h52V88h64v40h30V70l12-50 12 50v60h56v-26h74v34h44V92l34-28 34 28v46h60V110h52v28h36v-40h26V74c0-34 22-52 42-58V2h6v14c20 6 42 24 42 58v24h26v40h44v-30h66v26h40V84l30-26 30 26v54h70v-34h58v34h30V62l10-44 10 44v76h52V98h70v38h44V90l32-26 32 26v46h56v-28h60v30h40v62Z"/></svg>`
const pause = `<button type="button" class="ruhe" aria-label="Animationen anhalten"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="p-halt" d="M7 4.500v11M13 4.500v11" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path class="p-los" d="M6.500 4v12l9.500-6Z" fill="currentColor"/></svg></button>`

export const seiteV2 = root => `<!doctype html>
<html lang="de" data-zeit="mittag">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ambulanter Pflegedienst Hannover | AURA Pflegedienst</title>
<meta name="description" content="Ein Tag mit AURA: ambulante Pflege, Intensivpflege, psychiatrische Pflege und Schulbegleitung in Hannover.">
<meta name="robots" content="noindex">
<link rel="icon" href="${root}assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script>(function(d,r){try{var v=localStorage.getItem('aura-ruhe');if(v)r=v==='1'}catch(e){}d.classList.add(r?'ruhig':'bewegt');
var q=(location.search.match(/zeit=(\\w+)/)||[])[1],h=+new Intl.DateTimeFormat('de-DE',{hour:'numeric',hourCycle:'h23',timeZone:'Europe/Berlin'}).format(new Date()).replace(/\\D/g,'');
d.dataset.zeit=/^(morgen|mittag|abend|nacht)$/.test(q)?q:h<5||h>20?'nacht':h<10?'morgen':h<17?'mittag':'abend'})(document.documentElement,matchMedia('(prefers-reduced-motion:reduce)').matches)</script>
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="leiste"><div class="r leiste-zeile">
  <a class="marke" href="#oben"><img src="${root}assets/img/logo.svg" alt="AURA Pflegedienst" width="755" height="282"></a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
  <nav id="menue" aria-label="Hauptmenü"><a href="#tour">Leistungen</a><a href="#ueber">Über uns</a><a href="#team">Team</a><a href="#karriere">Karriere</a><a href="#nachricht">Kontakt</a></nav>
  ${anrufen('knopf')}
</div></header>
<main id="inhalt">

<section class="auf" id="oben">
  <div class="himmel"><i class="sterne-feld"></i><i class="gestirn"></i><i class="wolke w1"></i><i class="wolke w2"></i><i class="wolke w3"></i></div>
  ${skyline}${huegel('M0 130C220 40 420 60 660 110S1180 190 1600 70V220H0Z', 'h1')}
  <div class="r auf-raster">
    <div class="auf-text">
      <h1><span><em data-gruss>Guten Tag</em>, Hannover.</span> <span data-zusatz>Wir sind schon unterwegs.</span></h1>
      <p>Ihr ambulanter Pflegedienst kommt zu Ihnen: mit Pflege zu Hause, Intensivpflege, psychiatrischer Pflege und Begleitung in Kita und Schule.</p>
      <p class="paar-knoepfe">${anrufen('knopf')}<a class="knopf knopf-hell" href="#tour">Einen Tag mitfahren</a></p>
    </div>
    <img class="paar" src="${root}assets/img/paar.webp" alt="Pflegerin und Klient im Rollstuhl lächeln in die Kamera" fetchpriority="high">
  </div>
  ${huegel('M0 120C300 190 520 60 860 90S1360 170 1600 110V220H0Z', 'h2')}
  <div class="auf-auto">${auto}</div>
  ${pause}
</section>

<section class="ueber" id="ueber" aria-labelledby="ueber-t"><div class="r">
  <h2 id="ueber-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
  <div class="kacheln">
    <div class="k-bild">${bild(root, 'spaziergang', 'Pflegerin hält lächelnd die Hand eines älteren Herrn', '50% 35%', 'loading="lazy"')}</div>
    ${[[110, 'Klientinnen und Klienten', 'k-blau'], [17, 'Jahre Erfahrung', 'k-orange']].map(([n, t, k]) => `<div class="k-zahl ${k}"><b><span data-zahl>${n}</span>+</b>${t}</div>`).join('')}
    <div class="k-text"><p>Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen, damit Sie sich sicher und geborgen fühlen.</p></div>
    ${[[55, 'Mitarbeitende', 'k-blatt'], [5, 'Auszeichnungen', 'k-tinte']].map(([n, t, k]) => `<div class="k-zahl ${k}"><b><span data-zahl>${n}</span>+</b>${t}</div>`).join('')}
    <ul class="k-gruende">${[[icon.herz, 'Persönliche Betreuung', 'Ein Pflegekonzept, das zu Ihrem Leben passt.'], [icon.person, 'Qualifizierte Fachkräfte', 'Ein erfahrenes Team, zuverlässig und sorgfältig.'], [icon.rat, 'Faire Preise', 'Auf Ihr Budget abgestimmt, ohne Abstriche bei der Qualität.']].map(([i, a, b]) => `<li>${i}<div><b>${a}</b>${b}</div></li>`).join('')}</ul>
  </div>
</div></section>

<section class="tour" id="tour" aria-labelledby="tour-t">
  <div class="tour-himmel"><i class="sterne-feld"></i><i class="gestirn"></i></div>
  <div class="tour-fern">${skyline}</div>
  <div class="tour-uhr" aria-hidden="true"><span data-uhr>07:00</span><i><b></b></i></div>
  <a class="tour-weiter" href="#ablauf">Tour überspringen</a>
  <div class="tour-spur">
    <div class="tour-start"><h2 id="tour-t">Ein Tag unterwegs mit AURA</h2><p>Sieben Stationen, sieben Arten zu helfen. Die Uhrzeiten sind nur ein Beispiel: Wir kommen, wenn Sie uns brauchen.</p></div>
    ${stationen.map(s => `<article class="halt-stelle">${s.haus}<div class="tafel"><div class="tafel-bild">${bild(root, s.img, s.alt, s.pos, 'loading="lazy"')}<time>${s.zeit}</time></div><div class="tafel-text"><h3>${s.name}</h3><p>${s.text}</p><a href="#nachricht">Beratung anfragen<span class="nv"> zu ${s.name}</span></a>${s.neu ? '<span class="neu">Neu bei AURA</span>' : ''}</div></div></article>`).join('')}
  </div>
  <div class="strasse"><i></i></div>
  <div class="tour-auto">${auto}</div>
</section>

<section class="ablauf" id="ablauf" aria-labelledby="ablauf-t"><div class="r">
  <h2 id="ablauf-t">In vier Stufen zu Ihrem festen Team</h2>
  <ol class="treppe">${[['Erstgespräch', 'Am Telefon, bei Ihnen zu Hause oder noch in der Klinik. Unverbindlich.'], ['Pflegeplan', 'Gemeinsam legen wir fest, wer wann kommt und worauf es Ihnen ankommt.'], ['Anträge und Kosten', 'Wir helfen beim Ausfüllen und sprechen mit Kostenträgern und Behörden.'], ['Feste Betreuung', 'Ihr Team übernimmt. Ändert sich Ihr Bedarf, passen wir den Plan an.']].map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="team" id="team" aria-labelledby="team-t"><div class="r">
  <h2 id="team-t">Wer hinter AURA steht</h2>
  <ul>${team.map(([i, n, f, p]) => `<li><div>${bild(root, i, `Porträt von ${n}`, p, 'loading="lazy"')}</div><h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

<section class="post" aria-labelledby="post-t"><div class="r post-raster">
  <div><h2 id="post-t">Post von Klienten und Kollegen</h2>
    <p>Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team. <a href="${firma.karte}" rel="noopener">Alle Bewertungen bei Google</a></p>
    <div class="post-knoepfe"><button type="button" class="knopf" data-post>Nächste Karte</button><span data-post-nr aria-hidden="true">1 / ${stimmen.length}</span></div></div>
  <ul class="stapel">${stimmen.map(([t, n, r]) => `<li><div class="post-text">${r ? '<p class="aus-team">Aus unserem Team</p>' : `<p class="sterne" role="img" aria-label="5 von 5 Sternen">${stern.repeat(5)}</p>`}<blockquote>${t}</blockquote></div><div class="post-seite" ><span class="marke-post" aria-hidden="true"><img src="${root}assets/img/favicon.svg" alt=""></span><p><b>${n}</b>${r ? r + ' bei AURA' : 'Google-Bewertung'}</p><i></i><i></i></div></li>`).join('')}</ul>
</div></section>

<section class="psyche" aria-labelledby="psyche-t"><div class="r psyche-raster">
  <div><span class="neu">Neu in unserem Angebot</span><h2 id="psyche-t">Ambulante psychiatrische Pflege</h2>
    <p>Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul>${['Hilfe in akuten Krisen, mit Krisenrufbereitschaft', 'Schritt für Schritt zu einer Tagesstruktur, die trägt', 'Unterstützung beim Umgang mit Medikamenten', 'Begleitung zu Behandlung und Behörden'].map(t => `<li>${t}</li>`).join('')}</ul>
    <a class="knopf" href="tel:+4915115343724">${icon.telefon}<span>0151 15343724</span></a><p class="klein">Maxim Janiszewski, Fachbereichsleitung Psychiatrie</p></div>
  <div class="psyche-bild">${bild(root, 'gespraech', 'Zwei Frauen im ruhigen Gespräch in einem hellen Raum', '30% 50%', 'loading="lazy"')}</div>
</div></section>

<section class="einstieg" id="karriere" aria-labelledby="einstieg-t"><div class="r einstieg-raster">
  <div class="einstieg-bild">${bild(root, 'tour-karte', 'Mitarbeiterin von AURA an der offenen Tür des Dienstwagens', '50% 20%', 'loading="lazy"')}</div>
  <div><h2 id="einstieg-t">Steigen Sie bei uns ein</h2><p>Fortbildungen zu 100 Prozent bezahlt, eine feste Ansprechperson vor und nach dem Dienst, Supervision und faire Bezahlung.</p>
    <ul>${[['Pflegefachkraft (m/w/d)', 'Außerklinische Intensivpflege'], ['Pädagogische Pflegekraft (m/w/d)', 'Schul- und Kitabegleitung'], ['Quereinstieg (m/w/d)', 'Schul- und Kitabegleitung']].map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><span class="bewerben">Bewerben</span></a></li>`).join('')}</ul></div>
</div></section>

<section class="kontakt" id="nachricht" aria-labelledby="kontakt-t">
  <i class="sterne-feld"></i><i class="mond"></i>
  <div class="r kontakt-raster">
    <div><h2 id="kontakt-t">Wen dürfen wir morgen besuchen?</h2>
      <ul class="daten">${[[icon.telefon, 'Telefon', `<a href="${firma.telHref}">${firma.tel}</a>`], [icon.uhr, 'Bürozeiten', firma.zeiten], [icon.mail, 'E-Mail', `<a href="mailto:${firma.mail}">${firma.mail}</a>`], [icon.ort, 'Büro', `<a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a>`]].map(([i, a, b]) => `<li>${i}<div><span>${a}</span>${b}</div></li>`).join('')}</ul>
      <p class="notfall">${icon.notruf}<span>Bei Lebensgefahr wählen Sie bitte sofort den Notruf <a href="tel:112">112</a>.</span></p></div>
    ${trichter()}
  </div>
</section>
</main>
<footer class="fuss">
  <div class="fuss-stadt">${skyline}<div class="strasse"><i></i></div><div class="fuss-auto">${auto}</div></div>
  <div class="r fuss-zeile"><img src="${root}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy">
    <nav aria-label="Fußzeile"><a href="#tour">Leistungen</a><a href="#ueber">Über uns</a><a href="#karriere">Karriere</a><a href="#nachricht">Kontakt</a></nav>
    <nav aria-label="Rechtliches"><a href="https://aura-pflegedienst.com/impressum/">Impressum</a><a href="https://aura-pflegedienst.com/datenschutz/">Datenschutz</a><a href="https://aura-pflegedienst.com/barrierefreiheit/">Barrierefreiheit</a></nav></div>
  <p class="r recht">© 2026 AURA Pflegedienst GmbH</p>
</footer>
${['gsap', 'ScrollTrigger', 'SplitText', 'lenis'].map(n => `<script src="${root}assets/lib/${n}.min.js" defer></script>`).join('\n')}
<script src="main.js" defer></script>
</body>
</html>
`
