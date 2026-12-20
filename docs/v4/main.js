// Einmalige Auftritte beim Hineinscrollen. auftritte: [[Auswahl, Richtung], …]
function auftreten(auftritte) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) return
  const alle = new Set()
  auftritte.forEach(([wer, wie]) => $$(wer).forEach(e => {
    if (alle.has(e) || e.matches('.gruende, .jobs')) return
    e.classList.add('auftritt'); if (wie) e.classList.add(wie); alle.add(e)
  }))
  const fertig = e => e.classList.remove('auftritt', 'da', 'von-links', 'von-rechts', 'wachsend')
  const waechter = new IntersectionObserver(liste => {
    liste.filter(x => x.isIntersecting || x.boundingClientRect.top < 0).forEach(({ target: e }, n) => {
      const v = Math.min(n * .1, .5)
      e.style.setProperty('--v', v + 's'); e.classList.add('da'); waechter.unobserve(e)
      setTimeout(() => { fertig(e); e.style.removeProperty('--v') }, v * 1000 + 950)
    })
  }, { rootMargin: '0px 0px -8% 0px' })
  alle.forEach(e => waechter.observe(e))
}
// Menü, Leistungs-Reiter, Auswahlkarte im Einstieg, Stimmen blättern
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })

const reiter = $$('[role=tab]'), felder = $$('[role=tabpanel]'), thema = $('#f-thema')
const zeige = (n, fokus) => {
  reiter.forEach((r, i) => { r.setAttribute('aria-selected', i === n); r.tabIndex = i === n ? 0 : -1 })
  felder.forEach((f, i) => { f.hidden = i !== n })
  thema.selectedIndex = n
  if (fokus) reiter[n].focus()
}
zeige(0)
reiter.forEach((r, i) => {
  r.addEventListener('click', () => zeige(i))
  r.addEventListener('keydown', e => {
    const s = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (s) { e.preventDefault(); zeige((i + s + reiter.length) % reiter.length, true) }
  })
})
$$('[data-thema]').forEach(a => a.addEventListener('click', () => { thema.value = a.dataset.thema }))
// Die Auswahl im Einstieg öffnet unten das passende Angebot und füllt das Formular vor
$$('[data-reiter]').forEach((b, _, alle) => b.addEventListener('click', () => {
  alle.forEach(x => x.setAttribute('aria-pressed', x === b)); zeige(+b.dataset.reiter)
}))
// Immer nur eine Frage offen, auch in Browsern ohne <details name>
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
const band = $('.band'), schub = $$('[data-schub]')
const stand = () => { schub[0].disabled = band.scrollLeft < 8; schub[1].disabled = band.scrollLeft > band.scrollWidth - band.clientWidth - 8 }
schub.forEach(b => b.addEventListener('click', () => band.scrollBy({ left: b.dataset.schub * (band.firstElementChild.offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })))
band.addEventListener('scroll', stand, { passive: true }); stand()

auftreten([
  ['main>section:not(.held) h2, main>section:not(.held) h2~*:not(.fragen-raster)', ''],
  ['.kopf-paar>p, .reiter-liste>button, .weitere>li, .gruende>li, .farbzahlen>li, .kapseln>li, .band, .jobs>li, details, .pfeile', ''],
  ['.reiter-buehne, .formkarte', 'wachsend'],
  ['.ueber-foto>p, .weg>li', ''],
  ['.karriere-foto', 'von-rechts']
])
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

formulare()
