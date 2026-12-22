// Geführte Anfrage nach dem Vorbild des KinderKompass-Formulars: links die Schritte, rechts die Fragen.
// Wünsche des Kunden: „freiwillig“ heißt wirklich freiwillig, nichts Wichtiges hinter Aufklappern,
// Knöpfe statt Auswahllisten, Wochenstunden als Zahl, Antragsstatus als Knöpfe.
import { firma, icon } from '../parts.mjs'

const fw = ' <span class="fw">(freiwillig)</span>'
let n = 0
const id = () => 'a' + (++n)
const feld = (label, name, { typ = 'text', pflicht = false, auto = '', breit = false, hinweis = '', extra = '' } = {}) => {
  const i = id()
  return `<div class="a-feld${breit ? ' breit' : ''}"><label for="${i}">${label}${pflicht ? '' : fw}</label>${hinweis ? `<p class="a-hinweis" id="${i}h">${hinweis}</p>` : ''}
    <input id="${i}" name="${name}" type="${typ}"${pflicht ? ' required' : ''}${auto ? ` autocomplete="${auto}"` : ''}${hinweis ? ` aria-describedby="${i}h"` : ''} ${extra}><p class="a-fehler" aria-live="polite"></p></div>`
}
// Gruppe von Knöpfen (Radio) oder Kacheln (Checkbox)
const wahl = (frage, name, werte, { mehr = false, pflicht = false, kacheln = false, zusatz = '' } = {}) => `<fieldset class="a-gruppe" data-name="${name}"${pflicht ? ' data-pflicht' : ''}>
  <legend>${frage}${pflicht ? '' : fw}${mehr ? ' <span class="fw">Mehreres ist möglich.</span>' : ''}</legend>
  <div class="${kacheln ? 'a-kacheln' : 'a-knoepfe'}">${werte.map(w => { const [wert, sym] = Array.isArray(w) ? w : [w, '']; return `<label><input type="${mehr ? 'checkbox' : 'radio'}" name="${name}" value="${wert}"><span>${sym}${wert}</span></label>` }).join('')}</div>${zusatz}<p class="a-fehler" aria-live="polite"></p></fieldset>`

const schritte = [
  ['Für wen ist die Anfrage?', 'Wer braucht Unterstützung?', 'Hier geht es um die Person, die gepflegt oder begleitet werden soll.'],
  ['Welche Leistung?', 'Welche Unterstützung suchen Sie?', 'Wählen Sie alles, was in Frage kommt. Wir beraten Sie gern dazu.'],
  ['Was hilft im Alltag?', 'Was hilft im Alltag?', 'So können wir das Erstgespräch gut vorbereiten.'],
  ['Antrag und Kosten', 'Antrag und Kosten', 'Keine Sorge, wenn noch nichts beantragt ist. Dabei helfen wir Ihnen.'],
  ['Wie erreichen wir Sie?', 'Wie erreichen wir Sie?', 'Wir melden uns in der Regel am nächsten Werktag.']
]
const leistungen = [['Ambulante Tourenpflege', icon.herz], ['Intensivpflege zu Hause', icon.uhr], ['Ambulante psychiatrische Pflege', icon.rat], ['Kita- und Schulbegleitung', icon.kind], ['Medizinische Schulbegleitung', icon.kind], ['Seniorenbetreuung', icon.person], ['Gesundheitsberatung', icon.rat], ['Ich weiß es noch nicht', icon.familie]]

export const anfrage = (titel = 'Pflege oder Begleitung anfragen') => `<form class="anfrage-form" data-anfrage data-an="${firma.mail}"${firma.formular ? ` data-ziel="${firma.formular}"` : ''} action="mailto:${firma.mail}" method="post" enctype="text/plain" novalidate>
  <aside class="a-seite">
    <div class="a-kopf"><h3>${titel}</h3><p class="a-zahl" data-zahl>1 von 5</p></div>
    <div class="a-balken" aria-hidden="true">${schritte.map(() => '<i></i>').join('')}</div>
    <p class="a-intro">Wir melden uns bei Ihnen und klären gemeinsam, welche Unterstützung passt.</p>
    <ol class="a-liste">${schritte.map(([k], x) => `<li><button type="button" data-geh="${x}"${x ? ' disabled' : ' aria-current="step"'}><b>${String(x + 1).padStart(2, '0')}</b>${k}</button></li>`).join('')}</ol>
    <p class="a-tipp">${icon.notruf}<span>Unterlagen wie den Pflegegrad-Bescheid können Sie später nachreichen.</span></p>
  </aside>
  <div class="a-haupt">
    <div class="a-oben"><p data-oben>1 von 5</p><p class="a-frei">${icon.herz}Die Anfrage ist unverbindlich.</p></div>

    <section class="a-schritt" data-schritt="0" aria-labelledby="as0"><h4 id="as0" tabindex="-1">${schritte[0][1]}</h4><p class="a-unter">${schritte[0][2]}</p>
      ${wahl('Für wen suchen Sie Unterstützung?', 'Für wen', [['Für mich selbst', icon.person], ['Für einen Angehörigen', icon.familie], ['Für mein Kind', icon.kind], ['Für jemand anderen', icon.herz]], { pflicht: true, kacheln: true })}
      <div class="a-raster">${feld('Vorname der Person', 'Vorname', { pflicht: true, auto: 'given-name' })}${feld('Nachname der Person', 'Nachname', { pflicht: true, auto: 'family-name' })}</div>
      ${wahl('Anrede', 'Anrede', ['Frau', 'Herr', 'Ohne Anrede'])}
      <div class="a-raster">${feld('Geburtsdatum', 'Geburtsdatum', { typ: 'date', auto: 'bday' })}${feld('Postleitzahl', 'PLZ', { pflicht: true, auto: 'postal-code', hinweis: 'Damit wir sehen, ob wir in Ihrer Nähe sind.', extra: 'inputmode="numeric" maxlength="5"' })}</div>
      <div class="a-raster a-drei">${feld('Straße', 'Straße', { auto: 'address-line1' })}${feld('Hausnr.', 'Hausnummer')}${feld('Ort', 'Ort', { auto: 'address-level2' })}</div>
    </section>

    <section class="a-schritt" data-schritt="1" aria-labelledby="as1" hidden><h4 id="as1" tabindex="-1">${schritte[1][1]}</h4><p class="a-unter">${schritte[1][2]}</p>
      ${wahl('Welche Leistungen kommen in Frage?', 'Leistung', leistungen, { mehr: true, pflicht: true, kacheln: true })}
      ${wahl('Wo wird die Unterstützung gebraucht?', 'Ort der Unterstützung', ['Zu Hause', 'Noch in der Klinik oder Reha', 'In Kita oder Schule', 'Noch offen'])}
      <div class="a-zusatz" data-zeige="Ort der Unterstützung=In Kita oder Schule|Leistung=Kita- und Schulbegleitung|Leistung=Medizinische Schulbegleitung">
        ${wahl('Welche Einrichtung ist es?', 'Art der Einrichtung', ['Krippe', 'Kindergarten', 'Grundschule', 'Weiterführende Schule', 'Förderschule', 'Ausbildung', 'Steht noch nicht fest'])}
        <div class="a-raster">${feld('Name der Einrichtung', 'Einrichtung')}${feld('Ort der Einrichtung', 'Ort der Einrichtung')}</div></div>
      <div class="a-zusatz" data-zeige="Ort der Unterstützung=Noch in der Klinik oder Reha">${feld('Voraussichtlicher Entlassungstermin', 'Entlassung', { typ: 'date' })}</div>
    </section>

    <section class="a-schritt" data-schritt="2" aria-labelledby="as2" hidden><h4 id="as2" tabindex="-1">${schritte[2][1]}</h4><p class="a-unter">${schritte[2][2]}</p>
      ${wahl('In welchen Situationen wird Unterstützung gebraucht?', 'Situationen', ['Körperpflege und Anziehen', 'Medikamente und Behandlungspflege', 'Haushalt und Einkauf', 'Mobilität und Wege', 'Gespräche und Gesellschaft', 'Struktur im Alltag', 'Unterricht und Pausen', 'Nachts oder rund um die Uhr'], { mehr: true, kacheln: true })}
      <div class="a-feld breit"><label for="a-text">Was ist dabei schwierig und was hilft schon?${fw}</label><textarea id="a-text" name="Situation" rows="3" placeholder="Zum Beispiel: Morgens braucht meine Mutter Hilfe beim Waschen."></textarea></div>
      ${wahl('Ab wann wird Unterstützung gebraucht?', 'Beginn', ['Möglichst bald', 'Nach der Entlassung', 'Zum Wunschdatum', 'Noch offen'], { pflicht: true })}
      <div class="a-zusatz" data-zeige="Beginn=Zum Wunschdatum">${feld('Welches Datum passt für Sie?', 'Wunschdatum', { typ: 'date', pflicht: true })}</div>
      <div class="a-raster">${feld('Wöchentlicher Stundenumfang', 'Stunden pro Woche', { typ: 'number', hinweis: 'Ungefähr, in Stunden pro Woche.', extra: 'min="1" max="168" inputmode="numeric" placeholder="z. B. 10"' })}
        ${feld('Welche Tage oder Uhrzeiten sind schon bekannt?', 'Tage und Uhrzeiten', { hinweis: 'Zum Beispiel: Mo bis Fr, 8 bis 12 Uhr.' })}</div>
    </section>

    <section class="a-schritt" data-schritt="3" aria-labelledby="as3" hidden><h4 id="as3" tabindex="-1">${schritte[3][1]}</h4><p class="a-unter">${schritte[3][2]}</p>
      ${wahl('Aktueller Antragsstatus', 'Antragsstatus', ['Noch nicht beantragt', 'Beantragt, Bescheid steht aus', 'Bewilligt', 'Weiß ich noch nicht'], { pflicht: true, kacheln: true })}
      <div class="a-zusatz" data-zeige="Antragsstatus=Bewilligt">${feld('Bewilligte Stunden pro Woche', 'Bewilligte Stunden', { typ: 'number', extra: 'min="1" max="168" inputmode="numeric"' })}</div>
      ${wahl('Gibt es einen Pflegegrad?', 'Pflegegrad', ['Kein Pflegegrad', 'Pflegegrad 1', 'Pflegegrad 2', 'Pflegegrad 3', 'Pflegegrad 4', 'Pflegegrad 5', 'Ist beantragt', 'Weiß ich nicht'])}
      ${wahl('Wer übernimmt voraussichtlich die Kosten?', 'Kostenträger', ['Pflegekasse', 'Krankenkasse', 'Eingliederungshilfe oder Sozialamt', 'Selbstzahler', 'Weiß ich nicht'])}
      ${wahl('Sollen wir beim Antrag helfen?', 'Hilfe beim Antrag', ['Ja, gern', 'Nein, danke'])}
      <div class="a-raster">${feld('Zuständige Kasse oder zuständiges Amt', 'Kasse oder Amt')}${feld('Versichertennummer', 'Versichertennummer')}</div>
    </section>

    <section class="a-schritt" data-schritt="4" aria-labelledby="as4" hidden><h4 id="as4" tabindex="-1">${schritte[4][1]}</h4><p class="a-unter">${schritte[4][2]}</p>
      ${wahl('Wer soll die Rückmeldung bekommen?', 'Ansprechperson', ['Die betreute Person selbst', 'Ich als Angehörige:r oder Betreuer:in'], { pflicht: true, kacheln: true })}
      <div class="a-zusatz" data-zeige="Ansprechperson=Ich als Angehörige:r oder Betreuer:in"><div class="a-raster">${feld('Ihr Vorname', 'Ihr Vorname', { pflicht: true, auto: 'given-name' })}${feld('Ihr Nachname', 'Ihr Nachname', { pflicht: true, auto: 'family-name' })}</div>
        ${wahl('In welcher Beziehung stehen Sie zur Person?', 'Beziehung', ['Tochter oder Sohn', 'Ehe- oder Lebenspartner:in', 'Elternteil', 'Gesetzliche Betreuung', 'Andere'])}</div>
      <div class="a-raster">${feld('Telefon', 'Telefon', { typ: 'tel', pflicht: true, auto: 'tel' })}${feld('E-Mail-Adresse', 'E-Mail', { typ: 'email', auto: 'email' })}</div>
      ${wahl('Wie sollen wir uns zuerst melden?', 'Kontaktweg', ['Per Telefon', 'Per E-Mail'])}
      ${wahl('Wann erreichen wir Sie am besten?', 'Erreichbarkeit', ['Vormittags', 'Nachmittags', 'Egal'])}
      <div class="a-feld breit"><label for="a-nachricht">Möchten Sie uns noch etwas sagen?${fw}</label><textarea id="a-nachricht" name="Nachricht" rows="3"></textarea></div>
      <label class="falle" aria-hidden="true">Bitte leer lassen<input name="_honey" tabindex="-1" autocomplete="off"></label>
      <div class="a-daten"><p>Mit dem Absenden bestätigen Sie Ihr Interesse an einer Beratung. Vertrauliche Gesundheitsangaben besprechen Sie gern lieber am Telefon.</p>
        <a href="https://aura-pflegedienst.com/datenschutz/" target="_blank" rel="noopener">Datenschutzhinweise ansehen</a>
        <fieldset class="a-gruppe" data-name="Datenschutz" data-pflicht><legend class="nv">Datenschutz</legend><label class="a-haken"><input type="checkbox" name="Datenschutz" value="gelesen"><span>Ich habe die Datenschutzhinweise gelesen.</span></label><p class="a-fehler" aria-live="polite"></p></fieldset></div>
    </section>

    <section class="a-schritt a-fertig" data-fertig hidden tabindex="-1" aria-live="polite"><span class="a-ok">${icon.herz}</span><h4>Vielen Dank für Ihre Anfrage!</h4><p data-dank></p><dl data-zusammenfassung></dl><p class="a-unter">Bei Fragen erreichen Sie uns unter <a href="${firma.telHref}">${firma.tel}</a>, ${firma.zeiten}.</p></section>

    <div class="a-fuss"><button type="button" class="a-zurueck" data-zurueck hidden>← Zurück</button><button type="submit" class="knopf" data-weiter>Weiter →</button></div>
    <p class="a-status" data-status role="status"></p>
  </div>
</form>`

export const anfrageBereich = (titel = 'Ihre Anfrage an AURA', text = 'In fünf kurzen Schritten. Danach meldet sich unser Team persönlich bei Ihnen.') => `<section class="anfrage-bereich" id="anfrage" aria-labelledby="af-t"><div class="r">
  <div class="af-kopf"><h2 id="af-t">${titel}</h2><p class="gross">${text}</p></div>${anfrage()}
</div></section>`
