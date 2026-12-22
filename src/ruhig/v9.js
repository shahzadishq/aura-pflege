// Menü, Thema im Formular, je ein Angebot und eine Frage offen, wechselndes Bild links
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })
/*TRICHTER*/$$('[data-thema]').forEach(a => a.addEventListener('click', () => { const f = $('[data-trichter]'); f && f.waehle && f.waehle(a.dataset.thema) }))
for (const name of ['angebot', 'fragen']) {
  const alle = $$(`details[name=${name}]`)
  alle.forEach(d => d.addEventListener('toggle', () => { if (d.open) alle.forEach(x => { if (x !== d) x.open = false }) }))
}
// Das Bild links folgt dem Abschnitt, der gerade in der Mitte des Fensters steht
$$('.leiste li').forEach((l, n) => l.style.setProperty('--n', n))
const bilder = $$('.buehne img'), punkte = $$('.leiste li')
const abschnitte = [...new Set(bilder.map(b => b.dataset.fuer))].map(id => document.getElementById(id)).filter(Boolean)
const zeige = id => { bilder.forEach(b => b.classList.toggle('an', b.dataset.fuer === id)); punkte.forEach(p => p.classList.toggle('an', p.dataset.fuer === id)) }
if ('IntersectionObserver' in window) {
  const w = new IntersectionObserver(l => l.forEach(e => e.isIntersecting && zeige(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
  abschnitte.forEach(a => w.observe(a))
}
auftreten([
  ['.spalte>section:not(.held) h2, .spalte>section:not(.held) h2+.gross', ''],
  ['.aufklapp details, .auch li, .gruende li, .leiter li, .koepfe li, .jobs li, .fragen details, .hakenliste li, .zitat', ''],
  ['.formkarte', 'wachsend']
])
