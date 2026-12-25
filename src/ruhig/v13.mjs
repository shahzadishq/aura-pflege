// Entwurf 13: „In guten Händen“. Großes Foto als Einstieg mit Schnellauswahl, Kachelraster, Leistungen als Kartenstapel,
// Stimmen zum Blättern. Bewegung mit GSAP und Lenis, bei reduzierter Bewegung bleibt alles ruhig.
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team, name } = t
const L = t.leistungen
const menue = [['#leistungen', 'Leistungen'], ['#ueber', 'Über uns'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere']]
const recht = [['impressum', 'Impressum'], ['datenschutz', 'Datenschutz'], ['barrierefreiheit', 'Barrierefreiheit']]
const pfeil = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.500 7H17v8.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const taste = (href, text, cls = '', extra = '') => `<a class="taste ${cls}" href="${href}" ${extra}><span>${text}</span><i>${pfeil}${pfeil}</i></a>`
const lazy = 'loading="lazy"'

const wahl = [['Für mich selbst', 'Für mich', icon.person], ['Für einen Angehörigen', 'Für Angehörige', icon.familie], ['Für mein Kind', 'Für mein Kind', icon.kind], ['Für jemand anderen', 'Für jemand anderen', icon.herz]]

// Leistung, Bild, Alternativtext, Ausschnitt, Farbe, Überschrift
const stapel = [
  [L[0], 'v2-zuhause', 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', '60% 35%', 'k-nacht'],
  [L[1], 'v2-schulflur', 'Begleiter und Schülerin im Rollstuhl unterhalten sich im Schulflur', '55% 40%', 'k-laub'],
  [L[2], 'v2-intensiv', 'Pfleger hält die Hand eines Patienten im Pflegebett', '45% 40%', 'k-blau'],
  [L[3], 'v2-gespraech', 'Zwei Frauen im Gespräch bei warmem Lampenlicht', '50% 40%', 'k-hell']
]
const zitate = [0, 2, 3, 5, 6]

const kopf = `<header class="kopf"><div class="kopf-zeile">
  <a class="marke" href="#oben"><img class="m-weiss" src="${R}assets/img/logo-weiss.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"><img class="m-bunt" src="${R}assets/img/logo.svg" alt="" width="755" height="282"></a>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  ${t.anrufen('kopf-tel')}
  ${taste('#anfrage', 'Beratung anfragen', 'kopf-taste')}
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue"><i></i><i></i><span class="nv">Menü</span></button>
</div></header>`

const kontakt = [
  [icon.telefon, 'Telefon', `<a href="${firma.telHref}">${firma.tel}</a>`],
  [icon.mail, 'E-Mail', `<a href="mailto:${firma.mail}">${firma.mail}</a>`],
  [icon.ort, 'Büro', `<a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a>`],
  [icon.uhr, 'Bürozeiten', `<span>${firma.zeiten}</span>`]
]
// Fuß über die ganze Breite: Straße am Abend, darüber die Telefonnummer, darunter Kontakt mit Symbolen
const fuss = `<img class="f-bild" src="${R}assets/img/strasse-abend.webp" alt="" width="1536" height="864" ${lazy}>
<div class="r f-ruf"><p>Rufen Sie uns an. Wir hören zu.</p><a href="${firma.telHref}">${firma.tel}</a></div>
<div class="f-kontakt"><ul class="r">${kontakt.map(([i, n, w]) => `<li><i>${i}</i><div><small>${n}</small>${w}</div></li>`).join('')}</ul></div>
<div class="f-grund"><div class="r">
  <div class="f-raster">
    <div><img src="${R}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" ${lazy}><p>Pflege, Begleitung und Beratung in Hannover.</p></div>
    <nav aria-label="Leistungen"><h2>Leistungen</h2><ul>${L.map(l => `<li><a href="${R}${l.slug}/">${l.name}</a></li>`).join('')}</ul></nav>
    <nav aria-label="AURA"><h2>AURA</h2><ul>${[...menue.slice(1), ['#fragen', 'Fragen']].map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></nav>
  </div>
  <div class="f-recht"><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches">${recht.map(([h, n]) => `<a href="https://aura-pflegedienst.com/${h}/">${n}</a>`).join('')}</nav></div>
</div></div>`

export const v13 = () => t.seite(`
<section class="held" id="oben">
  <div class="held-bild"><img src="${R}assets/img/v4-held.webp" srcset="${R}assets/img/v4-held-klein.webp 1280w, ${R}assets/img/v4-held.webp 2560w" sizes="100vw" alt="Pflegerin hält lachend die Hand einer Seniorin auf dem Sofa" width="2560" height="1446" fetchpriority="high"></div>
  <div class="held-inhalt">
    <div class="held-text"><h1><span>Zu Hause in</span> <span>guten Händen.</span></h1>
      <p>Ihr ambulanter Pflegedienst in Hannover. Wir pflegen und begleiten Menschen dort, wo das Leben vertraut ist.</p>
      <div class="held-tasten">${taste('#anfrage', 'Beratung anfragen')}<a class="held-tel" href="${firma.telHref}">${icon.telefon}${firma.tel}</a></div></div>
    <div class="starter"><h2>Für wen suchen Sie Unterstützung?</h2>
      <ul>${wahl.map(([w, n, i]) => `<li><a href="#anfrage" data-wen="${w}">${i}<span>${n}</span></a></li>`).join('')}</ul>
      <p>Unverbindlich, in fünf kurzen Schritten.</p></div>
  </div>
</section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <h2 id="u-t" class="satz">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Dafür sind wir jeden Tag in Hannover unterwegs.</h2></div>
  <ul class="kacheln">
    <li class="k k-foto">${bild(R, 'spaziergang', 'Pflegerin hält die Hand eines älteren Herrn, beide lächeln', '55% 30%', lazy)}<div><h3>${t.gruende[0][0]}</h3><p>${t.gruende[0][1]}</p></div></li>
    <li class="k k-jahre"><b><span data-zahl-bis="17">17</span>+</b><p>Jahre Erfahrung in Pflege und Begleitung</p></li>
    <li class="k k-team"><span class="koepfe" aria-hidden="true">${team.map(([b, , , p]) => bild(R, b, '', p, lazy)).join('')}</span><b><span data-zahl-bis="55">55</span>+</b><p>Mitarbeitende mit Wissen, Erfahrung und Herz</p></li>
    <li class="k k-menschen">${bild(R, 'v2-schule', 'Begleiterin hilft einem Jungen beim Schreiben', '45% 35%', lazy)}<div><b><span data-zahl-bis="110">110</span>+</b><p>Klientinnen und Klienten</p></div></li>
    <li class="k k-preis"><h3>${t.gruende[2][0]}</h3><p>${t.gruende[2][1]}</p></li>
  </ul>
</section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="kopf-paar"><h2 id="l-t">Hilfe, die zu Ihrem Leben passt</h2><p>Vier Schwerpunkte, ein Team. Wir finden gemeinsam heraus, was Sie brauchen.</p></div></div>
  <ol class="stapel">
    ${stapel.map(([l, b, alt, pos, k], x) => `<li style="--i:${x}"><article class="karte ${k}">
      <div class="karte-text">${l.neu ? '<em>Neu bei AURA</em>' : ''}<h3>${l.name}</h3><p>${l.kurz}</p>
        <ul>${l.punkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
        <div class="karte-fuss">${taste('#anfrage', 'Beratung anfragen', '', `data-thema="${name(l)}"`)}<a href="${R}${l.slug}/">Mehr erfahren<span class="nv"> über ${name(l)}</span></a></div></div>
      <div class="karte-bild">${bild(R, b, alt, pos, lazy)}</div></article></li>`).join('')}
  </ol>
  <div class="r"><ul class="weitere">${t.weitere.map(([a, b]) => `<li><a href="#anfrage" data-thema="${a}"><h3>${a}</h3><p>${b}</p><i>${pfeil}</i></a></li>`).join('')}</ul>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="ablauf-raster">
  <div class="ablauf-kopf"><h2 id="a-t">In vier Schritten zu Ihrem festen Team</h2><p>Das Erstgespräch ist unverbindlich. Sie müssen nichts vorbereiten.</p>
    <div class="ablauf-bild">${bild(R, 'v2-beratung', 'Pflegefachkraft berät eine Seniorin am Küchentisch', '50% 35%', lazy)}</div></div>
  <ol class="schritte"><i class="faden" aria-hidden="true"><b></b></i>${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="stimmen-feld">
  <div class="stimmen-bild">${bild(R, 'vorlesen', 'Pflegerin liest einer lächelnden Seniorin auf dem Sofa vor', '32% 40%', lazy)}</div>
  <div class="stimmen-text"><h2 id="s-t">Das sagen Klienten und Angehörige</h2>
    <ul class="zitate" tabindex="0" aria-label="Stimmen, seitlich blätterbar">${zitate.map(n => `<li>${t.sterne}<blockquote>${stimmen[n][0]}</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p></li>`).join('')}</ul>
    <div class="blaettern"><button type="button" data-vor="-1" aria-label="Vorherige Stimme">${pfeil}</button><button type="button" data-vor="1" aria-label="Nächste Stimme">${pfeil}</button><p>Auswahl aus 33 Bewertungen. ${t.google}</p></div></div>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopf-paar"><h2 id="t-t">Die Menschen hinter AURA</h2><p>Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p></div></div>
  <ul class="leute">${team.map(([b, n, f, p]) => `<li>${bild(R, b, `Porträt von ${n}`, p, lazy)}<div><h3>${n}</h3><p>${f}</p></div></li>`).join('')}</ul>
</section>

${anfrageBereich('Erzählen Sie uns, was Sie brauchen', 'Fünf kurze Schritte. Danach meldet sich unser Team persönlich bei Ihnen.')}

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="karriere-feld">
  ${bild(R, 'zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '50% 30%', `${lazy} class="karriere-bild"`)}
  <div class="karriere-karte"><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2>
    <ul class="vorteile">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
    <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><i>${pfeil}</i></a></li>`).join('')}</ul></div>
</div></section>

<section class="fragen" id="fragen" aria-labelledby="f-t"><div class="r fragen-raster">
  <div><h2 id="f-t">Gut zu wissen</h2><p>Ihre Frage ist nicht dabei? Rufen Sie uns an, ${firma.zeiten.replace('Mo.–Fr.: ', 'Montag bis Freitag, ')}.</p></div>
  <div class="klapp">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>`, { kopf, fuss }).replace('<script src="main.js"', ['gsap', 'ScrollTrigger', 'SplitText', 'lenis'].map(n => `<script src="${R}assets/lib/${n}.min.js" defer></script>`).join('\n') + '\n<script src="main.js"')
