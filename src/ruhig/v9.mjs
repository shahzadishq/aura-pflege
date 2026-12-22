// Entwurf 9 „Geteilt“: links ein festes Bild, das mit dem Abschnitt wechselt, rechts der Inhalt
import * as t from './teile.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
import { kopfsache } from './v4.mjs'
const { R, bild, icon, firma, stimmen, team } = t
const L = t.leistungen

// Abschnitt, Name in der Bildleiste, Bild, Bildausschnitt
const bilder = [
  ['oben', 'Willkommen', 'v4-held', 'Pflegerin sitzt bei einer älteren Dame auf dem Sofa, beide lachen', '66% 40%'],
  ['leistungen', 'Leistungen', 'v2-zuhause', 'Pflegerin legt einer Seniorin die Strickjacke um', '50% 20%'],
  ['psychiatrie', 'Psychiatrie', 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', '50% 40%'],
  ['ueber', 'Über uns', 'v2-spaziergang', 'Pflegerin und Senior im Rollstuhl lachen im Park', '45% 35%'],
  ['ablauf', 'Ablauf', 'v2-beratung', 'Pflegefachkraft berät eine Seniorin am Küchentisch', '50% 35%'],
  ['team', 'Team', 'v2-schule', 'Schulbegleiterin hilft einem Jungen beim Schreiben', '45% 30%'],
  ['karriere', 'Karriere', 'v2-schulflur', 'Pfleger und Schülerin im Rollstuhl lachen im Schulflur', '50% 35%'],
  ['kontakt', 'Kontakt', 'strasse-mittag', 'Straße mit Altbauten in Hannover', '30% 60%']
]
const foto = id => { const [, , img, alt, pos] = bilder.find(b => b[0] === id); return `<figure class="mobil-bild">${bild(R, img, alt, pos, 'loading="lazy"')}</figure>` }
const angebote = [
  [z.haus, 'Ambulante Tourenpflege', L[0].kurz, ['Grundpflege', 'Behandlungspflege', 'Hilfe im Haushalt']],
  [z.schule, 'Kita- und Schulbegleitung', L[1].kurz, L[1].punkte],
  [z.puls, 'Intensivpflege zu Hause', L[2].kurz, L[2].punkte],
  [kopfsache, 'Ambulante psychiatrische Pflege', L[3].kurz, L[3].punkte]
]

export const v9 = () => t.seite(`
<div class="geteilt">
<aside class="buehne" aria-hidden="true">
  ${bilder.map(([id, , img, , pos], x) => `<img src="${R}assets/img/${img}.webp" alt="" style="object-position:${pos}" data-fuer="${id}"${x ? ' loading="lazy"' : ' class="an" fetchpriority="high"'}>`).join('')}
  <ol class="leiste">${bilder.map(([id, n], x) => `<li${x ? '' : ' class="an"'} data-fuer="${id}"><i></i><span>${n}</span></li>`).join('')}</ol>
</aside>
<div class="spalte">

<section class="held" id="oben">
  <p class="vorzeile"><i></i>Ambulanter Pflegedienst in Hannover</p>
  <h1>Zu Hause gut versorgt, von Menschen, die bleiben.</h1>
  <p class="gross">Ob Pflege im Alter, Intensivpflege, Hilfe bei psychischer Erkrankung oder Begleitung in Kita und Schule: Bei AURA haben Sie ein festes Team und eine feste Ansprechperson.</p>
  <p class="knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren${z.pfeil}</a>${t.anrufen('knopf knopf-rand')}</p>
  <ul class="held-zahlen">${t.zahlen.slice(0, 3).map(([n, w]) => `<li><b>${n}+</b>${w}</li>`).join('')}</ul>
  <a class="held-neu" href="#psychiatrie"><span>Neu</span>Ambulante psychiatrische Pflege${z.pfeil}</a>
  ${foto('oben')}
</section>

<section id="leistungen" aria-labelledby="l-t">
  <h2 id="l-t">Unsere Leistungen</h2>
  <p class="gross">Tippen Sie ein Angebot an, um mehr zu erfahren.</p>
  ${foto('leistungen')}
  <div class="aufklapp">${angebote.map(([i, n, k, p], x) => `<details name="angebot"${x ? '' : ' open'}><summary><i>${i}</i><span>${n}${x === 3 ? ' <em class="neu">Neu</em>' : ''}</span><b aria-hidden="true"></b></summary>
    <div><p>${k}</p><ul>${p.map(q => `<li>${t.haken}${q}</li>`).join('')}</ul><a class="mehr" href="#anfrage" data-thema="${n}">Termin vereinbaren${z.pfeil}</a></div></details>`).join('')}</div>
  <ul class="auch">${t.weitere.map(([a, b], x) => `<li><i>${[icon.herz, icon.kind, icon.rat][x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</section>

<section id="psychiatrie" class="dunkel" aria-labelledby="p-t">
  <p class="neu">Neu in unserem Angebot</p>
  <h2 id="p-t">Ambulante psychiatrische Pflege</h2>
  <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei Ihnen zu Hause in der Region Hannover.</p>
  ${foto('psychiatrie')}
  <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
  ${t.maxim}
</section>

<section id="ueber" aria-labelledby="u-t">
  <h2 id="u-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
  <p class="gross">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen.</p>
  ${foto('ueber')}
  <ul class="gruende">${t.gruende.map(([a, b], x) => `<li><i>${[icon.herz, z.schild, z.papier, icon.person][x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
  <figure class="zitat"><blockquote>„${stimmen[2][0]}“</blockquote><figcaption>${t.sterne}${t.quelle(stimmen[2])}</figcaption></figure>
  <p class="google">5,0 von 5 Sternen aus 33 Google-Bewertungen. ${t.google}</p>
</section>

<section id="ablauf" aria-labelledby="a-t">
  <h2 id="a-t">So beginnt Ihre Betreuung</h2>
  <p class="gross">Das Erstgespräch ist unverbindlich und kostet nichts.</p>
  ${foto('ablauf')}
  <ol class="leiter">${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</section>

<section id="team" aria-labelledby="t-t">
  <h2 id="t-t">Wer hinter AURA steht</h2>
  <p class="gross">Und über 55 Mitarbeitende, die jeden Tag für unsere Klient:innen unterwegs sind.</p>
  ${foto('team')}
  <ul class="koepfe">${team.map(([i, n, f, p]) => `<li>${bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"')}<h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</section>

<section id="karriere" aria-labelledby="k-t">
  <h2 id="k-t">Werden Sie Teil der AURA-Familie</h2>
  <p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>
  ${foto('karriere')}
  <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
  <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span>${z.pfeil}</a></li>`).join('')}</ul>
</section>

<section class="fragen" aria-labelledby="f-t">
  <h2 id="f-t">Häufige Fragen</h2>
  <div class="fragen-raster">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</section>

<section id="kontakt" aria-labelledby="c-t">
  <h2 id="c-t">Lernen wir uns kennen</h2>
  <p class="gross">Am schnellsten geht es am Telefon. Oder Sie schicken uns Ihre Anfrage, und wir rufen Sie zurück.</p>
  ${foto('kontakt')}
  <div class="formkarte" id="anfrage"><h3>Termin vereinbaren</h3><p class="t-unter">In vier kurzen Schritten.</p>${t.trichter()}</div>
  ${t.daten()}
</section>

</div></div>`, { kopf: kopf.replace(/<div class="dienst">[\s\S]*?<\/div><\/div>\s*/, '').replace('>Beratung anfragen<', '>Termin vereinbaren<'), fuss: fussVoll })
