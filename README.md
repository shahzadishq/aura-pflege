# AURA Pflegedienst, Website

Neues Design für aura-pflegedienst.com. Statisches HTML, CSS und JavaScript ohne Abhängigkeiten.

## Ansehen

`docs/index.html` im Browser öffnen oder lokal starten:

    python3 -m http.server -d docs

## Ändern

| Datei | Inhalt |
| --- | --- |
| `src/pages.mjs` | Texte und Aufbau aller Seiten |
| `src/parts.mjs` | Kontaktdaten, Leistungen, Formular, Ablauf |
| `src/layout.mjs` | Kopf, Menü, Fuß, Meta-Angaben |
| `src/style.css` | Design; Farben stehen oben in `:root` |
| `src/main.js` | Menü, Auswahl auf der Startseite, Schriftgröße, Formular |

Danach `node build.mjs` ausführen. Die fertigen Seiten liegen in `docs/`.

## Veröffentlichen mit GitHub Pages

Settings, Pages, Deploy from a branch, `main`, Ordner `/docs`.

## Vor dem Livegang

- **Fotos:** Die Bilder in `docs/assets/img/` sind Arbeitsfassungen von der bisherigen Website. Bitte durch die Originale in voller Auflösung ersetzen, gleiche Dateinamen.
- **Formular:** Öffnet derzeit das E-Mail-Programm. Für direkten Versand in `src/main.js` an einen Dienst anschließen.
- **Rechtliches:** Impressum, Datenschutz und Barrierefreiheit verlinken auf die bestehende Website. Diese Seiten müssen vor einem Umzug der Domain übernommen werden.
- **Texte:** Auf Basis der bisherigen Website neu formuliert. Bitte fachlich prüfen.

Schriften: Parkinsans und Atkinson Hyperlegible Next, beide SIL Open Font License, lokal eingebunden.
