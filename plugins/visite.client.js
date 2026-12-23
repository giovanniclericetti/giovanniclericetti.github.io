// Vercel Web Analytics: conta le pagine viste, senza cookie e senza dipendenze.
// Vercel registra il sito di provenienza solo sulla prima pagina: qui lo si tiene
// in memoria per la durata della visita e lo si aggiunge al percorso inviato,
// per esempio /da/linkedin.com/acmilan. L'indirizzo che vede il visitatore non cambia.
export default ({ isDev }) => {
  if (isDev) return

  // ?visite=no esclude questo browser dal conteggio, ?visite=si lo riammette.
  const scelta = new URLSearchParams(window.location.search).get('visite')
  try {
    if (scelta === 'no') window.localStorage.setItem('va-disable', '1')
    if (scelta === 'si') window.localStorage.removeItem('va-disable')
  } catch (_) {}

  let origin = 'diretto'
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, '')
    // I due indirizzi del portfolio contano come un sito solo.
    const own = [
      'giovanniclericetti.com',
      'portfolio-giovanniclericetti.vercel.app',
      window.location.hostname,
    ]
    if (host && !own.includes(host)) origin = host
  } catch (_) {}

  window.va =
    window.va ||
    function () {
      ;(window.vaq = window.vaq || []).push(arguments)
    }
  window.va('beforeSend', (event) => {
    try {
      if (window.localStorage.getItem('va-disable')) return null
    } catch (_) {}
    const url = new URL(event.url)
    url.search = ''
    url.pathname = `/da/${origin}${url.pathname}`
    return { ...event, url: url.href }
  })

  const script = document.createElement('script')
  script.defer = true
  script.src = '/_vercel/insights/script.js'
  document.head.appendChild(script)
}
