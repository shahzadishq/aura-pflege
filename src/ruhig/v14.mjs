// Entwurf 14: „Daheim umsorgt“. Hell und warm. Leitmotiv ist die Aura: eine Sonnenscheibe hinter den Menschen,
// die in Bildern, Zahlen, Ablauf und Fuß wiederkehrt.
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team, name } = t
const L = t.leistungen
const lazy = 'loading="lazy"'
const menue = [['#hilfe', 'Hilfe finden'], ['#leistungen', 'Leistungen'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere']]
const recht = [['impressum', 'Impressum'], ['datenschutz', 'Datenschutz'], ['barrierefreiheit', 'Barrierefreiheit']]

// Bild, Ausschnitt, Bildbeschreibung, Lage, Antwort, Vorauswahl im Formular, Unterseite
const lagen = [
  ['v2-zuhause', '62% 30%', 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', 'Meine Eltern schaffen den Alltag nicht mehr allein', 'Unsere Tourenpflege kommt ins Haus: für Grundpflege, Behandlungspflege und Hilfe im Haushalt. Pünktlich und verlässlich.', name(L[0]), L[0].slug],
  ['v2-intensiv', '40% 40%', 'Pfleger hält die Hand eines Patienten im Pflegebett', 'Jemand braucht rund um die Uhr eine Fachkraft', 'In der Intensivpflege ist eine Fachkraft für einen Menschen da, bis zu 24 Stunden am Tag. Wir begleiten auch den Übergang aus der Klinik.', name(L[2]), L[2].slug],
  ['v2-schule', '45% 40%', 'Begleiterin hilft einem Jungen beim Schreiben', 'Mein Kind braucht jemanden in Kita oder Schule', 'Eine feste Person begleitet Ihr Kind im Unterricht, in der Pause und in der Gruppe. Auch bei chronischer Erkrankung oder Behinderung.', name(L[1]), L[1].slug],
  ['v2-spaziergang', '50% 35%', 'Pflegerin und Senior im Rollstuhl im Park', 'Meine Mutter ist viel allein', 'Unsere Seniorenbetreuung bringt Gesellschaft und begleitet durch einen aktiven, selbstbestimmten Alltag.', 'Seniorenbetreuung'],
  ['v2-beratung', '35% 35%', 'Pflegefachkraft berät eine Seniorin am Küchentisch', 'Wir wissen gar nicht, was uns zusteht', 'Das klären wir gemeinsam. Wir helfen beim Ausfüllen der Anträge und sprechen mit Kostenträgern und Behörden.', 'Ich weiß es noch nicht']
]
const karten = [
  ['zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '32% 40%', L[0]],
  ['v2-schulflur', 'Begleiter und Schülerin im Rollstuhl unterhalten sich im Schulflur', '62% 40%', L[1]],
  ['intensiv', L[2].alt, '50% 30%', L[2]],
  ['gespraech', L[3].alt, '14% 50%', L[3]]
]
const plus = '<i class="plus" aria-hidden="true"></i>'
const farben = ['z-aprikose', 'z-himmel', 'z-blatt']

const kopf = `<header class="kopf"><div class="kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  ${t.anrufen('kopf-tel')}
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
</div></header>`

const kontakt = [
  [icon.telefon, 'Anrufen', `<a href="${firma.telHref}">${firma.tel}</a>`, firma.zeiten],
  [icon.mail, 'Schreiben', `<a href="mailto:${firma.mail}">${firma.mail}</a>`, 'Wir melden uns bei Ihnen'],
  [icon.ort, 'Vorbeikommen', `<a href="${firma.karte}" rel="noopener">${firma.strasse}</a>`, firma.ort]
]
// Heller Fuß mit gewölbter Oberkante: Kontaktkarten mit Symbolen, unten geht die Sonne hinter der Stadt auf
// Trenner: ein langer Schwung, auf dem zwei spitz auslaufende Bänder liegen, wie die Bögen im Logo.
// ort: oben/unten, farbe: Fläche dahinter, a/b: Bandfarben, dreh: gespiegelt
const schwung = (ort, farbe, a, b, dreh = '') => `<svg class="schwung s-${ort} ${dreh && 's-dreh'}" viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
<path fill="var(--${b})" d="M0 104C210 96 420 138 660 120 930 98 1130-10 1440 6V180H0Z"/><path fill="var(--${a})" d="M0 104C230 118 440 158 700 134 960 110 1170 12 1440 6V180H0Z"/><path fill="var(--${farbe})" d="M0 104C250 142 470 178 740 150 1000 123 1210 38 1440 6V181H0Z"/></svg>`
const fuss = `<div class="r">
  <h2 class="f-titel">Wir sind für Sie da.</h2>
  <ul class="f-karten">${kontakt.map(([i, n, w, z]) => `<li><i>${i}</i><h3>${n}</h3>${w}<p>${z}</p></li>`).join('')}</ul>
  <nav class="f-links" aria-label="Leistungen">${L.map(l => `<a href="${R}${l.slug}/">${l.name}</a>`).join('')}</nav>
</div>
<div class="f-stadt" aria-hidden="true"><i></i><img src="${R}assets/img/haus-stadt.webp" alt="" width="2233" height="329" ${lazy}></div>
<div class="f-recht"><div class="r"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst" width="755" height="282" ${lazy}><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches">${recht.map(([h, n]) => `<a href="https://aura-pflegedienst.com/${h}/">${n}</a>`).join('')}</nav></div></div>`

export const v14 = () => t.seite(`
<section class="held" id="oben">
  <div class="sonne" aria-hidden="true"><i></i><i></i><i></i></div>
  <h1><span>Daheim</span> <span>umsorgt.</span></h1>
  <img class="held-paar" src="${R}assets/img/paar.webp" alt="Pflegerin steht neben einem Senior im Rollstuhl, beide lächeln" width="1224" height="1371" fetchpriority="high">
  ${schwung('unten', 'weiss', 'himmel', 'blatt-hell')}
  <div class="held-links"><p>Ihr ambulanter Pflegedienst in Hannover. Wir pflegen und begleiten Menschen dort, wo sie zu Hause sind.</p><a class="knopf" href="#anfrage">Beratung anfragen</a></div>
  <a class="held-rechts" href="#psyche"><b>Neu bei AURA</b>Ambulante psychiatrische Pflege</a>
</section>

<section class="hilfe" id="hilfe" aria-labelledby="h-t"><div class="r">
  <h2 id="h-t">Was ist gerade los bei Ihnen?</h2>
  <div class="hilfe-raster">
    <div class="scheibe"><div class="scheibe-bild">${lagen.map(([b, p, alt], x) => bild(R, b, alt, p, `${lazy}${x ? '' : ' class="an"'}`)).join('')}</div></div>
    <div class="lagen">${lagen.map(([, , , a, b, w, s], x) => `<details name="lage"${x ? '' : ' open'}><summary>${a}${plus}</summary><div><p>${b}</p><p class="wege"><a class="knopf" href="#anfrage" data-thema="${w}">Beratung anfragen</a>${s ? `<a href="${R}${s}/">Mehr zur Leistung</a>` : ''}</p></div></details>`).join('')}</div>
  </div>
</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t">${schwung('oben', 'weiss', 'aprikose', 'blatt-hell')}${schwung('unten', 'weiss', 'aprikose', 'blatt-hell', 1)}<div class="r">
  <div class="mitte"><h2 id="l-t">Ein Team für alle Lebenslagen</h2></div>
  <ul class="faecher">${karten.map(([b, alt, pos, l], x) => `<li${x ? '' : ' class="auf"'}>${bild(R, b, alt, pos, lazy)}
    <button type="button" aria-expanded="${!x}" aria-controls="k${x}"><span>${l.name}</span>${plus}</button>
    <div class="faecher-text" id="k${x}"${x ? ' hidden' : ''}><p>${l.kurz}</p><a href="${R}${l.slug}/">Mehr erfahren<span class="nv"> über ${name(l)}</span></a></div></li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p><a href="#anfrage" data-thema="${a}">Beratung anfragen<span class="nv"> zu ${a}</span></a></li>`).join('')}</ul>
</div></section>

<section class="zahlen-kreise" aria-labelledby="z-t"><div class="r">
  <h2 id="z-t">Menschen, die für Menschen in Hannover da sind</h2>
  <ul class="kreise"><li class="z-himmel"><b>55+</b><span>Mitarbeitende</span></li><li class="z-aprikose"><b>110+</b><span>Klientinnen und Klienten</span></li><li class="z-blatt"><b>17+</b><span>Jahre Erfahrung</span></li></ul>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <div class="mitte"><h2 id="a-t">So kommen wir zu Ihnen</h2><p>Das Erstgespräch ist unverbindlich. Sie müssen nichts vorbereiten.</p></div>
  <div class="bogen"><svg viewBox="0 0 1200 260" aria-hidden="true"><path id="bahn" d="M150 236Q600 -100 1050 236"/><path class="gelaufen" pathLength="1" d="M150 236Q600 -100 1050 236"/><circle class="lauf" r="30" cx="150" cy="236"/></svg>
    <ol>${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div>
</div></section>

<section class="psyche" id="psyche" aria-labelledby="p-t">${schwung('oben', 'weiss', 'blatt-hell', 'himmel', 1)}${schwung('unten', 'weiss', 'blatt-hell', 'aprikose')}<div class="r psyche-feld">
  <div class="psyche-text"><h2 id="p-t">Neu bei AURA: ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul>${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
    <p class="wege"><a class="knopf" href="#anfrage" data-thema="${name(L[3])}">Gespräch vereinbaren</a><a href="${R}${L[3].slug}/">Mehr über das Angebot</a></p>${t.maxim}</div>
  <div class="psyche-bild">${bild(R, 'v2-gespraech', 'Zwei Frauen im Gespräch bei warmem Lampenlicht', '50% 40%', lazy)}</div>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r stimmen-raster">
  <div class="stimmen-kopf"><h2 id="s-t">Das sagen Klienten und Angehörige</h2><p class="google"><b>33</b><span>Bewertungen bei Google, fünf davon lesen Sie hier.</span>${t.google.replace('Alle Bewertungen bei Google', 'Alle Bewertungen lesen')}</p></div>
  ${[[[0, 'orange'], [5, 'hellblau']], [[2, 'blau'], [3, 'gruen'], [6, 'hellorange']]].map(spalte => `<ul>${spalte.map(([n, f]) => `<li><blockquote class="b-${f}">${stimmen[n][0]}</blockquote><div class="wer"><i aria-hidden="true">${stimmen[n][1][0]}</i><p class="quelle">${t.quelle(stimmen[n])}</p>${t.sterne}</div></li>`).join('')}</ul>`).join('\n  ')}
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="mitte"><h2 id="t-t">Die Menschen hinter AURA</h2><p>Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p></div>
  <ul>${team.map(([b, n, f, p]) => `<li><span class="kopfbild">${bild(R, b, `Porträt von ${n}`, p, lazy)}</span><h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

${anfrageBereich('Erzählen Sie uns, was Sie brauchen', 'Fünf kurze Schritte. Danach meldet sich unser Team persönlich bei Ihnen.').replace(/<section[^>]*>/, m => m + schwung('oben', 'weiss', 'aprikose', 'himmel') + schwung('unten', 'weiss', 'aprikose', 'himmel', 1))}

<section class="fragen" id="fragen" aria-labelledby="f-t"><div class="r">
  <div class="mitte"><h2 id="f-t">Häufige Fragen</h2></div>
  <dl>${fragen.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}<div class="frage-mehr"><dt>Ihre Frage ist nicht dabei?</dt><dd>${t.anrufen('knopf')}</dd></div></dl>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t">${schwung('oben', 'weiss', 'blatt-hell', 'aprikose', 1)}${schwung('unten', 'aprikose', 'weiss', 'blatt-hell')}<div class="r karriere-feld">
  <div><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2>
    <ul class="vorteile">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
  <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><span class="los">Bewerben</span></a></li>`).join('')}</ul>
</div></section>`, { kopf, fuss }).replace('<script src="main.js"', ['gsap', 'ScrollTrigger'].map(n => `<script src="${R}assets/lib/${n}.min.js" defer></script>`).join('\n') + '\n<script src="main.js"')
