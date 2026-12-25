// Entwurf 16: Menü, Vorauswahl „Für wen“, Stimmen blättern
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const knopf = $('.menue-knopf'), menue = $('#menue')
const menueZu = auf => { menue.classList.toggle('offen', auf); knopf.setAttribute('aria-expanded', auf); knopf.textContent = auf ? 'Schließen' : 'Menü' }
knopf.addEventListener('click', () => menueZu(!menue.classList.contains('offen')))
menue.addEventListener('click', e => { if (e.target.closest('a')) menueZu(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menue.classList.contains('offen')) { menueZu(false); knopf.focus() } })

$$('[data-wen]').forEach(a => a.addEventListener('click', () => {
  const i = $$('input[name="Für wen"]').find(x => x.value === a.dataset.wen)
  if (i) { i.checked = true; i.dispatchEvent(new Event('change', { bubbles: true })) }
}))

const zitate = $('.zitate'), alle = $$('li', zitate), stand = $('[data-stand]')
let n = 0
const zeigeStimme = k => { n = (k + alle.length) % alle.length; alle.forEach((l, i) => l.classList.toggle('an', i === n)); stand.textContent = `${n + 1} von ${alle.length}` }
zitate.classList.add('bereit'); zitate.setAttribute('aria-live', 'polite'); $('.s-tasten').hidden = false; zeigeStimme(0)
$('[data-zurueck-s]').addEventListener('click', () => zeigeStimme(n - 1))
$('[data-vor-s]').addEventListener('click', () => zeigeStimme(n + 1))
