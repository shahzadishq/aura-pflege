// Entwurf 15: „Gut umsorgt“. Leitform ist das Blatt aus dem Logo: zwei große und zwei enge Ecken.
// Kopf mit Infoleiste, Einstieg mit Farbfläche über dem Foto, Terminleiste, Collage, Leistungskarten,
// Schritte mit Rufkarte, Stimmen über Namen wählbar. Ohne Bibliotheken.
import * as t from './teile.mjs'
import { anfrageBereich } from './anfrage.mjs'
import { fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen, team, name } = t
const L = t.leistungen
const menue = [['#ueber', 'Über uns'], ['#leistungen', 'Leistungen'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere']]
const recht = [['impressum', 'Impressum'], ['datenschutz', 'Datenschutz'], ['barrierefreiheit', 'Barrierefreiheit']]
const lazy = 'loading="lazy"'
const wen = ['Für mich selbst', 'Für einen Angehörigen', 'Für mein Kind', 'Für jemand anderen']
const zitate = [0, 2, 3, 5, 6]
const zeichen = [icon.herz, icon.kind, icon.person, icon.rat]
const blatt = (cls = '') => `<svg class="ranke ${cls}" viewBox="0 0 100 100" aria-hidden="true"><path d="M4 96C0 44 36 4 96 4 98 62 62 100 4 96Z"/><path d="M4 96C30 66 52 44 74 26M32 66 30 46M46 53 68 52M50 49 50 32"/></svg>`
const wahl = (id, text, werte) => `<div><label for="${id}">${text}</label><select id="${id}">${werte.map(w => `<option>${w}</option>`).join('')}</select></div>`

const kopf = `<div class="leiste"><div class="r"><p>${icon.ort}${firma.strasse}, ${firma.ort}</p><p>${icon.uhr}${firma.zeiten}</p><p class="l-mail">${icon.mail}<a href="mailto:${firma.mail}">${firma.mail}</a></p><a class="l-tel" href="${firma.telHref}">${icon.telefon}${firma.tel}</a></div></div>
<header class="kopf"><div class="r kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="knopf orange kopf-taste" href="#anfrage">Beratung anfragen</a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
</div></header>`

const kontakt = [
  [icon.telefon, 'Telefon', `<a href="${firma.telHref}">${firma.tel}</a>`],
  [icon.mail, 'E-Mail', `<a href="mailto:${firma.mail}">${firma.mail}</a>`],
  [icon.ort, 'Büro', `<a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a>`],
  [icon.uhr, 'Bürozeiten', `<span>${firma.zeiten}</span>`]
]
const fuss = `${blatt('f-r1')}${blatt('f-r2')}<div class="r">
  <div class="f-oben"><div><img src="${R}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" ${lazy}><p>Pflege, Begleitung und Beratung für Menschen in Hannover.</p><a class="knopf orange" href="#anfrage">Beratung anfragen</a></div>
    <ul class="f-kontakt">${kontakt.map(([i, n, w]) => `<li><i>${i}</i><div><small>${n}</small>${w}</div></li>`).join('')}</ul></div>
  <div class="f-unten"><nav aria-label="Leistungen">${L.map(l => `<a href="${R}${l.slug}/">${l.name}</a>`).join('')}</nav>
    <div class="f-recht"><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches">${recht.map(([h, n]) => `<a href="https://aura-pflegedienst.com/${h}/">${n}</a>`).join('')}</nav></div></div>
</div>`

export const v15 = () => t.seite(`
<section class="held" id="oben">
  ${bild(R, 'zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '30% 30%', 'fetchpriority="high" class="held-bild"')}
  <div class="held-feld">${blatt()}<div><h1>Gut umsorgt im eigenen Zuhause</h1>
    <p>Wir pflegen und begleiten Menschen in Hannover. Dort, wo sie sich am wohlsten fühlen.</p>
    <div class="knoepfe"><a class="knopf weiss" href="#leistungen">Leistungen ansehen</a><a class="held-tel" href="${firma.telHref}">${icon.telefon}${firma.tel}</a></div></div></div>
</section>
<div class="r termin-platz"><form class="termin" action="#anfrage" data-termin aria-labelledby="tm-t">
  <div class="termin-text"><h2 id="tm-t">Erstgespräch vereinbaren</h2><p>Unverbindlich und ohne Vorbereitung.</p></div>
  <div class="termin-felder">${wahl('tm-wen', 'Für wen?', wen)}${wahl('tm-was', 'Worum geht es?', [...L.map(name), ...t.weitere.map(w => w[0]), 'Ich weiß es noch nicht'])}<button class="knopf blau" type="submit">Weiter zur Anfrage</button></div>
</form></div>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r ueber-raster">
  <div class="collage">
    <span class="blattform gross-bild" data-blatt>${bild(R, 'vorlesen', 'Pflegerin liest einer lächelnden Seniorin vor', '34% 40%', lazy)}</span>
    <span class="blattform klein-bild" data-blatt>${bild(R, 'vertrauen', 'Pflegerin legt einem lächelnden Senior die Hand auf die Schulter', '55% 30%', lazy)}</span>
    <p class="marke-jahre"><b>17+</b>Jahre Erfahrung</p>
  </div>
  <div class="ueber-text"><h2 id="u-t">Pflege, die sich nach Ihnen richtet</h2>
    <p class="gross">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Dafür sind wir jeden Tag in Hannover unterwegs.</p>
    <ul class="gruende-liste">${[[icon.herz, 0], [icon.familie, 3]].map(([i, n]) => `<li><i>${i}</i><div><h3>${t.gruende[n][0]}</h3><p>${t.gruende[n][1]}</p></div></li>`).join('')}</ul>
    <dl class="werte"><div><dt>Mitarbeitende</dt><dd>55+</dd></div><div><dt>Klientinnen und Klienten</dt><dd>110+</dd></div></dl></div>
</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t">${blatt('l-r1')}${blatt('l-r2')}<div class="r">
  <div class="mitte"><h2 id="l-t">Womit können wir Ihnen helfen?</h2><p class="gross">Vier Schwerpunkte, ein Team. Gemeinsam finden wir heraus, was Sie brauchen.</p></div>
  <ul class="karten">${L.map((l, n) => `<li class="farbe-${n}"><div class="karte-bild">${bild(R, l.img, l.alt, l.pos, lazy)}</div><i class="schild">${zeichen[n]}</i>
    <h3><a href="${R}${l.slug}/">${l.name}</a></h3><p>${l.kurz}</p>${l.neu ? '<em>Neu</em>' : ''}<span class="weiter" aria-hidden="true">Mehr erfahren</span></li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p><a href="#anfrage" data-thema="${a}">Beratung anfragen<span class="nv"> zu ${a}</span></a></li>`).join('')}</ul>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r ablauf-raster">
  <div class="ablauf-bild"><span class="blattform" data-blatt>${bild(R, 'v2-beratung', 'Pflegefachkraft berät eine Seniorin am Küchentisch', '40% 35%', lazy)}</span>
    <a class="ruf" href="${firma.telHref}"><i>${icon.telefon}</i><span>Rufen Sie uns an</span><b>${firma.tel}</b></a></div>
  <div><h2 id="a-t">In vier Schritten zu Ihrem festen Team</h2>
    <ol class="schritte">${t.schritte.map(([a, b], n) => `<li><b aria-hidden="true">${n + 1}</b><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ol></div>
</div></section>

<section class="psyche" id="psyche" aria-labelledby="p-t">
  ${bild(R, 'v2-gespraech', 'Zwei Frauen im Gespräch bei warmem Lampenlicht', '60% 40%', `${lazy} class="psyche-bild"`)}
  <div class="psyche-feld">${blatt()}<div><h2 id="p-t">Neu bei AURA: ambulante psychiatrische Pflege</h2>
    <p>Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
    <p class="knoepfe"><a class="knopf blau" href="#anfrage" data-thema="Ambulante psychiatrische Pflege">Gespräch vereinbaren</a><a href="${R}ambulante-psychiatrische-pflege/">Mehr über das Angebot</a></p>${t.maxim}</div></div>
</section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <h2 id="s-t">Das sagen Klienten und Angehörige</h2>
  <svg class="gaense" viewBox="0 0 120 56" aria-hidden="true"><path d="M2 54C0 24 20 2 54 2 55 35 35 57 2 54Z"/><path d="M66 54C64 24 84 2 118 2 119 35 99 57 66 54Z"/></svg>
  <ul class="zitate">${zitate.map((n, x) => `<li id="zitat-${x}"><blockquote>${stimmen[n][0]}</blockquote>${t.sterne}<p class="quelle">${t.quelle(stimmen[n])}</p></li>`).join('')}</ul>
  <div class="namen" hidden role="group" aria-label="Stimme auswählen">${zitate.map((n, x) => `<button type="button" aria-controls="zitat-${x}" aria-pressed="${!x}"><i aria-hidden="true">${stimmen[n][1][0]}</i>${stimmen[n][1]}</button>`).join('')}</div>
  <p class="google">Auswahl aus 33 Google-Bewertungen. ${t.google}</p>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopf-paar"><h2 id="t-t">Die Menschen hinter AURA</h2><p>Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p></div>
  <ul class="leute">${team.map(([b, n, f, p]) => `<li><span class="blattform" data-blatt>${bild(R, b, `Porträt von ${n}`, p, lazy)}</span><h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

${anfrageBereich('Erzählen Sie uns, was Sie brauchen', 'Fünf kurze Schritte. Danach meldet sich unser Team persönlich bei Ihnen.')}

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r">
  <div class="karriere-oben"><div><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2><ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
    <span class="blattform" data-blatt>${bild(R, 'spaziergang', 'Pflegerin hält die Hand eines älteren Herrn, beide lächeln', '55% 30%', lazy)}</span></div>
  <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><i>${icon.tasche}</i><b>${a}</b><span>${b}</span><u>Jetzt bewerben</u></a></li>`).join('')}</ul>
</div></section>

<section class="fragen" id="fragen" aria-labelledby="f-t"><div class="r fragen-raster">
  <div class="frage-karte">${blatt()}<h2 id="f-t">Häufige Fragen</h2><p>Ihre Frage ist nicht dabei? Rufen Sie uns gern an.</p>${t.anrufen('knopf weiss')}<small>${firma.zeiten}</small></div>
  <div class="klapp">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>`, { kopf, fuss })
