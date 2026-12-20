// Menü, Anfrage-Planer und eine einzige kleine Bewegung: die Treppe baut sich einmal auf
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })
const planer = $('[data-planer]')
const schreibe = () => $$('[data-zeile]', planer).forEach(d => {
  d.textContent = $$(`input[name="${d.dataset.zeile}"]:checked`, planer).map(x => x.value).join(', ') || 'Noch offen'
})
planer.addEventListener('change', schreibe); schreibe()
$$('[data-thema]').forEach(a => a.addEventListener('click', () => {
  $$('input[name=Anliegen]', planer).forEach(x => { x.checked = x.value === a.dataset.thema }); schreibe()
}))
const treppe = $('.treppe')
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
  treppe.classList.add('wartet')
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { treppe.classList.remove('wartet'); o.disconnect() } }, { threshold: .1 }).observe(treppe)
}
