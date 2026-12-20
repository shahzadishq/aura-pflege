// Menü, Leistungs-Reiter, Auswahlkarte im Einstieg, Stimmen blättern
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })

const reiter = $$('[role=tab]'), felder = $$('[role=tabpanel]'), thema = $('#f-thema')
const zeige = (n, fokus) => {
  reiter.forEach((r, i) => { r.setAttribute('aria-selected', i === n); r.tabIndex = i === n ? 0 : -1 })
  felder.forEach((f, i) => { f.hidden = i !== n })
  thema.selectedIndex = n
  if (fokus) reiter[n].focus()
}
zeige(0)
reiter.forEach((r, i) => {
  r.addEventListener('click', () => zeige(i))
  r.addEventListener('keydown', e => {
    const s = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (s) { e.preventDefault(); zeige((i + s + reiter.length) % reiter.length, true) }
  })
})
$$('[data-thema]').forEach(a => a.addEventListener('click', () => { thema.value = a.dataset.thema }))
// Die Auswahl im Einstieg öffnet unten das passende Angebot und füllt das Formular vor
$$('[data-reiter]').forEach((b, _, alle) => b.addEventListener('click', () => {
  alle.forEach(x => x.setAttribute('aria-pressed', x === b)); zeige(+b.dataset.reiter)
}))
// Immer nur eine Frage offen, auch in Browsern ohne <details name>
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
const band = $('.band'), schub = $$('[data-schub]')
const stand = () => { schub[0].disabled = band.scrollLeft < 8; schub[1].disabled = band.scrollLeft > band.scrollWidth - band.clientWidth - 8 }
schub.forEach(b => b.addEventListener('click', () => band.scrollBy({ left: b.dataset.schub * (band.firstElementChild.offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })))
band.addEventListener('scroll', stand, { passive: true }); stand()

auftreten([
  ['main>section:not(.held) h2, main>section:not(.held) h2~*:not(.fragen-raster)', ''],
  ['.kopf-paar>p, .reiter-liste>button, .weitere>li, .gruende>li, .farbzahlen>li, .kapseln>li, .band, .jobs>li, details, .pfeile', ''],
  ['.reiter-buehne, .formkarte', 'wachsend'],
  ['.ueber-foto>p, .weg>li', ''],
  ['.karriere-foto', 'von-rechts']
])
