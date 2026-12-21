// Entwurf 7 „Klar“: Hinweisleiste für die neue Leistung, geteilter Einstieg, Leistungen im Wechsel, Zeitleiste
import * as t from './teile.mjs'
import { z, kopf, fussVoll, fragen, jobs } from './v3.mjs'
import { kopfsache } from './v4.mjs'
const { R, bild, icon, firma, stimmen, team, halt } = t
const L = t.leistungen
const reihen = [
  [z.haus, 'Ambulante Tourenpflege', 'Wir unterstützen Sie bei der Grundpflege, Behandlungspflege und im Haushalt. So können Sie weiterhin sicher und selbstbestimmt in Ihrem Zuhause leben.', ['Grundpflege', 'Behandlungspflege', 'Hilfe im Haushalt'], 'v2-beratung', 'Pflegerin berät eine Seniorin am Küchentisch', '50% 40%'],
  [z.schule, 'Kita- und Schulbegleitung', 'Unsere Schulbegleiter:innen unterstützen Kinder und Jugendliche mit Einfühlungsvermögen und fachlicher Kompetenz im Schulalltag.', L[1].punkte, 'v2-schulflur', 'Schulbegleiter und Schülerin im Rollstuhl lachen im Schulflur', '50% 40%'],
  [z.puls, 'Außerklinische Intensivpflege', 'Eine persönliche 1:1-Versorgung durch qualifizierte Pflegefachkräfte in Ihrem Zuhause, bei Bedarf rund um die Uhr.', L[2].punkte, 'v2-intensiv', 'Pfleger hält die Hand eines Patienten, der zu Hause im Pflegebett liegt', '50% 40%'],
  [kopfsache, 'Ambulante psychiatrische Pflege', 'Wir unterstützen Menschen mit psychischen Erkrankungen fachkundig und einfühlsam in ihrem häuslichen Umfeld und begegnen ihnen stets auf Augenhöhe.', t.psychePunkte.slice(0, 3), 'v2-gespraech', 'Zwei Frauen im vertrauten Gespräch im Wohnzimmer', '30% 45%']
]

export const v7 = () => t.seite(`
<section class="held" id="oben">
  <div class="held-text"><div>
    <p class="vorzeile">Ambulanter Pflegedienst in Hannover</p>
    <h1>Professionelle Pflege und individuelle Betreuung</h1>
    <p class="gross">Wir bieten individuelle ambulante Pflege und qualifizierte medizinische Schulbegleitung direkt in Ihrer Region. Mit Herz, Fachwissen und Engagement.</p>
    <p class="knoepfe"><a class="knopf" href="#anfrage">Termin vereinbaren${z.pfeil}</a>${t.anrufen('knopf knopf-hell')}</p>
    <ul class="held-zahlen">${t.zahlen.slice(0, 3).map(([n, w]) => `<li><b>${n}+</b>${w}</li>`).join('')}</ul>
  </div></div>
  <div class="held-foto">${bild(R, 'paar', 'Pflegerin und Senior im Rollstuhl lächeln in die Kamera', '50% 20%', 'fetchpriority="high"')}
    <a class="neu-stempel" href="#psyche"><b>Neu</b><span>Ambulante psychia&shy;trische Pflege</span></a></div>
</section>

<section class="leistungen" id="leistungen" aria-labelledby="l-t"><div class="r">
  <div class="mitte"><h2 id="l-t">Pflege, die sich nach Ihnen richtet</h2><p class="gross">Von der intensivmedizinischen Versorgung bis zur ambulanten Unterstützung, abgestimmt auf Ihre Lebenssituation.</p></div>
  <div class="reihen">${reihen.map(([i, n, k, p, img, alt, pos], x) => `<article class="reihe"${x === 3 ? ' id="psyche"' : ''}><div class="reihe-bild">${bild(R, img, alt, pos, 'loading="lazy"')}</div><div class="reihe-text"><p class="marke-i"><i>${i}</i>${x === 3 ? '<em class="neu">Neu bei AURA</em>' : ''}</p><h3>${n}</h3><p>${k}</p><ul>${p.map(q => `<li>${t.haken}${q}</li>`).join('')}</ul><a class="mehr" href="#anfrage" data-thema="${n === 'Außerklinische Intensivpflege' ? 'Intensivpflege zu Hause' : n}">Termin vereinbaren${z.pfeil}</a></div></article>`).join('')}</div>
  <ul class="weitere">${t.weitere.map(([a, b], x) => `<li><i>${[icon.herz, icon.kind, icon.rat][x]}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="werte" id="ueber" aria-labelledby="u-t"><div class="r werte-raster">
  <div><h2 id="u-t">Wofür AURA steht</h2><p class="gross">Wir verbinden fachgerechte Pflege mit persönlicher Zuwendung und richten unsere Betreuung an Ihren Bedürfnissen aus.</p>
    <p class="werte-foto">${bild(R, 'zuhause', 'Pflegerin und Seniorin schauen gemeinsam ein Fotoalbum an', '30% 50%', 'loading="lazy"')}</p></div>
  <ul class="kacheln">${[['Empathie und Herzlichkeit', 'Wir begegnen jedem Menschen mit Offenheit, Geduld und persönlicher Zuwendung.', icon.herz], ['Würde und Respekt', 'Ihre Wünsche, Gewohnheiten und Ihre Privatsphäre stehen für uns an erster Stelle.', z.schild], ['Faire und transparente Preise', 'Fair kalkuliert und auf Ihre Möglichkeiten abgestimmt, ohne Abstriche bei der Qualität.', z.papier], ['Qualifizierte Pflegefachkräfte', 'Fachliche Kompetenz und persönliches Engagement, zuverlässig und einfühlsam.', icon.person]].map(([a, b, i]) => `<li><i>${i}</i><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>
</div></section>

<section class="ablauf" id="ablauf" aria-labelledby="a-t"><div class="r ablauf-raster">
  <div class="ablauf-kopf"><h2 id="a-t">Vom ersten Gespräch zur verlässlichen Betreuung</h2><p class="gross">Unser Team berät Sie persönlich und unverbindlich.</p>${t.anrufen('knopf')}</div>
  <ol class="zeitleiste">${[['Persönliches Erstgespräch', 'Wir lernen Sie und Ihre Situation kennen: telefonisch, bei Ihnen zu Hause oder direkt in der Klinik.'], ['Individuelle Planung', 'Gemeinsam entwickeln wir ein Pflege- oder Begleitkonzept, das zu Ihrem Alltag passt.'], ['Anträge und Kosten', 'Wir helfen beim Ausfüllen und sprechen mit Kostenträgern und Behörden.'], ['Verlässliche Betreuung', 'Ein festes Pflegeteam und eine feste Ansprechperson, auch außerhalb der regulären Dienstzeiten.']].map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="menschen" id="team" aria-labelledby="t-t"><div class="r">
  <div class="mitte"><h2 id="t-t">Persönlich geführt und nah am Menschen</h2><p class="gross">Klare Zuständigkeiten und persönliche Ansprechpartner für Klient:innen, Angehörige und Mitarbeitende.</p></div>
  <ul class="team">${team.map(([i, n, f, p]) => `<li>${halt(bild(R, i, `Porträt von ${n}`, p, 'loading="lazy"'))}<h3>${n}</h3><p>${f}</p></li>`).join('')}</ul>
</div></section>

<section class="stimmen" aria-labelledby="s-t"><div class="r stimmen-raster">
  <div class="bewertung"><b>5,0</b>${t.sterne}<p>aus 33 Google-Bewertungen</p>${t.google}</div>
  <div><h2 id="s-t" class="nv">Stimmen</h2><figure><blockquote>„${stimmen[2][0]}“</blockquote><figcaption>${t.quelle(stimmen[2])}</figcaption></figure>
  <ul class="klein-zitate">${[0, 3].map(n => `<li><blockquote>„${stimmen[n][0]}“</blockquote><p class="quelle">${t.quelle(stimmen[n])}</p></li>`).join('')}</ul></div>
</div></section>

<section class="karriere" id="karriere" aria-labelledby="k-t"><div class="r karriere-raster">
  <div class="karriere-bild">${bild(R, 'tour-karte', 'Mitarbeiterin von AURA an der offenen Tür des Dienstwagens', '50% 25%', 'loading="lazy"')}</div>
  <div><h2 id="k-t">Werden Sie Teil der AURA-Familie</h2><p class="gross">Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Quereinsteiger:innen.</p>
    <ul class="vorteile">${[['Faire Vergütung', 'Eine attraktive Vergütung, die Sie und Ihre Arbeit wertschätzt.'], ['Struktur', 'Klare Abläufe und zuverlässige Planbarkeit.'], ['Fortbildungen', '100 % finanzierte Fort- und Weiterbildungen mit Zertifikaten.'], ['Teamgeist', 'Ein unterstützendes Team, das Vertrauen lebt.']].map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul>
    <ul class="jobs">${jobs.map(([a, b]) => `<li><a href="mailto:${firma.mail}?subject=${encodeURIComponent('Bewerbung: ' + a + ', ' + b)}"><span><b>${a}</b>${b}</span>${z.pfeil}</a></li>`).join('')}</ul></div>
</div></section>

<section class="fragen" aria-labelledby="f-t"><div class="r">
  <div class="mitte"><h2 id="f-t">Häufige Fragen</h2></div>
  <div class="fragen-raster">${fragen.map(([a, b], x) => `<details name="fragen"${x ? '' : ' open'}><summary>${a}<i></i></summary><p>${b}</p></details>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt" aria-labelledby="c-t"><div class="r kontakt-raster">
  <div class="formkarte" id="anfrage"><h3>Termin vereinbaren</h3>${t.formular()}</div>
  <div><h2 id="c-t">Kontaktieren Sie uns</h2><p class="gross">Wir freuen uns auf Ihre Nachricht!</p>${t.daten()}</div>
</div>${t.stadt()}</section>`, { kopf: kopf.replace('>Beratung anfragen<', `>Termin vereinbaren${z.pfeil}<`), fuss: fussVoll })
