import { leistungen, bild, halt, icon } from './parts.mjs'

// Aussehen des Leistungsbereichs auf der Startseite: 'panorama', 'haende', 'mosaik', 'stapel' oder 'orbit'
const STIL = 'orbit'

const klar = n => n.replace('&shy;', '')
const punkte = l => `<ul class="punkte">${l.punkte.map(p => `<li>${p}</li>`).join('')}</ul>`
const mehr = (l, href) => `<a class="knopf" href="${href(l.slug)}">Mehr erfahren<span class="nur-vorlesen"> über ${klar(l.name)}</span></a>`
const neu = l => (l.neu ? '<span class="neu">Neu bei AURA</span>' : '')
const weitere = [
  ['Seniorenbetreuung', 'Persönliche Begleitung für ein aktives und selbstbestimmtes Leben im Alter.'],
  ['Medizinische Schulbegleitung', 'Kinder und Jugendliche mit chronischer Erkrankung oder Behinderung kommen sicher durch den Schultag.'],
  ['Gesundheitsberatung', 'Fachkundiger Rat zu Vorbeugung, Gesundheit und Wohlbefinden.']
]
const weitereListe = `<ul class="weitere" aria-label="Weitere Leistungen">${weitere.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`

const weitereBunt = `<ul class="weitere weitere-bunt" aria-label="Weitere Leistungen">${weitere.map(([a, b], i) => `<li>${[icon.herz, icon.kind, icon.rat][i]}<h3>${a}</h3><p>${b}</p></li>`).join('')}</ul>`

export const stile = {
  orbit: (root, href) => `<div class="orbit" data-wahl>
    <div class="orbit-mitte">${halt(leistungen.map((l, i) => `<div data-feld class="orbit-feld${i ? '' : ' an'}"><h3>${l.name}</h3><p>${l.kurz}</p><a href="${href(l.slug)}">Mehr erfahren<span class="nur-vorlesen"> über ${klar(l.name)}</span></a></div>`).join(''))}</div>
    ${leistungen.map((l, i) => `<button type="button" class="mond mond-${i}" aria-pressed="${!i}"><span>${bild(root, l.img, '', l.pos, 'loading="lazy"')}</span><b>${l.name}</b></button>`).join('')}
  </div>${weitereBunt}`,

  panorama: (root, href) => `<div class="panorama" data-panorama>
    ${leistungen.map((l, i) => `<article class="tafel${i ? '' : ' an'}">
      ${bild(root, l.img, l.alt, l.pos, 'loading="lazy"')}
      <h3><button type="button" aria-expanded="${!i}" aria-controls="tafel-${i}"><span>${l.name}</span></button></h3>
      <div class="tafel-text" id="tafel-${i}"><p>${l.kurz}</p>${punkte(l)}<p class="karte-fuss">${mehr(l, href)}${neu(l)}</p></div>
    </article>`).join('')}
  </div>${weitereListe}`,

  haende: (root, href) => `<div class="haende" data-haende>
    <div class="haende-bild">${halt(leistungen.map((l, i) => bild(root, l.img, '', l.pos, `class="${i ? '' : 'an'}" loading="lazy"`)).join(''))}</div>
    <ul>${leistungen.map((l, i) => `<li class="${i ? '' : 'an'}"><span class="schale">${bild(root, l.img, l.alt, l.pos, 'loading="lazy"')}</span><h3>${l.name}</h3><p class="gross">${l.kurz}</p>${punkte(l)}<p class="karte-fuss">${mehr(l, href)}${neu(l)}</p></li>`).join('')}</ul>
  </div>${weitereListe}`,

  mosaik: (root, href) => `<ul class="mosaik">
    ${leistungen.map((l, i) => `<li class="feld-bild feld-${i + 1}"><a href="${href(l.slug)}">${bild(root, l.img, l.alt, l.pos, 'loading="lazy"')}<span class="feld-text"><h3>${l.name}</h3><p>${l.kurz}</p></span>${neu(l)}</a></li>`).join('')}
    ${weitere.map(([a, b], i) => `<li class="feld-farbe feld-${i + 5}"><h3>${a}</h3><p>${b}</p></li>`).join('')}
  </ul>`,

  stapel: (root, href) => `<ul class="stapel">
    ${leistungen.map(l => `<li><article class="karte"><div class="karte-text"><h3>${l.name}</h3><p class="gross">${l.kurz}</p>${punkte(l)}<p class="karte-fuss">${mehr(l, href)}${neu(l)}</p></div><div class="karte-bild">${bild(root, l.img, l.alt, l.pos, 'loading="lazy"')}</div></article></li>`).join('')}
  </ul>${weitereListe}`
}
export const leistungsbereich = (root, href) => stile[STIL](root, href)
