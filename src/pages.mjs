import { firma, leistungen, halt, bild, anrufen, ablauf, kontakt, pause } from './parts.mjs'

const team = [
  ['ahrens', 'Jan-Henrik Ahrens', 'Geschäftsführer', '48% 30%'],
  ['mehrabi', 'Yasamin Mehrabi', 'Leitung Pflegemanagement', '50% 12%'],
  ['janiszewski', 'Maxim Janiszewski', 'Fachbereichsleitung Psychiatrie', '50% 20%'],
  ['sonkin', 'Dana Leona Sonkin', 'Diplom-Psychologin', '50% 12%']
]
const teamListe = (root, nur) => `<ul class="team">${team.filter(t => !nur || nur.includes(t[0])).map(([i, n, r, p]) => `<li>${halt(bild(root, i, `Porträt von ${n}`, p, 'loading="lazy"'), 'halt-klein')}<h3>${n}</h3><p>${r}</p></li>`).join('')}</ul>`

// Wörtliche Zitate von der bisherigen Website, Kürzungen mit […]. Ohne Rolle = Google-Bewertung.
const stimmen = [
  ['Absolute Empfehlung! Die Mitarbeiter arbeiten professionell, nehmen sich Zeit und kümmern sich nicht nur um die Pflege, sondern auch um das Wohlbefinden. […]', 'Markus Wobben'],
  ['Die Weiterbildungsmöglichkeiten bei AURA sind großartig! Ich konnte mein Wissen erweitern und fühle mich bestens unterstützt. […]', 'Lena S.', 'Pflegeassistentin'],
  ['Von Herzen zu empfehlen! Man fühlt sich sehr gut aufgehoben. Effizient, lösungsorientiert, schnell und ehrliche Hilfe. DANKE', 'SeGi KiDi'],
  ['Super fair und verständnisvoll mit guter Pflegeleistung. […] Mama war sehr zufrieden!', 'P. S.'],
  ['Dank AURA fühle ich mich endlich wertgeschätzt in meinem Job. Die flexible Dienstplanung und das freundliche Team machen den Arbeitsalltag umso schöner. […]', 'Jonas K.', 'Krankenpfleger'],
  ['Kompetente Beratung. Zuverlässig und sehr freundlich. Sehr weiter zu empfehlen!!', 'Der Stieber'],
  ['Bin sehr zufrieden, nettes Personal, immer freundlich.', 'Georgios Andronis'],
  ['[…] AURA bietet mir nicht nur faire Bezahlung, sondern auch ein Umfeld, in dem ich mich wohlfühle.', 'Sofia M.', 'Pflegekraft']
]

// Erste Auswahl im Kopfbereich: für wen wird Hilfe gesucht?
const lagen = [
  { id: 'zuhause', wahl: 'Für mich oder meine Eltern', titel: '<span>Zu Hause bleiben.</span> <span>Wir kommen vorbei.</span>', text: 'Wir pflegen, versorgen und helfen im Haushalt, dort wo das Leben vertraut ist. Ihr ambulanter Pflegedienst in Hannover.', slug: 'ambulante-tourenpflege', link: 'Mehr zur Tourenpflege', img: 'zuhause', alt: 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', pos: '22% 50%' },
  { id: 'kind', wahl: 'Für mein Kind', titel: '<span>Ihr Kind geht zur Schule.</span> <span>Wir gehen mit.</span>', text: 'Eine feste Begleitung in Kita und Schule für Kinder und Jugendliche mit besonderem Förderbedarf, chronischer Erkrankung oder Behinderung.', slug: 'kita-schulbegleitung', link: 'Mehr zur Schulbegleitung', img: 'schule', alt: 'Begleiterin und Schulkind packen gemeinsam eine Brotdose', pos: '46% 50%' },
  { id: 'intensiv', wahl: 'Bei intensivem Pflegebedarf', titel: '<span>Rund um die Uhr.</span> <span>Im eigenen Zuhause.</span>', text: 'Eine Fachkraft ist nur für einen Menschen da, bis zu 24 Stunden am Tag. Auch den Übergang aus der Klinik organisieren wir.', slug: 'intensivpflege', link: 'Mehr zur Intensivpflege', img: 'intensiv', alt: 'Pflegefachkraft legt einem Mann im Rollstuhl die Hand auf die Schulter', pos: '50% 48%' },
  { id: 'psyche', wahl: 'Bei psychischer Erkrankung', titel: 'Wenn der Alltag schwerfällt, sind wir da.', text: 'Wir besuchen Sie zu Hause, hören zu und finden mit Ihnen zurück in einen Tag, der trägt. Sie bestimmen Richtung und Tempo.', slug: 'ambulante-psychiatrische-pflege', link: 'Mehr zur psychiatrischen Pflege', img: 'gespraech', alt: 'Zwei Frauen im ruhigen Gespräch in einem hellen Raum', pos: '2% 50%' }
]

const start = {
  slug: '', title: 'Ambulanter Pflegedienst Hannover | AURA Pflegedienst',
  desc: 'Ambulante Pflege, Intensivpflege, psychiatrische Pflege und Kita- und Schulbegleitung in Hannover. Persönliche Beratung unter 0511 899 491 00.',
  body: (root, href) => `
<section class="held held-start" aria-label="Für wen suchen Sie Unterstützung?">
  <canvas class="aura" data-aura="halt" aria-hidden="true"></canvas>
  <div class="rahmen held-raster">
    <div class="held-text">
      <div class="lagen">
        ${lagen.map((l, i) => `<div class="lage" id="lage-${l.id}" role="tabpanel" aria-labelledby="wahl-${l.id}" data-lage="${l.id}"${i ? ' hidden' : ''}>
          <${i ? 'h2' : 'h1'} class="held-titel">${l.titel}</${i ? 'h2' : 'h1'}>
          <p class="gross">${l.text}</p>
          <p class="aktionen">${anrufen('knopf')}<a class="textlink" href="${href(l.slug)}">${l.link}</a></p>
        </div>`).join('')}
      </div>
    </div>
    ${halt(lagen.map((l, i) => bild(root, l.img, l.alt, l.pos, `data-lage="${l.id}" class="${i ? '' : 'an'}" ${i ? 'aria-hidden="true"' : 'fetchpriority="high"'}`)).join(''), 'halt-gross')}
    <div class="wahl">
      <p id="wahl-frage">Für wen suchen Sie Unterstützung?</p>
      <div role="tablist" aria-labelledby="wahl-frage">
        ${lagen.map((l, i) => `<button type="button" role="tab" id="wahl-${l.id}" aria-controls="lage-${l.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${l.wahl}</button>`).join('')}
      </div>
      ${pause}
    </div>
  </div>
  <div class="aussage"><div class="rahmen">
    <p data-worte>Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Dafür sind wir jeden Tag in Hannover unterwegs.</p>
  </div></div>
</section>

<section class="zahlen" aria-label="AURA in Zahlen">
  <dl class="rahmen">
    ${[[110, 'Klientinnen und Klienten'], [55, 'Mitarbeitende'], [17, 'Jahre Erfahrung'], [5, 'Auszeichnungen']].map(([n, t]) => `<div><dt>${t}</dt><dd><span data-zahl>${n}</span>+</dd></div>`).join('')}
  </dl>
</section>

<section class="willkommen" aria-labelledby="willkommen-t">
  <div class="rahmen willkommen-raster">
    <span class="schale schale-breit">${bild(root, 'spaziergang', 'Pflegerin hält lächelnd die Hand eines älteren Herrn', '50% 40%', 'loading="lazy"')}</span>
    <div>
      <h2 id="willkommen-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
      <p>Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen. Unser Ziel ist, dass Sie sich sicher und geborgen fühlen. <a href="${href('ueber-uns')}">Mehr über uns</a></p>
      <dl class="gruende">
        ${[['Persönliche Betreuung', 'Gemeinsam mit Ihnen entwickeln wir ein Pflegekonzept, das zu Ihrem Leben passt.'], ['Professionelle Versorgung', 'Ein erfahrenes Team versorgt Sie zuverlässig und sorgfältig.'], ['Faire Preise', 'Fair kalkuliert und auf Ihr Budget abgestimmt, ohne Abstriche bei der Qualität.'], ['Qualifizierte Fachkräfte', 'Menschen mit Wissen, Erfahrung und Herz an Ihrer Seite.']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}
      </dl>
    </div>
  </div>
</section>

<section class="leistungen" aria-labelledby="leistungen-t">
  <div class="rahmen">
    <h2 id="leistungen-t">Was wir für Sie tun</h2>
    <ul class="stapel">
      ${leistungen.map(l => `<li><article class="karte">
        <div class="karte-text"><h3>${l.name}</h3><p class="gross">${l.kurz}</p>
          <ul class="punkte">${l.punkte.map(p => `<li>${p}</li>`).join('')}</ul>
          <p class="karte-fuss"><a class="knopf" href="${href(l.slug)}">Mehr erfahren<span class="nur-vorlesen"> über ${l.name.replace('&shy;', '')}</span></a>${l.neu ? '<span class="neu">Neu bei AURA</span>' : ''}</p></div>
        <div class="karte-bild">${bild(root, l.img, l.alt, l.pos, 'loading="lazy"')}</div>
      </article></li>`).join('')}
    </ul>
    <ul class="weitere" aria-label="Weitere Leistungen">
      <li><h3>Seniorenbetreuung</h3><p>Persönliche Begleitung für ein aktives und selbstbestimmtes Leben im Alter.</p></li>
      <li><h3>Medizinische Schulbegleitung</h3><p>Kinder und Jugendliche mit chronischer Erkrankung oder Behinderung kommen sicher durch den Schultag.</p></li>
      <li><h3>Gesundheitsberatung</h3><p>Fachkundiger Rat zu Vorbeugung, Gesundheit und Wohlbefinden.</p></li>
    </ul>
  </div>
</section>

${ablauf()}

<section class="menschen" aria-labelledby="menschen-t">
  <div class="rahmen">
    <div class="menschen-kopf"><h2 id="menschen-t">Das sind die Menschen hinter AURA</h2>
    <p>Pflege ist Vertrauenssache. Deshalb sollen Sie wissen, mit wem Sie es zu tun haben. <a href="${href('ueber-uns')}">Mehr über uns</a></p></div>
    ${teamListe(root)}
  </div>
</section>

<section class="stimmen" aria-labelledby="stimmen-t">
  <div class="rahmen stimmen-kopf">
    <div><h2 id="stimmen-t">Das sagen Klienten und Mitarbeitende</h2>
    <p>Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team. <a href="${firma.karte}" rel="noopener">Alle Bewertungen bei Google</a></p></div>
    <div class="blaettern"><button type="button" data-blatt="-1" aria-label="Vorherige Stimmen"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.500 4-6 6 6 6"/></svg></button><button type="button" data-blatt="1" aria-label="Weitere Stimmen"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.500 4 6 6-6 6"/></svg></button></div>
  </div>
  <ul class="stimmen-band" tabindex="0" aria-label="Stimmen, seitlich scrollbar">
    ${stimmen.map(([text, name, rolle]) => `<li${rolle ? ' class="team-stimme"' : ''}><figure><blockquote>${text}</blockquote><figcaption><span class="initial" aria-hidden="true">${name[0]}</span><span><b>${name}</b>${rolle ? rolle + ' bei AURA' : 'Google-Bewertung'}</span></figcaption></figure></li>`).join('')}
  </ul>
</section>

<section class="neues" aria-labelledby="neues-t">
  <div class="rahmen neues-raster">
    <div>
      <span class="neu">Neu in unserem Angebot</span>
      <h2 id="neues-t">Ambulante psychiatrische Pflege</h2>
      <p>Für mehr Würde und Stabilität im Leben. Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
      <p class="aktionen"><a class="knopf" href="${href('ambulante-psychiatrische-pflege')}">Mehr erfahren</a></p>
      <div class="direkt">${halt(bild(root, 'janiszewski', 'Porträt von Maxim Janiszewski', '50% 20%', 'loading="lazy"'), 'halt-klein')}<p><b>Maxim Janiszewski</b>Fachbereichsleitung Psychiatrie<br><a href="tel:+4915115343724">0151&nbsp;15343724</a></p></div>
    </div>
    <dl class="gruende">
      ${[['Hilfe in akuten Krisen', 'Mit Krisenrufbereitschaft, wenn es schnell gehen muss.'], ['Sinnvolle Tagesstruktur', 'Schritt für Schritt ein Alltag, der trägt.'], ['Umgang mit Medikamenten', 'Unterstützung bei Einnahme, Überblick und Fragen.'], ['Begleitung zu Terminen', 'Zur Behandlung oder zum Amt. Sie gehen nicht allein.']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}
    </dl>
  </div>
</section>


<section class="arbeit" aria-labelledby="arbeit-t">
  <div class="rahmen arbeit-raster">
    <div><h2 id="arbeit-t">Sie pflegen gern? Dann pflegen Sie mit uns.</h2>
      <p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.</p>
      <a class="knopf knopf-dunkel" href="${href('karriere')}">Offene Stellen ansehen</a></div>
    <ul class="haken"><li>Fortbildungen zu 100 Prozent bezahlt</li><li>Eine feste Ansprechperson, vor und nach dem Dienst</li><li>Regelmäßige Teambesprechungen und Supervision</li><li>Faire Bezahlung</li></ul>
  </div>
</section>
${kontakt(root)}`
}

const seitenkopf = (root, { titel, text, img, alt, pos, extra = '' }) => `
<section class="held held-seite">
  <canvas class="aura" data-aura="halt" aria-hidden="true"></canvas>
  <div class="rahmen held-raster">
    <div class="held-text"><h1 class="held-titel">${titel}</h1><p class="gross">${text}</p><p class="aktionen">${anrufen('knopf')}${extra || '<a class="textlink" href="#nachricht">Nachricht schreiben</a>'}</p></div>
    ${halt(bild(root, img, alt, pos, 'fetchpriority="high"'), 'halt-gross')}
  </div>
  ${pause}
</section>`

const aufgaben = (titel, text, liste) => `
<section class="aufgaben">
  <div class="rahmen aufgaben-raster">
    <div class="aufgaben-kopf"><h2>${titel}</h2><p class="gross">${text}</p></div>
    <dl>${liste.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
  </div>
</section>`

const einschub = (root, { titel, absaetze, img, alt, pos }) => `
<section class="einschub">
  <div class="rahmen einschub-raster">
    <span class="schale schale-breit">${bild(root, img, alt, pos, 'loading="lazy"')}</span>
    <div><h2>${titel}</h2>${absaetze.map(a => `<p>${a}</p>`).join('')}</div>
  </div>
</section>`

const L = s => leistungen.find(l => l.slug === s)

const tour = {
  slug: 'ambulante-tourenpflege', title: 'Ambulante Tourenpflege in Hannover | AURA Pflegedienst',
  desc: 'Grundpflege, Behandlungspflege und Haushaltshilfe bei Ihnen zu Hause in Hannover. AURA kommt pünktlich und verlässlich.',
  body: root => seitenkopf(root, { titel: 'Pflege, die zu Ihnen nach Hause kommt', text: 'Unsere Pflegekräfte sind in Hannover unterwegs und helfen dort, wo Sie sich auskennen: in Ihrer Wohnung, an Ihrem Küchentisch, in Ihrem Rhythmus.', img: 'tour-karte', alt: L('ambulante-tourenpflege').alt, pos: '50% 0%' })
    + aufgaben('Das übernehmen wir', 'So viel Hilfe wie nötig, so viel Selbstständigkeit wie möglich.', [
      ['Grundpflege', 'Unterstützung bei allem, was zum Tag gehört: aufstehen, waschen, anziehen, essen.'],
      ['Behandlungspflege', 'Medizinische Versorgung durch qualifizierte Pflegefachkräfte.'],
      ['Hilfe im Haushalt', 'Wir entlasten Sie und Ihre Angehörigen bei den täglichen Aufgaben.'],
      ['Persönliche Beratung', 'Wir schauen uns Ihre Situation an und schlagen vor, was wirklich hilft.'],
      ['Anträge und Behörden', 'Wir helfen Ihnen, Pflegeleistungen zu beantragen, und übernehmen die Abstimmung mit den Ämtern.']])
    + einschub(root, { titel: 'Auch Angehörige brauchen Entlastung', absaetze: ['Wer einen Menschen zu Hause pflegt, leistet viel. Wir übernehmen den Teil, der Ihnen schwerfällt, damit wieder Zeit für das Miteinander bleibt.', 'Seniorinnen und Senioren betreuen wir auch über die Pflege hinaus: beim Spaziergang, im Gespräch, im Alltag.'], img: 'spaziergang', alt: 'Pflegerin hält lächelnd die Hand eines älteren Herrn', pos: '50% 40%' })
    + ablauf() + kontakt(root, 'Ambulante Tourenpflege')
}
const schule = {
  slug: 'kita-schulbegleitung', title: 'Kita- und Schulbegleitung in Hannover | AURA Pflegedienst',
  desc: 'Individuelle 1:1-Begleitung für Kinder und Jugendliche mit besonderem Förderbedarf in Kita und Schule in Hannover.',
  body: root => seitenkopf(root, { titel: 'Eine feste Person an der Seite Ihres Kindes', text: 'Wir begleiten Kinder und Jugendliche mit besonderem Förderbedarf, chronischer Erkrankung oder Behinderung durch den Tag in Kita und Schule.', img: 'schule', alt: L('kita-schulbegleitung').alt, pos: '46% 50%' })
    + aufgaben('So begleiten wir', 'Die Begleitung ist nur für Ihr Kind da und richtet sich nach dem, was es gerade braucht.', [
      ['Im Unterricht', 'Hilfe bei Aufgaben und beim Organisieren des Schulalltags.'],
      ['In der Gruppe', 'Unterstützung beim Ankommen in der Klasse und beim Umgang mit anderen Kindern.'],
      ['Bei der Gesundheit', 'Medizinische Begleitung für Kinder mit chronischer Erkrankung oder Behinderung.'],
      ['Auf dem Weg zur Selbstständigkeit', 'Wir trauen Ihrem Kind etwas zu und helfen ihm, immer mehr allein zu schaffen.'],
      ['Durch Fachleute', 'Unsere Begleitungen bringen Erfahrung aus Pädagogik und Pflege mit.']])
    + ablauf('So kommt Ihr Kind zu seiner Begleitung') + kontakt(root, 'Kita- und Schulbegleitung')
}
const intensiv = {
  slug: 'intensivpflege', title: 'Außerklinische Intensivpflege in Hannover | AURA Pflegedienst',
  desc: 'Außerklinische 1:1-Intensivpflege zu Hause in Hannover, bis zu 24 Stunden am Tag. Mit Überleitung aus Klinik oder Reha.',
  body: root => seitenkopf(root, { titel: 'Intensivpflege, dort wo Sie zu Hause sind', text: 'Eine Pflegefachkraft ist nur für einen Menschen da, im Schichtdienst und bis zu 24 Stunden am Tag.', img: 'intensiv', alt: L('intensivpflege').alt, pos: '50% 48%' })
    + aufgaben('Versorgung in einer Hand', 'Medizinische Sicherheit und ein möglichst normaler Alltag gehören für uns zusammen.', [
      ['Überwachung und Beatmung', 'Wir kontrollieren die Vitalwerte und unterstützen bei der Beatmung.'],
      ['Spezielle Pflege', 'Zum Beispiel die Versorgung eines Ports.'],
      ['Körperpflege, Ernährung, Bewegung', 'Hilfe im Alltag, abgestimmt auf Kraft und Tagesform.'],
      ['Überleitung nach Hause', 'Wir organisieren den Wechsel aus Klinik oder Reha in die eigene Wohnung.'],
      ['Anträge und Kostenträger', 'Wir unterstützen beim Antrag und sprechen mit den zuständigen Stellen.']])
    + einschub(root, { titel: 'Sie planen gerade die Entlassung aus der Klinik?', absaetze: ['Dann rufen Sie uns möglichst früh an. Das erste Gespräch kann auch im Krankenhaus oder in der Reha stattfinden.', 'Gemeinsam klären wir, welche Versorgung zu Hause gebraucht wird und was vorher beantragt werden muss.'], img: 'vertrauen', alt: 'Pflegefachkraft umarmt einen lächelnden älteren Mann', pos: '50% 30%' })
    + ablauf() + kontakt(root, 'Intensivpflege zu Hause')
}
const psyche = {
  slug: 'ambulante-psychiatrische-pflege', title: 'Ambulante psychiatrische Pflege in Hannover | AURA Pflegedienst',
  desc: 'Hilfe bei psychischer Erkrankung, zu Hause in der Region Hannover: Krisenrufbereitschaft, Tagesstruktur, Medikamente und Begleitung zu Terminen.',
  body: root => seitenkopf(root, { titel: 'Sie müssen da nicht allein durch', text: 'Wir besuchen Menschen, deren Alltag durch eine psychische Erkrankung schwer geworden ist. Zu Hause, auf Augenhöhe und in Ihrem Tempo.', img: 'gespraech', alt: L('ambulante-psychiatrische-pflege').alt, pos: '2% 50%', extra: '<a class="textlink" href="tel:+4915115343724">Direkt zur Fachbereichsleitung: 0151&nbsp;15343724</a>' })
    + aufgaben('Wobei wir helfen', 'Am Anfang steht ein persönliches Gespräch. Die Ziele legen Sie gemeinsam mit Ihrer festen Bezugsperson fest.', [
      ['In akuten Krisen', 'Wir sind ansprechbar, wenn es schnell gehen muss, auch über eine Krisenrufbereitschaft.'],
      ['Krisen früh erkennen', 'Sie üben, Warnzeichen wahrzunehmen und gut mit ihnen umzugehen.'],
      ['Ein Tag mit Struktur', 'Schritt für Schritt entsteht ein Alltag, der wieder trägt.'],
      ['Umgang mit Medikamenten', 'Unterstützung bei der Einnahme, beim Überblick und bei Fragen.'],
      ['Begleitung zu Terminen', 'Zur Behandlung oder zum Amt. Sie gehen nicht allein.'],
      ['Angehörige einbeziehen', 'Nur wenn Sie das möchten.']])
    + `<section class="menschen"><div class="rahmen"><div class="menschen-kopf"><h2>Ihr Team für psychiatrische Pflege</h2><p>In einer akuten Notlage mit Gefahr für Leib und Leben wählen Sie bitte den Notruf <a href="tel:112">112</a>.</p></div>${teamListe(root, ['janiszewski', 'mehrabi', 'sonkin'])}</div></section>`
    + ablauf() + kontakt(root, 'Ambulante psychiatrische Pflege')
}
const ueber = {
  slug: 'ueber-uns', title: 'Über uns | AURA Pflegedienst Hannover',
  desc: 'AURA Pflegedienst GmbH aus Hannover: mehr als 17 Jahre Erfahrung in Pflege und Begleitung, über 55 Mitarbeitende.',
  body: root => seitenkopf(root, { titel: 'Wir halten, was im Leben wichtig ist', text: 'Zwei Hände, die etwas Lebendiges schützen: Unser Logo zeigt, wie wir Pflege verstehen. Seit mehr als 17 Jahren sammeln wir Erfahrung darin, Menschen in Hannover zu pflegen und zu begleiten.', img: 'spaziergang', alt: 'Pflegerin hält lächelnd die Hand eines älteren Herrn', pos: '55% 40%' })
    + aufgaben('Woran Sie uns messen können', 'Ein würdevolles Leben ist keine Selbstverständlichkeit. Es ist ein Recht, in jeder Lebensphase.', [
      ['Empathie', 'Wir hören erst zu und handeln dann.'], ['Würde und Respekt', 'In Ihrer Wohnung sind wir Gast und verhalten uns auch so.'],
      ['Fachkompetenz', 'Unsere Teams bestehen aus ausgebildeten Fachkräften und bilden sich laufend fort.'], ['Zuverlässigkeit', 'Was vereinbart ist, gilt.'],
      ['Fairness und Transparenz', 'Sie wissen, was eine Leistung kostet und wofür sie gut ist.'], ['Selbstbestimmung', 'Sie entscheiden, wie Sie leben möchten. Wir helfen dabei.']])
    + `<section class="menschen"><div class="rahmen"><div class="menschen-kopf"><h2>Wer hinter AURA steht</h2><p>Dazu kommen über 55 Mitarbeitende: Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die aus anderen Berufen zu uns gefunden haben.</p></div>${teamListe(root)}</div></section>`
    + ablauf() + kontakt(root)
}
const stelle = (titel, text, betreff) => `<li><div><h3>${titel}</h3><p>${text}</p></div><a class="knopf knopf-dunkel" href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + betreff)}">Per E-Mail bewerben</a></li>`
const karriere = {
  slug: 'karriere', title: 'Jobs in Pflege und Schulbegleitung | AURA Pflegedienst Hannover', kontaktUnten: false,
  desc: 'Offene Stellen bei AURA in Hannover: Pflegefachkraft in der Intensivpflege, pädagogische Pflegekraft und Quereinstieg in der Schulbegleitung.',
  body: root => seitenkopf(root, { titel: 'Arbeiten, wo man sich gegenseitig trägt', text: 'Über 55 Kolleginnen und Kollegen pflegen und begleiten bei AURA. Wir suchen Verstärkung in Hannover.', img: 'vertrauen', alt: 'Pflegefachkraft umarmt einen lächelnden älteren Mann', pos: '45% 30%', extra: '<a class="textlink" href="#stellen">Offene Stellen ansehen</a>' })
    + `<section class="stellen" id="stellen"><div class="rahmen"><h2>Offene Stellen</h2><ul>${
      stelle('Pflegefachkraft (m/w/d) in der außerklinischen Intensivpflege', 'Sie versorgen einen Menschen zu Hause, in der Eins-zu-eins-Betreuung.', 'Pflegefachkraft Intensivpflege')
      + stelle('Pädagogische Pflegekraft (m/w/d) in der Schul- und Kitabegleitung', 'Sie begleiten ein Kind mit besonderem Förderbedarf durch seinen Tag.', 'Pädagogische Pflegekraft')
      + stelle('Quereinstieg (m/w/d) in der Schul- und Kitabegleitung', 'Sie kommen aus einem anderen Beruf, arbeiten gern mit Kindern und übernehmen Verantwortung.', 'Quereinstieg Schulbegleitung')
      + stelle('Nichts Passendes dabei?', 'Schreiben Sie uns trotzdem und sagen Sie, welcher Bereich Sie interessiert.', 'Initiativbewerbung')}</ul></div></section>`
    + aufgaben('Das haben Sie davon', 'Gute Pflege gelingt nur, wenn es auch den Pflegenden gut geht.', [
      ['Fortbildung', 'Zu 100 Prozent bezahlt, mit Zertifikat. Bei den Themen reden Sie mit.'], ['Feste Ansprechperson', 'Auch vor und nach dem Dienst erreichbar.'],
      ['Austausch', 'Regelmäßige Teambesprechungen und Supervision.'], ['Faire Bezahlung', 'Sie richtet sich nach Ihrer Qualifikation und Ihrer täglichen Arbeit.']])
    + `<section class="ablauf"><div class="rahmen"><div class="ablauf-kopf"><h2>So läuft Ihre Bewerbung</h2><p class="gross">Eine kurze Nachricht genügt für den Anfang.</p></div><ol class="schritte" data-ranke><li><h3>Sie schreiben uns</h3><p>Per E-Mail, mit dem Bereich, der Sie interessiert.</p></li><li><h3>Wir rufen zurück</h3><p>In Ruhe besprechen wir Ihre Fragen und Möglichkeiten.</p></li><li><h3>Wir planen Ihren Start</h3><p>Wenn es für beide Seiten passt, vereinbaren wir die nächsten Schritte.</p></li></ol></div></section>`
}
const kontaktSeite = {
  slug: 'kontakt', title: 'Kontakt | AURA Pflegedienst Hannover',
  desc: 'AURA Pflegedienst, Sokelantstraße 5, 30165 Hannover. Telefon 0511 899 491 00, Montag bis Freitag 8 bis 16 Uhr.',
  body: root => `<div class="kontakt-solo">${kontakt(root, '', true).replace('<h2 id="kontakt-t">', '<h1 id="kontakt-t">').replace('brauchen</h2>', 'brauchen</h1>')}</div>` + ablauf('Was nach Ihrem Anruf passiert')
}

export const pages = [start, tour, schule, intensiv, psyche, ueber, karriere, kontaktSeite]
