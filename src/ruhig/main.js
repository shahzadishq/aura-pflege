// Nur Bedienung, keine Animationen: Menü, Bewertungen blättern, Thema im Formular vorwählen
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })
$$('[data-thema]').forEach(a => a.addEventListener('click', () => { $('#f-thema').value = a.dataset.thema }))
const karten = $$('[data-karten]>li'); let nr = 0
$$('[data-blatt]').forEach(b => b.addEventListener('click', () => {
  karten[nr].hidden = true; nr = (nr + +b.dataset.blatt + karten.length) % karten.length; karten[nr].hidden = false
  $('[data-nr]').textContent = `${nr + 1} von ${karten.length}`
}))
