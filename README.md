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

## Drei ruhige Entwürfe (Version 3 bis 5)

Quelle in `src/ruhig/`, gebaut nach `docs/v3/`, `docs/v4/` und `docs/v5/`. Ohne Animationsbibliotheken. Gemeinsame Texte und Bausteine stehen in `teile.mjs`, gemeinsame Regeln in `basis.css`.

- **v3:** ruhig, aber reich: Einstieg in Ebenen, Foto-Kacheln, Anfrage-Planer, farbige Treppe, Stimmen-Mosaik, häufige Fragen. Eigene Bedienung in `v3.js`. Abschnitte treten beim Hineinscrollen einmal sanft auf (Liste `auftritte` in `v3.js`); bei reduzierter Bewegung im Betriebssystem bleibt alles ruhig.
- **v4:** Einstieg 2 von `startseite-2` (dunkles Foto, Auswahlkarte, Siegel), dazu Leistungs-Reiter, farbige Zahlen, Weg auf der Straße, Team-Kapseln, Stimmen zum Blättern, Kontakt am Abend. Bedienung in `v4.js`, Auftritte in `auftritt.js`.
- **v6:** Flyer-Stil (Creme, Salbei, Serifenschrift), Texte aus dem Flyer zur psychiatrischen Pflege, Ansprechpartner mit Zitaten.
- **v7:** geteilter Einstieg mit Neu-Stempel, Leistungen im Wechsel, Zeitleiste, große Bewertung.
- **v14:** „Daheim umsorgt“. Heller, warmer Entwurf: Sonnenscheibe (die „Aura“) hinter freigestellten Personen, Überschrift rechts und links davon, Einstieg über die Lage der Familie, aufklappende Leistungskarten, Zahlenkreise, Sonnenbogen als Ablauf, Farbflächen in ganzer Breite mit Schwüngen und spitz auslaufenden Bändern wie im Logo, heller Fuß mit Kontaktkarten, Sonne und Stadt. Schrift: Figtree (SIL Open Font License, lokal). KI-generiert sind darin `paar.webp`, `haus-stadt.webp` und alle Bilder `v2-*.webp`. Farben sind die drei Logofarben im Original (#ec7327, #1b6090, #98be25), helle Töne davon nur bei Psychiatrie, Stimmen und Formularfläche. Stimmen als Sprechblasen in Logofarben.
- **v15:** „Gut umsorgt im eigenen Zuhause.“ Aleo und Source Sans 3 (beide OFL), Logofarben im Original. Leitform ist das Blatt aus dem Logo. Infoleiste, Farbfläche über dem Foto, Terminleiste mit Vorauswahl fürs Formular, Fotocollage, Stimmen über Namen wählbar. KI-generiert sind darin `v2-beratung.webp` und `v2-gespraech.webp`.
- **v16:** „Mit Herz bei Ihnen zu Hause.“ Sansita und Nunito (beide OFL), Logofarben im Original. Aufbau angelehnt an das Template Bcare, ohne dessen Dateien: Pinselwellen, Bogenkanten, organische Fotoformen und Zeichnungen (Vogel, Haus, Tasse, Zweige) entstehen im Code. KI-generiert sind darin `v2-intensiv.webp` und `v2-schule.webp`.
- **v13:** „In guten Händen“. Großes Foto als Einstieg mit Schnellauswahl (füllt das Formular vor), Kachelraster, Leistungen als Kartenstapel, Stimmen zum Blättern, Einstieg, Stimmen und Karriere als abgerundete Flächen mit schmalem Rand, Fuß in ganzer Breite mit Straße am Abend und Kontaktleiste. Schrift: Host Grotesk (SIL Open Font License, lokal). Bewegung mit GSAP und Lenis, abgeschaltet bei reduzierter Bewegung. KI-generiert sind darin `v4-held*.webp`, `strasse-abend.webp` und alle Bilder `v2-*.webp`.
- **v5:** Einstieg 3 von `startseite-2` (blauer Verlauf, Bogenfoto, Siegel). Bogen und gestrichelte Linie kehren in Leistungen, Über uns, Ablauf und Team wieder, dazu ein Postkartenstapel. Bedienung in `v5.js`.

KI-generiert sind darin `paar.webp`, `strasse-mittag.webp`, `v2-zuhause.webp`, `v2-gespraech.webp`, `v2-spaziergang.webp`, Skyline und Auto.

## Animationen (Version 1 und 2)

GSAP mit ScrollTrigger und SplitText, Lenis für weiches Scrollen. Besucher können Animationen über den Knopf unten rechts im Einstieg anhalten und fortsetzen. Wer im Betriebssystem reduzierte Bewegung eingestellt hat, sieht die ruhige Fassung automatisch.

Der Wegweiser ist eine feste Entscheidungsfolge in `src/main.js` (`fragen`), keine KI. Er speichert nichts.

Lizenzen: GSAP Standard License (gsap.com/standard-license), Lenis MIT. Schrift: Montserrat wie auf der bisherigen Website, SIL Open Font License, lokal eingebunden.


## Geführte Anfrage (v3, v4, v8, v9)
`src/ruhig/anfrage.mjs`, `anfrage.css`, `anfrage.js`: fünf Schritte nach dem Vorbild des KinderKompass-Formulars. Felder mit „(freiwillig)“ sind wirklich freiwillig, Zusatzfragen erscheinen von selbst, keine Auswahllisten. Ohne Formulardienst (`firma.formular`) öffnet sich am Ende das E-Mail-Programm mit allen Angaben.
