// Entwurf 3 „Klassisch“: helles Foto über die ganze Breite, weiße Texttafel, klare Reihen
import * as t from './teile.mjs'
const { R, bild, anrufen, firma, icon } = t

export const v3 = () => t.seite(`
<section class="held" id="oben">
  <div class="held-foto">${bild(R, 'vorlesen', 'Pflegerin liest einer lächelnden Seniorin auf dem Sofa vor', '0% 40%', 'fetchpriority="high"')}</div>
  <div class="r"><div class="held-tafel">
    <h1>Gut gepflegt im eigenen Zuhause</h1>
    <p>AURA ist Ihr ambulanter Pflegedienst in Hannover. Wir pflegen, begleiten und beraten Sie dort, wo Ihr Leben vertraut ist.</p>
    <p class="knoepfe">${anrufen('knopf')}<a class="knopf knopf-rand" href="#leistungen">Unsere Leistungen</a></p>
  </div></div>
</section>

<section class="zahlen-band" aria-label="AURA in Zahlen"><div class="r">${t.zahlenListe()}</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <h2 id="l-t">Was wir für Sie tun</h2>
  <ul class="vier">${t.leistungen.map(l => `<li>${bild(R, l.img, l.alt, l.pos, 'loading="lazy"')}<h3>${l.name}</h3><p>${l.kurz}</p>${t.thema(l)}</li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r zwei">
  <div class="ueber-foto">${bild(R, 'spaziergang', 'Pflegerin hält die Hand eines älteren Herrn, beide lächeln', '50% 30%', 'loading="lazy"')}</div>
  <div><h2 id="u-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
    <p class="gross">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen.</p>
    <ul class="punkte">${t.gruende.map(([a, b]) => `<li>${t.blatt}<div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul></div>
</div></section>

<section class="ablauf" aria-labelledby="a-t"><div class="r">
  <h2 id="a-t">In vier Stufen zu Ihrem festen Team</h2>
  <ol class="treppe">${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopf-paar"><h2 id="t-t">Das sind die Menschen hinter AURA</h2><p>Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p></div>
  ${t.teamListe()}
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r zwei">
  <div class="stimmen-foto">${bild(R, 'vertrauen', 'Pflegerin umarmt einen älteren Herrn, beide lächeln in die Kamera', '50% 30%', 'loading="lazy"')}<p>„Aura bietet mir die beste Betreuung, fürsorglich und professionell.“</p></div>
  <div><h2 id="s-t">Das sagen Klienten und Mitarbeitende</h2>
    <p>Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team. ${t.google}</p>
    <ul class="karten" data-karten>${t.stimmen.map((s, i) => `<li${i ? ' hidden' : ''}>${s[2] ? '<p class="aus-team">Aus unserem Team</p>' : t.sterne}<blockquote>${s[0]}</blockquote><p class="quelle">${t.quelle(s)}</p></li>`).join('')}</ul>
    <div class="blaettern"><button type="button" class="knopf knopf-rand" data-blatt="-1">Zurück</button><button type="button" class="knopf knopf-rand" data-blatt="1">Nächste Stimme</button><span data-nr>1 von ${t.stimmen.length}</span></div></div>
</div></section>

<section class="psyche" aria-labelledby="p-t"><div class="r zwei">
  <div><p class="neu">Neu in unserem Angebot</p><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
  <div class="psyche-foto">${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch im Wohnzimmer', '50% 50%', 'loading="lazy"')}</div>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r zwei">
  <div><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2><p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>${t.bewerben}</div>
  <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
</div></section>

<section class="kontakt" id="nachricht" aria-labelledby="n-t"><div class="r zwei">
  <div><h2 id="n-t">Erzählen Sie uns, was Sie brauchen</h2><p class="gross">Am schnellsten geht es am Telefon. Das Erstgespräch ist unverbindlich.</p>${t.daten()}</div>
  ${t.formular()}
</div></section>`, {
  oben: `<div class="dienst"><div class="r"><span>${icon.uhr}${firma.zeiten}</span><a href="mailto:${firma.mail}">${icon.mail}${firma.mail}</a><a href="${firma.karte}" rel="noopener">${icon.ort}${firma.strasse}, ${firma.ort}</a></div></div>\n`,
  fuss: t.stadt() + t.fuss('logo-weiss')
})
