// Menü, Thema im Formular, eine Frage zugleich offen
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })

/*TRICHTER*/$$('[data-thema]').forEach(a => a.addEventListener('click', () => { const f = $('#f-thema'); if (f) f.value = a.dataset.thema; else $('[data-trichter]').waehle(a.dataset.thema) }))
// Immer nur eine Frage offen, auch in Browsern ohne <details name>
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
auftreten([
  ['main>section:not(.held) h2, main>section:not(.held) h2~*:not(.fragen-raster)', ''],
  ['.mitte>p, .weitere>li, .kacheln>li, .zeitleiste>li, .team>li, .klein-zitate>li, .vorteile>li, .jobs>li, details, .bewertung', ''],
  ['.reihe-bild', 'wachsend'],
  ['.reihe-text', ''],
  ['.karriere-bild', 'von-links']
])
