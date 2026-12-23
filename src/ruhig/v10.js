// Entwurf 10 „Nähe“: Bewegung mit GSAP, ScrollTrigger, SplitText und Lenis. Ohne Bewegungswunsch bleibt alles ruhig lesbar.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const html = document.documentElement
const fein = matchMedia('(pointer:fine)').matches
const weit = () => matchMedia('(min-width:64.01rem)').matches
let bewegt = html.classList.contains('bewegt') && !!window.gsap && !!window.ScrollTrigger
if (!bewegt) { html.classList.remove('bewegt'); $('.vorhang')?.remove() }

// Menü als Bühne
const mKnopf = $('.menue-knopf'), bm = $('#menue')
const menue = auf => {
  mKnopf.setAttribute('aria-expanded', auf); bm.hidden = !auf; document.body.style.overflow = auf ? 'hidden' : ''
  if (auf && bewegt) gsap.from('#menue nav a', { yPercent: 60, opacity: 0, stagger: .05, duration: .7, ease: 'power3.out' })
  auf ? lenis?.stop() : lenis?.start()
}
mKnopf.addEventListener('click', () => menue(mKnopf.getAttribute('aria-expanded') !== 'true'))
bm.addEventListener('click', e => e.target.closest('a') && menue(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !bm.hidden) { menue(false); mKnopf.focus() } })

// Team: Plus öffnet die Karte
$$('.k-plus').forEach(k => k.addEventListener('click', () => {
  const auf = k.getAttribute('aria-expanded') !== 'true'; k.setAttribute('aria-expanded', auf); $('#' + k.getAttribute('aria-controls')).hidden = !auf
}))

// Fragen: eine zugleich offen
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))

// Zitatbühne
const zitate = $$('.zitat'), zZahl = $('.z-zahl span')
let zi = 0
zitate.forEach((z, n) => { z.hidden = n > 0 })
const zeigeZitat = r => {
  const alt = zitate[zi]; zi = (zi + r + zitate.length) % zitate.length; const neu = zitate[zi]
  zZahl.textContent = String(zi + 1).padStart(2, '0')
  if (!bewegt) { alt.hidden = true; neu.hidden = false; return }
  gsap.to(alt, { opacity: 0, y: -20 * r, duration: .35, ease: 'power2.in', onComplete: () => { alt.hidden = true; gsap.set(alt, { clearProps: 'all' }) } })
  neu.hidden = false; gsap.fromTo(neu, { opacity: 0, y: 30 * r }, { opacity: 1, y: 0, duration: .7, delay: .3, ease: 'power3.out' })
}
$$('.z-knopf').forEach(b => b.addEventListener('click', () => zeigeZitat(+b.dataset.richtung)))

let lenis = null
if (bewegt) start()

function start() {
  gsap.registerPlugin(ScrollTrigger, ...(window.SplitText ? [SplitText] : []))

  // Weiches Scrollen
  if (window.Lenis && fein) {
    lenis = new Lenis({ anchors: { offset: -90 }, lerp: .1 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
  }

  // Kopf versteckt sich beim Runterscrollen
  let zuletzt = 0
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
    const y = s.scroll(); $('.kopf').classList.toggle('weg', y > 400 && y > zuletzt && bm.hidden); zuletzt = y
  } })

  // Vorhang mit Zähler, dann der Titel Buchstabe für Buchstabe
  const titel = window.SplitText ? new SplitText('.held-titel .z', { type: 'chars', mask: 'chars' }) : null
  const vorhang = $('.vorhang'), zahl = { n: 0 }
  const tl = gsap.timeline()
  if (titel) gsap.set(titel.chars, { yPercent: 115 })
  gsap.set('.held-oben, .held-unten', { opacity: 0, y: 30 })
  gsap.set('.fenster', { clipPath: 'inset(16% 32% 0% 32% round 600px)' })
  tl.to(zahl, { n: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { $('.v-zahl').textContent = Math.round(zahl.n) } })
    .to(vorhang, { yPercent: -100, duration: .9, ease: 'expo.inOut' })
    .add(() => vorhang.remove())
  if (titel) tl.to(titel.chars, { yPercent: 0, duration: 1, stagger: .022, ease: 'expo.out', onComplete: () => titel.revert() }, '-=.45')
  tl.to('.held-oben, .held-unten', { opacity: 1, y: 0, duration: .9, stagger: .1, ease: 'power3.out' }, '-=.8')

  // Das Fenster öffnet sich zum ganzen Bild
  gsap.timeline({ scrollTrigger: { trigger: '.fenster-buehne', start: 'top top', end: '+=110%', pin: true, scrub: .6 } })
    .to('.fenster', { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' })
    .fromTo('.fenster img', { scale: 1.3 }, { scale: 1, ease: 'none' }, 0)
    .from('.fenster-text > *', { opacity: 0, y: 40, stagger: .1, ease: 'power2.out', duration: .35 }, .6)

  // Überschriften steigen zeilenweise auf
  if (window.SplitText) $$('main h2:not(.marke-klein):not(.nv), .schluss-titel').forEach(h => {
    const s = new SplitText(h, { type: 'lines', mask: 'lines', linesClass: 'zeile' })
    gsap.from(s.lines, { yPercent: 105, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true }, onComplete: () => s.revert() })
  })
  // Text und Listen blenden auf
  ScrollTrigger.batch('.gross:not(.held .gross), .marke-klein, .werte li, .kennzahlen li, .auch li, .karte, .b-links .b-zahl, .hakenliste li, .ansprech, .jobs li, details, .daten > div, .psy-zitat, .st-wertung, .zitat-steuer, .f-kachel, .f-seiten a, .f-team', {
    start: 'top 90%', once: true,
    onEnter: els => gsap.from(els, { opacity: 0, y: 36, duration: .9, stagger: .07, ease: 'power3.out', clearProps: 'transform' })
  })

  const mm = gsap.matchMedia()
  mm.add('(min-width:64.01rem)', () => {
    // Leistungen: waagerechte Galerie
    const spur = $('.spur'), weg = () => spur.scrollWidth - innerWidth
    const fahrt = gsap.to(spur, { x: () => -weg(), ease: 'none', scrollTrigger: { trigger: spur, start: 'top top', end: () => '+=' + weg() * 1.1, pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1 } })
    $$('.tafel').forEach(t => {
      gsap.fromTo($('img', t), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: t, containerAnimation: fahrt, start: 'left right', end: 'right left', scrub: true } })
      gsap.from($('.tafel-text', t).children, { opacity: 0, y: 30, stagger: .06, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: t, containerAnimation: fahrt, start: 'left 70%' } })
    })

    // Ablauf als Bühne: ein Schritt nach dem anderen
    const schritte = $$('.b-schritte li'), ziffer = $('.b-ziffer'), balken = $('.b-balken i')
    gsap.set(schritte, { opacity: 0, y: 40 }); gsap.set(schritte[0], { opacity: 1, y: 0 })
    let jetzt = 0
    ScrollTrigger.create({ trigger: '.buehne', start: 'top top', end: '+=260%', pin: true, onUpdate: s => {
      const n = Math.min(schritte.length - 1, Math.floor(s.progress * schritte.length))
      balken.style.width = (s.progress * 100) + '%'
      if (n === jetzt) return
      const r = n > jetzt ? 1 : -1
      gsap.to(schritte[jetzt], { opacity: 0, y: -40 * r, duration: .4, ease: 'power2.in', overwrite: true })
      gsap.fromTo(schritte[n], { opacity: 0, y: 40 * r }, { opacity: 1, y: 0, duration: .7, delay: .15, ease: 'power3.out', overwrite: true })
      gsap.fromTo(ziffer, { yPercent: 30 * r, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: 'power3.out' })
      ziffer.textContent = String(n + 1).padStart(2, '0'); jetzt = n
    } })

    // Collage schwebt mit unterschiedlichem Tempo
    ;[['.c1', -120], ['.c2', 90], ['.c3', -60]].forEach(([s, y]) => gsap.fromTo(s, { y: -y / 2 }, { y, ease: 'none', scrollTrigger: { trigger: '.aussage-buehne', start: 'top bottom', end: 'bottom top', scrub: true } }))
    return () => {}
  })

  // Der Satz über AURA wird beim Lesen hell
  gsap.fromTo('.aussage .w', { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.aussage', start: 'top 80%', end: 'bottom 45%', scrub: true } })

  // Große Wortmarke im Fuß steigt auf
  gsap.from('.riesig>span>span', { yPercent: 100, duration: 1.2, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.riesig', start: 'top 92%', once: true } })
  gsap.from('.f-karte', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.f-karte', start: 'top 88%', once: true } })

  // Zahlen zählen hoch
  $$('[data-zahl]').forEach(el => {
    const ziel = +el.dataset.zahl, w = { n: 0 }
    gsap.to(w, { n: ziel, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onUpdate: () => { el.textContent = Math.round(w.n) } })
  })

  // Bilder bewegen sich leicht im Rahmen
  gsap.fromTo('.psy-bild img', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.psy-bild', start: 'top bottom', end: 'bottom top', scrub: true } })
  gsap.from('.psy-bild', { clipPath: 'inset(100% 0% 0% 0% round 22px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.psy-bild', start: 'top 80%' } })
  if (!weit()) $$('.tafel-bild img').forEach(i => gsap.fromTo(i, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: i.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }))

  // Laufschrift reagiert auf die Scrollrichtung
  const ls = $('.ls-spur')
  ScrollTrigger.create({ trigger: '.karriere', start: 'top bottom', end: 'bottom top', onUpdate: s => { ls.style.animationDirection = s.direction < 0 ? 'reverse' : 'normal' } })

  if (fein) {
    // Zeiger
    const zeiger = $('.zeiger'), zx = gsap.quickTo(zeiger, 'x', { duration: .35, ease: 'power3' }), zy = gsap.quickTo(zeiger, 'y', { duration: .35, ease: 'power3' })
    addEventListener('pointermove', e => { zx(e.clientX); zy(e.clientY) })
    document.addEventListener('pointerover', e => zeiger.classList.toggle('gross', !!e.target.closest('a, button, summary, label')))

    // Magnetische Knöpfe
    $$('.magnet').forEach(k => {
      const mx = gsap.quickTo(k, 'x', { duration: .5, ease: 'elastic.out(1,.4)' }), my = gsap.quickTo(k, 'y', { duration: .5, ease: 'elastic.out(1,.4)' })
      k.addEventListener('pointermove', e => { const r = k.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .3); my((e.clientY - r.top - r.height / 2) * .3) })
      k.addEventListener('pointerleave', () => { mx(0); my(0) })
    })

  }

  addEventListener('load', () => ScrollTrigger.refresh())
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
}
