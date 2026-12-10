export default function ({ app }) {
  const root = document.documentElement
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let active = null

  const settle = (run) => {
    clearTimeout(run.timeout)
    if (run.resolve) run.resolve()
    run.resolve = null
  }

  const finish = (run) => {
    settle(run)
    if (active !== run) return
    active = null
    root.classList.remove('page-is-transitioning')
  }

  app.router.beforeResolve((to, from, next) => {
    if (active) {
      settle(active)
      active.transition.skipTransition()
    }

    // Keep initial loads, anchors and reduced-motion navigation immediate.
    if (
      !document.startViewTransition ||
      reducedMotion.matches ||
      !from.matched.length ||
      to.path === from.path ||
      document.hidden
    ) {
      next()
      return
    }

    const run = { transition: null, resolve: null, timeout: null }
    active = run
    root.classList.add('page-is-transitioning')

    run.transition = document.startViewTransition(async () => {
      const rendered = new Promise((resolve) => {
        run.resolve = resolve
      })
      // An interrupted navigation must never leave the browser waiting.
      run.timeout = setTimeout(() => settle(run), 1500)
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
    if (!active) return
    settle(active)
    active.transition.skipTransition()
  })
}
