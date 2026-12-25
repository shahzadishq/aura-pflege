// Entwurf 12: „Die Fassade“. Einstieg ist eine Hauswand mit vier Fenstern, eins je Leistung; ein Klick öffnet die Flügel.
// Abends leuchtet ein Fenster (psychiatrische Pflege), der Kontakt ist ein Klingelschild.
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team, name } = t
const L = t.leistungen
const menue = [['#leistungen', 'Leistungen'], ['#ueber', 'Über uns'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere'], ['#fragen', 'Fragen']]
const recht = [['impressum', 'Impressum'], ['datenschutz', 'Datenschutz'], ['barrierefreiheit', 'Barrierefreiheit']]
const fluegel = '<i class="fluegel links"></i><i class="fluegel rechts"></i>'

// Bild, Bildbeschreibung, Ausschnitt, Leistung
const fenster = [
  ['v4-held-klein', 'Pflegerin hält lachend die Hand einer Seniorin auf dem Sofa', '64% 40%', L[0]],
  ['v2-schule', 'Begleiterin hilft einem Jungen beim Schreiben', '48% 40%', L[1]],
  ['v2-intensiv', 'Pfleger hält die Hand eines Patienten im Pflegebett', '40% 40%', L[2]],
  ['gespraech', L[3].alt, '14% 50%', L[3]]
]
// Bild, Ausschnitt, Bildbeschreibung, Situation, Antwort, Vorauswahl im Formular, Unterseite
const lagen = [
  ['v2-zuhause', '60% 30%', 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', 'Meine Eltern schaffen den Alltag nicht mehr allein.', 'Unsere Tourenpflege kommt ins Haus: für Grundpflege, Behandlungspflege und Hilfe im Haushalt. Pünktlich und verlässlich.', name(L[0]), L[0].slug],
  ['v2-intensiv', '45% 40%', 'Pfleger hält die Hand eines Patienten im Pflegebett', 'Jemand braucht rund um die Uhr eine Fachkraft.', 'In der Intensivpflege ist eine Fachkraft für einen Menschen da, bis zu 24 Stunden am Tag. Wir begleiten auch den Übergang aus der Klinik.', name(L[2]), L[2].slug],
  ['v2-schulflur', '50% 40%', 'Begleiter und Schülerin im Rollstuhl unterhalten sich im Schulflur', 'Mein Kind braucht jemanden in Kita oder Schule.', 'Eine feste Person begleitet Ihr Kind im Unterricht, in der Pause und in der Gruppe. Auch bei chronischer Erkrankung oder Behinderung.', name(L[1]), L[1].slug],
  ['v2-spaziergang', '50% 35%', 'Pflegerin und Senior im Rollstuhl im Park', 'Meine Mutter ist viel allein.', 'Unsere Seniorenbetreuung bringt Gesellschaft und begleitet durch einen aktiven, selbstbestimmten Alltag.', 'Seniorenbetreuung'],
  ['v2-beratung', '50% 35%', 'Pflegefachkraft berät eine Seniorin am Küchentisch', 'Wir wissen gar nicht, was uns zusteht.', 'Das klären wir gemeinsam. Wir helfen beim Ausfüllen der Anträge und sprechen mit Kostenträgern und Behörden.', 'Ich weiß es noch nicht']
]
const klingeln = [
  ['Büro und Beratung', 'AURA Pflegedienst', firma.tel, firma.telHref],
  ['Pflegemanagement', 'Yasamin Mehrabi', '0151 15328004', 'tel:+4915115328004'],
  ['Psychiatrische Pflege', 'Maxim Janiszewski', '0151 15343724', 'tel:+4915115343724']
]
const stimme = n => `<blockquote>${stimmen[n][0]}</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p>`

const kopf = `<header class="kopf"><div class="r kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  ${t.anrufen('kopf-tel')}
  <a class="knopf kopf-knopf" href="#anfrage">Beratung anfragen</a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
</div></header>`

const fuss = `<div class="r"><div class="f-raster">
  <div><img src="${R}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy"><p>Pflege, Begleitung und Beratung in Hannover.</p></div>
  <nav aria-label="Leistungen"><h2>Leistungen</h2><ul>${L.map(l => `<li><a href="${R}${l.slug}/">${l.name}</a></li>`).join('')}</ul></nav>
  <nav aria-label="AURA"><h2>AURA</h2><ul>${menue.slice(1).map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></nav>
  <div><h2>Kontakt</h2><ul><li><a href="${firma.telHref}">${firma.tel}</a></li><li><a href="mailto:${firma.mail}">${firma.mail}</a></li><li><a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a></li><li>${firma.zeiten}</li></ul></div>
</div><div class="f-recht"><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches">${recht.map(([h, n]) => `<a href="https://aura-pflegedienst.com/${h}/">${n}</a>`).join('')}</nav></div></div>`

export const v12 = () => t.seite(`
<section class="fassade wand" id="oben"><div class="r">
  <div class="fassade-kopf">
    <h1>Hinter jedem Fenster ein eigenes Leben.</h1>
    <div><p class="gross">AURA ist Ihr ambulanter Pflegedienst in Hannover. Wir pflegen und begleiten Menschen dort, wo sie zu Hause sind.</p>
      <p class="knoepfe"><a class="knopf" href="#anfrage">Beratung anfragen</a>${t.anrufen('tel')}</p></div>
  </div>
  <ul class="fensterreihe" id="leistungen" aria-label="Unsere Leistungen">
    ${fenster.map(([b, alt, pos, l], x) => `<li class="fenster"${x ? '' : ' data-start'}>
      <button type="button" aria-expanded="${!x}" aria-controls="fe${x}"><span class="loch"><span class="zimmer">${bild(R, b, alt, pos, x ? '' : 'fetchpriority="high"')}</span>${fluegel}<i class="bank"></i></span><span class="schild">${l.name}</span></button>
      <div class="wort" id="fe${x}"${x ? ' hidden' : ''}><p>${l.kurz}</p><a href="${R}${l.slug}/">Mehr erfahren<span class="nv"> über ${name(l)}</span></a></div></li>`).join('')}
  </ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <div class="ueber-oben"><h2 id="u-t" class="satz">Mit über 17 Jahren Erfahrung und mehr als 55 Mitarbeitenden sind wir für über 110 Menschen da.</h2>
    ${bild(R, 'spaziergang', 'Pflegerin hält die Hand eines älteren Herrn, beide lächeln', '55% 30%', 'loading="lazy" width="1440" height="960"')}</div>
  <ul class="gruende">${t.gruende.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="lagen" aria-labelledby="l-t"><div class="r lagen-raster">
  <div><h2 id="l-t">Was ist gerade los bei Ihnen?</h2>
    <div class="klapp">${lagen.map(([, , , a, b, w, s], x) => `<details name="lage"${x ? '' : ' open'}><summary>${a}<i></i></summary><div><p>${b}</p><p class="wege"><a href="#anfrage" data-thema="${w}">Beratung anfragen</a>${s ? `<a href="${R}${s}/">Mehr zur Leistung</a>` : ''}</p></div></details>`).join('')}</div></div>
  <div class="lagen-bild">${lagen.map(([b, p, alt], x) => bild(R, b, alt, p, `loading="lazy"${x ? '' : ' class="an"'}`)).join('')}</div>
</div></section>

<section class="abend wand" id="psyche" aria-labelledby="p-t"><div class="r abend-raster">
  <div class="fenster gross-fenster" data-abend><span class="loch"><span class="zimmer">${bild(R, 'v2-gespraech', 'Zwei Frauen im Gespräch bei warmem Lampenlicht', '50% 40%', 'loading="lazy"')}</span>${fluegel}<i class="bank"></i></span></div>
  <div><h2 id="p-t">Neu bei AURA: ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="striche">${t.psychePunkte.map(p => `<li>${p}</li>`).join('')}</ul>
    <p class="knoepfe"><a class="knopf knopf-licht" href="#anfrage" data-thema="${name(L[3])}">Gespräch vereinbaren</a><a class="tel" href="${R}${L[3].slug}/">Mehr über das Angebot</a></p></div>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <h2 id="a-t">So kommen wir zu Ihnen</h2>
  <ol>${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="klingel wand" id="team" aria-labelledby="t-t"><div class="r klingel-raster">
  <div><h2 id="t-t">Klingeln Sie einfach durch.</h2><p class="gross">Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, wer für Sie da ist.</p>
    <div class="tafel"><i class="sprech" aria-hidden="true"></i>
      <ul>${klingeln.map(([a, b, c, h]) => `<li><a href="${h}"><span class="namen"><b>${b}</b>${a}</span><span class="nummer">${c}</span><i class="taste">${icon.telefon}</i></a></li>`).join('')}</ul>
      <p>${firma.zeiten}<br>${firma.strasse}, ${firma.ort}</p></div>
    <p class="notfall"><span>Bei Lebensgefahr wählen Sie bitte sofort den Notruf <a href="tel:112">112</a>.</span></p></div>
  <ul class="leute">${team.map(([b, n, f, p]) => `<li><span class="loch"><span class="zimmer">${bild(R, b, `Porträt von ${n}`, p, 'loading="lazy"')}</span><i class="bank"></i></span><h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <h2 id="s-t">Was andere über uns sagen</h2>
  <div class="stimmen-raster"><figure class="haupt">${stimme(0)}</figure><ul>${[2, 3, 5].map(n => `<li>${stimme(n)}</li>`).join('')}</ul></div>
  <p class="google">Ausgewählt aus 33 Google-Bewertungen. ${t.google}</p>
</div></section>

${anfrageBereich('Erzählen Sie uns, was Sie brauchen', 'Fünf kurze Schritte. Danach meldet sich unser Team persönlich bei Ihnen.')}

<section class="fragen" id="fragen" aria-labelledby="f-t"><div class="r fragen-raster">
  <h2 id="f-t">Gut zu wissen</h2>
  <div class="klapp">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><div><p>${b}</p></div></details>`).join('')}</div>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r karriere-raster">
  <div><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2>
    <ul class="striche">${t.jobPunkte.map(p => `<li>${p}</li>`).join('')}</ul>
    <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><span class="los">Bewerben</span></a></li>`).join('')}</ul></div>
  <figure>${bild(R, 'zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '40% 50%', 'loading="lazy" width="1440" height="960"')}<figcaption>${stimme(4)}</figcaption></figure>
</div></section>`, { kopf, fuss })
