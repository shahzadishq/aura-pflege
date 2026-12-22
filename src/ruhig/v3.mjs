// Entwurf 3: ruhig, aber reich. Ebenen, Foto-Kacheln, Anfrage-Planer, farbige Treppe, Stimmen-Mosaik, Fragen
import * as t from './teile.mjs'
const { R, bild, firma, icon, stimmen, halt, team } = t

const i = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`
export const z = {
  haus: i('<path d="M3.500 11 12 4l8.500 7"/><path d="M5.500 9.500V20h13V9.500"/><path d="M12 17.200s-3-1.800-3-3.900a1.600 1.600 0 0 1 3-.8 1.600 1.600 0 0 1 3 .8c0 2.100-3 3.900-3 3.900Z"/>'),
  schule: i('<path d="m2.500 9.500 9.500-4.500 9.500 4.500L12 14Z"/><path d="M6.500 11.700V16c1.500 1.600 3.300 2.400 5.500 2.400s4-.8 5.500-2.400v-4.300M21.500 9.500v5"/>'),
  puls: i('<path d="M2.500 12.500H7l2.300-6 4.200 12 2.500-6h5.500"/>'),
  kopf: i('<path d="M9 21v-3.200H7.500A2 2 0 0 1 5.500 15.800V13.500L3.800 12.500l1.900-3.200A7 7 0 1 1 16.500 15.500V21"/><path d="M12.500 13s-2.800-1.600-2.800-3.600a1.500 1.500 0 0 1 2.800-.8 1.500 1.500 0 0 1 2.800.8c0 2-2.800 3.600-2.800 3.600Z"/>'),
  medaille: i('<circle cx="12" cy="9" r="5.500"/><path d="m8.500 13.500-1.300 7L12 18l4.800 2.500-1.300-7"/>'),
  kalender: i('<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4"/>'),
  brett: i('<rect x="5" y="4.500" width="14" height="16.500" rx="2.500"/><path d="M9 4.500V3h6v1.500M8.800 13l2.200 2.200 4.200-4.600"/>'),
  papier: i('<path d="M6 3.500h8l4.500 4.500v12.500H6Z"/><path d="M14 3.500V8h4.500M9 12.500h6M9 16h6"/>'),
  pfeil: i('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  schild: i('<path d="M12 3 4.500 6v5.500c0 4.600 3 7.900 7.500 9.500 4.500-1.600 7.500-4.900 7.500-9.500V6Z"/><path d="m8.800 12 2.300 2.300 4.200-4.600"/>')
}
const zahl = [[icon.familie, 'blau'], [icon.herz, 'orange'], [z.kalender, 'gruen'], [z.medaille, 'tinte']]
const L = t.leistungen
const kacheln = [
  ['k-a', 'v2-zuhause', 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', '60% 30%', L[0], ['Grundpflege', 'Behandlungspflege', 'Haushalt'], 'Ambulante Tourenpflege'],
  ['k-b', 'schule', L[1].alt, '50% 30%', L[1], ['Kita', 'Schule'], 'Kita- und Schulbegleitung'],
  ['k-c', 'intensiv', L[2].alt, '50% 42%', L[2], ['1 zu 1', 'Beatmung'], 'Intensivpflege zu Hause'],
  ['k-d', 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch im Wohnzimmer', '50% 30%', L[3], ['Krisenrufbereitschaft', 'Tagesstruktur'], 'Ambulante psychiatrische Pflege']
]
const klein = [[icon.herz, 'blatt'], [z.schule, 'blau'], [icon.rat, 'orange']]
const stufen = [icon.rat, z.brett, z.papier, icon.herz]
const pille = (typ, feld, w, an, extra = '') => `<label class="pille"><input type="${typ}" name="${feld}" value="${w}"${an ? ' checked' : ''}${extra}><span>${w}</span></label>`
export const fragen = [
  ['Ist das Erstgespräch verbindlich?', 'Nein, es verpflichtet Sie zu nichts. Sie müssen dafür auch nichts vorbereiten.'],
  ['Wo findet das Erstgespräch statt?', 'Am Telefon, bei Ihnen zu Hause oder noch im Krankenhaus oder in der Reha. Wie es für Sie am einfachsten ist.'],
  ['Helfen Sie bei Anträgen?', 'Ja. Wir helfen Ihnen, Pflegeleistungen zu beantragen, und sprechen mit Kostenträgern und Behörden.'],
  ['Die Entlassung aus der Klinik steht bevor. Was nun?', 'Rufen Sie uns möglichst früh an. Wir klären gemeinsam, welche Versorgung zu Hause gebraucht wird, und organisieren den Übergang.'],
  ['Was passiert, wenn sich der Bedarf ändert?', 'Dann passen wir den Pflegeplan an.']
]
export const jobs = [['Pflegefachkraft (m/w/d)', 'Außerklinische Intensivpflege'], ['Pädagogische Pflegekraft (m/w/d)', 'Schul- und Kitabegleitung'], ['Quereinstieg (m/w/d)', 'Schul- und Kitabegleitung']]
const zitat = (n, k) => `<li class="${k}">${stimmen[n][2] ? '<p class="aus-team">Aus unserem Team</p>' : t.sterne}<blockquote>${stimmen[n][0]}</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p></li>`
const menue = [['#leistungen', 'Leistungen'], ['#ueber', 'Über uns'], ['#ablauf', 'Ablauf'], ['#team', 'Team'], ['#karriere', 'Karriere'], ['#kontakt', 'Kontakt']]
const links = liste => liste.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')

export const kopf = `<div class="dienst"><div class="r"><span>${icon.uhr}${firma.zeiten}</span><a href="mailto:${firma.mail}">${icon.mail}${firma.mail}</a><a href="${firma.karte}" rel="noopener">${icon.ort}${firma.strasse}, ${firma.ort}</a></div></div>
<header class="kopf"><div class="r kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="kopf-tel" href="${firma.telHref}">${icon.telefon}<span>${firma.tel}</span></a>
  <a class="knopf kopf-knopf" href="#anfrage">Beratung anfragen</a>
</div></header>`

export const fussVoll = `<div class="r fuss-raster"><div><img src="${R}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy"><p>Pflege, Begleitung und Beratung in Hannover.</p></div>
  <nav aria-label="Leistungen"><h2>Leistungen</h2><ul>${links([...kacheln.map(k => ['#leistungen', k[6]]), ...t.weitere.map(w => ['#leistungen', w[0]])])}</ul></nav>
  <nav aria-label="AURA"><h2>AURA</h2><ul>${links(menue.slice(1))}</ul></nav>
  <div><h2>Kontakt</h2><ul class="fuss-kontakt">
    <li>${icon.telefon}<a href="${firma.telHref}">${firma.tel}</a></li>
    <li>${icon.mail}<a href="mailto:${firma.mail}">${firma.mail}</a></li>
    <li>${icon.ort}<a href="${firma.karte}" rel="noopener">${firma.strasse}<br>${firma.ort}</a></li>
    <li>${icon.uhr}<span>${firma.zeiten}</span></li></ul></div></div>
  <div class="r recht"><p>© 2026 AURA Pflegedienst GmbH</p><nav aria-label="Rechtliches"><a href="https://aura-pflegedienst.com/impressum/">Impressum</a><a href="https://aura-pflegedienst.com/datenschutz/">Datenschutz</a><a href="https://aura-pflegedienst.com/barrierefreiheit/">Barrierefreiheit</a></nav></div>`

export const v3 = () => t.seite(`
<section class="held" id="oben">
  <svg class="held-blatt" viewBox="0 0 600 600" aria-hidden="true"><path d="M20 590C-20 250 190 20 590 10 600 380 400 600 20 590Z"/></svg>
  <div class="r held-raster">
    <div class="held-text">
      <h1>Gut umsorgt, im eigenen Zuhause</h1>
      <p class="gross">Ob Pflege im Alter, Intensivpflege, Begleitung in der Schule oder Hilfe bei psychischer Erkrankung: AURA kommt zu Ihnen, in Hannover und der Region.</p>
      <p class="knoepfe"><a class="knopf" href="#anfrage">Beratung anfragen</a>${t.anrufen('knopf knopf-weiss')}</p>
      <div class="held-team"><span aria-hidden="true">${team.map(([n, , , p]) => bild(R, n, '', p)).join('')}</span><p><b>Über 55 Menschen</b> pflegen und begleiten bei AURA</p></div>
    </div>
    <div class="szene">
      <i class="szene-blatt"></i>
      <div class="szene-foto"><img src="${R}assets/img/strasse-mittag.webp" alt="" width="1536" height="864" fetchpriority="high"></div>
      <img class="szene-paar" src="${R}assets/img/paar.webp" alt="Pflegerin und Senior im Rollstuhl lächeln in die Kamera" width="1224" height="1371" fetchpriority="high">
      <a class="schwebe schwebe-a" href="#psyche">${z.kopf}<p><b>Neu bei AURA</b>Ambulante psychiatrische Pflege</p></a>
      <div class="schwebe schwebe-b">${t.sterne}<p>„Man fühlt sich sehr gut aufgehoben.“</p><small>SeGi KiDi, Google-Bewertung</small></div>
    </div>
  </div>
</section>

<section class="zahlen-band" aria-label="AURA in Zahlen"><div class="r"><ul class="zahlen">${t.zahlen.map(([n, w], k) => `<li class="f-${zahl[k][1]}"><i>${zahl[k][0]}</i><div><b>${n}+</b><span>${w}</span></div></li>`).join('')}</ul></div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="kopf-paar"><h2 id="l-t">Hilfe, die zu Ihrem Leben passt</h2><p class="gross">Sieben Angebote aus einer Hand. Wählen Sie, was Sie interessiert, und wir melden uns bei Ihnen.</p></div>
  <ul class="mosaik">
    ${kacheln.map(([k, img, alt, pos, l, p, n], x) => `<li class="kachel ${k}">${bild(R, img, alt, pos, 'loading="lazy"')}${x === 3 ? '<em class="neu">Neu bei AURA</em>' : ''}<div><h3><a href="#anfrage" data-thema="${n}">${n}</a></h3><p>${l.kurz}</p><ul>${p.map(q => `<li>${q}</li>`).join('')}</ul></div><span class="rund">${z.pfeil}</span></li>`).join('')}
    ${t.weitere.map(([a, b], x) => `<li class="kachel klein g-${klein[x][1]}"><i>${klein[x][0]}</i><h3><a href="#anfrage" data-thema="${a}">${a}</a></h3><p>${b}</p></li>`).join('')}
  </ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r ueber-raster">
  <div class="collage">
    ${bild(R, 'spaziergang', 'Pflegerin hält die Hand eines älteren Herrn, beide lächeln', '50% 30%', 'class="c-gross" loading="lazy"')}
    ${bild(R, 'vertrauen', 'Pflegerin umarmt einen älteren Herrn, beide lächeln in die Kamera', '50% 30%', 'class="c-klein" loading="lazy"')}
    <p class="c-zitat">„Aura bietet mir die beste Betreuung, fürsorglich und professionell.“</p>
  </div>
  <div><h2 id="u-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
    <p class="gross">Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen.</p>
    <ul class="gruende">${t.gruende.map(([a, b], x) => `<li><i>${[icon.herz, z.schild, z.papier, icon.person][x]}</i><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ul></div>
</div></section>

<section class="anfrage" id="anfrage" aria-labelledby="n-t"><div class="r">
  <div class="kopf-paar"><h2 id="n-t">Ihre Anfrage, in einer Minute zusammengestellt</h2><p class="gross">Tippen Sie an, was passt. Ihre Auswahl ist die Grundlage für unser erstes Gespräch.</p></div>
  <form class="planer" data-planer data-mailto="${firma.mail}"${firma.formular ? ` data-ziel="${firma.formular}"` : ''} action="mailto:${firma.mail}" method="post" enctype="text/plain" novalidate>
    <div class="planer-wahl">
      <fieldset><legend>Für wen suchen Sie Unterstützung?</legend><div>${['Für mich', 'Für meine Eltern', 'Für mein Kind', 'Für jemand anderen'].map((w, x) => pille('radio', 'Für wen', w, !x)).join('')}</div></fieldset>
      <fieldset><legend>Wobei dürfen wir helfen? <span>Mehreres ist möglich</span></legend><div>${['Ambulante Tourenpflege', 'Kita- und Schulbegleitung', 'Intensivpflege zu Hause', 'Ambulante psychiatrische Pflege', ...t.weitere.map(w => w[0]), 'Ich weiß es noch nicht'].map((w, x) => pille('checkbox', 'Anliegen', w, !x)).join('')}</div></fieldset>
      <fieldset><legend>Wann soll es losgehen?</legend><div>${['So bald wie möglich', 'In den nächsten Wochen', 'Ich informiere mich erst'].map((w, x) => pille('radio', 'Beginn', w, !x)).join('')}</div></fieldset>
      <fieldset><legend>Wo sprechen wir zuerst miteinander?</legend><div>${['Am Telefon', 'Bei mir zu Hause', 'In der Klinik oder Reha'].map((w, x) => pille('radio', 'Erstgespräch', w, !x)).join('')}</div></fieldset>
    </div>
    <div class="zettel">
      <img src="${R}assets/img/favicon.svg" alt="">
      <h3>Ihre Auswahl</h3>
      <dl aria-live="polite">${['Für wen', 'Anliegen', 'Beginn', 'Erstgespräch'].map(w => `<div><dt>${w === 'Anliegen' ? 'Wobei' : w}</dt><dd data-zeile="${w}"></dd></div>`).join('')}</dl>
      <div class="feld"><label for="f-name">Ihr Name</label><input id="f-name" name="Name" autocomplete="name" required></div>
      <div class="feld"><label for="f-tel">Telefon für den Rückruf</label><input id="f-tel" name="Telefon" type="tel" autocomplete="tel" required></div>
      <label class="falle" aria-hidden="true">Bitte leer lassen<input name="_honey" tabindex="-1" autocomplete="off"></label>
      <button class="knopf" type="submit">${firma.formular ? 'Anfrage senden' : 'E-Mail vorbereiten'}</button>
      <p class="hinweis" data-status role="status">${firma.formular ? '' : 'Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. '}Vertrauliche Gesundheitsangaben besprechen Sie bitte lieber am Telefon.</p>
    </div>
  </form>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r ablauf-raster">
  <div class="ablauf-kopf"><h2 id="a-t">In vier Stufen zu Ihrem festen Team</h2><p class="gross">Das Erstgespräch ist unverbindlich.</p></div>
  <ol class="treppe">${t.schritte.map(([a, b], x) => `<li><i>${stufen[x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="psyche" id="psyche" aria-labelledby="p-t"><div class="r"><div class="psyche-feld">
  <div class="psyche-text"><em class="neu">Neu in unserem Angebot</em><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul class="hakenliste">${t.psychePunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul></div>
  <div class="psyche-foto">${bild(R, 'gespraech', 'Zwei Frauen im ruhigen Gespräch in einem hellen Raum', '22% 50%', 'loading="lazy"')}${t.maxim}</div>
</div></div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopf-paar"><h2 id="t-t">Das sind die Menschen hinter AURA</h2><p class="gross">Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben.</p></div>
  <ul class="team">${team.map(([n, name, f, p]) => `<li>${halt(bild(R, n, `Porträt von ${name}`, p, 'loading="lazy"'))}<h3>${name}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="kopf-paar"><h2 id="s-t">Das sagen Klienten und Mitarbeitende</h2><p class="gross">Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team.</p></div>
  <ul class="wand">
    ${zitat(0, 'w-gross')}
    <li class="w-foto">${bild(R, 'vorlesen', 'Pflegerin liest einer lächelnden Seniorin auf dem Sofa vor', '30% 40%', 'loading="lazy"')}</li>
    ${zitat(2, '')}${zitat(3, '')}${zitat(4, 'w-team')}
    <li class="w-google"><b>33</b><span>Bewertungen bei Google</span><a href="${firma.karte}" rel="noopener">Alle ansehen</a></li>
  </ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r karriere-raster">
  <div class="karriere-foto">${bild(R, 'zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '30% 50%', 'loading="lazy"')}</div>
  <div><h2 id="k-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2>
    <ul class="hakenliste">${t.jobPunkte.map(p => `<li>${t.haken}${p}</li>`).join('')}</ul>
    <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><span class="bewerben">Bewerben${z.pfeil}</span></a></li>`).join('')}</ul></div>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r fragen-raster">
  <div><h2 id="f-t">Gut zu wissen</h2><p class="gross">Ihre Frage ist nicht dabei? Rufen Sie uns an, ${firma.zeiten}.</p><p class="knoepfe">${t.anrufen('knopf')}</p></div>
  <div class="akkordeon">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kontakt-raster">
  <div><h2 id="c-t">Wir sind ganz in Ihrer Nähe</h2><p class="gross">Am schnellsten geht es am Telefon.</p><a class="riesen" href="${firma.telHref}">${firma.tel}</a></div>
  <ul class="wege"><li><i>${icon.uhr}</i><span>Bürozeiten</span><b>${firma.zeiten}</b></li><li><i>${icon.mail}</i><span>E-Mail</span><a href="mailto:${firma.mail}">${firma.mail}</a></li><li><i>${icon.ort}</i><span>Büro</span><a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a></li><li><i>${icon.notruf}</i><span>Bei Lebensgefahr</span><a href="tel:112">Notruf 112</a></li></ul>
</div>${t.stadt()}</section>`, {
  kopf,
  fuss: fussVoll
})
