// Entwurf 11: Einstieg nach dem Vorbild „Meditics“ (dunkler Kopfbereich, freigestellte Person vor einem großen Pluszeichen),
// übrige Seite nach dem Aufbau von „Carer“ (Über uns mit zwei Bildern, Leistungskarten, Bild-Text-Hälften, Stimmen-Slider,
// versetzte Bildergalerie, Zahlenband, Team-Karten, schräges Aktionsband, Fragen neben Bild, Fuß mit Kopfzeile).
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { z, fragen, jobs } from './v3.mjs'
import { kopfsache } from './v4.mjs'
const { R, bild, icon, firma, stimmen, team } = t
const L = t.leistungen
const pfeil = z.pfeil
const schraeg = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const menue = [['#ueber', 'Über uns'], ['#leistungen', 'Leistungen'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere'], ['#kontakt', 'Kontakt']]
const titel = (ober, text, id = '') => `<p class="ober">${ober}</p><h2${id ? ` id="${id}"` : ''} class="zeichen">${text}</h2>`

const karten = [
  ['v2-zuhause', 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', '55% 30%', z.haus, 'Ambulante Tourenpflege', L[0].kurz],
  ['schule', L[1].alt, '50% 35%', z.schule, 'Kita- und Schulbegleitung', L[1].kurz],
  ['v2-intensiv', 'Pfleger hält die Hand eines Patienten im Pflegebett', '50% 35%', z.puls, 'Intensivpflege zu Hause', L[2].kurz],
  ['gespraech', L[3].alt, '10% 50%', kopfsache, 'Ambulante psychiatrische Pflege', L[3].kurz]
]
const galerie = [
  ['v2-beratung', 'Pflegefachkraft berät eine Seniorin am Küchentisch', '50% 30%'],
  ['zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '30% 50%'],
  ['hausaufgaben', 'Begleiterin hilft einem Jungen bei den Hausaufgaben', '50% 40%'],
  ['spaziergang', 'Pflegerin und älterer Herr lachen sich in einer hellen Wohnung an', '55% 30%']
]
const initialen = n => n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase()

const kopf = `<div class="infoleiste"><div class="r il-zeile">
  <p class="il-blau"><span>${icon.telefon}Telefon: <a href="${firma.telHref}">${firma.tel}</a></span><span>${icon.uhr}Bürozeiten: ${firma.zeiten.replace('Mo.–Fr.: ', 'Mo.–Fr. ')}</span></p>
  <a class="il-mail" href="mailto:${firma.mail}">${icon.mail}${firma.mail}</a>
</div></div>
<header class="kopf"><div class="r"><div class="kopf-karte">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="kopf-rund" href="${firma.telHref}" aria-label="Anrufen: ${firma.tel}">${icon.telefon}</a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue"><i></i><i></i><i></i><span class="nv">Menü</span></button>
  <a class="knopf knopf-gruen kopf-knopf" href="#anfrage">Termin vereinbaren</a>
</div></div></header>`

const fuss = `<div class="r">
  <div class="f-oben">
    <p><small>E-Mail schreiben</small><a href="mailto:${firma.mail}">${firma.mail}</a></p>
    <img src="${R}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy">
    <p class="rechts"><small>Jetzt anrufen</small><a href="${firma.telHref}">${firma.tel}</a></p>
  </div>
  <div class="f-raster">
    <div><h2>Über AURA</h2><p>Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Begleitung in Kita und Schule in Hannover. Seit 17 Jahren.</p></div>
    <nav aria-label="Seiten"><h2>Entdecken</h2><ul>${menue.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></nav>
    <div><h2>Kontakt</h2><p><a href="${firma.karte}" rel="noopener">${firma.strasse}<br>${firma.ort}</a></p><p class="f-zeit">${firma.zeiten}</p></div>
    <div><h2>Leistungen</h2><ul>${karten.map(k => `<li><a href="#leistungen">${k[4]}</a></li>`).join('')}</ul></div>
  </div>
</div>
<div class="f-unten"><div class="r"><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches"><a href="https://aura-pflegedienst.com/impressum/">Impressum</a><a href="https://aura-pflegedienst.com/datenschutz/">Datenschutz</a><a href="https://aura-pflegedienst.com/barrierefreiheit/">Barrierefreiheit</a></nav></div></div>
<a class="nach-oben" href="#oben" aria-label="Nach oben">${pfeil}</a>`

const seite = () => t.seite(`
<section class="held" id="oben"><div class="r held-raster">
  <div class="held-text">
    <p class="etikett">${icon.herz}Ambulanter Pflegedienst in Hannover</p>
    <h1>Pflege mit Herz, direkt bei Ihnen zu Hause</h1>
    <p class="gross">Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Begleitung in Kita und Schule. Menschlich, fachkundig und ganz in Ihrer Nähe.</p>
    <p class="knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren${schraeg}</a><a class="knopf knopf-linie" href="${firma.telHref}">${firma.tel}${schraeg}</a></p>
  </div>
  <div class="held-bild" aria-hidden="true">
    <svg class="ekg" viewBox="0 0 800 200" preserveAspectRatio="none"><path d="M0 120h300l20-30 18 60 26-140 26 200 22-120 16 30h372"/></svg>
    <span class="kreuz k3"></span><span class="kreuz k2"></span><span class="kreuz k1"></span>
    <span class="plus-klein"></span>
    <img src="${R}assets/img/v11-held.webp" alt="" width="900" height="1008" fetchpriority="high">
    <i class="punkte"></i>
  </div>
  <figure class="zitatkarte"><blockquote>„${stimmen[2][0].replace(' Effizient, lösungsorientiert, schnell und ehrliche Hilfe. DANKE', '')}“</blockquote><figcaption>${stimmen[2][1]}, Google-Bewertung</figcaption></figure>
</div>
<ul class="seitenleiste"><li><a href="${firma.telHref}" aria-label="Anrufen">${icon.telefon}</a></li><li><a href="mailto:${firma.mail}" aria-label="E-Mail schreiben">${icon.mail}</a></li><li><a href="${firma.karte}" rel="noopener" aria-label="Route zum Büro">${icon.ort}</a></li></ul>
</section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r ueber-raster">
  <div class="u-bilder">
    <i class="balken"></i>
    <span class="u-gross">${bild(R, 'v2-spaziergang', 'Pflegerin und Senior im Rollstuhl lachen im Park', '40% 35%', 'loading="lazy"')}</span>
    <span class="u-klein">${bild(R, 'v2-beratung', 'Pflegefachkraft berät eine Seniorin am Küchentisch', '50% 30%', 'loading="lazy"')}</span>
    <p class="u-abzeichen">${bild(R, 'vorlesen', '', '30% 40%', 'loading="lazy"')}<span><b>55+</b>Mitarbeitende</span></p>
  </div>
  <div>${titel('Über AURA', 'Ihre Lebensqualität steht im Mittelpunkt', 'u-t')}
    <p class="text">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen, dort, wo das Leben vertraut ist.</p>
    <div class="u-punkte">
      <ul>${t.gruende.slice(0, 2).map(([a, b], x) => `<li><i>${[icon.person, z.schild][x]}</i><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul>
      <a class="u-box" href="#anfrage"><b>Unverbindliches Erst&shy;gespräch</b><span>Termin${pfeil}</span></a>
    </div>
    <a class="knopf" href="#leistungen">Unsere Leistungen</a>
  </div>
</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="mitte">${titel('Was wir für Sie tun', 'Pflege und Begleitung, auf die Sie sich verlassen können', 'l-t')}</div>
  <ul class="l-karten">${karten.map(([img, alt, pos, ic, n, k], x) => `<li${x === 3 ? ' id="psyche"' : ''}><div class="lk-bild">${bild(R, img, alt, pos, 'loading="lazy"')}<i class="lk-ico">${ic}</i>${x === 3 ? '<em>Neu</em>' : ''}</div>
    <h3>${n}</h3><p>${k}</p><a class="mehr-link" href="#anfrage" data-thema="${n}">Termin anfragen${pfeil}</a></li>`).join('')}</ul>
  <p class="l-leiste"><span>Außerdem: ${t.weitere.map(w => w[0]).join(', ')}.</span> <a href="#anfrage">Jetzt anfragen</a><a class="knopf" href="#anfrage">Beratung anfragen</a></p>
</div></section>

<section class="psychiatrie" id="psychiatrie" aria-labelledby="p-t"><div class="hp-raster">
  <div class="hp-text">${titel('Neu bei AURA', 'Ambulante psychiatrische Pflege', 'p-t')}
    <p class="text">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei Ihnen zu Hause in der Region Hannover.</p>
    <p class="hp-motto"><i>${kopfsache}</i><b>Sie bestimmen<br>Richtung und Tempo.</b></p>
    <ul class="pfeilliste">${t.psychePunkte.map(p => `<li>${pfeil}${p}</li>`).join('')}</ul>${t.maxim}</div>
  <div class="hp-bild">${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', '50% 40%', 'loading="lazy"')}</div>
</div></section>

<section class="stimmen" id="stimmen" aria-labelledby="s-t"><div class="r st-raster">
  <div class="st-links">${titel('Stimmen', 'Was Menschen über AURA sagen', 's-t')}
    <p class="st-vertrauen"><i>${icon.familie}</i><span>5,0 von 5 Sternen aus<br><b>33 Google-Bewertungen</b></span></p>
    <p class="st-knoepfe"><button type="button" class="rund z-zurueck" data-schritt="-1" aria-label="Vorherige Bewertungen">${pfeil}</button><button type="button" class="rund" data-schritt="1" aria-label="Nächste Bewertungen">${pfeil}</button></p></div>
  <ul class="st-band" tabindex="0" aria-label="Bewertungen">${stimmen.map(([s, n, rolle]) => `<li><div class="st-kopf"><span class="st-av">${initialen(n)}</span><div><h3>${n}</h3><p>${rolle ? rolle + ' bei AURA' : 'Google-Bewertung'}</p></div>${rolle ? '' : t.sterne.replace('<p', '<span').replace('</p>', '</span>')}</div><blockquote>„${s}“</blockquote></li>`).join('')}</ul>
</div></section>

<section class="galerie" id="ablauf" aria-labelledby="a-t"><div class="r g-kopf">
  <div>${titel('So geht es los', 'In vier Schritten zu Ihrem festen Team', 'a-t')}</div><p class="text">Das Erstgespräch ist unverbindlich. Sie müssen dafür nichts vorbereiten. Am Telefon, bei Ihnen zu Hause oder noch in der Klinik.</p>
</div>
  <ol class="g-bilder">${t.schritte.map(([a, b], x) => `<li>${bild(R, galerie[x][0], galerie[x][1], galerie[x][2], 'loading="lazy"')}<div class="g-text"><span>0${x + 1}</span><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ol>
</section>

<section class="band" aria-labelledby="b-t"><div class="r band-raster">
  <h2 id="b-t" class="zeichen hell">Über 110 Klient:innen in Hannover vertrauen AURA</h2>
  <a class="knopf" href="#anfrage">Jetzt anfragen</a>
  <ul class="band-zahlen">${t.zahlen.map(([n, w], x) => `<li><i>${[icon.familie, icon.herz, z.kalender, z.medaille][x]}</i><b>${n}+</b><span>${w}</span></li>`).join('')}</ul>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="mitte">${titel('Unser Team', 'Die Menschen hinter AURA', 't-t')}</div>
  <ul class="t-karten">${team.map(([i, n, f, p]) => `<li><div class="tk-bild">${bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"')}<a class="tk-plus" href="#anfrage" aria-label="Kontakt zu ${n} aufnehmen">+</a></div><div class="tk-text"><h3>${n}</h3><p>${f}</p></div></li>`).join('')}</ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t">
  <div class="k-band"><div class="r k-band-raster"><h2 id="k-t" class="zeichen hell">Sie pflegen gern? Dann pflegen Sie mit uns.</h2><a class="knopf knopf-weiss" href="mailto:${firma.mail}?subject=Bewerbung">Jetzt bewerben</a></div>
    <div class="k-foto">${bild(R, 'v2-schulflur', '', '55% 35%', 'loading="lazy"')}</div></div>
  <div class="r k-unten"><ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
    <ul class="k-jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span class="kj-datum">Offene Stelle</span><h3>${a}</h3><p>${b}</p><span class="mehr-link">Bewerben${pfeil}</span></a></li>`).join('')}</ul></div>
</section>

<section class="fragen" id="kontakt" aria-labelledby="f-t"><div class="fr-raster">
  <div class="fr-bild">${bild(R, 'v2-zuhause', '', '55% 30%', 'loading="lazy"')}
    <div class="fr-karte"><h2 class="fr-k-titel">Lernen wir uns kennen</h2>${t.daten()}<a class="knopf" href="#anfrage">Anfrage starten</a></div></div>
  <div class="fr-text">${titel('Fragen und Antworten', 'Häufige Fragen', 'f-t')}
    <div class="fr-liste">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div></div>
</div></section>

${anfrageBereich()}`, { kopf, fuss })

export const v11 = () => seite().replace('<link rel="stylesheet" href="style.css">', '<script>document.documentElement.classList.add("js")</script>\n<link rel="preload" href="../assets/fonts/dm-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="style.css">')
