// Entwurf 9 „Fächer“: zentrierter Einstieg mit aufgefächerten Fotos, Leistungen als farbige Karten
import * as t from './teile.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
import { kopfsache } from './v4.mjs'
const { R, bild, icon, firma, stimmen, team } = t
const L = t.leistungen

const faecher = [
  ['v2-schule', 'Begleiterin hilft einem Jungen beim Schreiben', '45% 30%'],
  ['v2-spaziergang', 'Pflegerin und Senior im Rollstuhl lachen im Park', '45% 30%'],
  ['v4-held', 'Pflegerin sitzt bei einer älteren Dame auf dem Sofa, beide lachen', '64% 35%'],
  ['v2-beratung', 'Pflegefachkraft berät eine Seniorin am Küchentisch', '50% 30%'],
  ['v2-schulflur', 'Pfleger und Schülerin im Rollstuhl lachen im Schulflur', '55% 30%']
]
const karten = [
  ['blau', z.haus, 'Ambulante Tourenpflege', L[0].kurz, 'v2-zuhause', 'Pflegerin legt einer Seniorin die Strickjacke um', '50% 15%'],
  ['gruen', z.schule, 'Kita- und Schulbegleitung', L[1].kurz, 'v2-schule', 'Begleiterin hilft einem Jungen beim Schreiben', '50% 30%'],
  ['tinte', z.puls, 'Intensivpflege zu Hause', L[2].kurz, 'v2-intensiv', 'Pfleger hält die Hand eines Patienten im Pflegebett', '50% 35%'],
  ['orange', kopfsache, 'Ambulante psychiatrische Pflege', L[3].kurz, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch im Wohnzimmer', '50% 40%']
]
const zeigeStimmen = [2, 0, 1, 3, 4, 5].filter(n => stimmen[n])

export const v9 = () => t.seite(`
<section class="held" id="oben"><div class="r">
  <a class="pille" href="#psyche"><span>Neu</span>Ambulante psychiatrische Pflege${z.pfeil}</a>
  <h1>Pflege mit Herz,<br>direkt bei Ihnen zu Hause</h1>
  <p class="gross">Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Begleitung in Kita und Schule in Hannover. Menschlich. Fachkundig. Nah.</p>
  <p class="knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren${z.pfeil}</a>${t.anrufen('knopf knopf-rand')}</p>
  <div class="faecher">${faecher.map(([i, a, p], x) => `<figure class="f-${x}">${bild(R, i, a, p, x === 2 ? 'fetchpriority="high"' : '')}</figure>`).join('')}
    <div class="schild s-a">${t.sterne.replace('<p', '<span').replace('</p>', '</span>')}<b>5,0</b> Google-Bewertungen</div>
    <p class="schild s-b"><b>110+</b> zufriedene Klient:innen</p></div>
</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="mitte"><p class="ober">Unsere Leistungen</p><h2 id="l-t">Wobei dürfen wir Sie unterstützen?</h2></div>
  <ul class="karten">${karten.map(([f, i, n, k, img, alt, pos], x) => `<li class="karte k-${f}"${x === 3 ? ' id="psyche"' : ''}><div class="k-bild">${bild(R, img, alt, pos, 'loading="lazy"')}<i>${i}</i>${x === 3 ? '<em>Neu</em>' : ''}</div>
    <div class="k-text"><h3>${n}</h3><p>${k}</p><a href="#anfrage" data-thema="${n}">Termin vereinbaren${z.pfeil}</a></div></li>`).join('')}</ul>
  <ul class="chips">${t.weitere.map(([a], x) => `<li>${[icon.herz, icon.kind, icon.rat][x]}${a}</li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r ueber-raster">
  <div class="blob">${bild(R, 'v2-spaziergang', 'Pflegerin und Senior im Rollstuhl lachen im Park', '45% 35%', 'loading="lazy"')}<p class="blob-zitat">„Von Herzen zu empfehlen! Man fühlt sich sehr gut aufgehoben.“<span>${stimmen[2][1]}, Google</span></p></div>
  <div><p class="ober">Über AURA</p><h2 id="u-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
    <p class="gross">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen.</p>
    <ul class="kreise">${t.zahlen.map(([n, w, f]) => `<li class="c-${f}"><b>${n}+</b><span>${w}</span></li>`).join('')}</ul>
    <ul class="gruende">${t.gruende.map(([a, b], x) => `<li><i>${[icon.herz, z.schild, z.papier, icon.person][x]}</i><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul></div>
</div></section>

<section class="psychiatrie" id="psychiatrie" aria-labelledby="p-t"><div class="r psy-raster">
  <div><p class="neu">Neu in unserem Angebot</p><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei Ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
  <div class="bogen">${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', '50% 45%', 'loading="lazy"')}</div>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <div class="mitte"><p class="ober">So einfach geht es</p><h2 id="a-t">In vier Schritten zu Ihrem festen Team</h2></div>
  <ol class="stufen">${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="mitte"><p class="ober">Unser Team</p><h2 id="t-t">Die Menschen hinter AURA</h2><p class="gross">Und über 55 Mitarbeitende, die jeden Tag für unsere Klient:innen unterwegs sind.</p></div>
  <ul class="ringe">${team.map(([i, n, f, p]) => `<li><span class="ring">${bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"')}</span><h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

<section class="stimmen" id="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="mitte"><p class="ober">Stimmen</p><h2 id="s-t">Was Menschen über AURA sagen</h2><p class="gross">5,0 von 5 Sternen aus 33 Google-Bewertungen. ${t.google}</p></div>
  <ul class="wand">${zeigeStimmen.map(n => `<li>${stimmen[n][2] ? '<p class="aus-team">Aus unserem Team</p>' : t.sterne}<blockquote>„${stimmen[n][0]}“</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p></li>`).join('')}</ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r kar-raster">
  <div><p class="ober">Karriere</p><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2><p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>
    <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
  <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><em>${z.pfeil}</em></a></li>`).join('')}</ul>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r">
  <div class="mitte"><h2 id="f-t">Häufige Fragen</h2></div>
  <div class="fragen-raster">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kon-raster">
  <div><p class="ober">Kontakt</p><h2 id="c-t">Lernen wir uns kennen</h2><p class="gross">Am schnellsten geht es am Telefon. Oder Sie schicken uns Ihre Anfrage, und wir rufen Sie zurück.</p>${t.daten()}</div>
  <div class="formkarte" id="anfrage"><h3>Termin vereinbaren</h3><p class="t-unter">In vier kurzen Schritten.</p>${t.trichter()}</div>
</div>${t.stadt()}</section>`, { kopf: kopf.replace('>Beratung anfragen<', '>Termin vereinbaren<'), fuss: fussVoll })
