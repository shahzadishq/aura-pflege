// Entwurf 10: Menü, fester Kopf, Satz füllt sich, Laufband anhalten, eine Frage zugleich offen
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue'), kopfZeile = $('.kopf')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })

const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))

// Der Satz über AURA färbt sich Wort für Wort, während er durch den Bildschirm wandert
const woerter = $$('.fuellsatz span'), satz = $('.fuellsatz')
const ruhe = matchMedia('(prefers-reduced-motion:reduce)').matches
let geplant = false
const male = () => {
  geplant = false
  kopfZeile.classList.toggle('gerollt', scrollY > 10)
  if (ruhe || !satz) return
  const r = satz.getBoundingClientRect(), h = innerHeight
  const anteil = Math.min(1, Math.max(0, (h * .85 - r.top) / (r.height + h * .35)))
  const bis = Math.round(anteil * woerter.length)
  woerter.forEach((w, n) => w.classList.toggle('an', n < bis))
}
addEventListener('scroll', () => { if (!geplant) { geplant = true; requestAnimationFrame(male) } }, { passive: true })
male()

// Laufband mit Knopf anhalten (zusätzlich hält es beim Darüberfahren und bei Fokus)
const halt = $('.band-halt'), stimmen = $('.stimmen')
halt?.addEventListener('click', () => {
  const an = stimmen.classList.toggle('halt')
  halt.setAttribute('aria-pressed', an); halt.textContent = an ? 'Laufband fortsetzen' : 'Laufband anhalten'
})

auftreten([
  ['.kopfzeile>*, .klein-titel, .auch, .zahlen-reihe li, .gruende li, .weg li, .namen li, .psy-text>*, .kar-raster>div>*, .jobs li, .fragen-kopf, details, .kon-raster>*', ''],
  ['.formkarte', '']
])
