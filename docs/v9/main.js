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
// Menü, Thema im Formular, je ein Angebot und eine Frage offen, wechselndes Bild links
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })
$$('[data-thema]').forEach(a => a.addEventListener('click', () => { const f = $('[data-trichter]'); f && f.waehle && f.waehle(a.dataset.thema) }))
for (const name of ['angebot', 'fragen']) {
  const alle = $$(`details[name=${name}]`)
  alle.forEach(d => d.addEventListener('toggle', () => { if (d.open) alle.forEach(x => { if (x !== d) x.open = false }) }))
}
// Das Bild links folgt dem Abschnitt, der gerade in der Mitte des Fensters steht
$$('.leiste li').forEach((l, n) => l.style.setProperty('--n', n))
const bilder = $$('.buehne img'), punkte = $$('.leiste li')
const abschnitte = [...new Set(bilder.map(b => b.dataset.fuer))].map(id => document.getElementById(id)).filter(Boolean)
const zeige = id => { bilder.forEach(b => b.classList.toggle('an', b.dataset.fuer === id)); punkte.forEach(p => p.classList.toggle('an', p.dataset.fuer === id)) }
if ('IntersectionObserver' in window) {
  const w = new IntersectionObserver(l => l.forEach(e => e.isIntersecting && zeige(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
  abschnitte.forEach(a => w.observe(a))
}
auftreten([
  ['.spalte>section:not(.held) h2, .spalte>section:not(.held) h2+.gross', ''],
  ['.aufklapp details, .auch li, .gruende li, .leiter li, .koepfe li, .jobs li, .fragen details, .hakenliste li, .zitat', ''],
  ['.formkarte', 'wachsend']
])
// Geführte Anfrage: ein Schritt nach dem anderen, Auswahl springt weiter
$$('[data-trichter]').forEach(form => {
  const schritte = $$('.t-schritt', form), weiter = $('[data-weiter]', form), zurueck = $('[data-zurueck]', form), status = $('[data-status]', form)
  const hinweis = status.textContent; let n = 0
  const zeige = (i, fokus) => {
    n = i; schritte.forEach((s, k) => { s.hidden = k !== i })
    $('[data-schritt]', form).textContent = `Schritt ${i + 1} von ${schritte.length}`
    $('.t-balken i', form).style.width = `${(i + 1) / schritte.length * 100}%`
    zurueck.hidden = !i; weiter.textContent = i < schritte.length - 1 ? 'Weiter' : (form.dataset.ziel ? 'Anfrage senden' : 'E-Mail vorbereiten')
    status.classList.remove('fehler'); status.textContent = hinweis
    if (fokus) (schritte[i].querySelector('input:checked') || schritte[i].querySelector('input')).focus()
  }
  form.weiter = () => {
    if (n === schritte.length - 1) return false
    if (!$('input:checked', schritte[n])) { status.classList.add('fehler'); status.textContent = 'Bitte wählen Sie eine Antwort aus.'; return true }
    zeige(n + 1, true); return true
  }
  form.fertig = () => zeige(0)
  zurueck.addEventListener('click', () => zeige(n - 1, true))
  schritte.slice(0, -1).forEach(s => s.addEventListener('change', () => setTimeout(form.weiter, 220)))
  form.waehle = wert => { const r = $$('input[name=Anliegen]', form).find(x => x.value === wert); if (r) { r.checked = true; if (!$('input[name="Für wen"]:checked', form)) zeige(0); else zeige(2) } }
  zeige(0)
})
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
