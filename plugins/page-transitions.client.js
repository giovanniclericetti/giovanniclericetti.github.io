export default function ({ app }) {
  const root = document.documentElement
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let active = null
  let preparation = null

  const canAnimate = (to, from) =>
    document.startViewTransition &&
    !reducedMotion.matches &&
    from.matched.length &&
    to.path !== from.path &&
    !document.hidden

  const setBackdrop = (to) => {
    const gradient = 'linear-gradient(45deg, #ffa857, #ff4466)'
    const slug = to.path.split('/').filter(Boolean)[0] || 'index'
    // Home and About keep the gradient even though their text has an accent.
    if (slug === 'index' || slug === 'about') {
      root.style.setProperty('--page-transition-background', gradient)
      return
    }

    // Read the same CSS token used by project headings, without duplicating colors.
    const probe = document.createElement('div')
    probe.className = slug.startsWith('acm') ? 'acmilan' : slug
    probe.hidden = true
    document.body.appendChild(probe)
    const primary = getComputedStyle(probe)
      .getPropertyValue('--color-primary')
      .trim()
    probe.remove()
    root.style.setProperty('--page-transition-background', primary || gradient)
  }

  const clearPreparation = () => {
    if (!preparation) return
    clearTimeout(preparation.timeout)
    preparation.animation.cancel()
    preparation = null
    root.classList.remove('page-is-preparing')
    root.style.removeProperty('--page-transition-scroll')
    root.style.removeProperty('--page-transition-height')
  }

  // Registered before Nuxt's component/data loading guards: visual feedback
  // begins on navigation, even when the destination chunk is still downloading.
  app.router.beforeEach((to, from, next) => {
    clearPreparation()
    setBackdrop(to)
    if (!active && canAnimate(to, from)) {
      const surface = document.querySelector('.portfolio-shell')
      if (surface) {
        root.style.setProperty(
          '--page-transition-scroll',
          `${window.scrollY}px`
        )
        root.style.setProperty(
          '--page-transition-height',
          `${document.body.scrollHeight}px`
        )
        root.classList.add('page-is-preparing')
        const animation = surface.animate(
          [
            { transform: 'scale(1)', borderRadius: '0px' },
            {
              transform: `scale(${window.innerWidth < 768 ? 0.86 : 0.82})`,
              borderRadius: window.innerWidth < 768 ? '16px' : '28px',
            },
          ],
          {
            duration: 160,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'both',
          }
        )
        // Also release the frozen viewport if a later guard cancels silently.
        preparation = { animation, timeout: setTimeout(clearPreparation, 8000) }
        animation.finished.catch(() => {})
      }
    }
    next()
  })

  const settle = (run) => {
    clearTimeout(run.timeout)
    if (run.resolve) run.resolve()
    run.resolve = null
  }

  const finish = (run) => {
    settle(run)
    if (active !== run) return
    active = null
    root.classList.remove('page-is-transitioning', 'page-was-prepared')
  }

  app.router.beforeResolve((to, from, next) => {
    if (active) {
      settle(active)
      active.transition.skipTransition()
    }

    // Keep initial loads, anchors and reduced-motion navigation immediate.
    if (!canAnimate(to, from)) {
      clearPreparation()
      next()
      return
    }

    const prepared = preparation
    // Never hold route rendering for the outgoing animation. Assets can load
    // while the immediate zoom is playing; a ready page can enter right away.

    const run = { transition: null, resolve: null, timeout: null }
    active = run
    root.classList.add('page-is-transitioning')
    root.classList.toggle('page-was-prepared', !!prepared)

    run.transition = document.startViewTransition(async () => {
      const rendered = new Promise((resolve) => {
        run.resolve = resolve
      })
      // An interrupted navigation must never leave the browser waiting.
      run.timeout = setTimeout(() => settle(run), 1500)
      clearPreparation()
      next()
      await rendered
    })
    // A skipped capture is normal when the tab hides or navigation overlaps.
    run.transition.ready.catch(() => {})
    run.transition.finished.then(
      () => finish(run),
      () => finish(run)
    )
  })

  app.router.afterEach(() => {
    const run = active
    if (!run || !run.resolve) return
    // Nuxt mounts the next page and restores scroll after its leave hook.
    // Wait for that Vue update and two frames before capturing the destination.
    window.$nuxt.$nextTick(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (active !== run) return
          document
            .getElementById('main-content')
            ?.focus({ preventScroll: true })
          settle(run)
        })
      })
    })
  })

  app.router.onError(() => {
    clearPreparation()
    if (!active) return
    settle(active)
    active.transition.skipTransition()
  })
}
