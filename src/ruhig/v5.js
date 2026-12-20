// Menü, Fragen, Postkartenstapel
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })

$$('[data-thema]').forEach(a => a.addEventListener('click', () => { $('#f-thema').value = a.dataset.thema }))
// Immer nur eine Frage offen, auch in Browsern ohne <details name>
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
// Postkarten: die oberste wandert beim Klick nach hinten
const post = $$('.stapel>li'); let oben = 0
const lege = () => post.forEach((k, i) => {
  const platz = (i - oben + post.length) % post.length
  k.dataset.platz = Math.min(platz, 3); k.inert = platz > 0
  if (!platz) $('[data-nr]').textContent = `${i + 1} von ${post.length}`
})
$$('[data-post]').forEach(b => b.addEventListener('click', () => { oben = (oben + +b.dataset.post + post.length) % post.length; lege() }))
$('.stapel').classList.add('bereit'); lege()

auftreten([
  ['main>section:not(.held) h2, main>section:not(.held) h2~*:not(.fragen-liste)', ''],
  ['.kopf-paar>p, .fenster>li, .weitere>li, .punkte>li, .zahlen>li, .team>li, .pfad>li, .jobs>li, details, .psyche-rechts>*', ''],
  ['.stapel, .formkarte', 'wachsend'],
  ['.ueber-zitat', ''],
  ['.karriere-foto', 'von-links']
])
