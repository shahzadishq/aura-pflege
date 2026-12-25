// Entwurf 15: Menü, Terminleiste füllt das Formular vor, Stimmen über Namen, Blätter öffnen sich
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const ruhe = matchMedia('(prefers-reduced-motion:reduce)').matches
const knopf = $('.menue-knopf'), menue = $('#menue')
const menueZu = auf => { menue.classList.toggle('offen', auf); knopf.setAttribute('aria-expanded', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => menueZu(!menue.classList.contains('offen')))
menue.addEventListener('click', e => { if (e.target.closest('a')) menueZu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { menueZu(false); knopf.focus() } })

$('[data-termin]').addEventListener('submit', e => {
  e.preventDefault()
  const form = $('[data-anfrage]'), wen = $$('input[name="Für wen"]', form).find(i => i.value === $('#tm-wen').value)
  if (wen) { wen.checked = true; wen.dispatchEvent(new Event('change', { bubbles: true })) }
  $$('input[name=Leistung]', form).forEach(i => { i.checked = false }); form.waehle($('#tm-was').value)
  form.scrollIntoView({ behavior: ruhe ? 'auto' : 'smooth', block: 'start' }); $('h4', form).focus({ preventScroll: true })
})

const zitate = $('.zitate'), namen = $$('.namen button')
const stimme = n => { $$('li', zitate).forEach((l, k) => l.classList.toggle('an', k === n)); namen.forEach((b, k) => b.setAttribute('aria-pressed', k === n)) }
zitate.classList.add('bereit'); zitate.setAttribute('aria-live', 'polite'); $('.namen').hidden = false; stimme(0)
namen.forEach((b, n) => b.addEventListener('click', () => stimme(n)))

if (!ruhe && 'IntersectionObserver' in window) {
  const sicht = new IntersectionObserver(l => l.filter(x => x.isIntersecting || x.boundingClientRect.top < 0).forEach(({ target: e }) => { sicht.unobserve(e); e.firstElementChild.classList.add('auf'); e.firstElementChild.classList.remove('zu') }), { rootMargin: '0px 0px -12% 0px' })
  $$('[data-blatt]').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.firstElementChild.classList.add('zu'); sicht.observe(e) } })
}
