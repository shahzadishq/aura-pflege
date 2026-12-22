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
// Menü, Thema im Formular, eine Frage zugleich offen, Stimmen-Band
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const schalte = auf => { knopf.setAttribute('aria-expanded', auf); menue.classList.toggle('offen', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => schalte(knopf.getAttribute('aria-expanded') !== 'true'))
menue.addEventListener('click', e => e.target.closest('a') && schalte(false))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { schalte(false); knopf.focus() } })
const fragen = $$('.fragen details')
fragen.forEach(d => d.addEventListener('toggle', () => { if (d.open) fragen.forEach(x => { if (x !== d) x.open = false }) }))
// Leistungen als Kreis: ein Knoten zeigt seine Tafel
const knoten = $$('.k-knoten'), tafeln = $$('.k-tafel')
if (knoten.length) {
  $('.k-tafeln').classList.add('k-an')
  const zeige = n => { knoten.forEach((k, i) => k.setAttribute('aria-pressed', i === n)); tafeln.forEach((t, i) => t.hidden = i !== n) }
  knoten.forEach((k, i) => k.addEventListener('click', () => zeige(i)))
  zeige(0)
}
const band = $('.band')
$$('[data-band]').forEach(b => b.addEventListener('click', () => band.scrollBy({ left: band.clientWidth * .8 * +b.dataset.band, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' })))
auftreten([
  ['main>section:not(.held) h2, .kopf-paar>p, .kopf-paar>div>p', ''],
  ['.zahlreihe li, .gruende li, .schritte li, .portraets li, .band li, .jobs li, details, .hakenliste li', ''],
  ['.psyche-bilder', 'von-links'],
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
// Geführte Anfrage (anfrage.mjs): Schritte, Pflichtfelder nur dort, wo sie sichtbar sind, Zusammenfassung am Ende
document.querySelectorAll('[data-anfrage]').forEach(form => {
  const q = (s, e = form) => e.querySelector(s), qq = (s, e = form) => [...e.querySelectorAll(s)]
  const schritte = qq('[data-schritt]'), fertig = q('[data-fertig]'), weiter = q('[data-weiter]'), zurueck = q('[data-zurueck]'), status = q('[data-status]')
  const liste = qq('[data-geh]'), balken = qq('.a-balken i'), anzahl = schritte.length
  let n = 0, weitester = 0
  const sendenText = form.dataset.ziel ? 'Anfrage senden →' : 'Anfrage senden →'

  // Zusatzfelder erscheinen von selbst, wenn die passende Antwort gewählt ist
  const werte = name => qq(`input[name="${name}"]:checked`).map(i => i.value)
  const zusatz = () => qq('[data-zeige]').forEach(z => {
    const an = z.dataset.zeige.split('|').some(b => { const [k, v] = b.split('='); return werte(k).includes(v) })
    z.hidden = !an
    qq('input,textarea', z).forEach(i => { i.disabled = !an })
  })
  form.addEventListener('change', e => { zusatz(); const g = e.target.closest('.a-gruppe'); if (g) fehler(g, '') ; if (e.target.matches('input:not([type=radio]):not([type=checkbox])')) fehler(e.target.closest('.a-feld'), '') })
  form.addEventListener('input', e => { const f = e.target.closest('.a-feld'); if (f && f.classList.contains('falsch')) fehler(f, '') })

  const fehler = (box, text) => { if (!box) return; box.classList.toggle('falsch', !!text); const p = q('.a-fehler', box); if (p) p.textContent = text; const i = q('input:not([type=radio]):not([type=checkbox]),textarea', box); if (i && box.matches('.a-feld')) i.setAttribute('aria-invalid', !!text) }
  const pruefe = s => {
    let erstes = null
    const merk = (box, text, ziel) => { fehler(box, text); if (!erstes) erstes = ziel }
    qq('.a-gruppe[data-pflicht]', s).filter(g => !g.closest('[hidden]')).forEach(g => {
      if (!q('input:checked', g)) merk(g, g.dataset.name === 'Datenschutz' ? 'Bitte bestätigen Sie, dass Sie die Datenschutzhinweise gelesen haben.' : 'Bitte wählen Sie eine Antwort aus.', q('input', g))
    })
    qq('.a-feld input:not([disabled]),.a-feld textarea:not([disabled])', s).filter(i => !i.closest('[hidden]')).forEach(i => {
      const box = i.closest('.a-feld'), wert = i.value.trim(), name = q('label', box).textContent.replace('(freiwillig)', '').trim()
      if (i.required && !wert) return merk(box, `Bitte füllen Sie „${name}“ aus.`, i)
      if (!wert) return fehler(box, '')
      if (i.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(wert)) return merk(box, 'Bitte prüfen Sie die E-Mail-Adresse.', i)
      if (i.name === 'PLZ' && !/^\d{5}$/.test(wert)) return merk(box, 'Bitte geben Sie eine fünfstellige Postleitzahl ein.', i)
      if (i.type === 'tel' && wert.replace(/\D/g, '').length < 6) return merk(box, 'Bitte prüfen Sie die Telefonnummer.', i)
      if (i.type === 'number' && (+wert < +(i.min || 0) || +wert > +(i.max || 1e9))) return merk(box, `Bitte geben Sie eine Zahl zwischen ${i.min} und ${i.max} ein.`, i)
      fehler(box, '')
    })
    if (erstes) { status.textContent = 'Bitte prüfen Sie die markierten Angaben.'; status.classList.add('fehler'); erstes.focus() }
    return !erstes
  }

  const zeige = (i, fokus = true) => {
    n = i; weitester = Math.max(weitester, i)
    schritte.forEach((s, k) => { s.hidden = k !== i }); fertig.hidden = true
    const text = `${i + 1} von ${anzahl}`
    q('[data-zahl]').textContent = text; q('[data-oben]').textContent = text
    balken.forEach((b, k) => b.classList.toggle('an', k <= i))
    liste.forEach((b, k) => { b.disabled = k > weitester; b.classList.toggle('erledigt', k < i); k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current') })
    zurueck.hidden = !i; weiter.hidden = false; weiter.textContent = i === anzahl - 1 ? sendenText : 'Weiter →'
    status.textContent = ''; status.classList.remove('fehler')
    if (fokus) { q('h4', schritte[i]).focus({ preventScroll: true }); const r = form.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .4) form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }) }
  }
  liste.forEach((b, k) => b.addEventListener('click', () => { if (k <= weitester && (k < n || pruefe(schritte[n]))) zeige(k) }))
  zurueck.addEventListener('click', () => zeige(n - 1))

  const zusammenfassung = d => {
    const wichtig = ['Für wen', 'Leistung', 'Beginn', 'Antragsstatus', 'Telefon']
    q('[data-zusammenfassung]').innerHTML = wichtig.filter(k => d.getAll(k).length).map(k => `<div><dt>${k === 'Leistung' ? 'Leistungen' : k}</dt><dd>${d.getAll(k).join(', ').replace(/[<>&]/g, '')}</dd></div>`).join('')
  }
  form.addEventListener('submit', async e => {
    e.preventDefault()
    if (!pruefe(schritte[n])) return
    if (n < anzahl - 1) return zeige(n + 1)
    const d = new FormData(form)
    if (d.get('_honey')) return
    d.delete('_honey')
    const person = `${d.get('Vorname') || ''} ${d.get('Nachname') || ''}`.trim()
    const betreff = `Anfrage: ${d.getAll('Leistung').join(', ')}${person ? ' für ' + person : ''}`
    const ende = text => {
      schritte.forEach(s => { s.hidden = true }); fertig.hidden = false; weiter.hidden = true; zurueck.hidden = true
      liste.forEach(b => { b.classList.add('erledigt'); b.disabled = true; b.removeAttribute('aria-current') }); balken.forEach(b => b.classList.add('an'))
      q('[data-zahl]').textContent = 'Fertig'; q('[data-oben]').textContent = 'Fertig'
      status.textContent = ''; status.classList.remove('fehler')
      q('[data-dank]').textContent = text; zusammenfassung(d); fertig.focus()
    }
    if (form.dataset.ziel) {
      weiter.disabled = true; status.classList.remove('fehler'); status.textContent = 'Ihre Anfrage wird gesendet …'
      try {
        const a = await fetch(form.dataset.ziel, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...Object.fromEntries([...new Set(d.keys())].map(k => [k, d.getAll(k).join(', ')])), _subject: betreff, _template: 'table' }) })
        const r = await a.json()
        if (!a.ok || String(r.success) !== 'true') throw new Error(r.message)
        ende('Ihre Anfrage ist bei uns angekommen. Wir melden uns in der Regel am nächsten Werktag bei Ihnen.')
      } catch {
        status.classList.add('fehler'); status.textContent = 'Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es noch einmal oder rufen Sie uns an: ' + q('.a-fertig a').textContent + '.'
      }
      weiter.disabled = false; return
    }
    const text = [...new Set(d.keys())].map(k => [k, d.getAll(k).filter(Boolean).join(', ')]).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')
    ende('Ihr E-Mail-Programm öffnet sich jetzt mit der fertigen Anfrage. Bitte senden Sie die E-Mail dort ab.')
    location.href = `mailto:${form.dataset.an}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`
  })
  // Klick auf eine Leistung irgendwo auf der Seite wählt sie im Formular vor
  form.waehle = thema => { const i = qq('input[name=Leistung]').find(x => x.value === thema.replace('&shy;', '')); if (i) { i.checked = true; zusatz() } }
  document.addEventListener('click', e => { const a = e.target.closest('[data-thema]'); if (a) form.waehle(a.dataset.thema) })
  zusatz(); zeige(0, false)
})
