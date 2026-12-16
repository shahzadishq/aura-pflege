# AURA Pflegedienst, Website

Neues Design für aura-pflegedienst.com. Statisches HTML, CSS und JavaScript. Alle Bibliotheken und Schriften liegen lokal, es werden keine fremden Server angesprochen.

## Ansehen

`docs/index.html` im Browser öffnen oder lokal starten:

    python3 -m http.server -d docs

## Ändern

| Datei | Inhalt |
| --- | --- |
| `src/pages.mjs` | Texte und Aufbau aller Seiten |
| `src/leistungen.mjs` | Leistungsbereich der Startseite, fünf Stile zur Wahl (`STIL`) |
| `src/formular.mjs` | Geführte Anfrage der Startseite: Fragen und Antworten |
| `src/parts.mjs` | Kontaktdaten, Leistungen, Formular, Ablauf |
| `src/layout.mjs` | Kopf, Menü, Fuß, Meta-Angaben |
| `src/style.css` | Design; Farben stehen oben in `:root` |
| `src/main.js` | Bedienung, Wegweiser, Aura-Licht (WebGL), Scroll-Animationen |

Danach `node build.mjs` ausführen. Die fertigen Seiten liegen in `docs/`.

## Veröffentlichen mit GitHub Pages

Settings, Pages, Deploy from a branch, `main`, Ordner `/docs`.

## Vor dem Livegang

- **Fotos:** Die Bilder in `docs/assets/img/` sind Arbeitsfassungen von der bisherigen Website. Bitte durch die Originale in voller Auflösung ersetzen, gleiche Dateinamen.
- **Formular:** Öffnet derzeit das E-Mail-Programm mit einer Nachricht an info@aura-pflegedienst.com. Für direkten Versand die Adresse eines Formulardienstes in `src/parts.mjs` bei `firma.formular` eintragen. Vor dem Livebetrieb klären: Auftragsverarbeitungsvertrag und Eintrag in der Datenschutzerklärung, da auch Gesundheitsangaben ankommen können.
- **Rechtliches:** Impressum, Datenschutz und Barrierefreiheit verlinken auf die bestehende Website. Diese Seiten müssen vor einem Umzug der Domain übernommen werden.
- **Texte:** Auf Basis der bisherigen Website neu formuliert. Bitte fachlich prüfen.

## Version 2 der Startseite

`src/v2/` enthält einen zweiten Entwurf, gebaut nach `docs/v2/`: „Ein Tag mit AURA“. Der Himmel im Einstieg folgt der Uhrzeit in Hannover. Zum Vorführen `?zeit=morgen`, `mittag`, `abend` oder `nacht` an die Adresse hängen. Die Uhrzeiten in der Tour sind Beispiele. Beide Versionen nutzen dieselben Kontaktdaten, Stimmen und dasselbe Formular.

Das Hero-Bild `paar.webp`, alle Bilder `v2-*.webp`, die Häuser und die Skyline der Tour (`haus-*.webp`), die Straße (`strasse-*.webp`) und das Auto (`auto.webp`, `rad-*.webp`) sind KI-generiert (Kling). Straße und Auto zeigen keinen echten Ort und keinen echten Dienstwagen; das Logo wurde nachträglich aufgesetzt. `strasse-*-vorn.webp` sind Masken ohne Himmel, damit die Sonne hinter den Häusern aufgeht. Die Personen sind nicht real und dürfen nicht als Team oder Klienten bezeichnet werden.

## Animationen

GSAP mit ScrollTrigger und SplitText, Lenis für weiches Scrollen. Besucher können Animationen über den Knopf unten rechts im Einstieg anhalten und fortsetzen. Wer im Betriebssystem reduzierte Bewegung eingestellt hat, sieht die ruhige Fassung automatisch.

Der Wegweiser ist eine feste Entscheidungsfolge in `src/main.js` (`fragen`), keine KI. Er speichert nichts.

Lizenzen: GSAP Standard License (gsap.com/standard-license), Lenis MIT. Schrift: Montserrat wie auf der bisherigen Website, SIL Open Font License, lokal eingebunden.
