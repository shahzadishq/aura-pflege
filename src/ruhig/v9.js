// Menü, Thema im Formular, eine Frage zugleich offen
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })
/*TRICHTER*/$$('[data-thema]').forEach(a => a.addEventListener('click', () => { const f = $('[data-trichter]'); f && f.waehle && f.waehle(a.dataset.thema) }))
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
auftreten([
  ['main>section:not(.held) h2, .mitte>p, .ober', ''],
  ['.karte, .chips li, .kreise li, .gruende li, .stufen li, .ringe li, .wand li, .jobs li, details, .hakenliste li', ''],
  ['.blob, .bogen', 'wachsend'],
  ['.formkarte', 'wachsend']
])
