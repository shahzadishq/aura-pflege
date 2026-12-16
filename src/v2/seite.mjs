import { firma, icon, anrufen, bild, leistungen } from '../parts.mjs'
import { stimmen, team, stern } from '../pages.mjs'
import { trichter } from '../formular.mjs'

/* Häuser der Tour: freigestellte KI-Fotos, jede Station im Licht ihrer Tageszeit. Zweiter Wert: Höhe im Verhältnis zueinander */
const szene = (name, hoehe, b, h) => `<img class="haus" src="../assets/img/haus-${name}.webp" alt="" width="${b}" height="${h}" style="--k:${hoehe}" loading="lazy">`

const stationen = [
  { zeit: '07:00', name: 'Ambulante Tourenpflege', text: leistungen[0].kurz, img: 'v2-zuhause', pos: '50% 8%', alt: 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', betreff: 'Ambulante Tourenpflege',
    haus: szene('altbau', 1.08, 1393, 760) },
  { zeit: '08:00', name: 'Kita- und Schulbegleitung', text: leistungen[1].kurz, img: 'v2-schule', pos: '50% 18%', alt: 'Schulbegleiterin und Junge arbeiten gemeinsam an einem Heft', betreff: 'Kita- und Schulbegleitung',
    haus: szene('schule', 0.88, 1655, 620) },
  { zeit: '10:00', name: 'Medizinische Schulbegleitung', text: 'Kinder und Jugendliche mit chronischer Erkrankung oder Behinderung kommen sicher durch den Schultag.', img: 'v2-schulflur', pos: '50% 34%', alt: 'Pfleger hockt im Schulflur neben einem Mädchen im Rollstuhl, beide lachen', betreff: 'Kita- und Schulbegleitung',
    haus: szene('schulhaus', 0.76, 1832, 540) },
  { zeit: '12:00', name: 'Gesundheitsberatung', text: 'Fachkundiger Rat zu Vorbeugung, Gesundheit und Wohlbefinden. Am Telefon, im Büro oder bei Ihnen.', img: 'v2-beratung', pos: '50% 24%', alt: 'Pflegefachkraft berät eine Seniorin am Küchentisch', betreff: 'Etwas anderes',
    haus: szene('buero', 1.0, 890, 740) },
  { zeit: '15:00', name: 'Seniorenbetreuung', text: 'Persönliche Begleitung für ein aktives und selbstbestimmtes Leben im Alter. Im Gespräch, beim Spaziergang, im Alltag.', img: 'v2-spaziergang', pos: '50% 34%', alt: 'Pflegerin und Senior im Rollstuhl lachen zusammen im Park', betreff: 'Ambulante Tourenpflege',
    haus: szene('park', 0.94, 1576, 640) },
  { zeit: '18:00', name: 'Ambulante psychiatrische Pflege', text: leistungen[3].kurz, img: 'v2-gespraech', pos: '50% 22%', alt: 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', betreff: 'Ambulante psychiatrische Pflege', neu: true,
    haus: szene('abend', 1.12, 1532, 800) },
  { zeit: '22:00', name: 'Intensivpflege zu Hause', text: leistungen[2].kurz, img: 'v2-intensiv', pos: '50% 26%', alt: 'Pfleger sitzt nachts am Bett und hält die Hand eines älteren Mannes', betreff: 'Intensivpflege zu Hause',
    haus: szene('nacht', 0.94, 1103, 680) }
]

// Foto-Auto (KI-Bild, Logo nachträglich auf die Türen gesetzt). Die Felgen liegen einzeln darüber und drehen sich
const auto = `<span class="auto" aria-hidden="true"><img src="../assets/img/auto.webp" alt="" width="1100" height="429"><img class="rad rad-h" src="../assets/img/rad-hinten.webp" alt=""><img class="rad rad-v" src="../assets/img/rad-vorn.webp" alt=""><i class="kegel"></i></span>`

const pause = `<button type="button" class="ruhe" aria-label="Animationen anhalten"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="p-halt" d="M7 4.500v11M13 4.500v11" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path class="p-los" d="M6.500 4v12l9.500-6Z" fill="currentColor"/></svg></button>`

export const seiteV2 = root => `<!doctype html>
<html lang="de" data-zeit="mittag">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ambulanter Pflegedienst Hannover | AURA Pflegedienst</title>
<meta name="description" content="Ein Tag mit AURA: ambulante Pflege, Intensivpflege, psychiatrische Pflege und Schulbegleitung in Hannover.">
<meta name="robots" content="noindex">
<link rel="icon" href="${root}assets/img/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script>(function(d,r){try{var v=localStorage.getItem('aura-ruhe');if(v)r=v==='1'}catch(e){}d.classList.add(r?'ruhig':'bewegt');
var q=(location.search.match(/zeit=(\\w+)/)||[])[1],h=+new Intl.DateTimeFormat('de-DE',{hour:'numeric',hourCycle:'h23',timeZone:'Europe/Berlin'}).format(new Date()).replace(/\\D/g,'');
d.dataset.zeit=/^(morgen|mittag|abend|nacht)$/.test(q)?q:h<5||h>20?'nacht':h<10?'morgen':h<17?'mittag':'abend'})(document.documentElement,matchMedia('(prefers-reduced-motion:reduce)').matches)</script>
</head>
<body>
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
<header class="leiste"><div class="r leiste-zeile">
  <a class="marke" href="#oben"><img src="${root}assets/img/logo.svg" alt="AURA Pflegedienst" width="755" height="282"></a>
  <button type="button" class="menue-knopf" aria-expanded="false" aria-controls="menue">Menü</button>
  <nav id="menue" aria-label="Hauptmenü"><a href="#tour">Leistungen</a><a href="#ueber">Über uns</a><a href="#team">Team</a><a href="#karriere">Karriere</a><a href="#nachricht">Kontakt</a></nav>
  ${anrufen('knopf')}
</div></header>
<main id="inhalt">

<section class="auf" id="oben">
  <div class="buehne"><i class="foto"></i><i class="gestirn"></i><i class="foto foto-vorn"></i></div><i class="schleier"></i>
  <div class="r auf-raster">
    <div class="auf-text">
      <h1><span><em data-gruss>Guten Tag</em>, Hannover.</span> <span data-zusatz>Wir sind schon unterwegs.</span></h1>
      <p>Ihr ambulanter Pflegedienst kommt zu Ihnen: mit Pflege zu Hause, Intensivpflege, psychiatrischer Pflege und Begleitung in Kita und Schule.</p>
      <p class="paar-knoepfe">${anrufen('knopf')}<a class="knopf knopf-hell" href="#tour">Einen Tag mitfahren</a></p>
    </div>
    <img class="paar" src="${root}assets/img/paar.webp" alt="Pflegerin und Klient im Rollstuhl lächeln in die Kamera" fetchpriority="high">
  </div>
  <div class="auf-auto">${auto}</div>
  ${pause}
</section>

<section class="ueber" id="ueber" aria-labelledby="ueber-t"><div class="r">
  <h2 id="ueber-t">Ihre Lebensqualität steht im Mittelpunkt</h2>
  <div class="kacheln">
    <div class="k-bild">${bild(root, 'v2-spaziergang', 'Pflegerin und Senior im Rollstuhl lachen zusammen im Park', '50% 40%', 'loading="lazy"')}</div>
    ${[[110, 'Klientinnen und Klienten', 'k-blau'], [17, 'Jahre Erfahrung', 'k-orange']].map(([n, t, k]) => `<div class="k-zahl ${k}"><b><span data-zahl>${n}</span>+</b>${t}</div>`).join('')}
    <div class="k-text"><p>Ein würdevolles Leben ist keine Selbstverständlichkeit, sondern ein Recht. Wir begleiten Sie und Ihre Angehörigen mit Herz und Fachwissen, damit Sie sich sicher und geborgen fühlen.</p></div>
    ${[[55, 'Mitarbeitende', 'k-blatt'], [5, 'Auszeichnungen', 'k-tinte']].map(([n, t, k]) => `<div class="k-zahl ${k}"><b><span data-zahl>${n}</span>+</b>${t}</div>`).join('')}
    <ul class="k-gruende">${[[icon.herz, 'Persönliche Betreuung', 'Ein Pflegekonzept, das zu Ihrem Leben passt.'], [icon.person, 'Qualifizierte Fachkräfte', 'Ein erfahrenes Team, zuverlässig und sorgfältig.'], [icon.rat, 'Faire Preise', 'Auf Ihr Budget abgestimmt, ohne Abstriche bei der Qualität.']].map(([i, a, b]) => `<li>${i}<div><b>${a}</b>${b}</div></li>`).join('')}</ul>
  </div>
</div></section>

<section class="tour" id="tour" aria-labelledby="tour-t">
  <div class="tour-himmel"><i class="sterne-feld"></i><i class="gestirn"></i></div>
  <div class="tour-fern"><img src="../assets/img/haus-stadt.webp" alt="" width="2233" height="329" loading="lazy"></div>
  <div class="tour-uhr" aria-hidden="true"><span data-uhr>07:00</span><i><b></b></i></div>
  <a class="tour-weiter" href="#ablauf">Tour überspringen</a>
  <div class="tour-spur">
    <div class="tour-start"><h2 id="tour-t">Ein Tag unterwegs mit AURA</h2><p>Sieben Stationen, sieben Arten zu helfen. Die Uhrzeiten sind nur ein Beispiel: Wir kommen, wenn Sie uns brauchen.</p></div>
    ${stationen.map(s => `<article class="halt-stelle">${s.haus}<div class="tafel"><div class="tafel-bild">${bild(root, s.img, s.alt, s.pos, 'loading="lazy"')}<time>${s.zeit}</time></div><div class="tafel-text"><h3>${s.name}</h3><p>${s.text}</p><a href="#nachricht">Beratung anfragen<span class="nv"> zu ${s.name}</span></a>${s.neu ? '<span class="neu">Neu bei AURA</span>' : ''}</div></div></article>`).join('')}
  </div>
  <div class="gehweg"></div><div class="strasse"><i></i></div>
  <div class="tour-auto">${auto}</div>
</section>

<section class="ablauf" id="ablauf" aria-labelledby="ablauf-t"><div class="r">
  <h2 id="ablauf-t">In vier Stufen zu Ihrem festen Team</h2>
  <ol class="treppe">${[['Erstgespräch', 'Am Telefon, bei Ihnen zu Hause oder noch in der Klinik. Unverbindlich.'], ['Pflegeplan', 'Gemeinsam legen wir fest, wer wann kommt und worauf es Ihnen ankommt.'], ['Anträge und Kosten', 'Wir helfen beim Ausfüllen und sprechen mit Kostenträgern und Behörden.'], ['Feste Betreuung', 'Ihr Team übernimmt. Ändert sich Ihr Bedarf, passen wir den Plan an.']].map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="team" id="team" aria-labelledby="team-t"><div class="r">
  <h2 id="team-t">Wer hinter AURA steht</h2>
  <ul>${team.map(([i, n, f, p]) => `<li><div>${bild(root, i, `Porträt von ${n}`, p, 'loading="lazy"')}</div><h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

<section class="post" id="stimmen" aria-labelledby="post-t"><div class="r post-raster">
  <div><h2 id="post-t">Post von Klienten und Kollegen</h2>
    <p>Eine Auswahl aus 33 Google-Bewertungen und Stimmen aus unserem Team. <a href="${firma.karte}" rel="noopener">Alle Bewertungen bei Google</a></p>
    <div class="post-knoepfe"><button type="button" class="knopf" data-post>Nächste Karte</button><span data-post-nr aria-hidden="true">1 / ${stimmen.length}</span></div></div>
  <ul class="stapel">${stimmen.map(([t, n, r]) => `<li><div class="post-text">${r ? '<p class="aus-team">Aus unserem Team</p>' : `<p class="sterne" role="img" aria-label="5 von 5 Sternen">${stern.repeat(5)}</p>`}<blockquote>${t}</blockquote></div><div class="post-seite" ><span class="marke-post" aria-hidden="true"><img src="${root}assets/img/favicon.svg" alt=""></span><p><b>${n}</b>${r ? r + ' bei AURA' : 'Google-Bewertung'}</p><i></i><i></i></div></li>`).join('')}</ul>
</div></section>

<section class="psyche" id="psychiatrie" aria-labelledby="psyche-t"><div class="r psyche-raster">
  <div><span class="neu">Neu in unserem Angebot</span><h2 id="psyche-t">Ambulante psychiatrische Pflege</h2>
    <p>Wir begleiten Menschen mit psychischer Erkrankung einfühlsam und kompetent, direkt bei ihnen zu Hause in der Region Hannover.</p>
    <ul>${['Hilfe in akuten Krisen, mit Krisenrufbereitschaft', 'Schritt für Schritt zu einer Tagesstruktur, die trägt', 'Unterstützung beim Umgang mit Medikamenten', 'Begleitung zu Behandlung und Behörden'].map(t => `<li>${t}</li>`).join('')}</ul>
    <a class="knopf" href="tel:+4915115343724">${icon.telefon}<span>0151 15343724</span></a><p class="klein">Maxim Janiszewski, Fachbereichsleitung Psychiatrie</p></div>
  <div class="psyche-bild">${bild(root, 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch, abends im Wohnzimmer', '50% 50%', 'loading="lazy"')}</div>
</div></section>

<section class="einstieg" id="karriere" aria-labelledby="einstieg-t"><div class="r einstieg-raster">
  <div class="einstieg-bild">${bild(root, 'tour-karte', 'Mitarbeiterin von AURA an der offenen Tür des Dienstwagens', '50% 20%', 'loading="lazy"')}</div>
  <div><h2 id="einstieg-t">Steigen Sie bei uns ein</h2><p>Fortbildungen zu 100 Prozent bezahlt, eine feste Ansprechperson vor und nach dem Dienst, Supervision und faire Bezahlung.</p>
    <ul>${[['Pflegefachkraft (m/w/d)', 'Außerklinische Intensivpflege'], ['Pädagogische Pflegekraft (m/w/d)', 'Schul- und Kitabegleitung'], ['Quereinstieg (m/w/d)', 'Schul- und Kitabegleitung']].map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span><span class="bewerben">Bewerben</span></a></li>`).join('')}</ul></div>
</div></section>

<section class="kontakt" id="nachricht" aria-labelledby="kontakt-t">
  <i class="sterne-feld"></i><i class="mond"></i>
  <div class="r kontakt-raster">
    <div><h2 id="kontakt-t">Wen dürfen wir morgen besuchen?</h2>
      <ul class="daten">${[[icon.telefon, 'Telefon', `<a href="${firma.telHref}">${firma.tel}</a>`], [icon.uhr, 'Bürozeiten', firma.zeiten], [icon.mail, 'E-Mail', `<a href="mailto:${firma.mail}">${firma.mail}</a>`], [icon.ort, 'Büro', `<a href="${firma.karte}" rel="noopener">${firma.strasse}, ${firma.ort}</a>`]].map(([i, a, b]) => `<li>${i}<div><span>${a}</span>${b}</div></li>`).join('')}</ul>
      <p class="notfall">${icon.notruf}<span>Bei Lebensgefahr wählen Sie bitte sofort den Notruf <a href="tel:112">112</a>.</span></p></div>
    ${trichter()}
  </div>
</section>
</main>
<footer class="fuss">
  <div class="fuss-stadt"><img class="fuss-fern" src="../assets/img/haus-stadt.webp" alt="" width="2233" height="329" loading="lazy"><div class="strasse"><i></i></div><div class="fuss-auto">${auto}</div></div>
  <div class="r fuss-zeile"><img src="${root}assets/img/logo-weiss.svg" alt="AURA Pflegedienst" width="755" height="282" loading="lazy">
    <nav aria-label="Fußzeile"><a href="#tour">Leistungen</a><a href="#ueber">Über uns</a><a href="#karriere">Karriere</a><a href="#nachricht">Kontakt</a></nav>
    <nav aria-label="Rechtliches"><a href="https://aura-pflegedienst.com/impressum/">Impressum</a><a href="https://aura-pflegedienst.com/datenschutz/">Datenschutz</a><a href="https://aura-pflegedienst.com/barrierefreiheit/">Barrierefreiheit</a></nav></div>
  <p class="r recht">© 2026 AURA Pflegedienst GmbH</p>
</footer>
${['gsap', 'ScrollTrigger', 'SplitText', 'lenis'].map(n => `<script src="${root}assets/lib/${n}.min.js" defer></script>`).join('\n')}
<script src="main.js" defer></script>
</body>
</html>
`
