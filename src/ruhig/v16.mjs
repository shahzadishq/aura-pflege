// Entwurf 16: „Mit Herz bei Ihnen“. Aufbau nach dem Muster freundlicher Betreuungsseiten:
// Pinselwellen, Bogenkanten, Karten mit einer eckigen Ecke, organische Fotoformen, kleine Illustrationen.
// Alle Formen und Zeichnungen entstehen hier im Code. Ohne Bibliotheken.
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team, name } = t
const L = t.leistungen
const menue = [['#ueber', 'Über uns'], ['#leistungen', 'Leistungen'], ['#team', 'Team'], ['#karriere', 'Karriere'], ['#fragen', 'Fragen']]
const recht = [['impressum', 'Impressum'], ['datenschutz', 'Datenschutz'], ['barrierefreiheit', 'Barrierefreiheit']]
const lazy = 'loading="lazy"'
const f1 = n => n.toFixed(1)

// Pinselwelle: Fläche mit bewegter Kante, darüber Pinselstriche, darunter Aussparungen
const welle = (cls, phase = 0) => {
  const y = x => 92 + 30 * Math.sin(x / 212 + phase) + 15 * Math.sin(x / 109 + phase * 2.3 + 1)
  const linie = (a, b, d, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, y(x) + d(i / n)] })
  const pfad = p => p.map(([a, b], i) => `${i ? 'L' : 'M'}${f1(a)} ${f1(b)}`).join('')
  const strich = (a, b, ab, dick) => pfad([...linie(a, b, s => ab + 5 * s - dick * Math.sin(Math.PI * s) / 2), ...linie(a, b, s => ab + 5 * s + dick * Math.sin(Math.PI * s) / 2).reverse()]) + 'Z'
  const oben = [[40, 250, -17, 4], [300, 420, -30, 3], [560, 860, -15, 5], [930, 1040, -27, 3], [1120, 1390, -18, 4.5], [1430, 1570, -29, 3]]
  const unten = [[0, 120, 13, 4], [190, 440, 17, 6], [510, 640, 29, 3], [720, 1010, 14, 5.5], [1070, 1190, 27, 3], [1260, 1540, 16, 5]]
  return `<svg class="welle ${cls}" viewBox="0 0 1600 190" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd" d="${pfad(linie(-2, 1602, () => 0, 80))}V191H-2Z${unten.map(s => strich(...s)).join('')}"/><path d="${oben.map(s => strich(...s)).join('')}"/></svg>`
}

// Zeichnungen in Logofarben
const blattform = (x, y, w, l, b, c) => `<path class="${c}" transform="translate(${x} ${y}) rotate(${w})" d="M0 0C${l * .25} ${-b} ${l * .75} ${-b} ${l} 0 ${l * .75} ${b} ${l * .25} ${b} 0 0Z"/>`
const zweig = (cls, a = 'g', b = 'gd') => `<svg class="zweig ${cls}" viewBox="0 0 220 420" aria-hidden="true">
  <path class="stiel" d="M20 414C70 320 92 210 84 40"/>${[[52, 340], [69, 290], [81, 236], [88, 180], [89, 126], [86, 80]].map(([x, y], i) => blattform(x, y, -28 - i * 5, 96 - i * 9, 25 - i * 2, i % 2 ? b : a) + blattform(x, y, -150 + i * 5, 72 - i * 5, 20 - i, i % 2 ? a : b)).join('')}${blattform(84, 44, -92, 52, 14, a)}
  <path class="stiel" d="M70 416C120 380 160 330 176 262"/>${[[103, 392], [132, 361], [153, 328], [168, 294]].map(([x, y], i) => blattform(x, y, -8 - i * 9, 42 - i * 3, 13, 'o') + blattform(x, y, -112 + i * 6, 40 - i * 3, 12, 'o')).join('')}${blattform(176, 264, -78, 34, 11, 'o')}</svg>`
const vogel = `<svg class="vogel" viewBox="0 0 230 190" aria-hidden="true"><path class="bein" d="M98 134 92 176M118 134 120 178"/><path class="gd" d="M46 100 4 118C16 98 26 82 48 78Z"/><path class="o" d="M36 92C50 46 96 60 116 50 130 20 172 26 174 58 176 104 136 146 92 142 62 140 40 122 36 92Z"/><path class="bl" d="M66 92C84 72 116 74 130 92 118 122 84 126 66 92Z"/><path class="w" d="M82 96C92 90 106 90 116 96"/><circle class="t" cx="148" cy="54" r="5"/><path class="t" d="M172 50 198 58 172 68Z"/><path class="stiel" d="M184 59C196 66 204 60 212 48"/>${blattform(204, 57, -76, 42, 12, 'g')}${blattform(200, 60, 24, 32, 10, 'gd')}</svg>`
const haus = `<svg class="haus" viewBox="0 0 300 220" aria-hidden="true"><path class="g" d="M0 220C40 150 98 132 152 132S266 152 300 220Z"/><path class="w" d="M92 150V78L150 34 208 78V150Z"/><path class="bl" d="M74 88 150 24 226 88 214 100 150 47 86 100Z"/><path class="t" d="M184 40V18H200V56Z"/><path class="bl" d="M134 150V112C134 92 166 92 166 112V150Z"/><path class="gelb" d="M104 100H124V122H104ZM176 100H196V122H176Z"/><path class="o" d="M150 90C138 80 134 74 139 68 143 64 148 66 150 70 152 66 157 64 161 68 166 74 162 80 150 90Z"/>${[[44, 186, 1], [66, 172, .8], [238, 172, .9], [260, 190, 1.1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${blattform(0, 0, -90, 38, 9, 'gd')}${blattform(0, 0, -132, 30, 8, 'gd')}${blattform(0, 0, -48, 30, 8, 'gd')}<circle class="o" cx="0" cy="-40" r="7"/></g>`).join('')}</svg>`
const tasse = `<svg class="tasse" viewBox="0 0 180 170" aria-hidden="true"><path class="dampf" d="M66 62C54 48 78 38 66 20M96 62C84 48 108 38 96 20"/><path class="henkel" d="M124 88C160 80 162 126 116 126"/><path class="o" d="M32 74H130C130 118 118 144 81 144S32 118 32 74Z"/><path class="w" d="M81 126C64 112 58 104 65 96 71 90 79 93 81 99 83 93 91 90 97 96 104 104 98 112 81 126Z"/><path class="bl" d="M14 144H148C142 156 128 160 81 160S20 156 14 144Z"/></svg>`
const zeile = s => `<p class="zeile">${t.blatt}${s}</p>`

const kopf = `<div class="leiste"><div class="r"><p>${icon.ort}${firma.strasse}, ${firma.ort}</p><p>${icon.mail}<a href="mailto:${firma.mail}">${firma.mail}</a></p><p class="l-uhr">${icon.uhr}${firma.zeiten}</p><a class="l-tel" href="${firma.telHref}">${icon.telefon}${firma.tel}</a></div></div>
<header class="kopf"><div class="r kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="knopf kopf-taste" href="#anfrage">Beratung anfragen</a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
</div></header>`

const vorteile = [[icon.herz, 0], [icon.rat, 2], [icon.familie, 3]]
const zahlen = [[icon.familie, '110+', 'Klientinnen und Klienten'], [icon.person, '55+', 'Mitarbeitende'], [icon.uhr, '24 Std.', 'Intensivpflege, wenn nötig rund um die Uhr'], [icon.herz, '7', 'Leistungen aus einer Hand']]
const symbol = [icon.herz, icon.kind, icon.person]
const wege = [
  ['Für Angehörige', icon.familie, 'zuhause', '30% 30%', ['Erstgespräch auch in Klinik oder Reha', 'Hilfe beim Beantragen der Leistungen', 'Pflege und Hilfe im Haushalt', 'Der Plan ändert sich mit dem Bedarf'], 'Für einen Angehörigen'],
  ['Für Eltern', icon.kind, 'hausaufgaben', '20% 30%', ['Eine feste Person für Ihr Kind', 'Im Unterricht, in der Pause, in der Gruppe', 'Auch bei chronischer Erkrankung', 'Gespräche mit Kostenträgern'], 'Für mein Kind']
]
const zitate = [0, 2, 3, 5, 6]
const jobBild = [['v2-intensiv', 'Pfleger hält die Hand eines Patienten im Pflegebett', '30% 30%'], ['v2-schule', 'Begleiterin hilft einem Kind beim Schreiben', '45% 30%'], ['schule', 'Begleiterin und Schulkind packen gemeinsam eine Brotdose', '55% 30%']]

const fuss = `${welle('hoch blau', 4.1)}<div class="r">
  <div class="f-karte">${haus}<div><h2>Lieber gleich sprechen?</h2><p>Wir sind ${firma.zeiten} für Sie da.</p></div><div class="f-tasten"><a class="knopf f-ruf" href="${firma.telHref}">${icon.telefon}${firma.tel}</a><a class="knopf blau" href="mailto:${firma.mail}">${icon.mail}E-Mail schreiben</a></div></div>
  <div class="f-spalten">
    <div><img src="${R}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" ${lazy}><p>Pflege, Begleitung und Beratung für Menschen in Hannover.</p></div>
    <div><h3>Kontakt</h3><ul class="f-kontakt"><li>${icon.telefon}<a href="${firma.telHref}">${firma.tel}</a></li><li>${icon.mail}<a href="mailto:${firma.mail}">${firma.mail}</a></li><li>${icon.ort}<a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a></li><li>${icon.uhr}<span>${firma.zeiten}</span></li></ul></div>
    <nav aria-label="Leistungen"><h3>Leistungen</h3>${L.map(l => `<a href="${R}${l.slug}/">${l.name}</a>`).join('')}</nav>
    <nav aria-label="Seite"><h3>AURA</h3>${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  </div>
  <div class="f-unten"><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches">${recht.map(([h, n]) => `<a href="https://aura-pflegedienst.com/${h}/">${n}</a>`).join('')}</nav></div>
</div>`

export const v16 = () => t.seite(`
<svg class="formen" width="0" height="0" aria-hidden="true"><defs>
  <clipPath id="form-a" clipPathUnits="objectBoundingBox"><path d="M.06 .43C.05 .17 .27 .03 .52 .02 .77 .01 .97 .2 .98 .5 .99 .77 .88 .97 .69 .98 .52 .99 .47 .83 .3 .8 .13 .77 .07 .66 .06 .43Z"/></clipPath>
  <clipPath id="form-b" clipPathUnits="objectBoundingBox"><path d="M.02 .58C0 .36 .12 .27 .27 .27 .41 .28 .43 .02 .68 .02 .88 .03 1 .24 .98 .52 .96 .8 .76 .98 .47 .98 .2 .98 .04 .82 .02 .58Z"/></clipPath>
</defs></svg>
<section class="held" id="oben">
  ${bild(R, 'vorlesen', 'Pflegerin liest einer lächelnden Seniorin auf dem Sofa vor', '64% 40%', 'fetchpriority="high" class="held-bild"')}
  <div class="r"><div class="held-text">${zeile('Willkommen bei AURA')}<h1>Mit Herz bei Ihnen <span>zu Hause</span></h1>
    <p>Wir pflegen, begleiten und beraten Menschen in Hannover. Mit einem festen Team, das Sie kennt.</p>
    <a class="knopf" href="#anfrage">Beratung anfragen</a></div></div>
  ${welle('unten weiss', .4)}
</section>

<section class="vorteile" aria-label="Das macht uns aus"><ul class="r">${vorteile.map(([i, n]) => `<li><i class="fahne">${i}</i><h2>${t.gruende[n][0]}</h2><p>${t.gruende[n][1]}</p></li>`).join('')}</ul></section>

<section class="ueber" id="ueber" aria-labelledby="u-t">${zweig('z-links')}${zweig('z-rechts', 'gd', 'g')}<div class="r zwei">
  <div class="organisch"><svg class="schatten" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M1 47C-1 18 23 0 50 0 72-1 88 8 94 24 70 10 34 14 26 44 20 66 36 74 52 78 62 82 66 92 72 100 54 106 46 92 38 86 40 94 44 98 47 102 36 98 32 90 28 84 10 80 2 68 1 47Z"/></svg>
    <span class="form-a">${bild(R, 'vertrauen', 'Pflegerin umarmt einen lächelnden Senior', '50% 30%', lazy)}</span>${tasse}</div>
  <div>${zeile('Über uns')}<h2 id="u-t">Pflege, die sich nach Ihnen richtet</h2>
    <p class="gross">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Dafür sind wir jeden Tag in Hannover unterwegs.</p>
    <div class="jahre-zeile"><p class="jahre">${icon.herz}<b>17+</b>Jahre Erfahrung</p><ul class="hakenliste">${['Ihr festes Team', 'Unverbindliches Erstgespräch', 'Hilfe bei Anträgen', 'Fair kalkulierte Preise'].map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
    <a class="knopf" href="#team">Team kennenlernen</a></div>
</div></section>

<section class="zahlenband" aria-label="AURA in Zahlen"><ul class="r">${zahlen.map(([i, n, w]) => `<li>${i}<b>${n}</b><span>${w}</span></li>`).join('')}</ul></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="mitte">${zeile('Unsere Leistungen')}<h2 id="l-t">Was wir für Sie tun</h2><p class="gross">Von der morgendlichen Hilfe bis zur Betreuung rund um die Uhr.</p></div>
  <ul class="karten">${L.slice(0, 3).map((l, n) => `<li><i class="fahne">${symbol[n]}</i>${bild(R, l.img, l.alt, l.pos, lazy)}<h3><a href="${R}${l.slug}/">${l.name}</a></h3><p>${l.kurz}</p><span class="weiter" aria-hidden="true">Mehr erfahren</span></li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p><a href="#anfrage" data-thema="${a}">Beratung anfragen<span class="nv"> zu ${a}</span></a></li>`).join('')}</ul>
</div></section>

<section class="psyche" id="psyche" aria-labelledby="p-t">${welle('hoch blau', 1.7)}${vogel}<div class="r zwei">
  <div>${zeile('Neu bei AURA')}<h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}
    <p class="knoepfe"><a class="knopf" href="#anfrage" data-thema="Ambulante psychiatrische Pflege">Gespräch vereinbaren</a><a href="${R}ambulante-psychiatrische-pflege/">Mehr über das Angebot</a></p></div>
  <div class="organisch"><svg class="schatten" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path transform="translate(2.5 -3)" d="M2 58C0 36 12 27 27 27 41 28 43 2 68 2 88 3 100 24 98 52 96 80 76 98 47 98 20 98 4 82 2 58Z"/></svg>
    <span class="form-b">${bild(R, 'gespraech', 'Zwei Frauen im ruhigen Gespräch in einem hellen Raum', '6% 50%', lazy)}</span></div>
</div>${welle('unten weiss', 2.9)}</section>

<section class="wege" aria-labelledby="w-t"><div class="r wege-raster">
  ${wege.map(([a, i, b, p, l, w]) => `<article>${bild(R, b, '', p, lazy)}<h3>${i}${a}</h3><ul class="hakenliste">${l.map(x => `<li>${t.haken}${x}</li>`).join('')}</ul><a class="knopf" href="#anfrage" data-wen="${w}">Jetzt anfragen<span class="nv"> ${a.toLowerCase().replace('eltern', 'Eltern').replace('angehörige', 'Angehörige')}</span></a></article>`).join('')}
  <div class="wege-text">${zeile('Anträge und Kosten')}<h2 id="w-t">Um die Kosten kümmern wir uns gemeinsam</h2><p class="gross">Wir helfen Ihnen, Pflegeleistungen zu beantragen, und sprechen mit Kostenträgern und Behörden.</p><a class="knopf blau" href="${firma.telHref}">${icon.telefon}${firma.tel}</a></div>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="mitte">${zeile('Stimmen')}<h2 id="s-t">Das sagen Klienten und Angehörige</h2></div>
  <div class="s-buehne">
    <div class="s-karte"><ul class="zitate">${zitate.map(n => `<li>${t.sterne}<p class="quelle">${t.quelle(stimmen[n])}</p><blockquote>${stimmen[n][0]}</blockquote></li>`).join('')}</ul>
      <div class="s-tasten" hidden><button type="button" data-zurueck-s aria-label="Vorherige Stimme"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 4-6 6 6 6"/></svg></button><span data-stand>1 von 5</span><button type="button" data-vor-s aria-label="Nächste Stimme"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6"/></svg></button></div></div>
    <div class="s-bild">${bild(R, 'spaziergang', 'Pflegerin und älterer Herr lachen sich an', '50% 30%', lazy)}</div>${zweig('z-stimmen')}
  </div>
  <p class="google">Auswahl aus 33 Google-Bewertungen. ${t.google}</p>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="mitte">${zeile('Unser Team')}<h2 id="t-t">Die Menschen hinter AURA</h2><p class="gross">Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p></div>
  <ul class="leute">${team.map(([b, n, f, p]) => `<li>${bild(R, b, `Porträt von ${n}`, p, lazy)}<div><h3>${n}</h3><p>${f}</p></div></li>`).join('')}</ul>
</div></section>

<div class="anfrage-huelle">${welle('hoch gruen', 3.4)}${anfrageBereich('Erzählen Sie uns, was Sie brauchen', 'Fünf kurze Schritte. Danach meldet sich unser Team persönlich bei Ihnen.')}${welle('unten weiss', 5.2)}</div>

<section class="karriere" id="karriere" aria-labelledby="k-t">${zweig('z-links')}${zweig('z-rechts', 'gd', 'g')}<div class="r">
  <div class="k-kopf"><div>${zeile('Karriere')}<h2 id="k-t">Pflegen Sie mit uns</h2></div><a class="knopf" href="mailto:${firma.mail}?subject=Bewerbung">Initiativ bewerben</a></div>
  <ul class="jobs">${jobs.map(([a, b], n) => `<li>${bild(R, ...jobBild[n], lazy)}<div><em>${b}</em><h3>${a}</h3><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}">Jetzt bewerben<span class="nv"> als ${a}</span></a></div></li>`).join('')}
    <li class="job-plus"><h3>Das bekommen Sie bei uns</h3><ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></li></ul>
</div></section>

<section class="fragen" id="fragen" aria-labelledby="f-t"><div class="r">
  <div class="mitte">${zeile('Gut zu wissen')}<h2 id="f-t">Häufige Fragen</h2></div>
  <div class="klapp">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>`, { kopf, fuss })
