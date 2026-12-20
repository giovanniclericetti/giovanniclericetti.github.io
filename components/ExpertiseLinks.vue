<template>
  <nav class="expertise-links" aria-label="Design expertise">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <linearGradient id="pi-tint" x1="0" y1="0" x2="1" y2="1">
    <!-- Opaque tints (orange 10% → pink 30% over white) so shapes behind stay hidden. -->
    <stop offset="0" stop-color="#fef5ec"/>
    <stop offset="1" stop-color="#fbc6d2"/>
  </linearGradient>
  <clipPath id="pi-slide"><rect x="19" y="25" width="82" height="45" rx="8"/></clipPath>
  <filter id="pi-outline" x="-60%" y="-70%" width="220%" height="240%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="3.1"/>
    <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 40 -1.3"/>
    <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs></svg>
    <a href="#university-projects" class="pi" @click="scrollToProjects">
<svg viewBox="0 0 120 120" aria-hidden="true">
<g filter="url(#pi-outline)"><g class="art">
  <g class="drawing" transform="rotate(-7 60 60)">
    <path class="color" d="M21 27Q49 25 83 27L82 75Q49 77 21 75Z"/>
    <g stroke-width="3.38">
      <path class="corners" d="M15 21H27V33H15Z M77 21H89V33H77Z M15 69H27V81H15Z M76 69H88V81H76Z"/>
    </g>
    <rect class="shape" x="39" y="44" width="0" height="0" rx="3" fill="#ff5971" stroke-width="3.38"/>
    <path class="handles" stroke-width="3.04" d="M34 39H44V49H34Z M78 39H88V49H78Z M34 71H44V81H34Z M78 71H88V81H78Z"/>
    <g class="pointer">
      <path stroke="white" stroke-width="8.11" d="M39 44L47 91L57 79L69 96L80 88L67 72L84 69Z"/>
      <path stroke-width="3.78" d="M39 44L47 91L57 79L69 96L80 88L67 72L84 69Z"/>
    </g>
  </g>
</g></g></svg>
      <span class="gradient">Visual &amp; Branding</span>
    </a>
    <NuxtLink to="/acm-clivet" class="pi">
<svg viewBox="0 0 120 120" aria-hidden="true">
<g filter="url(#pi-outline)"><g class="art"><g transform="rotate(5 60 60)">
  <g class="postcard">
    <g transform="rotate(-5 60 45)">
      <rect x="36" y="29" width="48" height="34" rx="3.5" stroke-width="3.11"/>
      <path d="M44 39L59 39M44 46L55 46" stroke-width="2.5"/>
      <rect x="67" y="35" width="10" height="11" rx="1.5" fill="#ffb24e" stroke-width="2.03"/>
    </g>
  </g>
  <path d="M25 57H95V95Q95 101 89 101H31Q25 101 25 95Z"/>
  <path class="dark" d="M51 57H69V101H51Z"/>
  <g class="lid"><g transform="rotate(-10 60 49)">
    <path class="color" d="M59 40C12 43 25 -3 47 19Q55 28 59 40Z"/>
    <path class="color" d="M59 40C65 18 81 8 87 20Q94 37 59 40Z"/>
    <path d="M22 39H98Q103 39 103 44V55Q103 60 98 60H22Q17 60 17 55V44Q17 39 22 39Z"/>
    <path class="dark" d="M51 39H69V60H51Z"/>
  </g></g>
</g></g></g></svg>
      <span class="gradient">Partnership Marketing</span>
    </NuxtLink>
    <NuxtLink to="/acmilan" class="pi">
<svg viewBox="0 0 120 120" aria-hidden="true">
<g filter="url(#pi-outline)"><g class="art"><g>
  <path d="M49 83H71L81 102H39Z"/>
  <path d="M25 22H95Q105 22 105 32V77Q105 87 95 87H25Q15 87 15 77V32Q15 22 25 22Z"/>
  <path class="line" d="M16 73H104"/>
  <g clip-path="url(#pi-slide)">
    <g class="deck">
      <path d="M34 64V53H44V64Z M55 64V45H65V64Z"/>
      <path class="dark" d="M76 64V35H86V64Z"/>
      <g transform="translate(84 0)" stroke-width="2.7">
        <path fill="#ff6171" d="M54 31Q60 39 66 31L76 35L83 46L74 51L72 47V65H48V47L46 51L37 46L44 35Z"/>
        <path class="line" d="M54 33Q60 44 66 33"/>
        <path fill="#ffd23f" stroke-width="2.03" d="M51 46H69V54H51Z"/>
      </g>
    </g>
  </g>
  <path class="spark line" stroke-width="3.38" d="M91 11L93 3M103 14L110 6M111 24L119 22"/>
</g></g></g></svg>
      <span class="gradient">Sales Presentation</span>
    </NuxtLink>
  </nav>
</template>

<script>
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const stopEvents = ['wheel', 'touchstart', 'keydown', 'mousedown']

export default {
  name: 'ExpertiseLinks',
  beforeDestroy() { this.stopScroll() },
  methods: {
    // Smoothly scroll to the university projects; the target is re-measured
    // every frame because images above it may still be loading.
    scrollToProjects(event) {
      const target = document.getElementById('university-projects')
      if (!target) return
      event.preventDefault()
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
  --spring: cubic-bezier(.27, 1.52, .48, 1);
  display: grid;
  grid-template-columns: repeat(3, minmax(max-content, 1fr));
  column-gap: 32px;
  max-width: 720px;
  margin: 64px auto 24px;
}
.pi { display: flex; flex-direction: column; align-items: center; gap: 7px; text-align: center; font-size: 16px; font-weight: 700; white-space: nowrap; text-decoration: none; }
.pi:focus-visible { outline: 2px dashed currentColor; outline-offset: -3px; border-radius: 16px; }
@media (max-width: 767.98px) {
  .expertise-links { display: none; }
}

/* Supplied icons: white sticker outline, ink strokes, colour and motion on hover. */
.pi svg { width: 90px; height: 90px; overflow: visible; fill: url(#pi-tint); stroke: var(--ink);
  stroke-width: 3.88; stroke-linecap: round; stroke-linejoin: round;
  filter: drop-shadow(0 3px 2px #32151c17); }
.pi .ink { fill: var(--ink); stroke: none; }
.pi .line { fill: none; }
.pi .corners { fill: var(--ink); }
.pi .color { fill: url(#pi-tint); transition: fill .26s; }
.pi .dark { fill: var(--ink); transition: fill .26s; }
.pi:is(:hover, :focus-visible, :active) .color { fill: #ffbb83; }
.pi:is(:hover, :focus-visible, :active) .dark { fill: #ff5971; }
.pi .deck { transition: transform .49s cubic-bezier(.68, 0, .24, 1); }
.pi:is(:hover, :focus-visible, :active) .deck { transform: translateX(-84px); }
@media (prefers-reduced-motion: no-preference) {
  .pi :is(.art, .lid, .postcard, .spark) {
    transition: transform .48s var(--spring), opacity .18s; transform-origin: 60px 60px; }
  .pi:is(:hover, :focus-visible, :active) .art { transform: translateY(-5px) scale(1.07); }
  /* The pointer tip follows the corner of the new rectangle. */
  .pi .drawing { --drag: .46s cubic-bezier(.45, 0, .2, 1) .08s; }
  .pi .shape { width: 0px; height: 0px; opacity: 0; transition: width var(--drag), height var(--drag), opacity .08s .48s; }
  .pi .pointer { transform-origin: 39px 44px; transition: transform var(--drag); }
  .pi .handles { opacity: 0; transition: opacity .08s; }
  .pi:is(:hover, :focus-visible, :active) .shape { width: 44px; height: 32px; opacity: 1; transition-delay: .08s, .08s, .08s; }
  .pi:is(:hover, :focus-visible, :active) .pointer { transform: translate(44px, 32px) scale(.74); }
  .pi:is(:hover, :focus-visible, :active) .handles { opacity: 1; transition-delay: .49s; }
  .pi .lid { transform-origin: 26px 52px; }
  .pi:is(:hover, :focus-visible, :active) .lid { transform: translate(-8px, -36px) rotate(-4deg); }
  .pi .postcard { transform: translateY(35px); transition-duration: .36s; }
  .pi:is(:hover, :focus-visible, :active) .postcard { transform: translateY(0); transition-delay: .12s; }
  .pi .spark { transform-box: fill-box; transform-origin: center; transform: scale(0); }
  .pi:is(:hover, :focus-visible, :active) .spark { transform: scale(1); transition-delay: .16s; }
}
@media (prefers-reduced-motion: reduce) {
  .pi * { transition: none !important; }
  .pi :is(.postcard, .spark, .shape, .handles) { display: none; }
}
</style>
