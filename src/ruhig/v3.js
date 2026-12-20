// Menü, Anfrage-Planer und einmalige Auftritte beim Hineinscrollen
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
// Immer nur eine Frage offen, auch in Browsern ohne <details name>
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
const treppe = $('.treppe')
if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
  treppe.classList.add('wartet')
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { treppe.classList.remove('wartet'); o.disconnect() } }, { threshold: .1 }).observe(treppe)
  // Auswahl und Richtung; Geschwister treten nacheinander auf
  const auftritte = [
    ['main>section:not(.held) h2, main>section:not(.held) h2~*:not(form)', ''],
    ['.kopf-paar>p, .wand>li:not(.w-foto), .menschen .team>li, details, .wege>li, .klein, .gruende>li', ''],
    ['.kachel:not(.klein), .planer', 'wachsend'],
    ['.karriere-foto', 'von-links'],
    ['.psyche-foto>.ansprech', 'von-rechts'],
    ['.c-zitat, .psyche-text>.neu, .jobs>li', '']
  ]
  const alle = new Set()
  auftritte.forEach(([wer, wie]) => $$(wer).forEach(e => {
    if (alle.has(e) || e.matches('.gruende, .jobs')) return
    e.classList.add('auftritt'); if (wie) e.classList.add(wie); alle.add(e)
  }))
  const fertig = e => e.classList.remove('auftritt', 'da', 'von-links', 'von-rechts', 'wachsend')
  const waechter = new IntersectionObserver(liste => {
    liste.filter(x => x.isIntersecting || x.boundingClientRect.top < 0).forEach(({ target: e }, n) => {
      const v = Math.min(n * .1, .5)
      e.style.setProperty('--v', v + 's'); e.classList.add('da'); waechter.unobserve(e)
      setTimeout(() => { fertig(e); e.style.removeProperty('--v') }, v * 1000 + 950)
    })
  }, { rootMargin: '0px 0px -8% 0px' })
  alle.forEach(e => waechter.observe(e))
}
