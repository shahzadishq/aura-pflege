// Entwurf 10 „Weit“: große Schrift mit Bildern im Satz, ein Foto, das sich beim Scrollen öffnet,
// Leistungen als Karten, die sich übereinanderlegen, ein Satz, der sich beim Lesen füllt.
// Vorbilder: redaktionelle Health-Websites (große Typografie, viel Luft, ruhige Bewegung).
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { z, fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team } = t
const L = t.leistungen

const menue = [['#leistungen', 'Leistungen'], ['#ueber', 'Über uns'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere'], ['#kontakt', 'Kontakt']]
const pfeil = z.pfeil

// Bild als kleine Pille mitten im Satz
const satzbild = (img, pos) => `<span class="satzbild" aria-hidden="true"><img src="${R}assets/img/${img}.webp" alt="" style="object-position:${pos}" width="240" height="120"></span>`

const blaetter = [
  ['blau', 'Ambulante Tourenpflege', 'Pflege dort, wo Ihr Leben vertraut ist.', L[0].kurz, L[0].punkte, 'vorlesen', 'Pflegerin liest einer älteren Dame im Wohnzimmer vor', '30% 40%'],
  ['gruen', 'Kita- und Schulbegleitung', 'Eine feste Person an der Seite Ihres Kindes.', 'Im Unterricht, in der Pause und in der Gruppe. Für Kinder und Jugendliche mit Förderbedarf, chronischer Erkrankung oder Behinderung.', L[1].punkte, 'v2-schulflur', 'Begleiter und Schülerin im Rollstuhl lachen im Schulflur', '55% 35%'],
  ['tinte', 'Intensivpflege zu Hause', 'Eine Fachkraft für einen Menschen.', L[2].kurz + ' Auch den Übergang aus der Klinik organisieren wir.', L[2].punkte, 'intensiv', L[2].alt, '50% 30%'],
  ['orange', 'Ambulante psychiatrische Pflege', 'Zurück in einen Tag, der trägt.', L[3].kurz, L[3].punkte, 'gespraech', L[3].alt, '8% 50%']
]

const ueberText = 'Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Dafür sind wir jeden Tag in Hannover unterwegs: mit Fachwissen, mit Herz und mit Zeit für die Menschen, die wir begleiten.'
const woerter = s => s.split(' ').map(w => `<span>${w}</span>`).join(' ')

const kreisText = 'Neu bei AURA · Ambulante psychiatrische Pflege · '
const zeigeStimmen = stimmen.map((s, n) => n)
const karte = n => `<li><p class="q-kopf">${stimmen[n][2] ? '<span class="aus-team">Aus unserem Team</span>' : t.sterne.replace('<p', '<span').replace('</p>', '</span>')}</p><blockquote>„${stimmen[n][0]}“</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p></li>`

const kopf = `<header class="kopf"><div class="r kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="kopf-tel" href="${firma.telHref}">${icon.telefon}<span>${firma.tel}</span></a>
  <a class="knopf kopf-knopf" href="#anfrage">Termin vereinbaren</a>
</div></header>`

const fuss = `<div class="r">
  <div class="fuss-oben">
    <div><p class="fuss-satz">Fragen? Rufen Sie uns an.</p><a class="fuss-tel" href="${firma.telHref}">${firma.tel}</a><p class="fuss-zeit">${firma.zeiten}</p></div>
    <nav aria-label="Seiten"><h2>AURA</h2><ul>${menue.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></nav>
    <div><h2>Büro</h2><ul><li><a href="${firma.karte}" rel="noopener">${firma.strasse}<br>${firma.ort}</a></li><li><a href="mailto:${firma.mail}">${firma.mail}</a></li></ul></div>
  </div>
  <p class="wortmarke" aria-hidden="true">AURA</p>
  <div class="recht"><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches"><a href="https://aura-pflegedienst.com/impressum/">Impressum</a><a href="https://aura-pflegedienst.com/datenschutz/">Datenschutz</a><a href="https://aura-pflegedienst.com/barrierefreiheit/">Barrierefreiheit</a></nav></div>
</div>`

export const v10 = () => t.seite(`
<section class="held" id="oben"><div class="r">
  <div class="h-leiste">
    <a class="pille" href="#psychiatrie"><b>Neu</b>Ambulante psychiatrische Pflege${pfeil}</a>
    <p class="wertung">${t.sterne.replace('<p', '<span').replace('</p>', '</span>')}<span><b>5,0</b> aus 33 Google-Bewertungen</span></p>
  </div>
  <h1><span class="zeile">Pflege, die</span> <span class="zeile">zu Ihnen ${satzbild('vertrauen', '50% 30%')} nach</span> <span class="zeile">Hause ${satzbild('hausaufgaben', '50% 40%')} kommt.</span></h1>
  <div class="h-unten">
    <p class="gross">Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Begleitung in Kita und Schule. In Hannover, mit 17 Jahren Erfahrung.</p>
    <p class="knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren${pfeil}</a><a class="tel-link" href="${firma.telHref}">${icon.telefon}${firma.tel}</a></p>
  </div>
</div>
<figure class="weit">${bild(R, 'spaziergang', 'Pflegerin und älterer Herr lachen sich in einer hellen Wohnung an', '50% 32%', 'fetchpriority="high" width="1440" height="960"')}
  <figcaption class="r"><ul class="eckdaten">${t.zahlen.slice(0, 3).map(([n, w]) => `<li><b>${n}+</b><span>${w}</span></li>`).join('')}</ul></figcaption>
</figure></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="kopfzeile"><h2 id="l-t">Vier Wege, wie wir Sie begleiten.</h2><p class="gross">Alles aus einer Hand. Erzählen Sie uns, was Sie brauchen, wir finden die passende Unterstützung.</p></div>
  <ol class="stapel">${blaetter.map(([f, n, h, k, p, img, alt, pos], x) => `<li class="lage b-${f}" style="--i:${x}"${x === 3 ? ' id="psyche"' : ''}><article>
    <div class="b-text"><p class="b-name">${n}${x === 3 ? '<em>Neu</em>' : ''}</p><h3>${h}</h3><p>${k}</p>
      <ul>${p.map(q => `<li>${t.haken}${q}</li>`).join('')}</ul>
      <a class="b-link" href="#anfrage" data-thema="${n}">Termin anfragen${pfeil}</a></div>
    <div class="b-bild">${bild(R, img, alt, pos, 'loading="lazy"')}</div>
  </article></li>`).join('')}</ol>
  <div class="auch"><p>Außerdem für Sie da:</p><ul>${t.weitere.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <h2 id="u-t" class="klein-titel">Über AURA</h2>
  <p class="fuellsatz">${woerter(ueberText)}</p>
  <ul class="zahlen-reihe">${t.zahlen.map(([n, w, f]) => `<li class="c-${f}"><b>${n}+</b><span>${w}</span></li>`).join('')}</ul>
  <ul class="gruende">${t.gruende.map(([a, b], x) => `<li><i>${[icon.herz, z.schild, z.papier, icon.person][x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="psychiatrie" id="psychiatrie" aria-labelledby="p-t"><div class="psy-raster">
  <div class="psy-bild">${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', '50% 40%', 'loading="lazy"')}
    <svg class="kreis" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="kreisweg" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs><text><textPath href="#kreisweg">${kreisText.repeat(2)}</textPath></text></svg></div>
  <div class="psy-text"><p class="neu">Neu in unserem Angebot</p><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir besuchen Menschen mit psychischer Erkrankung zu Hause in der Region Hannover, hören zu und finden gemeinsam zurück in einen Alltag, der trägt. Sie bestimmen Richtung und Tempo.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <div class="kopfzeile"><h2 id="a-t">Vom ersten Anruf zu Ihrem festen Team.</h2><p class="gross">Das Erstgespräch ist unverbindlich. Sie müssen nichts vorbereiten.</p></div>
  <ol class="weg">${t.schritte.map(([a, b], x) => `<li><span class="punkt">${x + 1}</span><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopfzeile"><h2 id="t-t">Die Menschen hinter AURA.</h2><p class="gross">Und über 55 Mitarbeitende, die jeden Tag in Hannover unterwegs sind.</p></div>
  <ul class="namen">${team.map(([i, n, f, p]) => `<li><span class="n-bild">${bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"')}</span><h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

<section class="stimmen" id="stimmen" aria-labelledby="s-t">
  <div class="r kopfzeile"><h2 id="s-t">Was Menschen über AURA sagen.</h2><p class="gross">5,0 von 5 Sternen aus 33 Google-Bewertungen. ${t.google}</p></div>
  <div class="laufband" tabindex="0" aria-label="Bewertungen, laufen automatisch durch">
    <ul class="band">${zeigeStimmen.map(karte).join('')}</ul>
    <ul class="band kopie" aria-hidden="true">${zeigeStimmen.map(karte).join('')}</ul>
  </div>
  <button type="button" class="band-halt" aria-pressed="false">Laufband anhalten</button>
</section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r kar-raster">
  <div><p class="klein-titel">Karriere bei AURA</p><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2>
    <p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>
    <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
  <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><em>Bewerben${pfeil}</em></a></li>`).join('')}</ul>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r fragen-raster">
  <div class="fragen-kopf"><h2 id="f-t">Häufige Fragen.</h2><p class="gross">Noch etwas offen? Rufen Sie uns an: <a href="${firma.telHref}">${firma.tel}</a></p></div>
  <div class="fragen-liste">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

${anfrageBereich()}

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kon-raster">
  <div><h2 id="c-t">Lernen wir uns kennen.</h2><p class="gross">Am schnellsten geht es am Telefon. Oder Sie schicken uns Ihre Anfrage, und wir rufen Sie zurück.</p></div>
  <div class="kontakt-daten">${t.daten()}</div>
</div></section>`, { kopf, fuss })
