// Entwurf 8: Einstieg als persönlicher Brief, Leistungen als Kreis um AURA, Stimmen als Band
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team } = t
const L = t.leistungen

// Kreis: [Kurzname im Knoten, Name, Text, neu]
const knoten = [
  ['Touren&shy;pflege', 'Ambulante Tourenpflege', L[0].kurz],
  ['Kita &amp; Schule', 'Kita- und Schulbegleitung', L[1].kurz],
  ['Intensiv&shy;pflege', 'Intensivpflege zu Hause', L[2].kurz],
  ['Psychia&shy;trie', 'Ambulante psychiatrische Pflege', L[3].kurz, true],
  ['Senioren', ...t.weitere[0]],
  ['Med. Schul&shy;begleitung', ...t.weitere[1]],
  ['Beratung', ...t.weitere[2]]
]
const gruendeIcons = [icon.herz, z.schild, z.papier, icon.person]
const zeigeStimmen = [2, 0, 1, 3, 4].filter(n => stimmen[n])

export const v8 = () => t.seite(`
<section class="held brief-held" id="oben">
  <figure class="b-foto">${bild(R, 'v4-held', 'Pflegerin sitzt bei einer älteren Dame auf dem Sofa, beide lachen', '66% 40%', `srcset="${R}assets/img/v4-held-klein.webp 1280w, ${R}assets/img/v4-held.webp 2560w" sizes="(max-width:64rem) 100vw, 60vw" fetchpriority="high"`)}</figure>
  <div class="r b-raster">
    <article class="brief">
      <span class="b-band" aria-hidden="true"></span>
      <p class="b-kopf"><span>${icon.ort}Ambulanter Pflegedienst</span><span>Hannover</span></p>
      <h1>Liebe Familien in Hannover,</h1>
      <p>wenn ein Mensch, den Sie lieben, Hilfe braucht, ändert sich vieles auf einmal. Wir möchten, dass zu Hause trotzdem zu Hause bleibt. Mit festen Gesichtern, mit Zeit für ein Gespräch und mit Pflege, die Sie verstehen.</p>
      <p>Rufen Sie uns einfach an. Das erste Gespräch ist unverbindlich.</p>
      <div class="b-fuss">
        <p class="b-gruss"><span class="b-name">Jan-Henrik Ahrens</span>Geschäftsführer, AURA Pflegedienst</p>
        <p class="b-knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren${z.pfeil}</a>${t.anrufen('knopf knopf-rand')}</p>
      </div>
    </article>
  </div>
  <div class="b-ecke">
    <a class="b-neu" href="#psychiatrie"><em>Neu bei AURA</em>Ambulante psychiatrische Pflege${z.pfeil}</a>
    <a class="b-wertung" href="${firma.karte}" rel="noopener"><b>5,0</b><span>${t.sterne}33 Google-Bewertungen</span></a>
  </div>
</section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r kreis-raster">
  <div class="kreis" style="--n:${knoten.length}">
    <div class="k-mitte"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst"><span>ein Team, ${knoten.length} Angebote</span></div>
    ${knoten.map(([kurz, n], x) => `<button type="button" class="k-knoten${x === 3 ? ' k-neu' : ''}" style="--i:${x}" aria-controls="k-tafel-${x}" aria-pressed="${x ? 'false' : 'true'}"${x === 3 ? ' id="psyche"' : ''}><small>0${x + 1}</small>${kurz}<span class="nv">: ${n}</span></button>`).join('')}
  </div>
  <div class="k-info">
    <p class="k-vor">Leistungen</p>
    <h2 id="l-t">Alles aus einer Hand, rund um Sie herum</h2>
    <div class="k-tafeln">${knoten.map(([, n, k, neu], x) => `<div class="k-tafel" id="k-tafel-${x}" aria-live="polite">
      <p class="k-nr">0${x + 1}${neu ? ' <em class="neu">Neu bei AURA</em>' : ''}</p>
      <h3>${n}</h3><p class="gross">${k}</p>
      <a class="knopf" href="#anfrage" data-thema="${n}">Termin anfragen${z.pfeil}</a></div>`).join('')}</div>
  </div>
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

${anfrageBereich()}

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kontakt-raster">
  <div><h2 id="c-t">Lernen wir uns kennen</h2><p class="gross">Am schnellsten geht es am Telefon. Oder Sie schicken uns Ihre Anfrage, und wir rufen Sie zurück.</p></div><div class="kontakt-daten">${t.daten()}</div>
</div>${t.stadt()}</section>`, { kopf: kopf.replace('>Beratung anfragen<', `>Termin vereinbaren<`), fuss: fussVoll })
