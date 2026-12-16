export const firma = {
  tel: '0511 899 491 00', telHref: 'tel:+4951189949100',
  mail: 'info@aura-pflegedienst.com',
  // Empfänger-Adresse eines Formulardienstes, z. B. https://formsubmit.co/ajax/ADRESSE.
  // Leer: Das Formular öffnet stattdessen das E-Mail-Programm mit fertiger Nachricht an firma.mail.
  formular: '',
  strasse: 'Sokelantstraße 5', ort: '30165 Hannover',
  zeiten: 'Montag bis Freitag, 8 bis 16 Uhr',
  karte: 'https://www.google.com/maps/search/?api=1&query=AURA+Pflegedienst+Sokelantstra%C3%9Fe+5+30165+Hannover'
}

export const leistungen = [
  { slug: 'ambulante-tourenpflege', name: 'Ambulante Tourenpflege', kurz: 'Grundpflege, Behandlungspflege und Hilfe im Haushalt. Wir kommen zu Ihnen, pünktlich und verlässlich.', img: 'tour-karte', alt: 'Mitarbeiterin von AURA an der offenen Tür des Dienstwagens', pos: '50% 0%', punkte: ['Grundpflege', 'Behandlungspflege', 'Hilfe im Haushalt'] },
  { slug: 'kita-schulbegleitung', name: 'Kita- und Schul&shy;begleitung', kurz: 'Eine feste Person an der Seite Ihres Kindes, im Unterricht, in der Pause und in der Gruppe.', img: 'schule', alt: 'Begleiterin und Schulkind packen gemeinsam eine Brotdose', pos: '52% 50%', punkte: ['Im Unterricht', 'In der Gruppe', 'Bei chronischer Erkrankung'] },
  { slug: 'intensivpflege', name: 'Intensivpflege zu Hause', kurz: 'Eine Fachkraft für einen Menschen, bis zu 24 Stunden am Tag in den eigenen vier Wänden.', img: 'intensiv', alt: 'Pflegefachkraft legt einem Mann im Rollstuhl die Hand auf die Schulter', pos: '50% 45%', punkte: ['Beatmung und Überwachung', 'Überleitung aus der Klinik', 'Hilfe bei Anträgen'] },
  { slug: 'ambulante-psychiatrische-pflege', name: 'Ambulante psychiatrische Pflege', kurz: 'Unterstützung bei psychischer Erkrankung, zu Hause und in Ihrem Tempo. Auch in akuten Krisen.', img: 'gespraech', alt: 'Zwei Frauen im ruhigen Gespräch in einem hellen Raum', pos: '4% 50%', neu: true, punkte: ['Krisenrufbereitschaft', 'Tagesstruktur', 'Begleitung zu Terminen'] }
]

// Die zwei Hände aus dem Logo halten das Bild.
export const halt = (inner, cls = '') => `
<div class="halt ${cls}">
  <div class="halt-bild">${inner}</div>
  <svg viewBox="0 0 600 600" aria-hidden="true" focusable="false">
    <g class="griff griff-l"><path class="hand hand-l" d="M92.5 120A281.3 281.3 0 0 0 288 591L288 541.7A262 262 0 0 1 92.5 120Z"/></g>
    <g class="griff griff-r"><path class="hand hand-r" d="M507.5 120A281.3 281.3 0 0 1 312 591L312 541.7A262 262 0 0 0 507.5 120Z"/></g>
  </svg>
</div>`

export const bild = (root, name, alt, pos = '50% 50%', extra = '') =>
  `<img src="${root}assets/img/${name}.webp" alt="${alt}" style="object-position:${pos}" ${extra}>`

const svg = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`
const linie = d => svg(`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`)
export const icon = {
  telefon: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.2 9.3 3a1.6 1.6 0 0 1 1.6 1.2l.8 3a1.6 1.6 0 0 1-.5 1.6L9.6 10a13 13 0 0 0 4.4 4.4l1.2-1.6a1.6 1.6 0 0 1 1.6-.5l3 .8a1.6 1.6 0 0 1 1.2 1.6l-.2 2.7A2.8 2.8 0 0 1 18 20C10.300 20 4 13.700 4 6a2.800 2.800 0 0 1 2.600-2.800Z" fill="currentColor"/></svg>',
  mail: linie('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 6 8-6"/>'),
  ort: linie('<path d="M12 21.500s7-6.300 7-11.700a7 7 0 0 0-14 0c0 5.400 7 11.700 7 11.700Z"/><circle cx="12" cy="9.800" r="2.500"/>'),
  notruf: linie('<path d="M12 4 2.500 20h19L12 4Z"/><path d="M12 10.500v4M12 17.300v.1"/>'),
  person: linie('<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>'),
  familie: linie('<circle cx="8.500" cy="8" r="3.500"/><path d="M2.500 19.500c.5-3.600 2.800-5.500 6-5.500s5.500 1.900 6 5.500"/><path d="M15.500 4.800a3.500 3.500 0 0 1 0 6.400M17.500 14.300c2.200.6 3.600 2.400 4 5.200"/>'),
  kind: linie('<circle cx="12" cy="6.500" r="3"/><path d="M12 9.500v6M7 11l5 1.500 5-1.500M9 21l3-5.500 3 5.500"/>'),
  tasche: linie('<rect x="3" y="8" width="18" height="12" rx="2.500"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13.500h18"/>'),
  herz: linie('<path d="M12 20.500S3.500 15.600 3.500 9.300A4.800 4.800 0 0 1 12 6.300a4.800 4.800 0 0 1 8.500 3c0 6.300-8.500 11.200-8.500 11.200Z"/>'),
  rat: linie('<path d="M20.500 12a8 8 0 0 1-11.700 7.100L4 20.500l1.400-4.600A8 8 0 1 1 20.500 12Z"/><path d="M9 10.500h6M9 13.700h4"/>'),
  uhr: linie('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.300l3.300 2"/>')
}
export const pause = `<button type="button" class="ruhe" aria-label="Animationen anhalten"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="p-halt" d="M7 4.500v11M13 4.500v11" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path class="p-los" d="M6.500 4v12l9.500-6Z" fill="currentColor" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/></svg></button>`
export const anrufen = (cls = 'knopf') => `<a class="${cls}" href="${firma.telHref}">${icon.telefon}<span>${firma.tel}</span></a>`

export const ablauf = (titel = 'Vom ersten Anruf bis zum festen Team') => `
<section class="ablauf" id="ablauf" aria-labelledby="ablauf-t">
  <div class="rahmen">
    <div class="ablauf-kopf">
      <h2 id="ablauf-t">${titel}</h2>
      <p class="gross">Das Erstgespräch ist unverbindlich. Sie müssen dafür nichts vorbereiten.</p>
    </div>
    <ol class="schritte" data-ranke>
      <li><h3>Persönliches Erstgespräch</h3><p>Am Telefon, bei Ihnen zu Hause oder noch in der Klinik. Wir hören zu und klären, was gebraucht wird.</p></li>
      <li><h3>Ihr Pflegeplan</h3><p>Gemeinsam legen wir fest, wer wann kommt und worauf es Ihnen ankommt.</p></li>
      <li><h3>Anträge und Kosten</h3><p>Wir helfen beim Ausfüllen und sprechen mit Kostenträgern und Behörden.</p></li>
      <li><h3>Verlässliche Betreuung</h3><p>Ein festes Team übernimmt. Ändert sich Ihr Bedarf, passen wir den Plan an.</p></li>
    </ol>
    <p class="ablauf-ende">${anrufen('knopf')}</p>
  </div>
</section>`

export const kontakt = (root, anliegen = '', solo = false, trichter = '') => `
<section class="kontakt" id="nachricht" aria-labelledby="kontakt-t">
  <canvas class="aura" data-aura="unten" aria-hidden="true"></canvas>${solo ? pause : ''}
  <div class="rahmen kontakt-raster">
    <div>
      <h2 id="kontakt-t">Erzählen Sie uns, was Sie brauchen</h2>
      <p class="gross">Am schnellsten geht es am Telefon.</p>
      <p>${anrufen('tel-gross')}</p>
      <dl class="daten${trichter ? ' daten-icons' : ''}">
        <div>${trichter && icon.uhr}<dt>Bürozeiten</dt><dd>${firma.zeiten}</dd></div>
        <div>${trichter && icon.mail}<dt>E-Mail</dt><dd><a href="mailto:${firma.mail}">${firma.mail}</a></dd></div>
        <div>${trichter && icon.ort}<dt>Büro</dt><dd><a href="${firma.karte}" rel="noopener">${firma.strasse}<br>${firma.ort}</a></dd></div>
      </dl>
      <p class="notfall">${trichter && icon.notruf}<span>Bei Lebensgefahr wählen Sie bitte sofort den Notruf <a href="tel:112">112</a>.</span></p>
    </div>
    ${trichter || `<form class="formular" data-mailto="${firma.mail}"${firma.formular ? ` data-ziel="${firma.formular}"` : ''} action="mailto:${firma.mail}" method="post" enctype="text/plain" novalidate>
      <div class="feld"><label for="f-name">Ihr Name</label><input id="f-name" name="Name" autocomplete="name" required></div>
      <div class="feld"><label for="f-tel">Telefon für den Rückruf</label><input id="f-tel" name="Telefon" type="tel" autocomplete="tel" required></div>
      <div class="feld"><label for="f-thema">Worum geht es?</label>
        <select id="f-thema" name="Anliegen">
          ${['Ambulante Tourenpflege', 'Kita- und Schulbegleitung', 'Intensivpflege zu Hause', 'Ambulante psychiatrische Pflege', 'Bewerbung', 'Etwas anderes'].map(t => `<option${t === anliegen ? ' selected' : ''}>${t}</option>`).join('')}
        </select></div>
      <div class="feld"><label for="f-text">Ihre Nachricht <span>(freiwillig)</span></label><textarea id="f-text" name="Nachricht" rows="4"></textarea></div>
      <label class="falle" aria-hidden="true">Bitte leer lassen<input name="_honey" tabindex="-1" autocomplete="off"></label>
      <button class="knopf" type="submit">${firma.formular ? 'Nachricht senden' : 'E-Mail vorbereiten'}</button>
      <p class="hinweis" data-status role="status">${firma.formular ? 'Wir melden uns während der Bürozeiten bei Ihnen.' : 'Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht.'} Vertrauliche Gesundheitsangaben besprechen Sie bitte lieber am Telefon.</p>
    </form>`}
  </div>
</section>`
