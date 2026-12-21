// Entwurf 6 „Flyer“: Farben, Schriften und Texte aus dem Flyer zur ambulanten psychiatrischen Pflege
import * as t from './teile.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
const { R, bild, icon, firma, stimmen } = t
const L = t.leistungen
const punkt = s => `<li>${s}</li>`
const ziele = ['Sicherung Ihrer Lebensqualität und Schaffung eines günstigen Behandlungsumfeldes', 'Förderung Ihrer Selbständigkeit und Eigenverantwortlichkeit im Alltag', 'Souveränität und Autonomie im Umgang mit krankheitsbedingten Schwierigkeiten', 'Vermeidung von Klinikaufenthalten', 'Akzeptanz und Entstigmatisierung psychischer Erkrankungen in Ihrem Lebensumfeld durch Einbeziehung und Beratung von Angehörigen']
const auch = ['Unterstützung in akuten Krisensituationen (inklusive Krisenrufbereitschaft)', 'Training in Früherkennung, Umgang mit und Vorbeugung psychischer Krisen', 'Unterstützung beim Aufbau einer sinnstiftenden Tagesstruktur', 'Unterstützung im Umgang mit Medikamenten', 'Begleitung zu Behandlungs- und Behördenterminen', 'Koordination weiterer Hilfen']
const ansprech = [
  ['janiszewski', 'Maxim Janiszewski', 'Fachbereichsleitung Psychiatrie', '0151 15343724', 'Unsere Aufgabe ist nicht, Menschen zur Einsicht in unsere Vorstellungen zu bewegen, sondern Einsicht in ihre Lebenswelt zu gewinnen.', '50% 20%'],
  ['mehrabi', 'Yasamin Mehrabi', 'Leitung Pflegemanagement', '0151 15328004', 'Veränderung beginnt dort, wo Menschen sich angenommen fühlen. Ihr Weg verdient Verständnis. Ihr Tempo verdient Respekt.', '50% 12%'],
  ['sonkin', 'Dana Leona Sonkin', 'Diplom-Psychologin', '', 'Ich möchte verstehen, was Sie bewegt und was Ihnen Halt gibt. Sie bringen Ihre Erfahrungen mit, ich meine Perspektive. Gemeinsam finden wir Schritte, die zu Ihnen passen.', '50% 12%']
]
const karten = [
  ['v2-zuhause', 'Pflegerin legt einer Seniorin im Sessel die Strickjacke um', '60% 40%', 'Ambulante Tourenpflege', L[0].kurz],
  ['schule', L[1].alt, '55% 40%', 'Kita- und Schulbegleitung', L[1].kurz],
  ['intensiv', L[2].alt, '50% 40%', 'Intensivpflege zu Hause', L[2].kurz],
  ['gespraech', L[3].alt, '15% 50%', 'Ambulante psychiatrische Pflege', L[3].kurz]
]
const tel = n => `<a href="tel:+49${n.replace(/^0|\s/g, '')}">${n}</a>`

export const v6 = () => t.seite(`
<section class="held" id="oben"><i class="kreis k1"></i><i class="kreis k2"></i><div class="r held-raster">
  <div class="held-text">
    <p class="gruss">Schön, dass Sie da sind!</p>
    <h1>Pflege für mehr Würde und Stabilität in Ihrem Leben</h1>
    <p class="gross">Die AURA Pflegedienst GmbH begleitet Menschen in Hannover zu Hause, im Alltag und in der Schule. Mit fachlicher Kompetenz, persönlichem Engagement und Einfühlungsvermögen.</p>
    <ul class="dreiklang"><li>Einfühlsam</li><li>Kompetent</li><li>Ganzheitlich</li></ul>
    <p class="knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren</a>${t.anrufen('knopf knopf-rand')}</p>
  </div>
  <div class="held-bild">${bild(R, 'vorlesen', 'Pflegerin liest einer lächelnden Seniorin auf dem Sofa vor', '30% 40%', 'fetchpriority="high"')}
    ${t.siegelNeu('neu-siegel')}
    <p class="zufrieden"><b>110+</b><span>zufriedene Klient:innen</span>${t.sterne}</p></div>
</div></section>

<section class="zahlen-band" aria-label="AURA in Zahlen"><div class="r">${t.zahlenListe()}</div></section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="kopf-paar"><h2 id="l-t">Unsere Leistungen</h2><p class="gross">Wir richten jede Leistung nach Ihren persönlichen Bedürfnissen aus, von der ambulanten Unterstützung bis zur Intensivpflege.</p></div>
  <ul class="karten">${karten.map(([img, alt, pos, n, k], x) => `<li>${bild(R, img, alt, pos, 'loading="lazy"')}${x === 3 ? '<em class="neu">Neu</em>' : ''}<h3>${n}</h3><p>${k}</p><a href="#anfrage" data-thema="${n}">Termin vereinbaren<span class="nv"> für ${n}</span></a></li>`).join('')}</ul>
  <ul class="weitere">${t.weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="ueber" id="ueber" aria-labelledby="u-t"><div class="r ueber-raster">
  <div class="ueber-bild">${bild(R, 'spaziergang', 'Pflegerin hält die Hand eines älteren Herrn, beide lächeln', '50% 30%', 'loading="lazy"')}</div>
  <div><h2 id="u-t">Hand in Hand mit einer festen Bezugsperson an Ihrer Seite</h2>
    <p class="gross">Bei der AURA Pflegedienst GmbH steht der Mensch im Mittelpunkt. Jeder Mensch hat das Recht auf ein würdevolles und selbstbestimmtes Leben.</p>
    <dl class="werte">${t.gruende.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <p class="schluss">Innere Stärke und Zuversicht.</p></div>
</div></section>

<section class="psyche" id="psyche" aria-labelledby="p-t"><i class="kreis k3"></i><div class="r">
  <div class="psyche-kopf"><em class="neu">Neu bei AURA</em><h2 id="p-t">Ambulante psychiatrische Pflege</h2>
    <p class="gross">Gerade in Krisenzeiten, wenn Halt und Orientierung fehlen, kann das Gefühl entstehen, unverstanden zu sein. In solchen schweren Zeiten sind wir für Sie da. Gemeinsam und mit etwas Zeit lassen sich Krisen überwinden.</p></div>
  <div class="psyche-raster">
    <div class="spalte"><h3>Wir begleiten Sie zu den Zielen wie:</h3><ul class="orange">${ziele.map(punkt).join('')}</ul></div>
    <div class="spalte"><h3>Wir bieten Ihnen auch selbstverständlich an:</h3><ul class="orange">${auch.map(punkt).join('')}</ul></div>
    <div class="kasse"><p>Ambulante psychiatrische Pflege (APP), auch psychiatrische häusliche Krankenpflege (pHKP) genannt, ist eine Kassenleistung und kann von Psychiatern und Psychotherapeut:innen verordnet werden.</p><p class="schluss">Wir beraten Sie gerne.</p>${t.anrufen('knopf')}</div>
  </div>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="kopf-paar"><h2 id="t-t">Ihre Ansprechpartner</h2><p class="gross">Die AURA Pflegedienst GmbH wird von Geschäftsführer Jan-Henrik Ahrens geleitet. Klare Zuständigkeiten und persönliche Ansprechpartner sorgen dafür, dass Sie sich gut begleitet fühlen.</p></div>
  <ul class="personen">${ansprech.map(([i, n, f, tl, q, p]) => `<li>${bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"')}<div><h3>${n}</h3><p class="rolle">${f}</p>${tl ? `<p class="tel">${tel(tl)}</p>` : ''}</div><blockquote>„${q}“</blockquote></li>`).join('')}</ul>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r">
  <h2 id="a-t">So beginnt Ihre Betreuung</h2>
  <ol class="schritte">${t.schritte.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r">
  <div class="kopf-paar"><h2 id="s-t">Was Klient:innen über uns sagen</h2><p class="gross">Eine Auswahl aus 33 Google-Bewertungen. ${t.google}</p></div>
  <ul class="zitate">${[0, 2, 3].map(n => `<li>${t.sterne}<blockquote>„${stimmen[n][0]}“</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p></li>`).join('')}</ul>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><i class="kreis k4"></i><div class="r karriere-raster">
  <div><h2 id="k-t">Gestalten Sie Ihre Zukunft und werden Sie Teil unseres Teams</h2>
    <ul class="orange">${t.jobPunkte.map(punkt).join('')}</ul>
    <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><b>${a}</b><span>${b}</span></a></li>`).join('')}</ul></div>
  <div class="karriere-bild">${bild(R, 'vertrauen', 'Pflegerin umarmt einen älteren Herrn, beide lächeln in die Kamera', '50% 30%', 'loading="lazy"')}</div>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r fragen-raster">
  <div><h2 id="f-t">Häufige Fragen</h2><p class="gross">Unser Team berät Sie persönlich und unverbindlich.</p></div>
  <div>${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kontakt-raster">
  <div><h2 id="c-t">Wir freuen uns darauf, Sie kennenzulernen</h2><p class="gross">Sie erreichen uns telefonisch, per E-Mail oder über unser Kontaktformular.</p>${t.daten()}</div>
  <div class="formkarte" id="anfrage"><h3>Termin vereinbaren</h3><p class="t-unter">In vier kurzen Schritten. Wir rufen Sie zurück.</p>${t.trichter()}</div>
</div></section>`, { kopf: kopf.replace('>Beratung anfragen<', '>Termin vereinbaren<'), fuss: fussVoll })
