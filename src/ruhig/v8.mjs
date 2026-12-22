// Entwurf 8 „Mosaik“: Einstieg als Bildmosaik, Leistungen als große Liste mit Vorschaubild, Stimmen als Band
import * as t from './teile.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
import { kopfsache } from './v4.mjs'
const { R, bild, icon, firma, stimmen, team } = t
const L = t.leistungen

const liste = [
  [z.haus, 'Ambulante Tourenpflege', L[0].kurz, 'v2-beratung', 'Pflegerin berät eine Seniorin am Küchentisch', '50% 35%'],
  [z.schule, 'Kita- und Schulbegleitung', L[1].kurz, 'v2-schule', 'Begleiterin hilft einem Jungen beim Schreiben', '55% 30%'],
  [z.puls, 'Intensivpflege zu Hause', L[2].kurz, 'v2-intensiv', 'Pfleger hält die Hand eines Patienten im Pflegebett', '50% 35%'],
  [kopfsache, 'Ambulante psychiatrische Pflege', L[3].kurz, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch im Wohnzimmer', '50% 40%']
]
const gruendeIcons = [icon.herz, z.schild, z.papier, icon.person]
const zeigeStimmen = [2, 0, 1, 3, 4].filter(n => stimmen[n])

export const v8 = () => t.seite(`
<section class="held" id="oben"><div class="r mosaik">
  <div class="m-text">
    <p class="vorzeile">${icon.ort}Ambulanter Pflegedienst in Hannover</p>
    <h1>Pflege, die zu Ihnen nach Hause kommt</h1>
    <p class="gross">Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Begleitung in Kita und Schule. Persönlich, verlässlich und mit Zeit für Sie.</p>
    <p class="knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren${z.pfeil}</a>${t.anrufen('knopf knopf-rand')}</p>
  </div>
  <figure class="m-feld m-gross">${bild(R, 'v4-held', 'Pflegerin sitzt bei einer älteren Dame auf dem Sofa, beide lachen', '70% 40%', `srcset="${R}assets/img/v4-held-klein.webp 1280w, ${R}assets/img/v4-held.webp 2560w" sizes="(max-width:64rem) 100vw, 40vw" fetchpriority="high"`)}</figure>
  <a class="m-feld m-neu" href="#psyche"><em>Neu bei AURA</em><b>Ambulante psychiatrische Pflege</b><span>Mehr erfahren${z.pfeil}</span></a>
  <figure class="m-feld m-foto">${bild(R, 'v2-schulflur', 'Schulbegleiter und Schülerin im Rollstuhl lachen im Schulflur', '62% 30%', 'fetchpriority="high"')}<figcaption>Kita- und Schulbegleitung</figcaption></figure>
  <div class="m-feld m-zahl m-blau"><b>110+</b><span>zufriedene Klient:innen</span>${t.sterne}</div>
  <div class="m-feld m-zahl m-gruen"><b>17+</b><span>Jahre Erfahrung in der Pflege</span></div>
</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="kopf-paar"><h2 id="l-t">Was wir für Sie tun</h2><p class="gross">Vier Schwerpunkte, ein Team. Wählen Sie ein Angebot, und wir sprechen unverbindlich darüber.</p></div>
  <ul class="liste">${liste.map(([i, n, k, img, alt, pos], x) => `<li${x === 3 ? ' id="psyche"' : ''}><a href="#anfrage" data-thema="${n}">
    <i class="l-icon">${i}</i><span class="l-text"><b>${n}${x === 3 ? ' <em class="neu">Neu</em>' : ''}</b><span>${k}</span></span>
    <span class="l-bild">${bild(R, img, alt, pos, 'loading="lazy"')}</span><span class="l-pfeil">${z.pfeil}<span class="nv">Termin anfragen</span></span></a></li>`).join('')}</ul>
  <ul class="auch">${t.weitere.map(([a, b], x) => `<li><i>${[icon.herz, icon.kind, icon.rat][x]}</i><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <h2 id="u-t" class="satz">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen.</h2>
  <ul class="zahlreihe">${t.zahlen.map(([n, w, f]) => `<li class="f-${f}"><b>${n}+</b><span>${w}</span></li>`).join('')}</ul>
  <ul class="gruende">${t.gruende.map(([a, b], x) => `<li><i>${gruendeIcons[x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="psyche" id="psychiatrie" aria-labelledby="p-t"><div class="r psyche-raster">
  <div class="psyche-bilder">${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', '50% 45%', 'loading="lazy"')}${bild(R, 'gespraech', '', '20% 50%', 'loading="lazy" class="p-klein"')}</div>
  <div><p class="neu">Neu in unserem Angebot</p><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei Ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <div class="kopf-paar"><h2 id="a-t">In vier Schritten zu Ihrem festen Team</h2><p class="gross">Das Erstgespräch ist unverbindlich. Sie müssen dafür nichts vorbereiten.</p></div>
  <ol class="schritte">${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopf-paar"><h2 id="t-t">Die Menschen hinter AURA</h2><p class="gross">Dazu kommen über 55 Mitarbeitende: Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die aus anderen Berufen zu uns gefunden haben.</p></div>
  <ul class="portraets">${team.map(([i, n, f, p]) => `<li>${bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"')}<div><h3>${n}</h3><p>${f}</p></div></li>`).join('')}</ul>
</div></section>

<section class="stimmen" id="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="kopf-paar"><div><h2 id="s-t">Das sagen Klient:innen und Kolleg:innen</h2><p class="gross">5,0 von 5 Sternen aus 33 Google-Bewertungen. ${t.google}</p></div>
    <p class="band-knoepfe"><button type="button" class="rund" data-band="-1" aria-label="Vorherige Stimmen">${z.pfeil}</button><button type="button" class="rund" data-band="1" aria-label="Nächste Stimmen">${z.pfeil}</button></p></div>
  <ul class="band" tabindex="0" aria-label="Stimmen, seitlich blätterbar">${zeigeStimmen.map(n => `<li>${stimmen[n][2] ? '<p class="aus-team">Aus unserem Team</p>' : t.sterne}<blockquote>„${stimmen[n][0]}“</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p></li>`).join('')}</ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r karriere-raster">
  <div><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2><p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>
    <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
  <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><em>Bewerben${z.pfeil}</em></a></li>`).join('')}</ul>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r fragen-zwei">
  <div><h2 id="f-t">Häufige Fragen</h2><p class="gross">Noch etwas offen? Rufen Sie uns an: <a href="${firma.telHref}">${firma.tel}</a></p></div>
  <div class="fragen-raster">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kontakt-raster">
  <div><h2 id="c-t">Lernen wir uns kennen</h2><p class="gross">Am schnellsten geht es am Telefon. Oder Sie schicken uns Ihre Anfrage, und wir rufen Sie zurück.</p>${t.daten()}</div>
  <div class="formkarte" id="anfrage"><h3>Termin vereinbaren</h3><p class="t-unter">In vier kurzen Schritten.</p>${t.trichter()}</div>
</div>${t.stadt()}</section>`, { kopf: kopf.replace('>Beratung anfragen<', `>Termin vereinbaren<`), fuss: fussVoll })
