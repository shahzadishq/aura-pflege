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
