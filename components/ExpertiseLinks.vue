<template>
  <nav
    class="expertise-links"
    aria-label="Design expertise"
    @click.capture="open"
    @mouseover="wake"
    @mouseleave="awake = null"
    @focusin="wake"
    @focusout="awake = null"
  >
    <a href="#university-projects" class="pi" data-icon="visual">
      <DrawnIcon ref="visual" name="visual" :alive="awake === 'visual'" />
      <span class="gradient">Visual &amp; Branding</span>
    </a>
    <NuxtLink to="/acm-clivet" class="pi" data-icon="tickets">
      <DrawnIcon ref="tickets" name="tickets" :alive="awake === 'tickets'" />
      <span class="gradient">Partnership Marketing</span>
    </NuxtLink>
    <NuxtLink to="/acmilan" class="pi" data-icon="slides">
      <DrawnIcon ref="slides" name="slides" :alive="awake === 'slides'" />
      <span class="gradient">Sales Presentation</span>
    </NuxtLink>
  </nav>
</template>

<script>
import DrawnIcon from '~/components/DrawnIcon'

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const stopEvents = ['wheel', 'touchstart', 'keydown', 'mousedown']

export default {
  name: 'ExpertiseLinks',
  components: { DrawnIcon },
  data: () => ({ awake: null }),
  beforeDestroy() {
    this.leaving = null
    this.stopScroll()
  },
  methods: {
    wake(event) {
      const link = event.target.closest('.pi')
      this.awake = link && link.dataset.icon
    },
    // The icon plays first, then the link opens; a second click skips the wait.
    // Captured on the nav so it runs before NuxtLink's own click handler.
    async open(event) {
      const link = event.target.closest('.pi')
      if (!link) return
      const { icon } = link.dataset
      const skip = this.leaving === icon
      const animation = skip ? null : this.$refs[icon].play()
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (!skip) {
        this.leaving = icon
        await animation
        if (this.leaving !== icon) return
      }
      this.leaving = null
      if (icon === 'visual') this.scrollToProjects()
      else this.$router.push(link.getAttribute('href'))
    },
    // Smoothly scroll to the university projects; the target is re-measured
    // every frame because images above it may still be loading.
    scrollToProjects() {
      const target = document.getElementById('university-projects')
      if (!target) return
      this.stopScroll()
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
      const destination = () => Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin)
      const start = window.scrollY
      const distance = Math.abs(destination() - start)
      history.replaceState(history.state, '', '#university-projects')
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || distance < 2) {
        window.scrollTo(0, destination())
        return
      }
      const duration = Math.min(1200, Math.max(600, distance * 0.55))
      const began = performance.now()
      this.onUserScroll = () => this.stopScroll()
      stopEvents.forEach(name => window.addEventListener(name, this.onUserScroll, { passive: true }))
      const step = now => {
        const progress = Math.min(1, (now - began) / duration)
        window.scrollTo(0, start + (destination() - start) * ease(progress))
        if (progress < 1) this.frame = requestAnimationFrame(step)
        else this.stopScroll()
      }
      this.frame = requestAnimationFrame(step)
    },
    stopScroll() {
      cancelAnimationFrame(this.frame)
      this.frame = null
      if (!this.onUserScroll) return
      stopEvents.forEach(name => window.removeEventListener(name, this.onUserScroll))
      this.onUserScroll = null
    },
  },
}
</script>

<style scoped>
.expertise-links {
  --ink: #29272b;
  display: grid;
  grid-template-columns: repeat(3, minmax(max-content, 1fr));
  column-gap: 32px;
  max-width: 720px;
  margin: 64px auto 34px;
}
.pi { display: flex; flex-direction: column; align-items: center; gap: 7px; text-align: center; font-size: 16px; font-weight: 700; white-space: nowrap; text-decoration: none; }
.pi:focus-visible { outline: 2px dashed currentColor; outline-offset: -3px; border-radius: 16px; }
@media (max-width: 767.98px) {
  .expertise-links { display: none; }
}

.pi svg { width: 88px; height: 88px; color: var(--ink); }
/* The pointer pulls the frame icon's outline down and to the right: shift the
   square to sit on the same line as the tickets and the slides. */
.pi[data-icon="visual"] svg { transform: translate(3px, 7px); }
</style>
