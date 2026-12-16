// Menü
const menueKnopf = document.querySelector('.menue-knopf'), menue = document.getElementById('menue')
const auf = (knopf, ja) => knopf.setAttribute('aria-expanded', ja)
const offen = knopf => knopf.getAttribute('aria-expanded') === 'true'
menueKnopf.addEventListener('click', () => auf(menueKnopf, !offen(menueKnopf)))
const unter = document.querySelector('.unter-knopf')
unter.addEventListener('click', () => auf(unter, !offen(unter)))
document.addEventListener('click', e => { if (!e.target.closest('.unter')) auf(unter, false) })
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  if (offen(unter)) { auf(unter, false); unter.focus() } else if (offen(menueKnopf)) { auf(menueKnopf, false); menueKnopf.focus() }
})

// Größere Schrift, pro Gerät gemerkt
const schrift = document.querySelector('.schrift'), wurzel = document.documentElement
const zeigSchrift = () => schrift.setAttribute('aria-pressed', wurzel.dataset.schrift === 'gross')
zeigSchrift()
schrift.addEventListener('click', () => {
  wurzel.dataset.schrift = wurzel.dataset.schrift === 'gross' ? '' : 'gross'
  try { localStorage.setItem('aura-schrift', wurzel.dataset.schrift) } catch {}
  zeigSchrift()
})

// Auswahl auf der Startseite
const tabs = [...document.querySelectorAll('[role=tab]')]
if (tabs.length) {
  const halt = document.querySelector('.held .halt')
  const waehle = (tab, fokus) => {
    const id = tab.id.slice(5)
    tabs.forEach(t => { t.setAttribute('aria-selected', t === tab); t.tabIndex = t === tab ? 0 : -1 })
    document.querySelectorAll('.lage').forEach(l => { l.hidden = l.dataset.lage !== id })
    halt.querySelectorAll('img').forEach(b => {
      const an = b.dataset.lage === id
      b.classList.toggle('an', an); an ? b.removeAttribute('aria-hidden') : b.setAttribute('aria-hidden', 'true')
    })
    halt.classList.remove('greift'); void halt.offsetWidth; halt.classList.add('greift')
    if (fokus) tab.focus()
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { if (t.getAttribute('aria-selected') !== 'true') waehle(t) })
    t.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
      if (d) { e.preventDefault(); waehle(tabs[(i + d + tabs.length) % tabs.length], true) }
    })
  })
}

// Formular: füllt eine E-Mail vor. Beim Anschluss an ein Backend hier ersetzen.
document.querySelectorAll('form[data-mailto]').forEach(form => {
  const status = form.querySelector('[data-status]')
  form.addEventListener('submit', e => {
    e.preventDefault()
    let erstes
    form.querySelectorAll('[required]').forEach(f => {
      const leer = !f.value.trim()
      f.setAttribute('aria-invalid', leer)
      if (leer && !erstes) erstes = f
    })
    if (erstes) {
      status.textContent = `Bitte füllen Sie noch das Feld „${form.querySelector(`label[for=${erstes.id}]`).textContent}“ aus.`
      status.classList.add('fehler'); erstes.focus(); return
    }
    status.classList.remove('fehler')
    const d = new FormData(form), text = [...d].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')
    status.textContent = 'Ihre E-Mail ist vorbereitet. Bitte senden Sie sie in Ihrem E-Mail-Programm ab. Hat sich nichts geöffnet? Dann rufen Sie uns an: 0511 899 491 00.'
    location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent('Anfrage: ' + d.get('Anliegen'))}&body=${encodeURIComponent(text)}`
  })
})
