// Entwurf 10 „Nähe“: ein Erlebnis statt einer Seite. Vorhang beim Laden, Fenster öffnet sich beim Scrollen,
// Leistungen als waagerechte Galerie, Satz wird beim Lesen hell, Ablauf als gepinnte Bühne,
// Team mit Bild am Mauszeiger, große Zitatbühne, Laufschrift, magnetische Knöpfe. Bewegung nur, wenn gewünscht.
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { z, fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team } = t
const L = t.leistungen
const pfeil = z.pfeil
const menue = [['#leistungen', 'Leistungen'], ['#ueber', 'Über uns'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere'], ['#kontakt', 'Kontakt']]

const tafeln = [
  ['Ambulante Tourenpflege', 'Pflege, wo das Leben <i>vertraut</i> ist.', L[0].kurz, L[0].punkte, 'vorlesen', 'Pflegerin liest einer älteren Dame im Wohnzimmer vor', '30% 45%', 'blau'],
  ['Kita- und Schulbegleitung', 'Eine feste Person an <i>ihrer</i> Seite.', 'Im Unterricht, in der Pause und in der Gruppe. Für Kinder und Jugendliche mit Förderbedarf, chronischer Erkrankung oder Behinderung.', L[1].punkte, 'v2-schulflur', 'Begleiter und Schülerin im Rollstuhl lachen im Schulflur', '55% 40%', 'gruen'],
  ['Intensivpflege zu Hause', 'Eine Fachkraft für <i>einen</i> Menschen.', L[2].kurz + ' Auch den Übergang aus der Klinik organisieren wir.', L[2].punkte, 'intensiv', L[2].alt, '50% 30%', 'tinte'],
  ['Ambulante psychiatrische Pflege', 'Zurück in einen Tag, <i>der trägt.</i>', L[3].kurz, L[3].punkte, 'gespraech', L[3].alt, '10% 50%', 'orange']
]
const ueberText = 'Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Dafür sind wir jeden Tag in Hannover unterwegs.'
const zitate = [0, 2, 3, 5, 1, 4].filter(n => stimmen[n])

const kopf = `<div class="vorhang" aria-hidden="true"><img src="${R}assets/img/logo.svg" alt="" width="755" height="282"><span class="v-zahl">0</span></div>
<div class="zeiger" aria-hidden="true"><span>Ansehen</span></div>
<header class="kopf"><div class="kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <nav class="kopf-nav" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="kopf-tel" href="${firma.telHref}">${icon.telefon}<span>${firma.tel}</span></a>
  <a class="knopf kopf-knopf magnet" href="#anfrage"><span>Termin vereinbaren</span></a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue"><i></i><i></i><span class="nv">Menü</span></button>
</div></header>
<div class="buehnenmenue" id="menue" hidden><nav aria-label="Menü">${menue.map(([h, n], x) => `<a href="${h}"><small>0${x + 1}</small>${n}</a>`).join('')}</nav>
  <div class="bm-fuss"><a href="${firma.telHref}">${firma.tel}</a><a href="mailto:${firma.mail}">${firma.mail}</a><span>${firma.zeiten}</span></div></div>`

const fuss = `<div class="r">
  <div class="f-karte">
    <div class="f-links"><p class="marke-klein">Kontakt</p><h2 class="schluss-titel">Lassen Sie uns <i>reden.</i></h2>
      <div class="f-team"><span class="avatare">${team.map(([i, n, , p]) => bild(R, i, '', p, 'loading="lazy"')).join('')}</span><p>Wir sind für Sie erreichbar:<br><b>${firma.zeiten}</b></p></div></div>
    <div class="f-aktion"><a class="rund-knopf magnet" href="${firma.telHref}"><span>${icon.telefon}Jetzt anrufen</span></a>
      <a class="f-termin" href="#anfrage">Termin online anfragen${pfeil}</a></div>
  </div>
  <div class="f-kontakt">
    <a class="f-kachel k-tel" href="${firma.telHref}"><span class="f-ico">${icon.telefon}</span><span class="f-art">Anrufen</span><b>${firma.tel}</b><small>${firma.zeiten}</small><span class="f-pfeil">${pfeil}</span></a>
    <a class="f-kachel k-mail" href="mailto:${firma.mail}"><span class="f-ico">${icon.mail}</span><span class="f-art">Schreiben</span><b>${firma.mail}</b><small>In der Regel melden wir uns am nächsten Werktag.</small><span class="f-pfeil">${pfeil}</span></a>
    <a class="f-kachel k-ort" href="${firma.karte}" rel="noopener"><span class="f-ico">${icon.ort}</span><span class="f-art">Besuchen</span><b>${firma.strasse}, ${firma.ort}</b><small>Route in Google Maps öffnen</small><span class="f-pfeil">${pfeil}</span></a>
  </div>
  <nav class="f-seiten" aria-label="Seiten">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}<a href="#anfrage">Anfrage</a></nav>
  <p class="riesig" aria-hidden="true">${[...'AURA'].map(b => `<span><span>${b}</span></span>`).join('')}</p>
  <div class="recht"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy"><p>© 2026 AURA Pflegedienst GmbH · Pflege mit Herz in Hannover</p><nav aria-label="Rechtliches"><a class="strich" href="https://aura-pflegedienst.com/impressum/">Impressum</a><a class="strich" href="https://aura-pflegedienst.com/datenschutz/">Datenschutz</a><a class="strich" href="https://aura-pflegedienst.com/barrierefreiheit/">Barrierefreiheit</a></nav>
    <a class="nach-oben" href="#oben" aria-label="Nach oben">${pfeil}</a></div>
</div>`

const seite = () => t.seite(`
<section class="held" id="oben">
  <div class="r held-oben">
    <p class="ort"><span class="punkt-live"></span>Ambulanter Pflegedienst in Hannover</p>
    <a class="pille" href="#psychiatrie"><b>Neu</b>Ambulante psychiatrische Pflege${pfeil}</a>
  </div>
  <div class="r"><h1 class="held-titel"><span class="z">Pflege, die</span> <span class="z"><i>nach Hause</i> kommt.</span></h1></div>
  <div class="r held-unten">
    <p class="gross">Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Begleitung in Kita und Schule. Menschlich, fachkundig und ganz in Ihrer Nähe.</p>
    <div class="held-aktion"><a class="knopf knopf-gross magnet" href="#anfrage"><span>Termin vereinbaren${pfeil}</span></a>
      <a class="wertung" href="${firma.karte}" rel="noopener">${t.sterne.replace('<p', '<span').replace('</p>', '</span>')}<span><b>5,0</b> · 33 Google-Bewertungen</span></a></div>
  </div>
  <div class="fenster-buehne">
    <figure class="fenster">${bild(R, 'spaziergang', 'Pflegerin und älterer Herr lachen sich in einer hellen Wohnung an', '50% 30%', 'fetchpriority="high" width="1440" height="960"')}
      <figcaption class="fenster-text"><p class="ft-satz">17 Jahre unterwegs für Menschen in Hannover.</p>
        <ul class="ft-zahlen">${t.zahlen.slice(0, 3).map(([n, w]) => `<li><b>${n}+</b><span>${w}</span></li>`).join('')}</ul></figcaption>
    </figure>
  </div>
</section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t">
  <div class="spur">
    <div class="spur-kopf"><p class="marke-klein">Leistungen</p><h2 id="l-t">Vier Wege, <i>ein</i> Team.</h2>
      <p class="gross">Alles aus einer Hand. Erzählen Sie uns, was Sie brauchen, wir finden die passende Unterstützung.</p>
      <p class="spur-hinweis" aria-hidden="true"><span></span>Weiter scrollen</p></div>
    ${tafeln.map(([n, h, k, p, img, alt, pos, f], x) => `<article class="tafel t-${f}"${x === 3 ? ' id="psyche"' : ''}>
      <div class="tafel-bild" data-zeiger>${bild(R, img, alt, pos, 'loading="lazy"')}</div>
      <div class="tafel-text"><p class="tafel-nr">0${x + 1} <span>/ 04</span>${x === 3 ? '<em>Neu</em>' : ''}</p>
        <p class="tafel-name">${n}</p><h3>${h}</h3><p>${k}</p>
        <ul>${p.map(q => `<li>${q}</li>`).join('')}</ul>
        <a class="pfeil-link" href="#anfrage" data-thema="${n}"><span>Termin anfragen</span>${pfeil}</a></div>
    </article>`).join('')}
  </div>
  <div class="r auch"><p>Außerdem</p><ul>${t.weitere.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>
</section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <h2 id="u-t" class="marke-klein">Über AURA</h2>
  <div class="aussage-buehne">
    <span class="c c1" aria-hidden="true">${bild(R, 'vertrauen', '', '50% 30%', 'loading="lazy"')}</span>
    <span class="c c2" aria-hidden="true">${bild(R, 'hausaufgaben', '', '50% 40%', 'loading="lazy"')}</span>
    <span class="c c3" aria-hidden="true">${bild(R, 'zuhause', '', '30% 50%', 'loading="lazy"')}</span>
    <p class="aussage">${ueberText.split(' ').map(w => `<span class="w">${w}</span>`).join(' ')}</p>
  </div>
  <ul class="kennzahlen">${t.zahlen.map(([n, w]) => `<li><b><span data-zahl="${n}">${n}</span>+</b><span>${w}</span></li>`).join('')}</ul>
  <ul class="werte">${t.gruende.map(([a, b], x) => `<li><span class="w-nr">0${x + 1}</span><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="psychiatrie" id="psychiatrie" aria-labelledby="p-t"><div class="r psy">
  <div class="psy-bild" data-zeiger>${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', '50% 40%', 'loading="lazy"')}</div>
  <div class="psy-text"><p class="neu">Neu in unserem Angebot</p><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <blockquote class="psy-zitat">Sie bestimmen <i>Richtung und Tempo.</i></blockquote>
    <p class="gross">Wir besuchen Menschen mit psychischer Erkrankung zu Hause in der Region Hannover, hören zu und finden gemeinsam zurück in einen Alltag, der trägt.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r buehne">
  <div class="b-links"><p class="marke-klein">Ablauf</p><h2 id="a-t">Vom ersten Anruf zu <i>Ihrem</i> Team.</h2>
    <div class="b-zahl" aria-hidden="true"><span class="b-ziffer">01</span><span class="b-von">/ 04</span></div>
    <div class="b-balken" aria-hidden="true"><i></i></div></div>
  <ol class="b-schritte">${t.schritte.map(([a, b], x) => `<li><span class="s-nr">0${x + 1}</span><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopfzeile"><p class="marke-klein">Team</p><h2 id="t-t">Die Menschen <i>hinter</i> AURA.</h2><p class="gross">Und über 55 Mitarbeitende, die jeden Tag in Hannover unterwegs sind.</p></div>
  <ul class="karten">${team.map(([i, n, f, p], x) => `<li class="karte"><div class="k-foto">${bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"')}
      <button type="button" class="k-plus" aria-expanded="false" aria-controls="k-mehr-${x}" aria-label="Mehr zu ${n}"><i></i><i></i></button>
      <div class="k-mehr" id="k-mehr-${x}" hidden><p>${f} bei AURA in Hannover.</p><a href="#anfrage">Kontakt aufnehmen${pfeil}</a></div></div>
    <h3>${n}</h3><p class="k-rolle">${f}</p><p class="k-bereich">${['Geschäftsführung', 'Pflege', 'Psychiatrie', 'Psychologie'][x]}</p></li>`).join('')}</ul>
</div></section>

<section class="stimmen" id="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="st-kopf"><p class="marke-klein">Stimmen</p><h2 id="s-t" class="nv">Was Menschen über AURA sagen</h2>
    <p class="st-wertung">${t.sterne.replace('<p', '<span').replace('</p>', '</span>')}<span><b>5,0</b> von 5 Sternen · 33 Google-Bewertungen · ${t.google}</span></p></div>
  <div class="zitatbuehne" aria-roledescription="Karussell" aria-label="Bewertungen">
    ${zitate.map((n, x) => `<figure class="zitat" aria-roledescription="Folie" aria-label="${x + 1} von ${zitate.length}"><blockquote>„${stimmen[n][0]}“</blockquote><figcaption>${t.quelle(stimmen[n])}</figcaption></figure>`).join('')}
  </div>
  <div class="zitat-steuer"><button type="button" class="z-knopf z-zurueck" data-richtung="-1" aria-label="Vorherige Bewertung">${pfeil}</button><p class="z-zahl" aria-live="polite"><span>01</span> / 0${zitate.length}</p><button type="button" class="z-knopf" data-richtung="1" aria-label="Nächste Bewertung">${pfeil}</button></div>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t">
  <div class="laufschrift" aria-hidden="true"><div class="ls-spur">${'<span>Pflegen Sie mit uns <i>✦</i> Werden Sie Teil von AURA <i>✦</i> </span>'.repeat(4)}</div></div>
  <div class="r kar">
    <div><p class="marke-klein">Karriere</p><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie <i>mit uns.</i></h2>
      <p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>
      <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
    <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span class="j-text"><b>${a}</b><span>${b}</span></span><span class="j-pfeil">${pfeil}</span></a></li>`).join('')}</ul>
  </div>
</section>

<section class="fragen" aria-labelledby="f-t"><div class="r fragen-raster">
  <div class="fragen-kopf"><p class="marke-klein">Fragen</p><h2 id="f-t">Gut zu <i>wissen.</i></h2><p class="gross">Noch etwas offen? Rufen Sie uns an: <a href="${firma.telHref}">${firma.tel}</a></p></div>
  <div class="fragen-liste">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary><span class="q-nr">0${x + 1}</span><span class="q-text">${a}</span><i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

${anfrageBereich()}

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kon">
  <div><p class="marke-klein">Kontakt</p><h2 id="c-t">Lernen wir uns <i>kennen.</i></h2><p class="gross">Am schnellsten geht es am Telefon. Oder Sie schicken uns Ihre Anfrage, und wir rufen Sie zurück.</p></div>
  <div class="kontakt-daten">${t.daten()}</div>
</div></section>`, { kopf, fuss })

// Bibliotheken für Bewegung und weiches Scrollen, und ein Merker, dass JavaScript läuft
export const v10 = () => seite()
  .replace('<link rel="stylesheet" href="style.css">', '<script>document.documentElement.classList.add("js");if(!matchMedia("(prefers-reduced-motion:reduce)").matches)document.documentElement.classList.add("bewegt")</script>\n<link rel="preload" href="../assets/fonts/inter-tight-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="style.css">')
  .replace('<script src="main.js" defer></script>', ['gsap', 'ScrollTrigger', 'SplitText', 'lenis'].map(n => `<script src="${R}assets/lib/${n}.min.js" defer></script>`).join('\n') + '\n<script src="main.js" defer></script>')
