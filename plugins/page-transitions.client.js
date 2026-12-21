export default function ({ app }) {
  const root = document.documentElement
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const gradient = 'linear-gradient(45deg, #ffa857, #ff4466)'
  let active = null
  let snapshotId = 0

  const backdrop = (path) => {
    const slug = path.split('/').filter(Boolean)[0] || 'index'
    if (slug === 'index' || slug === 'about') return gradient
    const probe = document.createElement('div')
    probe.className = slug.startsWith('acm') ? 'acmilan' : slug
    if (slug === 'acmilan3') probe.className = 'acmilan3'
    if (slug === 'acm-branded-events') probe.className = 'branded-event'
    if (slug === 'acm-clivet') probe.className = 'acm-clivet'
    if (slug === 'audiovisualidentity') probe.className = 'avi'
    probe.hidden = true
    document.body.appendChild(probe)
    const primary = getComputedStyle(probe)
      .getPropertyValue('--color-primary')
      .trim()
    probe.remove()
    return primary || gradient
  }

  const finish = (run) => {
    if (!run) return
    clearTimeout(run.timeout)
    run.cleanups.forEach((cleanup) => cleanup())
    run.stage.remove()
    if (active !== run) return
    active = null
    root.classList.remove('page-is-transitioning', 'page-transition-below-nav')
  }

  // A separate visual copy lets Vue render the destination immediately without
  // replacing the outgoing page mid-animation or capturing the backdrop into it.
  const snapshot = (surface, scroll, run, top = 0) => {
    const copy = surface.cloneNode(true)
    copy.classList.add('transition-snapshot')
    copy.setAttribute('aria-hidden', 'true')
    copy.inert = true
    copy.querySelector('main').style.marginTop = `${-scroll - top}px`
    // Keep SVG paint servers local to this copy: removing their IDs makes
    // gradient icons transparent, while sharing IDs can target the hidden page.
    // Other IDs stay: styles such as "#main-content p" set text size and wrapping.
    const prefix = `transition-${++snapshotId}-`
    const ids = new Map()
    copy.querySelectorAll('svg [id]').forEach((node) => {
      ids.set(node.id, prefix + node.id)
      node.id = prefix + node.id
    })
    copy.querySelectorAll('svg, svg *').forEach((node) => {
      Array.from(node.attributes).forEach((attribute) => {
        let value = attribute.value.replace(/url\(#([^)]+)\)/g, (match, id) =>
          ids.has(id) ? `url(#${ids.get(id)})` : match
        )
        if (attribute.localName === 'href' && ids.has(value.slice(1))) {
          value = `#${ids.get(value.slice(1))}`
        }
        if (value !== attribute.value) {
          node.setAttributeNS(attribute.namespaceURI, attribute.name, value)
        }
      })
    })
    if (run) {
      const targets = copy.querySelectorAll('[data-image-src]')
      surface.querySelectorAll('[data-image-src]').forEach((source, index) => {
        const target = targets[index]
        const update = () => {
          target.style.backgroundImage = source.style.backgroundImage
          target.classList.remove('media-loading', 'media-error')
        }
        source.addEventListener('portfolio:image-ready', update)
        run.cleanups.push(() =>
          source.removeEventListener('portfolio:image-ready', update)
        )
      })
      copy.querySelectorAll('img[src]').forEach((img) => {
        img.addEventListener(
          'load',
          () => {
            img.classList.remove('media-loading', 'media-error')
            img.style.removeProperty('background-image')
          },
          { once: true }
        )
      })
    }
    return copy
  }

  const begin = (path) => {
    if (active?.path === path) return
    finish(active)
    if (
      reducedMotion.matches ||
      document.hidden ||
      path === app.router.currentRoute.path
    )
      return
    const surface = document.querySelector('#__nuxt .portfolio-shell')
    if (!surface) return
    const nav = surface.querySelector('.mobile-nav-slot .header')
    const top =
      nav && getComputedStyle(nav).position === 'fixed'
        ? nav.getBoundingClientRect().bottom
        : 0
    const stage = document.createElement('div')
    stage.className = 'page-transition-stage'
    stage.setAttribute('aria-hidden', 'true')
    stage.style.background = backdrop(path)
    stage.style.top = `${top}px`
    const outgoing = snapshot(surface, window.scrollY, undefined, top)
    stage.appendChild(outgoing)
    document.body.appendChild(stage)
    const run = {
      path,
      stage,
      top,
      started: performance.now(),
      timeout: null,
      cleanups: [],
    }
    active = run
    root.classList.add('page-is-transitioning')
    root.classList.toggle('page-transition-below-nav', top > 0)
    outgoing.animate(
      [
        { transform: 'scale(1)', borderRadius: '0px' },
        { transform: 'scale(0.9)', borderRadius: '28px' },
      ],
      {
        duration: 380,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        fill: 'forwards',
      }
    )
    // Release the visual layer even if another guard aborts navigation.
    run.timeout = setTimeout(() => finish(run), 8000)
  }

  // Capture the click before Nuxt starts downloading route components or data.
  document.addEventListener(
    'click',
    (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const link = event.target.closest('a[href]')
      if (
        !link ||
        link.hasAttribute('download') ||
        (link.target && link.target !== '_self')
      )
        return
      const url = new URL(link.href, location.href)
      if (url.origin !== location.origin) return
      const { route } = app.router.resolve(url.pathname + url.search + url.hash)
      if (route.matched.length) begin(route.path)
    },
    true
  )

  app.router.beforeEach((to, from, next) => {
    if (from.matched.length && to.path !== from.path) begin(to.path)
    next()
  })

  app.router.afterEach((to) => {
    const run = active
    if (!run || run.path !== to.path) return
    window.$nuxt.$nextTick(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(async () => {
          if (active !== run) return
          const surface = document.querySelector('#__nuxt .portfolio-shell')
          const incoming = snapshot(surface, window.scrollY, run, run.top)
          incoming.classList.add('transition-incoming')
          run.stage.appendChild(incoming)
          try {
            await incoming.animate(
              [
                { transform: 'translateY(100%) scale(0.9)' },
                { transform: 'translateY(0) scale(0.9)' },
              ],
              {
                duration: 460,
                delay: Math.max(0, 300 - (performance.now() - run.started)),
                easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
                fill: 'both',
              }
            ).finished
            if (active !== run) return
            await incoming.animate(
              [
                { transform: 'scale(0.9)', borderRadius: '28px' },
                { transform: 'scale(1)', borderRadius: '0px' },
              ],
              {
                duration: 420,
                easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
                fill: 'forwards',
              }
            ).finished
            if (active !== run) return
            finish(run)
            document
              .getElementById('main-content')
              ?.focus({ preventScroll: true })
          } catch {
            finish(run)
          }
        })
      })
    })
  })

  app.router.onError(() => finish(active))
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finish(active)
  })
}
