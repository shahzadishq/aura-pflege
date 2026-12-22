// Menü, Thema im Formular, eine Frage zugleich offen, Stimmen-Band
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })
/*TRICHTER*/$$('[data-thema]').forEach(a => a.addEventListener('click', () => { const f = $('[data-trichter]'); f && f.waehle && f.waehle(a.dataset.thema) }))
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
const band = $('.band')
$$('[data-band]').forEach(b => b.addEventListener('click', () => band.scrollBy({ left: band.clientWidth * .8 * +b.dataset.band, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })))
auftreten([
  ['main>section:not(.held) h2, .kopf-paar>p, .kopf-paar>div>p', ''],
  ['.liste li, .auch li, .zahlreihe li, .gruende li, .schritte li, .portraets li, .band li, .jobs li, details, .hakenliste li', ''],
  ['.psyche-bilder', 'von-links'],
  ['.formkarte', 'wachsend']
])
