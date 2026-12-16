import { firma, icon } from './parts.mjs'

// Geführte Anfrage auf der Startseite. Die Auswahl im ersten Schritt bestimmt die Fragen danach.
const wahl = (name, liste) => `<div class="wahlkarten">${liste.map(([wert, text, bildchen, gruppe]) => `<label>
  <input type="radio" name="${name}" value="${wert}"${gruppe ? ` data-gruppe="${gruppe}"` : ''}>${bildchen ? icon[bildchen] : ''}<span><b>${wert}</b>${text ? `<small>${text}</small>` : ''}</span></label>`).join('')}</div>`

const hilfe = {
  pflege: ['Welche Hilfe wird gebraucht?', [
    ['Pflege und Haushalt', 'Körperpflege, Behandlungspflege, Alltag'],
    ['Intensivpflege', 'Beatmung oder Betreuung rund um die Uhr'],
    ['Psychiatrische Pflege', 'Begleitung bei psychischer Erkrankung'],
    ['Ich weiß es noch nicht', 'Wir finden es gemeinsam heraus']]],
  kind: ['Wo braucht Ihr Kind Begleitung?', [
    ['Kita- und Schulbegleitung', 'Im Unterricht, in der Pause, in der Gruppe'],
    ['Intensivpflege für mein Kind', 'Versorgung zu Hause'],
    ['Ich weiß es noch nicht', 'Wir finden es gemeinsam heraus']]],
  arbeit: ['Welcher Bereich interessiert Sie?', [
    ['Stelle in der Intensivpflege', 'Für Pflegefachkräfte'],
    ['Stelle in der Schulbegleitung', 'Für pädagogische Fachkräfte'],
    ['Quereinstieg', 'Aus einem anderen Beruf zu AURA'],
    ['Initiativbewerbung', 'Ein anderer Bereich']]]
}

export const trichter = () => `<form class="formular trichter" data-trichter data-mailto="${firma.mail}"${firma.formular ? ` data-ziel="${firma.formular}"` : ''} action="mailto:${firma.mail}" method="post" enctype="text/plain" novalidate>
  <div class="fortschritt"><p data-schritt-text aria-live="polite">Ihre Anfrage in vier kurzen Schritten</p><div aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
  <fieldset class="schritt"><legend tabindex="-1">Für wen suchen Sie Unterstützung?</legend>
    ${wahl('Für wen', [['Für mich', '', 'person', 'pflege'], ['Für Angehörige', '', 'familie', 'pflege'], ['Für mein Kind', '', 'kind', 'kind'], ['Ich suche Arbeit', '', 'tasche', 'arbeit']])}
  </fieldset>
  ${Object.entries(hilfe).map(([g, [frage, liste]], i) => `<fieldset class="schritt" data-fuer="${g}"${i ? ' disabled hidden' : ''}><legend tabindex="-1">${frage}</legend>${wahl('Anliegen', liste)}</fieldset>`).join('')}
  <fieldset class="schritt"><legend tabindex="-1">Wann soll es losgehen?</legend>
    ${wahl('Beginn', [['So bald wie möglich', ''], ['In den nächsten Wochen', ''], ['Ich informiere mich erst', '']])}
  </fieldset>
  <fieldset class="schritt"><legend tabindex="-1">Wie erreichen wir Sie?</legend>
    <div class="feld"><label for="f-name">Ihr Name</label><input id="f-name" name="Name" autocomplete="name" required></div>
    <div class="feld-paar">
      <div class="feld"><label for="f-tel">Telefon</label><input id="f-tel" name="Telefon" type="tel" autocomplete="tel" required></div>
      <div class="feld"><label for="f-zeit">Rückruf am besten</label><select id="f-zeit" name="Rückruf"><option>Egal</option><option>Vormittags</option><option>Nachmittags</option></select></div>
    </div>
    <div class="feld"><label for="f-text">Möchten Sie uns noch etwas sagen? <span>(freiwillig)</span></label><textarea id="f-text" name="Nachricht" rows="2"></textarea></div>
  </fieldset>
  <label class="falle" aria-hidden="true">Bitte leer lassen<input name="_honey" tabindex="-1" autocomplete="off"></label>
  <div class="fertig" hidden><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="m25 41 11 11 20-23"/></svg><h3 tabindex="-1">Danke, Ihre Anfrage ist da</h3><p>Wir rufen Sie während der Bürozeiten zurück, ${firma.zeiten}.</p></div>
  <div class="trichter-fuss"><button type="button" class="zurueck" data-zurueck hidden>Zurück</button><button type="button" class="knopf" data-weiter hidden>Weiter</button><button class="knopf" type="submit">${firma.formular ? 'Anfrage senden' : 'E-Mail vorbereiten'}</button></div>
  <p class="hinweis" data-status role="status">${firma.formular ? '' : 'Am Ende öffnet sich Ihr E-Mail-Programm mit der fertigen Nachricht. '}Vertrauliche Gesundheitsangaben besprechen Sie bitte lieber am Telefon.</p>
</form>`
