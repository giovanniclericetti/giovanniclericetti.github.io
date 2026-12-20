<template>
  <nav class="expertise-links" aria-label="Design expertise">
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="pi-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF4466"/><stop offset="1" stop-color="#FF8A3D"/></linearGradient>
<filter id="pi-sticker" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="o"/><feGaussianBlur in="d" stdDeviation="3" result="b"/><feOffset in="b" dy="3" result="bo"/><feFlood flood-color="#000" flood-opacity=".12"/><feComposite in2="bo" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<clipPath id="pi-screen"><rect x="25" y="26" width="70" height="46" rx="4"/></clipPath>
</defs></svg>
    <a href="#university-projects" class="pi" @click="scrollToProjects">
<svg viewBox="0 0 120 120" aria-hidden="true"><g filter="url(#pi-sticker)"><g class="art" transform-origin="60 60"><g transform="rotate(-8 60 60)">
<g class="mv fan-l"><rect class="k f1" x="22" y="34" width="24" height="60" rx="5" transform="rotate(-20 34 94)"/></g>
<rect class="k f2" x="40" y="30" width="24" height="64" rx="5" transform="rotate(-4 52 94)"/>
<g class="mv fan-r"><rect class="k ac" x="58" y="30" width="24" height="64" rx="5" transform="rotate(14 70 94)"/></g>
<circle class="k f0" cx="54" cy="86" r="4.5"/>
<g class="nib"><g transform="rotate(22 88 44)"><path class="k f0" d="M81 20 L95 20 L99 48 L88 66 L77 48 Z"/><line class="k" x1="88" y1="42" x2="88" y2="60"/><circle class="k f2" cx="88" cy="42" r="3.5"/><rect class="k ac" x="80" y="11" width="16" height="10" rx="3"/></g></g>
</g></g></g></svg>
      <span class="gradient">Visual &amp; Branding</span>
    </a>
    <NuxtLink to="/acm-partner-visibility#section-2" class="pi">
<svg viewBox="0 0 120 120" aria-hidden="true"><g filter="url(#pi-sticker)"><g class="art"><g transform="rotate(4 60 60)">
<g class="star"><path class="k ac" d="M60 30 L64.5 40 L75 41 L67 48 L69.5 58 L60 52.5 L50.5 58 L53 48 L45 41 L55.5 40 Z"/></g>
<rect class="k f1" x="24" y="56" width="72" height="44" rx="5"/>
<rect class="k ac" x="53" y="56" width="14" height="44"/>
<g class="mv lid"><g transform="rotate(-12 30 52)">
<rect class="k f2" x="18" y="44" width="84" height="16" rx="4"/>
<rect class="k ac" x="53" y="44" width="14" height="16"/>
</g></g>
</g></g></g></svg>
      <span class="gradient">Partnership Marketing</span>
    </NuxtLink>
    <NuxtLink to="/acmilan" class="pi">
<svg viewBox="0 0 120 120" aria-hidden="true"><g filter="url(#pi-sticker)"><g class="art"><g transform="rotate(5 60 60)">
<path class="k f2" d="M42 86 L78 86 L84 100 L36 100 Z"/>
<rect class="k f1" x="16" y="18" width="88" height="68" rx="10"/>
<rect class="k f0" x="25" y="26" width="70" height="46" rx="4"/>
<g clip-path="url(#pi-screen)">
<g class="sl sl-a">
<rect class="k ac" x="31" y="32" width="28" height="7" rx="2"/>
<line class="k" x1="31" y1="48" x2="54" y2="48"/><line class="k" x1="31" y1="56" x2="50" y2="56"/><line class="k" x1="31" y1="64" x2="46" y2="64"/>
<rect class="k f2" x="62" y="34" width="26" height="32" rx="3"/>
<path class="k f0" d="M64 62 L71 52 L76 58 L80 54 L86 62 Z"/><circle class="tx" cx="81" cy="42" r="3"/>
</g>
<g class="sl sl-b">
<circle class="k ac" cx="44" cy="49" r="12"/>
<rect class="k f2" x="62" y="36" width="24" height="7" rx="2"/>
<line class="k" x1="62" y1="52" x2="86" y2="52"/><line class="k" x1="62" y1="60" x2="80" y2="60"/>
</g>
</g>
<circle class="tx" cx="52" cy="79" r="2.2"/><circle class="tx" cx="60" cy="79" r="2.2"/><circle class="tx" cx="68" cy="79" r="2.2"/>
<circle class="ac mv dot" cx="52" cy="79" r="2.8"/>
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
  display: grid;
  grid-template-columns: repeat(3, minmax(max-content, 1fr));
  column-gap: 32px;
  max-width: 720px;
  margin: 64px auto 24px;
}
.pi { display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; font-size: 16px; font-weight: 700; white-space: nowrap; }
.pi:focus-visible { outline: 3px solid #ff4466; outline-offset: 6px; border-radius: 13px; }
.pi svg { width: 76px; height: 76px; overflow: visible; }
@media (max-width: 767.98px) {
  .expertise-links { display: none; }
}

/* Supplied sticker icons: soft colours at rest, vivid and animated on hover. */
.pi .art{transition:transform 0.81s cubic-bezier(.34,1.56,.64,1);transform-origin:60px 60px}
.pi .k{stroke:#1E1E1E;stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round;transition:stroke 0.54s}
.pi .f0{fill:#FFF}.pi .f1{fill:#FFF3EA}.pi .f2{fill:#FFD9C4}.pi .ac{fill:#FFB59A}.pi .tx{fill:#1E1E1E}
.pi .f0,.pi .f1,.pi .f2,.pi .tx{transition:fill 0.54s}
.pi:is(:hover,:focus-visible) .k{stroke:#1E1E1E}
.pi:is(:hover,:focus-visible) .f0{fill:#fff}
.pi:is(:hover,:focus-visible) .f1{fill:#FFD9BD}
.pi:is(:hover,:focus-visible) .f2{fill:#FF9C73}
.pi:is(:hover,:focus-visible) .ac{fill:url(#pi-grad)}
.pi:is(:hover,:focus-visible) .tx{fill:#1E1E1E}
.pi:is(:hover,:focus-visible) .art{transform:translateY(-5px) rotate(-3deg) scale(1.04)}

.pi .mv{transition:transform 0.90s cubic-bezier(.34,1.56,.64,1)}
/* 1 Branding: fan opens, nib wiggles */
.pi .fan-l{transform-origin:54px 90px}.pi .fan-r{transform-origin:54px 90px}
.pi:is(:hover,:focus-visible) .fan-l{transform:rotate(-12deg)}
.pi:is(:hover,:focus-visible) .fan-r{transform:rotate(12deg)}
.pi:is(:hover,:focus-visible) .nib{animation:pi-nib 1.26s ease-in-out}
@keyframes pi-nib{0%,100%{transform:none}30%{transform:translate(-4px,4px) rotate(-8deg)}60%{transform:translate(3px,-2px) rotate(5deg)}}
/* 2 Presentation: slide changes, dot moves */
.pi .sl{transition:transform 0.90s cubic-bezier(.65,0,.35,1)}
.pi .sl-b{transform:translateX(74px)}
.pi:is(:hover,:focus-visible) .sl-a{transform:translateX(-74px)}
.pi:is(:hover,:focus-visible) .sl-b{transform:translateX(0)}
.pi:is(:hover,:focus-visible) .dot{transform:translateX(8px)}
/* 3 Partnership: lid flies, star pops */
.pi .lid{transform-origin:24px 54px}
.pi:is(:hover,:focus-visible) .lid{transform:translate(-6px,-14px) rotate(-16deg)}
.pi .star{transform-origin:60px 46px;transition:transform 0.90s cubic-bezier(.34,1.8,.64,1) 0.09s}
.pi:is(:hover,:focus-visible) .star{transform:translateY(-14px) rotate(14deg) scale(1.2)}

@media (prefers-reduced-motion:reduce){.pi *{animation:none!important;transition:none!important}}
</style>
