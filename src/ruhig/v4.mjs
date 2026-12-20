// Entwurf 4: Einstieg 2 von aura-pflegedienst.com/startseite-2/ mit Auswahlkarte und Siegeln, darunter eine passende Seite
import * as t from './teile.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, team, stimmen } = t

const kopfsache = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21v-3.200H7.500A2 2 0 0 1 5.500 15.800V13.500L3.800 12.500l1.900-3.200A7 7 0 1 1 16.500 15.500V21"/><path d="M12.500 13s-2.800-1.600-2.800-3.600a1.500 1.500 0 0 1 2.800-.8 1.500 1.500 0 0 1 2.800.8c0 2-2.800 3.600-2.800 3.600Z"/></g></svg>`
const siegel = (id, rund, gross, klein, unten, farbe) => `<svg class="siegel" viewBox="0 0 200 200" role="img" aria-label="${[gross, klein, unten, rund].filter(Boolean).join(' ')}">
  <defs><path id="s-${id}" d="M22 108A79 79 0 1 1 178 108"/><clipPath id="c-${id}"><circle cx="100" cy="100" r="67"/></clipPath></defs>
  <circle cx="100" cy="100" r="98" fill="#e4ebf1"/><circle cx="100" cy="100" r="67" fill="#fff"/><rect x="30" y="126" width="140" height="45" fill="${farbe}" clip-path="url(#c-${id})"/>
  <text class="s-rund"><textPath href="#s-${id}" startOffset="50%" text-anchor="middle">${rund}</textPath></text>
  <text class="s-gross" x="100" y="${klein ? 100 : 108}" text-anchor="middle">${gross}</text>${klein ? `<text class="s-klein" x="100" y="118" text-anchor="middle">${klein}</text>` : ''}
  <text class="s-unten" x="100" y="148" text-anchor="middle" fill="${farbe === '#98be25' ? '#0b2c45' : '#fff'}">${unten}</text></svg>`

const L = t.leistungen
const reiter = [
  [z.haus, 'Ambulante Tourenpflege', 'Pflege zu Hause, pünktlich und verlässlich', L[0].kurz, ['Grundpflege', 'Behandlungspflege', 'Hilfe im Haushalt'], 'v2-beratung', 'Pflegerin berät eine Seniorin am Küchentisch', '50% 35%'],
  [z.schule, 'Kita- und Schulbegleitung', 'Eine feste Person an der Seite Ihres Kindes', L[1].kurz, L[1].punkte, 'v2-schule', 'Begleiterin hilft einem Jungen beim Schreiben', '55% 30%'],
  [z.puls, 'Intensivpflege zu Hause', 'Bis zu 24 Stunden am Tag, eins zu eins', L[2].kurz, L[2].punkte, 'v2-intensiv', 'Pfleger hält die Hand eines Patienten, der zu Hause im Pflegebett liegt', '50% 35%'],
  [kopfsache, 'Ambulante psychiatrische Pflege', 'Neu bei AURA: Hilfe in Ihrem Tempo', L[3].kurz, L[3].punkte, 'gespraech', L[3].alt, '15% 50%']
]
const wahl = [[z.haus, 'Ambulante Pflege', 0], [z.schule, 'Kita- & Schul&shy;begleitung', 1], [kopfsache, 'Psychiatrische Pflege', 3]]
const schilder = [icon.rat, z.brett, z.papier, icon.herz]

// Kontaktspalte im Fuß mit Symbolen
const fussKontakt = fussVoll.replace(/<h2>Kontakt<\/h2><ul>.*?<\/ul>/s, `<h2>Kontakt</h2><ul class="fuss-kontakt">
    <li>${icon.telefon}<a href="${firma.telHref}">${firma.tel}</a></li>
    <li>${icon.mail}<a href="mailto:${firma.mail}">${firma.mail}</a></li>
    <li>${icon.ort}<a href="${firma.karte}" rel="noopener">${firma.strasse}<br>${firma.ort}</a></li>
    <li>${icon.uhr}<span>${firma.zeiten}</span></li></ul>`)

export const v4 = () => t.seite(`
<section class="held" id="oben">
  ${bild(R, 'spaziergang', 'Pflegerin hält die Hand eines älteren Herrn, beide lächeln', '50% 22%', 'class="held-foto" fetchpriority="high"')}
  <div class="r held-raster">
    <div class="held-text">
      <p class="willkommen">Willkommen bei der AURA GmbH</p>
      <h1>Ambulante Pflege &amp; Schulbegleitung in Hannover. <span>Menschlich. Fachkundig. Nah.</span></h1>
      <p class="gross">Sie suchen verlässliche Unterstützung im Alltag oder für Ihr Kind in der Schule? Wir bieten individuelle ambulante Pflege und professionelle medizinische Schulbegleitung, direkt vor Ort in Ihrer Region.</p>
      <ul class="held-punkte">${['Ambulante Pflege zu Hause', 'Medizinische Kita- &amp; Schulbegleitung', 'Neu: Ambulante psychiatrische Pflege'].map(p => `<li><i>${t.haken}</i>${p}</li>`).join('')}</ul>
      <div class="held-belege">
        <p class="zufrieden"><b>110+</b>Zufriedene Klienten ${t.sterne.replace('<p', '<span').replace('</p>', '</span>')}</p>
        <div class="siegel-reihe">${siegel(1, 'AMBULANTE PSYCH. PFLEGE', 'NEU', '', 'Bei AURA', '#c9510c')}${siegel(2, 'ZUFRIEDENE KLIENTEN', '110+', 'KLIENT:INNEN', 'Hannover', '#98be25')}${siegel(3, 'ERFAHRUNG IN DER PFLEGE', '17+', 'JAHRE', 'Erfahrung', '#1b6090')}</div>
      </div>
    </div>
    <div class="waehler">
      <h2>Welche Unterstützung suchen Sie?</h2>
      <div class="waehler-karten">${wahl.map(([i, n, k], x) => `<button type="button" aria-pressed="${!x}" data-reiter="${k}"><i>${i}</i>${n}</button>`).join('')}</div>
      <a class="knopf" href="#anfrage">Termin vereinbaren${z.pfeil}</a>
      <p>AURA GmbH – Für Sie da. Menschlich. Fachkundig. Nah.</p>
    </div>
  </div>
</section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="kopf-paar"><h2 id="l-t">So unterstützen wir Sie</h2><p class="gross">Vier Schwerpunkte, ein Team. Wählen Sie ein Angebot und sehen Sie, was dazugehört.</p></div>
  <div class="reiter">
    <div class="reiter-liste" role="tablist" aria-label="Leistungen" aria-orientation="vertical">${reiter.map(([i, n, k], x) => `<button type="button" role="tab" id="rt-${x}" aria-controls="rp-${x}" aria-selected="${!x}"${x ? ' tabindex="-1"' : ''}><i>${i}</i><span><b>${n}</b><small>${k}</small></span></button>`).join('')}</div>
    <div class="reiter-buehne">${reiter.map(([, n, , text, punkte, img, alt, pos], x) => `<article role="tabpanel" id="rp-${x}" aria-labelledby="rt-${x}" tabindex="0">${bild(R, img, alt, pos, 'loading="lazy"')}<div><h3>${n}</h3><p>${text}</p><ul>${punkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul><a class="knopf" href="#anfrage" data-thema="${n}">Termin vereinbaren${z.pfeil}</a></div></article>`).join('')}</div>
  </div>
  <ul class="weitere">${t.weitere.map(([a, b], x) => `<li><i>${[icon.herz, icon.kind, icon.rat][x]}</i><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r">
  <div class="kopf-paar"><h2 id="u-t">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht</h2><p class="gross">Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen. Unser Ziel ist, dass Sie sich sicher und geborgen fühlen.</p></div>
  <div class="ueber-foto">${bild(R, 'vorlesen', 'Pflegerin liest einer lächelnden Seniorin auf dem Sofa vor', '50% 36%', 'loading="lazy"')}<p>„Aura bietet mir die beste Betreuung, fürsorglich und professionell.“</p></div>
  <ul class="gruende">${t.gruende.map(([a, b], x) => `<li><i>${[icon.herz, z.schild, z.papier, icon.person][x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
  <ul class="farbzahlen" aria-label="AURA in Zahlen">${t.zahlen.map(([n, w, f]) => `<li class="z-${f}"><b>${n}+</b><span>${w}</span></li>`).join('')}</ul>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <div class="kopf-paar"><h2 id="a-t">Ihr Weg zu einem festen Team</h2><p class="gross">Vier Stationen, und wir fahren vor. Das Erstgespräch ist unverbindlich.</p></div>
  <ol class="weg">${t.schritte.map(([a, b], x) => `<li><div><i>${schilder[x]}</i><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ol>
</div><div class="fahrbahn" aria-hidden="true"><div class="r"><span class="auto"><img src="${R}assets/img/auto.webp" alt="" width="1100" height="429" loading="lazy"><img class="rad rad-h" src="${R}assets/img/rad-hinten.webp" alt=""><img class="rad rad-v" src="${R}assets/img/rad-vorn.webp" alt=""></span></div></div></section>

<section class="psyche" aria-labelledby="p-t"><div class="psyche-foto">${bild(R, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch im Wohnzimmer', '50% 40%', 'loading="lazy"')}</div>
  <div class="psyche-text"><em class="neu">Neu in unserem Angebot</em><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
</section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r menschen-raster">
  <div><h2 id="t-t">Wer hinter AURA steht</h2><p class="gross">Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p><p class="knoepfe"><a class="knopf knopf-rand" href="#anfrage">Kennenlernen${z.pfeil}</a></p></div>
  <ul class="kapseln">${team.map(([n, name, f, p]) => `<li>${t.halt(bild(R, n, `Porträt von ${name}`, p, 'loading="lazy"'))}<div><h3>${name}</h3><p>${f}</p></div></li>`).join('')}</ul>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="stimmen-kopf"><div><h2 id="s-t">Das sagen Klienten und Mitarbeitende</h2><p class="gross">Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team. ${t.google}</p></div>
    <div class="pfeile"><button type="button" data-schub="-1" aria-label="Vorherige Stimmen">${z.pfeil}</button><button type="button" data-schub="1" aria-label="Nächste Stimmen">${z.pfeil}</button></div></div>
  <ul class="band" tabindex="0" aria-label="Stimmen, seitlich blättern">${stimmen.map(s => `<li${s[2] ? ' class="b-team"' : ''}>${s[2] ? '<p class="aus-team">Aus unserem Team</p>' : t.sterne}<blockquote>${s[0]}</blockquote><p class="quelle">${t.quelle(s)}</p></li>`).join('')}</ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r">
  <div class="karriere-raster"><div><h2 id="k-t">Werden Sie Teil der AURA-Familie</h2><p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p><ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
  <div class="karriere-foto">${bild(R, 'v2-schulflur', 'Schulbegleiter und Schülerin im Rollstuhl lachen im Schulflur', '50% 40%', 'loading="lazy"')}</div></div>
  <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><b>${a}</b><span>${b}</span><span class="bewerben">Jetzt bewerben${z.pfeil}</span></a></li>`).join('')}</ul>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r">
  <h2 id="f-t">Häufige Fragen</h2>
  <div class="fragen-raster">${[fragen.slice(0, 3), fragen.slice(3)].map((s, y) => `<div>${s.map(([a, b], x) => `<details name="fragen"${x || y ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}${y ? `<p class="frage-tel">Noch etwas unklar? <a href="${firma.telHref}">${firma.tel}</a></p>` : ''}</div>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kontakt-raster">
  <div><h2 id="c-t">Sie brauchen Unterstützung? Wir sind für Sie da.</h2><p class="gross">Am schnellsten geht es am Telefon.</p>${t.daten()}</div>
  <div class="formkarte" id="anfrage"><h3>Termin vereinbaren</h3>${t.formular()}</div>
</div>${t.stadt()}</section>`, { kopf: kopf.replace('>Beratung anfragen<', `>Termin vereinbaren${z.pfeil}<`), fuss: fussKontakt })
