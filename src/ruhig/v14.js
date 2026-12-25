// Entwurf 14: Menü, Bild zur gewählten Lage, Fächer der Leistungen, Einstieg und Sonnenlauf mit GSAP
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const ruhe = matchMedia('(prefers-reduced-motion:reduce)').matches
const knopf = $('.menue-knopf'), menue = $('#menue')
const menueZu = auf => { menue.classList.toggle('offen', auf); knopf.setAttribute('aria-expanded', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => menueZu(!menue.classList.contains('offen')))
menue.addEventListener('click', e => { if (e.target.closest('a')) menueZu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { menueZu(false); knopf.focus() } })

const bilder = $$('.scheibe img')
$$('.hilfe details').forEach((d, n) => d.addEventListener('toggle', () => { if (d.open) bilder.forEach((b, k) => b.classList.toggle('an', k === n)) }))
const faecher = $$('.faecher li')
faecher.forEach(li => $('button', li).addEventListener('click', () => faecher.forEach(x => {
  const auf = x === li
  x.classList.toggle('auf', auf); $('button', x).setAttribute('aria-expanded', auf); $('.faecher-text', x).hidden = !auf
})))

const bahn = $('#bahn'), lauf = $('.lauf'), gelaufen = $('.gelaufen')
const stelle = p => { const q = bahn.getPointAtLength(bahn.getTotalLength() * p); lauf.setAttribute('cx', q.x); lauf.setAttribute('cy', q.y); gelaufen.style.strokeDashoffset = 1 - p }
if (ruhe || !window.gsap) stelle(1)
else {
  gsap.registerPlugin(ScrollTrigger)
  // Die Sonne geht auf, die Menschen treten hervor, die Überschrift macht ihnen Platz
  const breit = matchMedia('(min-width:56.01rem)').matches
  const z = gsap.timeline({ defaults: { ease: 'power3.out' } })
  z.from('.sonne i', { scale: .3, opacity: 0, duration: 1.5, stagger: -.14 }).from('.held-paar', { yPercent: 16, opacity: 0, duration: 1.2 }, .25)
  if (breit) z.from('h1 span:first-child', { xPercent: 26, opacity: 0, duration: 1.3 }, .3).from('h1 span:last-child', { xPercent: -26, opacity: 0, duration: 1.3 }, .3)
  else z.from('h1 span', { y: 30, opacity: 0, duration: .9, stagger: .1 }, .1)
  z.from('.held-links,.held-rechts', { y: 24, opacity: 0, duration: .8, stagger: .12 }, .8)
  gsap.to('.sonne', { scale: 1.35, ease: 'none', scrollTrigger: { trigger: '.held', start: 'top top', end: 'bottom top', scrub: true } })
  // Die drei Kreise finden zusammen
  if (matchMedia('(min-width:38.01rem)').matches) {
    const st = { trigger: '.kreise', start: 'top 92%', end: 'top 35%', scrub: .5 }
    gsap.from('.kreise li:first-child', { xPercent: -28, ease: 'none', scrollTrigger: st }); gsap.from('.kreise li:last-child', { xPercent: 28, ease: 'none', scrollTrigger: st })
  }
  // Die rechte Spalte der Stimmen zieht beim Scrollen langsam nach oben
  if (breit) gsap.fromTo('.stimmen ul:last-child', { y: 35 }, { y: -35, ease: 'none', scrollTrigger: { trigger: '.stimmen', start: 'top bottom', end: 'bottom top', scrub: .5 } })
  ScrollTrigger.create({ trigger: '.bogen', start: 'top 80%', end: 'bottom 75%', scrub: .5, onUpdate: s => stelle(s.progress), onRefresh: s => stelle(s.progress) })
}
