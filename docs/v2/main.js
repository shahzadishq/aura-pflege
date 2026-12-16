/* Version 2: ein Tag mit AURA. Ohne Animationen bleibt alles sichtbar, die Tour wird seitlich gescrollt. */
const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)]
const wurzel = document.documentElement
const bewegt = wurzel.classList.contains('bewegt') && !!window.gsap
let lenis

// Begrüßung nach Hannoveraner Uhrzeit. Zum Vorführen: ?zeit=morgen, mittag, abend oder nacht
const zeit = wurzel.dataset.zeit
$('[data-gruss]').textContent = { morgen: 'Guten Morgen', mittag: 'Guten Tag', abend: 'Guten Abend', nacht: 'Guten Abend' }[zeit]
if (zeit === 'abend' || zeit === 'nacht') $('[data-zusatz]').textContent = 'Wir bleiben an Ihrer Seite.'

const menue = $('.menue-knopf')
menue.addEventListener('click', () => menue.setAttribute('aria-expanded', menue.getAttribute('aria-expanded') !== 'true'))
$('#menue').addEventListener('click', () => menue.setAttribute('aria-expanded', 'false'))
$('.ruhe').addEventListener('click', () => { try { localStorage.setItem('aura-ruhe', bewegt ? '1' : '0') } catch {} location.reload() })
$('.ruhe').setAttribute('aria-label', bewegt ? 'Animationen anhalten' : 'Animationen fortsetzen')

let alt = 0
addEventListener('scroll', () => {
  if (Math.abs(scrollY - alt) < 6) return
  $('.leiste').classList.toggle('hoch', scrollY > alt && scrollY > 200 && !$('.leiste').contains(document.activeElement)); alt = scrollY
}, { passive: true })

// Postkarten: oberste Karte weglegen, per Knopf, Tippen oder Ziehen
{
  const stapel = $('.stapel'), nr = $('[data-post-nr]'); let karten = $$('li', stapel), zaehler = 0, los = false
  document.body.classList.add('postbereit')
  const lage = i => ({ x: Math.min(i, 3) * 9, y: Math.min(i, 3) * 11, rotation: i ? [0, 2.6, -2.2, 3.4][Math.min(i, 3)] : 0, scale: 1 - Math.min(i, 3) * .02, opacity: i > 3 ? 0 : 1 })
  const ordne = sofort => karten.forEach((k, i) => {
    k.style.zIndex = karten.length - i; k.inert = i > 0
    const l = lage(i)
    if (bewegt && !sofort) gsap.to(k, { ...l, duration: .7, ease: 'power3.out' })
    else if (window.gsap) gsap.set(k, l)
  })
  const naechste = (richtung = 1) => {
    if (los) return
    const k = karten[0], ende = () => { karten.push(karten.shift()); zaehler = (zaehler + 1) % karten.length; nr.textContent = `${zaehler + 1} / ${karten.length}`; los = false; ordne() }
    if (!bewegt) return ende()
    los = true
    gsap.to(k, { x: richtung * (stapel.clientWidth * .75 + 160), y: -50, rotation: richtung * 16, opacity: 0, duration: .5, ease: 'power2.in', onComplete: ende })
  }
  ordne(true); $('[data-post]').addEventListener('click', () => naechste())
  let start = null
  stapel.addEventListener('pointerdown', e => { if (!los && !e.target.closest('a')) { start = e.clientX; karten[0].setPointerCapture?.(e.pointerId) } })
  stapel.addEventListener('pointermove', e => { if (start !== null && window.gsap) gsap.set(karten[0], { x: e.clientX - start, rotation: (e.clientX - start) * .03 }) })
  const ende = e => { if (start === null) return; const d = e.clientX - start; start = null; Math.abs(d) > 70 || Math.abs(d) < 5 && e.type === 'pointerup' ? naechste(d < 0 ? -1 : 1) : ordne() }
  stapel.addEventListener('pointerup', ende); stapel.addEventListener('pointercancel', ende)
}

// Tagesverlauf des Himmels: Uhrzeit, oben, Mitte, Horizont, Schrift, Gestirn
const TAG = [
  [0, '#7db9e4', '#cfe5f2', '#ffd7a3', '#0b2c45', '#ff9d4a'], [.3, '#62b1e6', '#b4dcf3', '#eaf6fc', '#0b2c45', '#ffd25e'],
  [.66, '#5aa5d8', '#bcdcea', '#ffedc9', '#0b2c45', '#ffcf5a'], [.76, '#3f7fb2', '#e6b595', '#ffd08f', '#ffffff', '#ffa645'], [.85, '#23527d', '#cf7a5d', '#ffb163', '#ffffff', '#ff8433'], [1, '#04131f', '#0b2d48', '#1d5580', '#ffffff', '#f3eed9']
]
const ZEITEN = [7, 7, 8, 10, 12, 15, 18, 22]

function szenen() {
  // Sonnenaufgang beim Laden, das Auto fährt vor
  const t = gsap.timeline({ defaults: { ease: 'power3.out' } })
  // Morgens und mittags geht die Sonne hinter den Häusern auf, abends sinkt sie, nachts steigt der Mond
  const abend = document.documentElement.dataset.zeit === 'abend'
  // Sie steigt im freien Himmel links und zieht dann nach rechts; der Textschleier bleibt um sie herum offen
  const auf = $('.auf'), sonne = $('.buehne .gestirn'), offen = () => {
    const r = sonne.getBoundingClientRect(), a = auf.getBoundingClientRect()
    auf.style.setProperty('--mx', r.left + r.width / 2 - a.left + 'px'); auf.style.setProperty('--my', r.top + r.height / 2 - a.top + 'px')
  }
  const dauer = abend ? 4 : 5.2, mobil = innerWidth < 700
  gsap.from(sonne, { top: abend ? '36%' : mobil ? '62%' : '57%', duration: dauer, ease: abend ? 'sine.inOut' : 'power1.out', delay: .25, onUpdate: offen, onComplete() { auf.style.removeProperty('--mx'); auf.style.removeProperty('--my'); gsap.set(sonne, { clearProps: 'top,left,transform' }) } })
  gsap.from(sonne, { left: abend ? '15%' : mobil ? '30%' : '18.8%', scale: abend ? 1 : 1.2, duration: dauer, ease: abend ? 'sine.inOut' : 'power2.in', delay: .25 })
  t.from('.buehne', { scale: 1.06, transformOrigin: '50% 100%', duration: 3.2, ease: 'power2.out' }, 0)
    .from('.paar', { y: 130, opacity: 0, duration: 1.6 }, .5)
    .from('.auf h1 > span', { y: 46, opacity: 0, duration: 1.1, stagger: .16 }, .5).from('.auf-text > p', { y: 30, opacity: 0, duration: 1, stagger: .12 }, .9)
    .from('.auf-auto', { x: -innerWidth * .5, duration: 2.8, ease: 'power2.out' }, .7).fromTo('.auf-auto .rad', { rotation: -1100, transformOrigin: '50% 50%' }, { rotation: 0, duration: 2.8, ease: 'power2.out' }, .7)
  const weg = { ease: 'none', scrollTrigger: { trigger: '.auf', start: 'top top', end: 'bottom top', scrub: true } }
  gsap.to('.buehne', { yPercent: 10, ...weg }); gsap.to('.auf-raster', { yPercent: 9, ...weg })

  // Überschriften
  $$('main h2').forEach(h => { if (!h.closest('.tour')) gsap.from(h, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } }) })

  gsap.from('.kacheln > *', { y: 70, opacity: 0, scale: .95, duration: 1, stagger: .08, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: '.kacheln', start: 'top 80%', once: true } })
  $$('[data-zahl]').forEach(z => { const n = +z.textContent, w = { n: 0 }; gsap.to(w, { n, duration: 1.8, delay: .3, ease: 'power3.out', onUpdate: () => { z.textContent = Math.round(w.n) }, scrollTrigger: { trigger: z, start: 'top 92%', once: true } }) })

  // Die Tour
  const tour = $('.tour'), spur = $('.tour-spur'), uhr = $('[data-uhr]'), raeder = $$('.tour-auto .rad'), halte = [$('.tour-start'), ...$$('.halt-stelle')]
  const strecke = () => spur.scrollWidth - wurzel.clientWidth
  let punkte = []
  const messe = () => { const d = strecke(); punkte = halte.map((h, i) => i ? gsap.utils.clamp(0, 1, (h.offsetLeft + h.offsetWidth / 2 - wurzel.clientWidth / 2) / d) : 0); punkte[punkte.length - 1] = 1 }
  const himmel = p => {
    let i = 0; while (i < TAG.length - 2 && p > TAG[i + 1][0]) i++
    const a = TAG[i], b = TAG[i + 1], q = gsap.utils.clamp(0, 1, (p - a[0]) / (b[0] - a[0]))
    ;['--t1', '--t2', '--t3', '--tt', '--ball'].forEach((v, k) => tour.style.setProperty(v, v === '--tt' ? (p > .71 ? '#ffffff' : '#0b2c45') : gsap.utils.interpolate(a[k + 1], b[k + 1], q)))
    tour.style.setProperty('--licht', gsap.utils.clamp(0, 1, (p - .74) * 6))
    $('.tour .sterne-feld').style.opacity = gsap.utils.clamp(0, .9, (p - .86) * 7)
    // Sonne bis zum Abend, danach steigt der Mond
    const mond = p > .93, s = mond ? (p - .93) / .07 : p / .93, B = tour.clientWidth, H = tour.clientHeight
    gsap.set('.tour .gestirn', mond ? { x: B * .78, y: H * (.8 - .58 * s), scale: .62 } : { x: B * (.46 + .42 * s), y: H * ((B < 700 ? .7 - .1 * s : .6) - .44 * Math.sin(Math.PI * Math.min(1, .1 + s * .9))), scale: 1 })
    let k = 0; while (k < punkte.length - 2 && p > punkte[k + 1]) k++
    const st = ZEITEN[k] + (ZEITEN[k + 1] - ZEITEN[k]) * gsap.utils.clamp(0, 1, (p - punkte[k]) / Math.max(.001, punkte[k + 1] - punkte[k])), min = Math.round(st * 12) * 5
    uhr.textContent = `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
  }
  messe()
  const fahrt = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: tour, start: 'top top', end: () => '+=' + strecke() * .72, pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1, onRefresh: messe },
    onUpdate() { himmel(this.progress()) } })
  fahrt.to(spur, { x: () => -strecke(), duration: 1 }, 0).to('.tour-fern', { x: () => -Math.max(0, $('.tour-fern').offsetWidth - wurzel.clientWidth) * .95, duration: 1 }, 0)
    .to('.tour .strasse i, .tour .strasse, .gehweg', { backgroundPositionX: () => -strecke() + 'px', duration: 1 }, 0).to(raeder, { transformOrigin: '50% 50%', rotation: () => strecke() / 18 * 57.3 * .7, duration: 1 }, 0).to('.tour-uhr b', { scaleX: 1, duration: 1 }, 0)
  himmel(0)
  $$('.tafel').forEach(t => {
    gsap.from(t, { y: 90, rotation: 5, transformOrigin: '50% 100%', duration: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: t, containerAnimation: fahrt, start: 'left 96%', toggleActions: 'play none none none' } })
    gsap.fromTo($('img', t), { xPercent: 0 }, { xPercent: -10.7, ease: 'none', scrollTrigger: { trigger: t, containerAnimation: fahrt, start: 'left right', end: 'right left', scrub: true } })
  })
  gsap.to('.tour-auto .auto', { y: -2, duration: .22, yoyo: true, repeat: -1, ease: 'sine.inOut' })

  gsap.from('.treppe li', { scaleY: 0, duration: .9, stagger: .14, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.treppe', start: 'top 72%', once: true } })
  gsap.from('.team li', { y: 90, opacity: 0, duration: 1, stagger: .11, ease: 'power3.out', scrollTrigger: { trigger: '.team ul', start: 'top 82%', once: true } })
  gsap.from('.stapel', { y: 160, rotation: -8, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.stapel', start: 'top 85%', once: true } })
  gsap.fromTo('.psyche-bild img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.psyche', start: 'top bottom', end: 'bottom top', scrub: true } })
  gsap.from('.psyche li', { x: -40, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.psyche ul', start: 'top 85%', once: true } })
  gsap.from('.einstieg-bild', { clipPath: 'inset(0% 100% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.einstieg', start: 'top 85%', end: 'top 25%', scrub: true } })
  gsap.from('.einstieg li', { x: 70, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.einstieg ul', start: 'top 88%', once: true } })
  gsap.from('.formular', { y: 100, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.formular', start: 'top 95%', once: true } })
  gsap.fromTo('.fuss-auto', { x: () => -innerWidth * .8 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.fuss-stadt', start: 'top bottom', end: 'bottom 70%', scrub: 1 } })
}

// Direktlinks auf Abschnitte: nach dem Aufbau der Szenen noch einmal genau anspringen
function zumAnker(abstand) {
  const ziel = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (!ziel) return
  const hin = () => { const y = ziel.getBoundingClientRect().top + scrollY - abstand; lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' }) }
  let selbst = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, () => { selbst = true }, { once: true, passive: true }))
  hin(); [350, 1200, 2500].forEach(t => setTimeout(() => selbst || Math.abs(ziel.getBoundingClientRect().top - abstand) < 4 || hin(), t))
}

if (bewegt) {
  gsap.registerPlugin(ScrollTrigger, SplitText)
  gsap.ticker.add(t => lenis?.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
  if (window.Lenis && matchMedia('(pointer:fine)').matches) { lenis = new Lenis({ anchors: { offset: -20 }, lerp: .11 }); lenis.on('scroll', ScrollTrigger.update) }
  document.fonts.ready.then(() => { szenen(); ScrollTrigger.refresh(); zumAnker(0) })
}

// Formular füllt eine E-Mail vor. Beim Anschluss an ein Backend hier ersetzen.
function formulare() {
  $$('form[data-mailto]').forEach(form => {
    const status = $('[data-status]', form)
    form.addEventListener('submit', async e => {
      e.preventDefault()
      if (form.weiter?.()) return
      let erstes
      $$('[required]', form).forEach(f => {
        const leer = !f.value.trim()
        f.setAttribute('aria-invalid', leer)
        if (leer && !erstes) erstes = f
      })
      if (erstes) {
        status.textContent = `Bitte füllen Sie noch das Feld „${$(`label[for=${erstes.id}]`, form).textContent}“ aus.`
        status.classList.add('fehler'); erstes.focus(); return
      }
      status.classList.remove('fehler')
      const d = new FormData(form)
      if (d.get('_honey')) return
      d.delete('_honey')
      if (form.dataset.ziel) {
        const knopf = $('button[type=submit]', form)
        knopf.disabled = true; status.textContent = 'Ihre Nachricht wird gesendet …'
        try {
          const a = await fetch(form.dataset.ziel, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(d), _subject: 'Website-Anfrage: ' + d.get('Anliegen'), _template: 'table' }) })
          const r = await a.json()
          if (!a.ok || String(r.success) !== 'true') throw new Error(r.message)
          form.reset(); form.fertig?.(); status.textContent = 'Danke, Ihre Nachricht ist bei uns angekommen. Wir rufen Sie während der Bürozeiten zurück.'
        } catch {
          status.classList.add('fehler'); status.textContent = 'Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es noch einmal oder rufen Sie uns an: 0511 899 491 00.'
        }
        knopf.disabled = false; return
      }
      const text = [...d].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')
      status.textContent = 'Ihre E-Mail ist vorbereitet. Bitte senden Sie sie in Ihrem E-Mail-Programm ab. Hat sich nichts geöffnet? Dann rufen Sie uns an: 0511 899 491 00.'
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent('Anfrage: ' + d.get('Anliegen'))}&body=${encodeURIComponent(text)}`
    })
  })
}

// Geführte Anfrage: ein Schritt nach dem anderen
function trichter() {
  const form = $('[data-trichter]')
  if (!form) return
  const alle = $$('.schritt', form), zurueck = $('[data-zurueck]', form), weiter = $('[data-weiter]', form), senden = $('[type=submit]', form)
  const status = $('[data-status]', form), hinweis = status.textContent, balken = $$('.fortschritt i', form)
  let nr = 0, gruppe = 'pflege'
  const weg = () => alle.filter(f => !f.dataset.fuer || f.dataset.fuer === gruppe)
  const zeig = (neu, fokus = true) => {
    const vor = neu >= nr; nr = neu
    const w = weg(), jetzt = w[nr], letzter = nr === w.length - 1
    alle.forEach(f => { f.hidden = f !== jetzt; f.disabled = !!f.dataset.fuer && f.dataset.fuer !== gruppe })
    zurueck.hidden = !nr; weiter.hidden = letzter; senden.hidden = !letzter
    $('[data-schritt-text]', form).textContent = `Schritt ${nr + 1} von ${w.length}`
    balken.forEach((b, i) => b.classList.toggle('voll', i <= nr))
    status.textContent = hinweis; status.classList.remove('fehler')
    if (!fokus) return
    if (bewegt) gsap.fromTo(jetzt, { x: vor ? 60 : -60, opacity: 0 }, { x: 0, opacity: 1, duration: .5, ease: 'power3.out', clearProps: 'all' })
    $('legend', jetzt).focus({ preventScroll: true })
  }
  // true = es gibt noch einen Schritt, das Formular wird also noch nicht abgeschickt
  form.weiter = () => {
    const w = weg()
    if (nr === w.length - 1) return false
    if (!$('input:checked', w[nr])) { status.textContent = 'Bitte wählen Sie eine Antwort aus.'; status.classList.add('fehler'); return true }
    zeig(nr + 1); return true
  }
  form.fertig = () => {
    $$('.schritt, .trichter-fuss, .fortschritt', form).forEach(e => { e.hidden = true })
    const f = $('.fertig', form); f.hidden = false; $('h3', f).focus({ preventScroll: true })
  }
  form.addEventListener('change', e => {
    if (e.target.type !== 'radio') return
    if (e.target.dataset.gruppe) gruppe = e.target.dataset.gruppe
    status.textContent = hinweis; status.classList.remove('fehler')
  })
  // Antippen führt direkt weiter; mit den Pfeiltasten kann man in Ruhe auswählen
  form.addEventListener('click', e => {
    if (e.target.type === 'radio' && e.detail > 0) setTimeout(form.weiter, 260)
    else if (e.target === weiter) form.weiter()
    else if (e.target === zurueck) zeig(nr - 1)
  })
  zeig(0, false)
}

formulare(); trichter()
