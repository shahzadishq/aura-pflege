// Entwurf 12: Menü, Fenster öffnen, Bild zur gewählten Lage. Bewegung nur als Antwort auf eine Handlung, dazu öffnet sich je ein Fenster einmal von selbst.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const menueZu = auf => { menue.classList.toggle('offen', auf); knopf.setAttribute('aria-expanded', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => menueZu(!menue.classList.contains('offen')))
menue.addEventListener('click', e => { if (e.target.closest('a')) menueZu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { menueZu(false); knopf.focus() } })

const reihe = $$('.fensterreihe .fenster')
const oeffne = f => reihe.forEach(x => {
  const auf = x === f
  x.classList.toggle('offen', auf); $('button', x).setAttribute('aria-expanded', auf); $('.wort', x).hidden = !auf
})
reihe.forEach(f => $('button', f).addEventListener('click', () => {
  oeffne(f)
  if (f.getBoundingClientRect().top < 80) f.scrollIntoView({ block: 'center' })
}))
setTimeout(() => { if (!$('.fensterreihe .offen')) oeffne($('[data-start]')) }, 350)

const abend = $('[data-abend]')
if ('IntersectionObserver' in window) new IntersectionObserver(([x], w) => { if (x.isIntersecting) { abend.classList.add('offen'); w.disconnect() } }, { threshold: .45 }).observe(abend)
else abend.classList.add('offen')

const bilder = $$('.lagen-bild img')
$$('.lagen details').forEach((d, n) => d.addEventListener('toggle', () => { if (d.open) bilder.forEach((b, k) => b.classList.toggle('an', k === n)) }))
