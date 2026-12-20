// Entwurf 4 „Übersicht“: viel Weiß, Serifenschrift, Leistungen als gut lesbares Verzeichnis
import * as t from './teile.mjs'
const { R, bild, anrufen } = t
const auswahl = [0, 2, 3].map(i => t.stimmen[i])

export const v4 = () => t.seite(`
<section class="held" id="oben"><div class="r held-raster">
  <div><h1>Pflege, die zu Ihnen nach Hause kommt</h1>
    <p class="gross">Mit über 17 Jahren Erfahrung sind wir für Menschen in Hannover da: mit Pflege zu Hause, Intensivpflege, psychiatrischer Pflege und Begleitung in Kita und Schule.</p>
    <p class="knoepfe">${anrufen('knopf')}<a class="mehr" href="#nachricht">Nachricht schreiben</a></p></div>
  <div class="held-foto">${bild(R, 'zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '30% 50%', 'fetchpriority="high"')}</div>
</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <h2 id="l-t">Wobei dürfen wir helfen?</h2>
  <ul class="verzeichnis">${t.leistungen.map(l => `<li>${bild(R, l.img, '', l.pos, 'loading="lazy"')}<h3>${l.name}</h3><p>${l.kurz}</p>${t.thema(l)}</li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <div class="ueber-kopf"><h2 id="u-t">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht.</h2>
  <p class="gross">Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen. Unser Ziel ist, dass Sie sich sicher und geborgen fühlen.</p></div>
  ${t.zahlenListe()}
  <div class="zwei"><div class="ueber-foto">${bild(R, 'vertrauen', 'Pflegerin umarmt einen älteren Herrn, beide lächeln in die Kamera', '50% 30%', 'loading="lazy"')}</div>
  <ul class="punkte">${t.gruende.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></div>
</div></section>

<section class="ablauf" aria-labelledby="a-t"><div class="r">
  <h2 id="a-t">Vom ersten Anruf bis zum festen Team</h2>
  <ol class="linie">${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="psyche" aria-labelledby="p-t"><div class="r psyche-raster">
  <div class="psyche-foto">${bild(R, 'gespraech', 'Zwei Frauen im ruhigen Gespräch in einem hellen Raum', '10% 50%', 'loading="lazy"')}</div>
  <div class="psyche-text"><h2 id="p-t">Neu: ambulante psychiatrische Pflege</h2>
    <p>Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r menschen-raster">
  <div><h2 id="t-t">Mit wem Sie es zu tun haben</h2><p class="gross">Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, wer hinter AURA steht.</p></div>
  ${t.teamListe()}
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <h2 id="s-t">Was Klienten über uns sagen</h2>
  <ul class="zitate">${auswahl.map(s => `<li>${t.sterne}<blockquote>${s[0]}</blockquote><p class="quelle">${t.quelle(s)}</p></li>`).join('')}</ul>
  <p class="alle">Eine Auswahl aus 33 Google-Bewertungen. ${t.google}</p>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r zwei">
  <div><h2 id="k-t">Arbeiten bei AURA</h2><p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>${t.bewerben}</div>
  <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
</div></section>

<section class="kontakt" id="nachricht" aria-labelledby="n-t"><div class="r zwei">
  <div><h2 id="n-t">So erreichen Sie uns</h2><p class="gross">Am schnellsten geht es am Telefon. Das Erstgespräch ist unverbindlich.</p>${t.daten()}</div>
  ${t.formular()}
</div></section>`, { fuss: t.fuss() })
