// Entwurf 11: Menü, fester Kopf beim Scrollen, Buchstaben werden dunkel, Stimmen-Slider, Auftauchen, Nach-oben-Knopf
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const ruhe = matchMedia('(prefers-reduced-motion:reduce)').matches
const knopf = $('.menue-knopf'), menue = $('#menue'), kopf = $('.kopf'), oben = $('.nach-oben')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf) }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })

const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))

// Kopf wird fest, sobald die Einstiegsfläche verlassen ist
let geplant = false
const pruefe = () => { geplant = false; const y = scrollY; kopf.classList.toggle('fest', y > 260); oben.classList.toggle('an', y > 900) }
addEventListener('scroll', () => { if (!geplant) { geplant = true; requestAnimationFrame(pruefe) } }, { passive: true }); pruefe()

// Überschriften: Buchstaben einzeln, werden nacheinander dunkel
$$('.zeichen').forEach(h => {
  let n = 0
  h.innerHTML = h.textContent.split(' ').map(w => `<span class="wort" style="display:inline-block">${[...w].map(c => `<span class="b" style="transition-delay:${(n++) * 22}ms">${c}</span>`).join('')}</span>`).join(' ')
  h.setAttribute('aria-label', h.textContent); h.querySelectorAll('.wort').forEach(w => w.setAttribute('aria-hidden', 'true'))
})
// Karten und Blöcke tauchen auf
const auf = '.u-bilder, .u-punkte li, .u-box, .l-karten>li, .l-leiste, .hp-motto, .pfeilliste li, .st-band>li, .g-bilder li, .band-zahlen li, .t-karten>li, .k-jobs li, .fr-karte, .fr-liste details, .text, .ober'
if (!ruhe && 'IntersectionObserver' in window) {
  $$(auf).forEach(e => e.classList.add('auf'))
  const w = new IntersectionObserver(l => l.filter(x => x.isIntersecting).forEach(({ target: e }, i) => {
    e.style.setProperty('--v', Math.min(i * .08, .4) + 's'); e.classList.add('da', 'an'); w.unobserve(e)
  }), { rootMargin: '0px 0px -8% 0px' })
  $$('.auf, .zeichen').forEach(e => w.observe(e))
} else $$('.zeichen').forEach(e => e.classList.add('an'))

// Stimmen: Knöpfe blättern das Band
const band = $('.st-band')
$$('[data-schritt]').forEach(b => b.addEventListener('click', () => {
  const k = band.querySelector('li'); band.scrollBy({ left: +b.dataset.schritt * (k.offsetWidth + 25), behavior: ruhe ? 'auto' : 'smooth' })
}))
