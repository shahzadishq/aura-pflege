// Gemeinsame Bausteine der drei ruhigen Entwürfe (v3, v4, v5). Keine automatischen Animationen.
import { firma, icon, anrufen, bild, leistungen, halt } from '../parts.mjs'
import { stimmen, team, stern } from '../pages.mjs'
export { firma, icon, anrufen, bild, leistungen, halt, stimmen, team, stern }

export const R = '../'
export const haken = '<svg class="haken" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10.5 4 4 8-9"/></svg>'
export const blatt = '<svg class="blatt" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3c9-2 16 3 16 14C8 18 2 12 2 3Z"/></svg>'

export const zahlen = [[110, 'Klient:innen', 'blau'], [55, 'Mitarbeitende', 'orange'], [17, 'Jahre Erfahrung', 'gruen'], [5, 'Auszeichnungen', 'tinte']]
export const gruende = [
  ['Persönliche Betreuung', 'Gemeinsam mit Ihnen entwickeln wir ein Pflegekonzept, das zu Ihrem Leben passt.'],
  ['Professionelle Versorgung', 'Ein erfahrenes Team versorgt Sie zuverlässig und sorgfältig.'],
  ['Faire Preise', 'Fair kalkuliert und auf Ihr Budget abgestimmt, ohne Abstriche bei der Qualität.'],
  ['Qualifizierte Fachkräfte', 'Menschen mit Wissen, Erfahrung und Herz an Ihrer Seite.']
]
export const schritte = [
  ['Erstgespräch', 'Am Telefon, bei Ihnen zu Hause oder noch in der Klinik. Unverbindlich.'],
  ['Pflegeplan', 'Gemeinsam legen wir fest, wer wann kommt und worauf es Ihnen ankommt.'],
  ['Anträge und Kosten', 'Wir helfen beim Ausfüllen und sprechen mit Kostenträgern und Behörden.'],
  ['Feste Betreuung', 'Ihr Team übernimmt. Ändert sich Ihr Bedarf, passen wir den Plan an.']
]
export const weitere = [
  ['Seniorenbetreuung', 'Persönliche Begleitung für ein aktives und selbstbestimmtes Leben im Alter.'],
  ['Medizinische Schulbegleitung', 'Kinder und Jugendliche mit chronischer Erkrankung oder Behinderung kommen sicher durch den Schultag.'],
  ['Gesundheitsberatung', 'Fachkundiger Rat zu Vorbeugung, Gesundheit und Wohlbefinden.']
]
export const psychePunkte = ['Hilfe in akuten Krisen, mit Krisenrufbereitschaft', 'Schritt für Schritt zu einer Tagesstruktur, die trägt', 'Unterstützung beim Umgang mit Medikamenten', 'Begleitung zu Behandlung und Behörden']
export const jobPunkte = ['Fortbildungen zu 100 Prozent bezahlt', 'Eine feste Ansprechperson, vor und nach dem Dienst', 'Regelmäßige Teambesprechungen und Supervision', 'Faire Bezahlung']

export const name = l => l.name.replace('&shy;', '')
export const thema = l => `<a class="mehr" href="#nachricht" data-thema="${name(l)}">Beratung anfragen<span class="nv"> zu ${name(l)}</span></a>`
export const zahlenListe = () => `<ul class="zahlen">${zahlen.map(([n, t, f]) => `<li class="f-${f}"><b>${n}+</b><span>${t}</span></li>`).join('')}</ul>`
export const teamListe = () => `<ul class="team">${team.map(([i, n, f, p]) => `<li>${halt(bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"'))}<h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>`
export const sterne = `<p class="sterne" role="img" aria-label="5 von 5 Sternen">${stern.repeat(5)}</p>`
export const quelle = ([, n, rolle]) => `<b>${n}</b><span>${rolle ? rolle + ' bei AURA' : 'Google-Bewertung'}</span>`
export const google = `<a href="${firma.karte}" rel="noopener">Alle Bewertungen bei Google</a>`
export const bewerben = `<a class="knopf knopf-hell" href="mailto:${firma.mail}?subject=Bewerbung">Jetzt bewerben</a>`
export const maxim = `<p class="ansprech">${bild(R, 'janiszewski', '', '50% 20%', 'loading="lazy"')}<span><b>Maxim Janiszewski</b>Fachbereichsleitung Psychiatrie<a href="tel:+4915115343724">0151 15343724</a></span></p>`

export const daten = () => `<dl class="daten">
  <div>${icon.telefon}<dt>Telefon</dt><dd><a href="${firma.telHref}">${firma.tel}</a></dd></div>
  <div>${icon.uhr}<dt>Bürozeiten</dt><dd>${firma.zeiten}</dd></div>
  <div>${icon.mail}<dt>E-Mail</dt><dd><a href="mailto:${firma.mail}">${firma.mail}</a></dd></div>
  <div>${icon.ort}<dt>Büro</dt><dd><a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a></dd></div>
</dl>
<p class="notfall">${icon.notruf}<span>Bei Lebensgefahr wählen Sie bitte sofort den Notruf <a href="tel:112">112</a>.</span></p>`

export const formular = () => `<form class="formular" data-mailto="${firma.mail}"${firma.formular ? ` data-ziel="${firma.formular}"` : ''} action="mailto:${firma.mail}" method="post" enctype="text/plain" novalidate>
  <div class="paar-felder">
    <div class="feld"><label for="f-name">Ihr Name</label><input id="f-name" name="Name" autocomplete="name" required></div>
    <div class="feld"><label for="f-tel">Telefon</label><input id="f-tel" name="Telefon" type="tel" autocomplete="tel" required></div>
  </div>
  <div class="feld"><label for="f-thema">Worum geht es?</label><select id="f-thema" name="Anliegen">${[...leistungen.map(name), 'Bewerbung', 'Etwas anderes'].map(t => `<option>${t}</option>`).join('')}</select></div>
  <div class="feld"><label for="f-text">Ihre Nachricht (freiwillig)</label><textarea id="f-text" name="Nachricht" rows="4"></textarea></div>
  <label class="falle" aria-hidden="true">Bitte leer lassen<input name="_honey" tabindex="-1" autocomplete="off"></label>
  <button class="knopf" type="submit">${firma.formular ? 'Nachricht senden' : 'E-Mail vorbereiten'}</button>
  <p class="hinweis" data-status role="status">${firma.formular ? '' : 'Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. '}Vertrauliche Gesundheitsangaben besprechen Sie bitte lieber am Telefon.</p>
</form>`

export const stadt = () => `<div class="stadt" aria-hidden="true"><img class="stadt-bild" src="${R}assets/img/haus-stadt.webp" alt="" width="2233" height="329" loading="lazy"><i class="strasse"></i><span class="auto"><img src="${R}assets/img/auto.webp" alt="" width="1100" height="429" loading="lazy"><img class="rad rad-h" src="${R}assets/img/rad-hinten.webp" alt=""><img class="rad rad-v" src="${R}assets/img/rad-vorn.webp" alt=""></span></div>`

const menue = [['#leistungen', 'Leistungen'], ['#ueber', 'Über uns'], ['#team', 'Team'], ['#karriere', 'Karriere'], ['#nachricht', 'Kontakt']]
export const fuss = (logo = 'logo') => `<div class="r fuss-zeile"><img src="${R}assets/img/${logo}.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy">
  <nav aria-label="Fußzeile">${menue.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
  <nav aria-label="Rechtliches"><a href="https://aura-pflegedienst.com/impressum/">Impressum</a><a href="https://aura-pflegedienst.com/datenschutz/">Datenschutz</a><a href="https://aura-pflegedienst.com/barrierefreiheit/">Barrierefreiheit</a></nav>
  <p>© 2026 AURA Pflegedienst GmbH</p></div>`

export const seite = (inhalt, { kopf = '', fuss: f }) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ambulanter Pflegedienst Hannover | AURA Pflegedienst</title>
<meta name="description" content="Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Kita- und Schulbegleitung in Hannover. Persönliche Beratung unter ${firma.tel}.">
<meta name="robots" content="noindex">
<link rel="icon" href="${R}assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
${kopf || `<header class="kopf"><div class="r kopf-zeile">
  <a class="marke" href="#oben"><img src="${R}assets/img/logo.svg" alt="AURA Pflegedienst, zum Seitenanfang" width="755" height="282"></a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
  <nav id="menue" aria-label="Hauptmenü">${menue.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
  ${anrufen('knopf')}
</div></header>`}
<main id="inhalt">
${inhalt}
</main>
<footer class="fuss">${f}</footer>
<script src="main.js" defer></script>
</body>
</html>
`

// Geführte Anfrage in vier Schritten (v6, v7). Bedienung in trichter.js
export const siegelNeu = (cls) => `<a class="${cls}" href="#psyche"><img src="${R}assets/img/neu-siegel.webp" alt="Neu: Ambulante psychiatrische Pflege" width="360" height="360"></a>`
const kachel = (name, wert, sym = '') => `<label class="wahl"><input type="radio" name="${name}" value="${wert}" required><span>${sym}${wert}</span></label>`
export const trichter = () => `<form class="trichter" data-trichter data-mailto="${firma.mail}"${firma.formular ? ` data-ziel="${firma.formular}"` : ''} action="mailto:${firma.mail}" method="post" enctype="text/plain" novalidate>
  <div class="t-kopf"><p data-schritt aria-live="polite">Schritt 1 von 4</p><div class="t-balken" aria-hidden="true"><i></i></div></div>
  <fieldset class="t-schritt"><legend>Für wen suchen Sie Unterstützung?</legend><div class="wahlen">${[[icon.person, 'Für mich'], [icon.familie, 'Für meine Eltern'], [icon.kind, 'Für mein Kind'], [icon.herz, 'Für jemand anderen']].map(([i, w]) => kachel('Für wen', w, i)).join('')}</div></fieldset>
  <fieldset class="t-schritt" hidden><legend>Wobei dürfen wir helfen?</legend><div class="wahlen">${[...leistungen.map(name), ...weitere.map(w => w[0]), 'Ich weiß es noch nicht'].map(w => kachel('Anliegen', w)).join('')}</div></fieldset>
  <fieldset class="t-schritt" hidden><legend>Wann soll es losgehen?</legend><div class="wahlen">${['So bald wie möglich', 'In den nächsten Wochen', 'Ich informiere mich erst'].map(w => kachel('Beginn', w)).join('')}</div></fieldset>
  <fieldset class="t-schritt" hidden><legend>Wie erreichen wir Sie?</legend>
    <div class="feld"><label for="f-name">Ihr Name</label><input id="f-name" name="Name" autocomplete="name" required></div>
    <div class="feld"><label for="f-tel">Telefon für den Rückruf</label><input id="f-tel" name="Telefon" type="tel" autocomplete="tel" required></div>
    <div class="feld"><label for="f-text">Ihre Nachricht (freiwillig)</label><textarea id="f-text" name="Nachricht" rows="3"></textarea></div>
    <label class="falle" aria-hidden="true">Bitte leer lassen<input name="_honey" tabindex="-1" autocomplete="off"></label></fieldset>
  <div class="t-fuss"><button type="button" class="t-zurueck" data-zurueck hidden>Zurück</button><button class="knopf" type="submit" data-weiter>Weiter</button></div>
  <p class="hinweis" data-status role="status">${firma.formular ? '' : 'Am Ende öffnet sich Ihr E-Mail-Programm mit der fertigen Nachricht. '}Vertrauliche Gesundheitsangaben besprechen Sie bitte lieber am Telefon.</p>
</form>`
