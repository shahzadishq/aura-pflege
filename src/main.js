/* Aufbau: 1. Bedienung, 2. Wegweiser, 3. Aura-Licht (WebGL), 4. Bewegung beim Scrollen.
   Ohne JavaScript oder mit angehaltenen Animationen bleiben alle Inhalte sichtbar. */
const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)]
const wurzel = document.documentElement
const merke = (k, v) => { try { localStorage.setItem(k, v) } catch {} }
let bewegt = wurzel.classList.contains('bewegt') && !!window.gsap
let lenis

/* 1. Bedienung */
const menueKnopf = $('.menue-knopf'), unter = $('.unter-knopf')
const auf = (knopf, ja) => knopf.setAttribute('aria-expanded', ja)
const offen = knopf => knopf.getAttribute('aria-expanded') === 'true'
menueKnopf.addEventListener('click', () => auf(menueKnopf, !offen(menueKnopf)))
unter.addEventListener('click', () => auf(unter, !offen(unter)))
document.addEventListener('click', e => {
  if (!e.target.closest('.unter')) auf(unter, false)
  if (!e.target.closest('.kopf')) auf(menueKnopf, false)
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  if (offen(unter)) { auf(unter, false); unter.focus() } else if (offen(menueKnopf)) { auf(menueKnopf, false); menueKnopf.focus() }
})

// Animationen anhalten und fortsetzen, ohne Neuladen
const zeigRuhe = () => $$('.ruhe').forEach(k => {
  k.classList.toggle('steht', !bewegt); k.setAttribute('aria-label', bewegt ? 'Animationen anhalten' : 'Animationen fortsetzen')
})
document.addEventListener('click', e => {
  if (!e.target.closest('.ruhe') || !window.gsap) return
  const y = scrollY
  seite.beenden(); bewegt = !bewegt; merke('aura-ruhe', bewegt ? '0' : '1')
  wurzel.classList.toggle('bewegt', bewegt); wurzel.classList.toggle('ruhig', !bewegt)
  if (bewegt) weich(); else { lenis?.destroy(); lenis = null }
  seite.starten(); scrollTo({ top: y, behavior: 'instant' })
})

function auswahl() {
  const tabs = $$('[role=tab]')
  if (!tabs.length) return
  const halt = $('.held .halt')
  const waehle = (tab, fokus) => {
    const id = tab.id.slice(5)
    tabs.forEach(t => { t.setAttribute('aria-selected', t === tab); t.tabIndex = t === tab ? 0 : -1 })
    $$('.lage').forEach(l => { l.hidden = l.dataset.lage !== id })
    $$('img', halt).forEach(b => {
      const an = b.dataset.lage === id
      b.classList.toggle('an', an); an ? b.removeAttribute('aria-hidden') : b.setAttribute('aria-hidden', 'true')
    })
    if (bewegt) {
      const lage = $('#lage-' + id)
      gsap.fromTo(lage.children, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .08, ease: 'power3.out', overwrite: true })
      const k = { keyframes: { scale: [1, 1.07, 1] }, duration: 1.1, ease: 'sine.inOut', svgOrigin: '300 300' }
      gsap.to($('.hand-l', halt), { ...k, keyframes: { rotation: [0, 26, 0], scale: [1, 1.07, 1] } })
      gsap.to($('.hand-r', halt), { ...k, keyframes: { rotation: [0, -26, 0], scale: [1, 1.07, 1] } })
      lichter.forEach(l => l.puls())
    }
    if (fokus) tab.focus({ preventScroll: true })
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { if (t.getAttribute('aria-selected') !== 'true') waehle(t) })
    t.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
      if (d) { e.preventDefault(); waehle(tabs[(i + d + tabs.length) % tabs.length], true) }
    })
  })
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

// Leistungen als Panorama: eine Tafel ist offen
function panorama() {
  $$('[data-panorama]').forEach(p => {
    const tafeln = $$('.tafel', p); let warte
    const oeffne = t => tafeln.forEach(x => { x.classList.toggle('an', x === t); $('button', x).setAttribute('aria-expanded', x === t); $('.tafel-text', x).inert = x !== t })
    oeffne(tafeln[0])
    tafeln.forEach(t => {
      t.addEventListener('click', e => { if (!e.target.closest('a')) oeffne(t) })
      t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(warte); warte = setTimeout(() => oeffne(t), 110) } })
      t.addEventListener('pointerleave', () => clearTimeout(warte))
    })
  })
}

// Orbit: ein Foto antippen, die Mitte zeigt die Leistung
function orbit() {
  $$('[data-wahl]').forEach(w => {
    const knoepfe = $$('button', w), felder = $$('[data-feld]', w)
    const zeig = (i, still) => {
      knoepfe.forEach((k, n) => k.setAttribute('aria-pressed', n === i))
      felder.forEach((f, n) => { f.classList.toggle('an', n === i); f.inert = n !== i })
      if (still || !bewegt) return
      const ende = { rotation: 0, svgOrigin: '300 300', duration: 1.1, ease: 'power3.out', overwrite: true }
      gsap.fromTo($('.hand-l', w), { rotation: 55, svgOrigin: '300 300' }, ende)
      gsap.fromTo($('.hand-r', w), { rotation: -55, svgOrigin: '300 300' }, { ...ende })
    }
    knoepfe.forEach((k, i) => k.addEventListener('click', () => zeig(i)))
    zeig(0, true)
  })
}

// Stimmen: Zähler folgt dem Wischen und den Pfeilen
function stimmen() {
  const band = $('.stimmen-band'), z = $('[data-zaehler]')
  if (band && z) band.addEventListener('scroll', () => { z.textContent = `${Math.round(band.scrollLeft / (band.children[1].offsetLeft - band.children[0].offsetLeft)) + 1} / ${band.children.length}` }, { passive: true })
}

/* 2. Wegweiser: feste Fragen, feste Antworten */
const ziele = JSON.parse($('#weg-ziele').textContent)
const lage = { frage: 'Was beschreibt die Situation am besten?', wahl: [
  ['Hilfe bei Körperpflege oder Haushalt', { ziel: 'ambulante-tourenpflege', text: 'Dafür ist unsere Tourenpflege da. Wir kommen zu Ihnen nach Hause und sprechen vorab durch, welche Unterstützung sinnvoll ist.' }],
  ['Beatmung oder Versorgung rund um die Uhr', { ziel: 'intensivpflege', text: 'Das übernimmt unsere Intensivpflege: eine Fachkraft für einen Menschen, bis zu 24 Stunden am Tag.' }],
  ['Eine psychische Erkrankung', { ziel: 'ambulante-psychiatrische-pflege', text: 'Unsere psychiatrische Pflege besucht Sie zu Hause und richtet sich nach Ihrem Tempo. Am Anfang steht ein persönliches Gespräch.' }],
  ['Ich weiß es noch nicht genau', { text: 'Das ist völlig in Ordnung. Rufen Sie uns an, dann klären wir gemeinsam, was hilft. Das Erstgespräch ist unverbindlich.' }]] }
const fragen = { frage: 'Guten Tag! Für wen suchen Sie Unterstützung?', wahl: [
  ['Für mich', lage], ['Für jemanden in der Familie', lage],
  ['Für mein Kind', { frage: 'Wo braucht Ihr Kind Unterstützung?', wahl: [
    ['In der Kita oder Schule', { ziel: 'kita-schulbegleitung', text: 'Eine feste Begleitung geht mit Ihrem Kind durch den Tag, im Unterricht und in der Gruppe.' }],
    ['Zu Hause, rund um die Uhr', { ziel: 'intensivpflege', text: 'Sprechen Sie mit uns über Intensivpflege zu Hause. Wir klären am Telefon, ob und wie wir Ihr Kind versorgen können.' }]] }],
  ['Ich suche Arbeit', { ziel: 'karriere', text: 'Schön! Wir suchen Pflegefachkräfte, pädagogische Fachkräfte und Menschen, die neu einsteigen möchten.' }]] }
const weg = $('.weg'), verlauf = $('.weg-verlauf')
const el = (tag, klasse, text) => Object.assign(document.createElement(tag), { className: klasse || '', textContent: text || '' })
function blase(text, klasse) { const b = el('p', 'blase ' + (klasse || ''), text); verlauf.append(b); return b }
function schritt(s) {
  blase(s.frage || s.text)
  const reihe = el('div', 'weg-wahl')
  if (s.wahl) s.wahl.forEach(([t, dann]) => {
    const b = el('button', '', t); b.type = 'button'
    b.onclick = () => {
      reihe.remove(); blase(t, 'ich')
      const p = el('p', 'blase tippt'); p.innerHTML = '<i></i><i></i><i></i>'; verlauf.append(p); verlauf.scrollTop = 1e5
      setTimeout(() => { p.remove(); schritt(dann) }, bewegt ? 650 : 0)
    }
    reihe.append(b)
  })
  else {
    if (s.ziel) { const a = el('a', 'knopf', ziele[s.ziel][0]); a.href = ziele[s.ziel][1]; a.onclick = () => weg.close(); reihe.append(a) }
    if (s.ziel !== 'karriere') { const a = el('a', 'knopf knopf-still', '0511 899 491 00 anrufen'); a.href = 'tel:+4951189949100'; reihe.append(a) }
    const n = el('button', 'weg-neu', 'Von vorn beginnen'); n.type = 'button'; n.onclick = neu; reihe.append(n)
  }
  verlauf.append(reihe); verlauf.scrollTop = 1e5
  if (verlauf.children.length > 2) reihe.firstChild.focus({ preventScroll: true })
}
const neu = () => { verlauf.replaceChildren(); schritt(fragen) }
$('.weg-knopf').addEventListener('click', () => { neu(); weg.showModal(); lenis?.stop() })
$('.weg-zu').addEventListener('click', () => weg.close())
weg.addEventListener('click', e => { if (e.target === weg) weg.close() })
weg.addEventListener('close', () => lenis?.start())

/* 3. Aura: ein Lichtkranz in den Logofarben */
let lichter = [], raeumen = []
const SHADER = `precision mediump float;
uniform vec2 c,g,m;uniform float r,t,p,u;
float h(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 x){float a=0.,b=.5;for(int i=0;i<4;i++){a+=b*n(x);x=x*2.03+vec2(1.7,9.2);b*=.5;}return a;}
void main(){
  vec2 q=(gl_FragCoord.xy-c)/r;q+=m*.06;
  vec2 w=vec2(f(q*1.1+t*.11),f(q*1.1-t*.09+4.))-.5;
  vec2 z=q+w*1.25;float d=length(z);
  float ring=exp(-pow(abs(d-1.12-p*.25)*1.75,2.));
  float weit=exp(-d*.85)*.5;
  float strom=f(z*1.7+vec2(t*.16,-t*.12));
  float s=smoothstep(-.75,.75,z.x+w.y*1.4);
  vec3 blau=vec3(.07,.46,.80),orange=vec3(.97,.43,.12),gruen=vec3(.60,.76,.14);
  vec3 k=mix(blau,orange,s);
  k=mix(k,gruen,smoothstep(.15,1.15,z.y)*.62*(1.-abs(s-.5)));
  float l=ring*(.32+1.05*strom*strom*2.)*(1.+p*.7)+weit*.34;
  vec3 nacht=vec3(.024,.110,.180);
  vec3 o=nacht+k*l*u;
  o+=(h(gl_FragCoord.xy+t)-.5)/160.;
  gl_FragColor=vec4(o,1.);
}`
class Licht {
  constructor(leinwand) {
    this.l = leinwand; this.art = leinwand.dataset.aura
    const gl = this.gl = leinwand.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return
    const bau = (typ, q) => { const s = gl.createShader(typ); gl.shaderSource(s, q); gl.compileShader(s); return s }
    const pr = gl.createProgram()
    gl.attachShader(pr, bau(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'))
    gl.attachShader(pr, bau(gl.FRAGMENT_SHADER, SHADER)); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { this.gl = null; return }
    gl.useProgram(pr)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0)
    this.u = Object.fromEntries(['c', 'g', 'm', 'r', 't', 'p', 'u'].map(k => [k, gl.getUniformLocation(pr, k)]))
    this.p = 0; this.mx = this.my = this.zx = this.zy = 0; this.start = performance.now() - 2e4
    this.maus = e => { this.zx = e.clientX / innerWidth * 2 - 1; this.zy = 1 - e.clientY / innerHeight * 2 }
    addEventListener('pointermove', this.maus, { passive: true })
    this.io = new IntersectionObserver(([e]) => { this.sicht = e.isIntersecting; if (this.sicht && !this.lauf) this.bild() })
    this.io.observe(leinwand)
    this.ro = new ResizeObserver(() => { this.mass(); if (!bewegt) this.bild() }); this.ro.observe(leinwand); this.mass()
  }
  mass() {
    const b = this.l.clientWidth, h = this.l.clientHeight, s = Math.min(.5, 620 / b)
    if (!b) return
    this.s = s; this.l.width = b * s; this.l.height = h * s
  }
  puls() { this.p = 1 }
  bild = () => {
    this.lauf = 0
    const { gl, u, l, s } = this
    if (!gl || !s) return
    const k = l.getBoundingClientRect(), halt = this.art === 'halt' && $('.halt', l.parentElement)
    let x = k.width / 2, y = k.height * 1.02, r = Math.max(k.width * .42, 320), kraft = .8
    if (halt) { const h = halt.getBoundingClientRect(); x = h.left - k.left + h.width / 2; y = h.top - k.top + h.height * .49; r = h.width * .46; kraft = 1 }
    this.p *= .965; this.mx += (this.zx - this.mx) * .04; this.my += (this.zy - this.my) * .04
    gl.viewport(0, 0, l.width, l.height)
    gl.uniform2f(u.c, x * s, (k.height - y) * s); gl.uniform1f(u.r, r * s); gl.uniform2f(u.m, this.mx, this.my)
    gl.uniform1f(u.t, (performance.now() - this.start) / 1000); gl.uniform1f(u.p, this.p); gl.uniform1f(u.u, kraft)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    l.classList.add('an')
    if (bewegt && this.sicht) this.lauf = requestAnimationFrame(this.bild)
  }
  weg() { cancelAnimationFrame(this.lauf); this.io?.disconnect(); this.ro?.disconnect(); removeEventListener('pointermove', this.maus); this.sicht = false; this.gl?.getExtension('WEBGL_lose_context')?.loseContext() }
}

/* 4. Bewegung */
const BLATT = 'M0 0C6-34 44-66 112-62C108-18 62 18 0 0Z', ADER = 'M4-1C34-12 62-28 92-52'
function ranke(liste) {
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('class', 'ranke'); svg.setAttribute('aria-hidden', 'true'); liste.prepend(svg)
  let blaetter = [], pfad, stand = bewegt ? 0 : 1
  const zeig = () => {
    if (pfad) pfad.style.strokeDashoffset = 1 - stand
    blaetter.forEach(b => b.el.classList.toggle('auf', stand >= b.bei))
    $$(':scope > li', liste).forEach((li, i) => li.classList.toggle('da', stand >= (blaetter[i]?.bei ?? 0) - .01))
  }
  const bau = () => {
    const B = liste.clientWidth, H = liste.clientHeight, mitte = B > 760, x = mitte ? B / 2 : parseFloat(getComputedStyle(wurzel).fontSize) * 1.6
    svg.setAttribute('viewBox', `0 0 ${B} ${H}`)
    const p = $$(':scope > li', liste).map(li => li.offsetTop + parseFloat(getComputedStyle(li, '::before').height) / 2 + parseFloat(getComputedStyle(li).paddingTop || 0))
    let d = `M${x} 0`, y0 = 0; const w = mitte ? 46 : 12
    ;[...p, H].forEach((y, i) => { const h = y - y0, a = i % 2 ? -w : w; d += `C${x + a} ${y0 + h * .35} ${x + a} ${y0 + h * .65} ${x} ${y}`; y0 = y })
    svg.innerHTML = `<path class="stiel" pathLength="1" d="${d}"/>` + p.map((y, i) => {
      const seite = mitte ? (i % 2 ? -1 : 1) : 1, g = mitte ? Math.min(2, B / 620) : .4, dy = mitte ? 0 : 52
      return `<g transform="translate(${x} ${y + dy}) scale(${seite * g} ${g})"><g class="blatt"><path d="${BLATT}"/><path class="ader" d="${ADER}"/><g transform="translate(6 34) rotate(48) scale(.62)"><path d="${BLATT}"/><path class="ader" d="${ADER}"/></g></g></g>`
    }).join('')
    pfad = $('.stiel', svg); blaetter = $$('.blatt', svg).map((el, i) => ({ el, bei: p[i] / H })); zeig()
  }
  const ro = new ResizeObserver(bau); ro.observe(liste); bau()
  if (bewegt) ScrollTrigger.create({ trigger: liste, start: 'top 62%', end: 'bottom 62%', onUpdate: s => { stand = s.progress; zeig() }, onRefresh: s => { stand = s.progress; zeig() } })
  return () => { ro.disconnect(); svg.remove() }
}

function szenen() {
  const kleinRand = () => wurzel.clientWidth < 768
  const held = $('.held')

  // Einstieg: Zeilen steigen auf, die Hände schließen sich
  if (held) {
    const h1 = $('.lage:not([hidden]) .held-titel, .held-seite .held-titel', held)
    const t = gsap.timeline({ defaults: { ease: 'power4.out' } })
    const z = SplitText.create(h1, { type: 'lines', mask: 'lines', linesClass: 'zeile', aria: 'none' })
    t.from($('.halt-bild', held), { scale: .55, opacity: 0, duration: 1.5 }, .1)
      .from($('.hand-l', held), { rotation: 130, scale: 1.25, opacity: 0, svgOrigin: '300 300', duration: 1.9 }, .15)
      .from($('.hand-r', held), { rotation: -130, scale: 1.25, opacity: 0, svgOrigin: '300 300', duration: 1.9 }, .15)
      .from(z.lines, { yPercent: 110, duration: 1.2, stagger: .12, onComplete: () => z.revert() }, .25)
      .from([h1.nextElementSibling, h1.nextElementSibling.nextElementSibling, $('.wahl', held)].filter(Boolean), { y: 30, opacity: 0, duration: 1, stagger: .1, clearProps: 'all' }, .65)
      .call(() => lichter[0]?.puls(), null, .9)
  }

  // Startseite: das Bild öffnet sich, bis man mitten im Wohnzimmer steht
  const start = $('.held-start')
  if (start) {
    const raster = $('.held-raster', start), halt = $('.halt', start), foto = $('.halt-bild', start), aussage = $('.aussage', start)
    const worte = SplitText.create($('[data-worte]', aussage), { type: 'words', aria: 'none' }).words
    if (raster.offsetHeight <= innerHeight + 6) {
      start.classList.add('buehne')
      const ort = () => { const h = halt.getBoundingClientRect(), s = start.getBoundingClientRect(); return { x: h.left - s.left, y: h.top - s.top } }
      const t = gsap.timeline({ scrollTrigger: { trigger: start, start: 'top top', end: () => '+=' + innerHeight * 2.3, pin: true, scrub: .5, invalidateOnRefresh: true, anticipatePin: 1 } })
      t.to([$('.held-text', start), $('.wahl', start)], { y: -80, autoAlpha: 0, duration: .22, ease: 'power1.in' }, 0)
        .to($('.griff-l', start), { rotation: 75, scale: 2.6, opacity: 0, svgOrigin: '300 300', duration: .4, ease: 'power1.in' }, 0)
        .to($('.griff-r', start), { rotation: -75, scale: 2.6, opacity: 0, svgOrigin: '300 300', duration: .4, ease: 'power1.in' }, 0)
        .to(foto, { left: () => -ort().x, top: () => -ort().y, width: () => start.clientWidth, height: () => innerHeight, borderRadius: 0, duration: .5, ease: 'power2.inOut' }, .02)
        .to(foto, { '--dunkel': .68, duration: .3 }, .34)
        .fromTo(aussage, { autoAlpha: 0 }, { autoAlpha: 1, duration: .08 }, .44)
        .fromTo(worte, { opacity: .16 }, { opacity: 1, duration: .05, stagger: .42 / worte.length }, .48)
        .to({}, { duration: .12 })
    } else gsap.fromTo(worte, { opacity: .18 }, { opacity: 1, stagger: .1, scrollTrigger: { trigger: aussage, start: 'top 75%', end: 'bottom 60%', scrub: true } })
  } else if (held) {
    gsap.to($('.halt', held), { yPercent: 14, scale: .92, ease: 'none', scrollTrigger: { trigger: held, start: 'top top', end: 'bottom top', scrub: true } })
  }

  // Überschriften: Zeile für Zeile
  $$('main section:not(.held) h2:not(.nur-vorlesen), .kontakt h1').forEach(h => SplitText.create(h, {
    type: 'lines', mask: 'lines', linesClass: 'zeile', aria: 'none', autoSplit: true,
    onSplit: s => gsap.from(s.lines, { yPercent: 105, duration: 1.1, stagger: .1, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } })
  }))

  // Zahlen zählen hoch; im HTML stehen immer die echten Werte
  $$('[data-zahl]').forEach(z => {
    const ziel = +z.textContent, w = { n: 0 }
    z.style.minWidth = z.offsetWidth + 'px'
    gsap.to(w, { n: ziel, duration: 1.8, ease: 'power3.out', onUpdate: () => { z.textContent = Math.round(w.n) }, scrollTrigger: { trigger: z, start: 'top 94%', once: true } })
    raeumen.push(() => { z.textContent = ziel; z.style.minWidth = '' })
  })

  // Leistungen: Karten legen sich übereinander
  const karten = $$('.stapel > li'), leiste = $('.daumen').offsetHeight
  // Karten, die höher als der Bildschirm sind, erst bis zum Ende zeigen, dann überdecken
  karten.forEach(li => { li.style.top = ''; const frei = innerHeight - leiste - 10 - $('.karte', li).offsetHeight; if (frei < parseFloat(getComputedStyle(li).top)) li.style.top = frei + 'px' })
  karten.forEach((li, i) => {
    const naechste = karten[i + 1], k = $('.karte', li)
    if (naechste && getComputedStyle(li).position === 'sticky') gsap.to(k, { scale: .9 + i * .012, '--schatten': .5, ease: 'none', scrollTrigger: { trigger: naechste, start: 'top bottom', end: 'top 12%', scrub: true } })
    gsap.fromTo($('img', li), { yPercent: -7, scale: 1.2 }, { yPercent: 7, scale: 1.08, ease: 'none', scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.from($$('.punkte li', li), { x: -30, opacity: 0, duration: .7, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 45%', once: true } })
  })

  $$('.panorama').forEach(p => gsap.from($$('.tafel', p), { yPercent: 22, opacity: 0, clipPath: 'inset(40% 0% 0% 0% round 2rem)', duration: 1.2, stagger: .1, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: p, start: 'top 82%', once: true } }))
  $$('.mosaik').forEach(m => gsap.from(m.children, { y: 70, opacity: 0, scale: .94, duration: 1, stagger: .07, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: m, start: 'top 82%', once: true } }))
  $$('[data-haende]').forEach(h => {
    const bilder = $$('.halt-bild img', h)
    $$('ul:not(.punkte) > li', h).filter(li => li.parentElement.parentElement === h).forEach((li, i, alle) => ScrollTrigger.create({ trigger: li, start: i ? 'top 55%' : 'top bottom', end: alle[i + 1] ? 'bottom 55%' : 'bottom top', onToggle: s => {
      if (!s.isActive) return
      alle.forEach(x => x.classList.toggle('an', x === li)); bilder.forEach((b, k) => b.classList.toggle('an', k === i))
      gsap.fromTo($('.hand-l', h), { rotation: 30, svgOrigin: '300 300' }, { rotation: 0, svgOrigin: '300 300', duration: 1, ease: 'power3.out', overwrite: true })
      gsap.fromTo($('.hand-r', h), { rotation: -30, svgOrigin: '300 300' }, { rotation: 0, svgOrigin: '300 300', duration: 1, ease: 'power3.out', overwrite: true })
    } }))
  })

  // Team: jede Person wird von zwei Händen gehalten
  $$('.team li').forEach((li, i) => {
    const t = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 92%', end: 'top 45%', scrub: .6 }, delay: kleinRand() ? 0 : i * .1 })
    t.from($('.hand-l', li), { rotation: 110, svgOrigin: '300 300', opacity: 0 }, 0).from($('.hand-r', li), { rotation: -110, svgOrigin: '300 300', opacity: 0 }, 0).from($('.halt-bild', li), { scale: .6 }, 0)
  })

  // Aufgabenlisten leuchten nacheinander auf
  $$('.aufgaben dl > div').forEach(d => gsap.fromTo(d, { opacity: .22, x: 24 }, { opacity: 1, x: 0, ease: 'none', scrollTrigger: { trigger: d, start: 'top 88%', end: 'top 58%', scrub: true } }))
  $$('.stellen li').forEach(d => gsap.from(d, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: d, start: 'top 90%', once: true } }))

  $$('.einschub .schale, .willkommen .schale').forEach(s => {
    gsap.from(s, { clipPath: 'inset(45% 22% 45% 22% round 20rem)', ease: 'none', scrollTrigger: { trigger: s, start: 'top 95%', end: 'top 35%', scrub: true } })
    gsap.fromTo($('img', s), { scale: 1.3 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } })
  })

  if ($('.stimmen-foto')) {
    const t = gsap.timeline({ scrollTrigger: { trigger: '.stimmen-foto', start: 'top 78%', once: true }, defaults: { ease: 'power3.out' } })
    t.from('.stimmen-foto > div', { clipPath: 'inset(0% 100% 0% 0% round 2rem)', duration: 1.3, clearProps: 'clipPath' }, 0)
      .from('.stimmen-foto > p', { x: 90, opacity: 0, duration: .9 }, .6)
      .from('.stimmen-band, .blaettern', { x: 70, opacity: 0, duration: 1, stagger: .12, clearProps: 'all' }, .3)
    gsap.fromTo('.stimmen-foto img', { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.stimmen-foto', start: 'top bottom', end: 'bottom top', scrub: true } })
  }
  if ($('.orbit')) gsap.from('.mond span', { scale: 0, duration: 1, stagger: .12, ease: 'back.out(1.6)', clearProps: 'all', scrollTrigger: { trigger: '.orbit', start: 'top 75%', once: true } })
  $$('.gruende, .weitere').forEach(g => gsap.from(g.children, { y: 34, opacity: 0, duration: .8, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: g, start: 'top 86%', once: true } }))
  if ($('.direkt')) {
    const t = gsap.timeline({ scrollTrigger: { trigger: '.direkt', start: 'top 92%', once: true }, defaults: { duration: 1.2, ease: 'power3.out', svgOrigin: '300 300' } })
    t.from('.direkt .hand-l', { rotation: 110, opacity: 0 }, 0).from('.direkt .hand-r', { rotation: -110, opacity: 0 }, 0)
  }

  if ($('.arbeit')) {
    gsap.fromTo('.arbeit', { clipPath: 'inset(0% 7% 0% 7% round 4rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0rem)', ease: 'none', scrollTrigger: { trigger: '.arbeit', start: 'top bottom', end: 'top 25%', scrub: true } })
    gsap.from('.haken li', { x: 50, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.haken', start: 'top 80%', once: true } })
  }
  gsap.from('.formular', { y: 110, rotation: 2.5, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: '.formular', start: 'top 95%', once: true } })
  gsap.from('.riese span', { yPercent: 105, stagger: .12, ease: 'none', scrollTrigger: { trigger: '.riese', start: 'top bottom', end: 'bottom bottom', scrub: .4 } })
}

// Stimmen blättern
document.addEventListener('click', e => {
  const k = e.target.closest('[data-blatt]'), band = $('.stimmen-band')
  if (k) band.scrollBy({ left: k.dataset.blatt * (band.children[1].offsetLeft - band.children[0].offsetLeft), behavior: bewegt ? 'smooth' : 'instant' })
})

// Kopfzeile weicht beim Lesen und kommt beim Zurückscrollen wieder
let zuletzt = 0
// Der Wegweiser erscheint nach dem Einstieg und macht am Formular Platz
const wegSichtbar = () => {
  const f = $('#nachricht')?.getBoundingClientRect().top ?? Infinity
  $('.weg-knopf').classList.toggle('da', scrollY > innerHeight * .5 && f > innerHeight * .7)
}
addEventListener('scroll', () => {
  const y = scrollY, kopf = $('.kopf')
  wegSichtbar()
  if (Math.abs(y - zuletzt) < 6) return
  kopf.classList.toggle('weg-oben', y > zuletzt && y > 300 && !offen(menueKnopf) && !offen(unter) && !kopf.contains(document.activeElement))
  zuletzt = y
}, { passive: true })

if (window.gsap && matchMedia('(pointer:fine)').matches) {
  // Knöpfe folgen dem Zeiger ein kleines Stück
  let k
  addEventListener('pointermove', e => {
    if (!bewegt) return
    const n = e.target.closest?.('.knopf')
    if (k && k !== n) gsap.to(k, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.45)' })
    if (k = n) { const r = n.getBoundingClientRect(); gsap.to(n, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .28, duration: .35 }) }
  }, { passive: true })
}

const seite = window.auraSeite = {
  starten(neu) {
    if (neu !== false) { if (!this.bedient) { auswahl(); formulare(); trichter(); panorama(); orbit(); stimmen(); this.bedient = true } }
    lichter = $$('[data-aura]').map(l => new Licht(l))
    this.ranken = []; zeigRuhe()
    const los = () => { this.ranken = $$('[data-ranke]').map(ranke) }
    if (bewegt) this.ctx = gsap.context(() => { szenen(); los() }); else los()
    if (bewegt) ScrollTrigger.refresh()
  },
  beenden(neueSeite) {
    this.ctx?.revert(); this.ctx = null; $$('.held-text, .held-text .gross, .held-text .aktionen, .held-titel, .wahl, .halt, .halt-bild, .halt svg *, .aussage, .aussage p').forEach(e => { e.removeAttribute('style'); if (e.closest('svg')) e.removeAttribute('transform') }); raeumen.forEach(f => f()); raeumen = []; $$('.stapel > li').forEach(l => { l.style.top = '' }); this.ranken?.forEach(f => f()); $('.held-start')?.classList.remove('buehne')
    lichter.forEach(l => l.weg()); $$('[data-aura]').forEach(l => l.replaceWith(Object.assign(l.cloneNode(), { className: 'aura' })))
    if (neueSeite) this.bedient = false
  }
}
// Direktlinks auf Abschnitte: nach dem Aufbau der Szenen noch einmal genau anspringen
function zumAnker(abstand) {
  const ziel = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))
  if (!ziel) return
  const hin = () => { const y = ziel.getBoundingClientRect().top + scrollY - abstand; lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' }) }
  let selbst = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, () => { selbst = true }, { once: true, passive: true }))
  hin(); [350, 1200, 2500].forEach(t => setTimeout(() => selbst || Math.abs(ziel.getBoundingClientRect().top - abstand) < 4 || hin(), t))
}
function weich() {
  if (!window.Lenis || !matchMedia('(pointer:fine)').matches) return
  lenis = new Lenis({ anchors: { offset: -90 }, lerp: .11 }); lenis.on('scroll', ScrollTrigger.update)
}
if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger, SplitText)
  gsap.ticker.add(t => lenis?.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
  if (bewegt) weich()
}
document.fonts.ready.then(() => { seite.starten(); zumAnker(90) })
