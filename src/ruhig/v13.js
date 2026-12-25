// Entwurf 13: Menü, Kopf beim Scrollen, Schnellauswahl füllt das Formular, Stimmen, Bewegung mit GSAP
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const ruhe = matchMedia('(prefers-reduced-motion:reduce)').matches
const kopf = $('.kopf'), knopf = $('.menue-knopf'), menue = $('#menue')
const kopfStand = () => kopf.classList.toggle('fest', scrollY > 60 || menue.classList.contains('offen'))
const menueZu = auf => { menue.classList.toggle('offen', auf); knopf.setAttribute('aria-expanded', auf); kopfStand() }
knopf.addEventListener('click', () => menueZu(!menue.classList.contains('offen')))
menue.addEventListener('click', e => { if (e.target.closest('a')) menueZu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { menueZu(false); knopf.focus() } })
addEventListener('scroll', kopfStand, { passive: true }); kopfStand()

$$('[data-wen]').forEach(a => a.addEventListener('click', () => {
  const i = $$('input[name="Für wen"]').find(x => x.value === a.dataset.wen)
  if (i) { i.checked = true; i.dispatchEvent(new Event('change', { bubbles: true })) }
}))
const zitate = $('.zitate')
$$('[data-vor]').forEach(b => b.addEventListener('click', () => {
  const n = zitate.children.length, breit = zitate.children[1].offsetLeft - zitate.children[0].offsetLeft
  const jetzt = Math.round(zitate.scrollLeft / breit)
  zitate.scrollTo({ left: ((jetzt + +b.dataset.vor + n) % n) * breit, behavior: ruhe ? 'auto' : 'smooth' })
}))

if (!ruhe && window.gsap) {
  gsap.registerPlugin(ScrollTrigger, SplitText)
  const lenis = new Lenis({ anchors: { offset: -79 } })
  lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(z => lenis.raf(z * 1000)); gsap.ticker.lagSmoothing(0)

  // Einstieg: das Bild kommt zur Ruhe, danach die Zeilen
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.held-bild img', { scale: 1.14, duration: 2.2 })
    .from('h1 span', { yPercent: 60, autoAlpha: 0, duration: 1.1, stagger: .12 }, .25)
    .from('.held-text>p, .held-tasten, .starter', { y: 26, autoAlpha: 0, duration: .9, stagger: .1 }, .65)
  gsap.to('.held-bild', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.held', start: 'top top', end: 'bottom top', scrub: true } })

  document.fonts.ready.then(() => {
    // Der Leitsatz wird beim Lesen dunkel
    const satz = new SplitText('.satz', { type: 'words' })
    gsap.from(satz.words, { opacity: .16, stagger: .06, ease: 'none', scrollTrigger: { trigger: '.satz', start: 'top 82%', end: 'bottom 48%', scrub: .6 } })
    ScrollTrigger.refresh()
  })
  $$('[data-zahl-bis]').forEach(e => {
    const z = { n: 0 }, bis = +e.dataset.zahlBis
    ScrollTrigger.create({ trigger: e, start: 'top 88%', once: true, onEnter: () => gsap.to(z, { n: bis, duration: 1.6, ease: 'power2.out', onUpdate: () => { e.textContent = Math.round(z.n) } }) })
  })
  gsap.matchMedia().add('(min-width:56.01rem)', () => {
    const karten = $$('.stapel>li')
    karten.slice(0, -1).forEach((li, x) => gsap.to($$('.karte-text>*', li), { y: -90, opacity: 0, ease: 'none', scrollTrigger: { trigger: karten[x + 1], start: 'top 80%', end: 'top 25%', scrub: true } }))
  })
  gsap.from('.faden b', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.schritte', start: 'top 65%', end: 'bottom 65%', scrub: true } })
  gsap.fromTo('.karriere-bild', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.karriere-feld', start: 'top bottom', end: 'bottom bottom', scrub: true } })
}
