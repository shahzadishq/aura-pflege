// Entwurf 5 „Zwei Hände“: das Logo als ruhendes Bild, freundliche Farbflächen, Postkarten
import * as t from './teile.mjs'
const { R, bild, anrufen } = t
const post = [0, 2, 4].map(i => t.stimmen[i])

export const v5 = () => t.seite(`
<section class="held" id="oben"><div class="r held-raster">
  <div class="held-text"><h1>Wir sind für Sie da. Bei Ihnen zu Hause.</h1>
    <p class="gross">Ihr ambulanter Pflegedienst in Hannover: für Senioren, für Kinder, bei intensivem Pflegebedarf und bei psychischer Erkrankung.</p>
    <p class="knoepfe">${anrufen('knopf')}<a class="knopf knopf-hell" href="#leistungen">Unsere Leistungen</a></p></div>
  <div class="held-bild">${t.halt('')}<img class="paar" src="${R}assets/img/paar.webp" alt="Pflegerin und Senior im Rollstuhl lächeln in die Kamera" width="1224" height="1371" fetchpriority="high"></div>
</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <h2 id="l-t">Für wen suchen Sie Unterstützung?</h2>
  <ul class="felder">${t.leistungen.map((l, i) => `<li>${bild(R, l.img, l.alt, l.pos, 'loading="lazy"')}<div><h3>${['Für mich oder meine Eltern', 'Für mein Kind', 'Bei intensivem Pflegebedarf', 'Bei psychischer Erkrankung'][i]}</h3><p><b>${l.name}.</b> ${l.kurz}</p>${t.thema(l)}</div></li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <div class="zwei"><div><h2 id="u-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
    <p class="gross">Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen, damit Sie sich sicher und geborgen fühlen.</p>
    <ul class="punkte">${t.gruende.map(([a, b]) => `<li>${t.blatt}<div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul></div>
  <div class="ueber-foto">${bild(R, 'v2-spaziergang', 'Pflegerin und Senior im Rollstuhl lachen zusammen im Park', '50% 40%', 'loading="lazy"')}</div></div>
  ${t.zahlenListe()}
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <h2 id="t-t">Wer hinter AURA steht</h2>
  ${t.teamListe()}
</div></section>

<section class="ablauf" aria-labelledby="a-t"><div class="r">
  <h2 id="a-t">In vier Schritten zu Ihrem festen Team</h2>
  <ol class="bahn">${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="psyche" aria-labelledby="p-t"><div class="r zwei">
  <div class="psyche-foto">${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch im Wohnzimmer', '50% 50%', 'loading="lazy"')}</div>
  <div><p class="neu">Neu in unserem Angebot</p><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="kopf-paar"><h2 id="s-t">Post von Klienten und Kollegen</h2><p>Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team. ${t.google}</p></div>
  <ul class="postkarten">${post.map(s => `<li><img class="marke-post" src="${R}assets/img/favicon.svg" alt="">${s[2] ? '<p class="aus-team">Aus unserem Team</p>' : t.sterne}<blockquote>${s[0]}</blockquote><p class="quelle">${t.quelle(s)}</p></li>`).join('')}</ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="karriere-foto">${bild(R, 'tour-karte', 'Mitarbeiterin von AURA an der offenen Tür des Dienstwagens', '50% 15%', 'loading="lazy"')}</div>
  <div class="karriere-text"><h2 id="k-t">Steigen Sie bei uns ein</h2><p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>
  <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.bewerben}</div>
</section>

<section class="kontakt" id="nachricht" aria-labelledby="n-t"><div class="r zwei">
  <div><h2 id="n-t">Wen dürfen wir besuchen?</h2><p class="gross">Am schnellsten geht es am Telefon. Das Erstgespräch ist unverbindlich.</p>${t.daten()}</div>
  ${t.formular()}
</div></section>`, { fuss: t.stadt() + t.fuss('logo-weiss') })
