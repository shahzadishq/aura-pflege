// Entwurf 5: Einstieg 3 von aura-pflegedienst.com/startseite-2/. Der Bogen und die gestrichelte Linie ziehen sich durch die Seite
import * as t from './teile.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
import { siegel, kopfsache } from './v4.mjs'
const { R, bild, icon, firma, stimmen } = t

const L = t.leistungen
const fenster = [
  [z.haus, 'Ambulante Tourenpflege', L[0].kurz, 'v2-zuhause', 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', '62% 50%'],
  [z.schule, 'Kita- und Schulbegleitung', L[1].kurz, 'schule', L[1].alt, '55% 50%'],
  [z.puls, 'Intensivpflege zu Hause', L[2].kurz, 'v2-intensiv', 'Pfleger hält die Hand eines Patienten, der zu Hause im Pflegebett liegt', '70% 50%'],
  [kopfsache, 'Ambulante psychiatrische Pflege', L[3].kurz, 'gespraech', L[3].alt, '14% 50%']
]
const stationen = [icon.rat, z.brett, z.papier, icon.herz]

export const v5 = () => t.seite(`
<section class="held" id="oben"><div class="r held-raster">
  <div class="held-text">
    <p class="willkommen">Willkommen bei der AURA GmbH</p>
    <h1>Ambulante Pflege &amp; <span>Schulbegleitung</span> mit Herz.</h1>
    <p class="gross">Mit Herz, Fachwissen und Engagement sind wir für Menschen da, die Hilfe brauchen – zu Hause, im Alltag und in der Schule.</p>
    <p class="leitsatz">Für Sie da. Menschlich. Fachkundig. Nah.</p>
    <p class="knoepfe"><a class="knopf knopf-blatt" href="#anfrage">Termin vereinbaren${z.pfeil}</a><a class="knopf knopf-linie" href="#psyche">Neu: Psychiatrische Pflege</a></p>
    <div class="zufrieden"><b>110+</b><div>Zufriedene Klienten${t.sterne}</div></div>
  </div>
  <div class="held-bogen">${bild(R, 'intensiv', L[2].alt, '50% 45%', 'fetchpriority="high"')}
    <div class="siegel-reihe">${siegel(1, 'AMBULANTE PSYCH. PFLEGE', 'NEU', '', 'Bei AURA', '#c9510c')}${siegel(2, 'ZUFRIEDENE KLIENTEN', '110+', 'KLIENT:INNEN', 'Hannover', '#98be25')}${siegel(3, 'ERFAHRUNG IN DER PFLEGE', '17+', 'JAHRE', 'Erfahrung', '#1b6090')}</div></div>
</div></section>

<section class="zahlen-band" aria-label="AURA in Zahlen"><div class="r">${t.zahlenListe()}</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="mitte"><h2 id="l-t">Entdecken Sie Ihre individuelle Pflegelösung</h2><p class="gross">Ob Eltern, Kind oder Sie selbst: Wir finden die Unterstützung, die passt.</p></div>
  <ul class="fenster">${fenster.map(([i, n, k, img, alt, pos], x) => `<li><div class="fenster-bild">${bild(R, img, alt, pos, 'loading="lazy"')}<i>${i}</i>${x === 3 ? '<em class="neu">Neu</em>' : ''}</div><h3>${n}</h3><p>${k}</p><a href="#anfrage" data-thema="${n}">Termin vereinbaren${z.pfeil}</a></li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b], x) => `<li><i>${[icon.herz, icon.kind, icon.rat][x]}</i><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r ueber-raster">
  <div><h2 id="u-t">Pflege mit Würde und Wertschätzung</h2>
    <p class="gross">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen, damit Sie sich sicher und geborgen fühlen.</p>
    <ul class="punkte">${t.gruende.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></div>
  <div class="boegen">${bild(R, 'v2-spaziergang', 'Pflegerin und Senior im Rollstuhl lachen zusammen im Park', '50% 40%', 'loading="lazy"')}${bild(R, 'vertrauen', 'Pflegerin umarmt einen älteren Herrn, beide lächeln in die Kamera', '46% 30%', 'loading="lazy"')}
    <p class="ueber-zitat">„Aura bietet mir die beste Betreuung, fürsorglich und professionell.“</p></div>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <div class="mitte"><h2 id="a-t">Schritt für Schritt zu Ihrem festen Team</h2><p class="gross">Das Erstgespräch ist unverbindlich. Sie müssen dafür nichts vorbereiten.</p></div>
  <div class="pfad-feld"><svg viewBox="0 0 1200 192" preserveAspectRatio="none" aria-hidden="true"><path d="M150 56C275 56 325 136 450 136S625 56 750 56S925 136 1050 136"/></svg>
  <ol class="pfad">${t.schritte.map(([a, b], x) => `<li><i>${stationen[x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div>
</div></section>

<section class="psyche" id="psyche" aria-labelledby="p-t"><div class="r psyche-feld">
  <div class="psyche-links"><em class="neu">Neu in unserem Angebot</em><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <p class="knoepfe"><a class="knopf" href="#anfrage" data-thema="Ambulante psychiatrische Pflege">Termin vereinbaren${z.pfeil}</a></p></div>
  <div class="psyche-bogen">${bild(R, 'v2-gespraech', 'Seniorin mit einer Tasse in der Hand im vertrauten Gespräch', '17% 50%', 'loading="lazy"')}</div>
  <div class="psyche-rechts"><ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>${t.maxim}</div>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="mitte"><h2 id="t-t">Das sind die Menschen hinter AURA</h2><p class="gross">Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p></div>
  ${t.teamListe()}
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r stimmen-raster">
  <div><h2 id="s-t">Post von Klienten und Kollegen</h2><p class="gross">Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team. ${t.google}</p>
    <div class="blaettern"><button type="button" class="pfeil-zurueck" data-post="-1" aria-label="Vorherige Karte">${z.pfeil}</button><button type="button" class="knopf" data-post="1">Nächste Karte${z.pfeil}</button><span data-nr aria-live="polite"></span></div></div>
  <ul class="stapel">${stimmen.map(s => `<li><div>${s[2] ? '<p class="aus-team">Aus unserem Team</p>' : t.sterne}<blockquote>${s[0]}</blockquote></div><div class="adresse"><img src="${R}assets/img/favicon.svg" alt=""><p class="quelle">${t.quelle(s)}</p></div></li>`).join('')}</ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r karriere-raster">
  <div class="karriere-foto">${bild(R, 'hausaufgaben', 'Begleiterin hilft einem Schüler bei den Hausaufgaben', '52% 50%', 'loading="lazy"')}</div>
  <div><h2 id="k-t">Kommen Sie zu uns und werden Sie Teil der AURA-Familie</h2>
    <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
    <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><span class="bewerben">Bewerben${z.pfeil}</span></a></li>`).join('')}</ul></div>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r">
  <div class="mitte"><h2 id="f-t">Fragen, die uns oft gestellt werden</h2></div>
  <div class="fragen-liste">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kontakt-raster">
  <div class="formkarte" id="anfrage"><h3>Termin vereinbaren</h3>${t.formular()}</div>
  <div><h2 id="c-t">Lernen wir uns kennen</h2><p class="gross">Am schnellsten geht es am Telefon.</p>${t.daten()}</div>
</div>${t.stadt()}</section>`, { kopf: kopf.replace('>Beratung anfragen<', `>Termin vereinbaren${z.pfeil}<`), fuss: fussVoll })
