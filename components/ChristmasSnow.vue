<template>
  <canvas v-if="snowing" ref="sky" class="snow-sky" aria-hidden="true" />
</template>

<script>
// Holiday season only: 1 December to 6 January.
const inSeason = (day = new Date()) => day.getMonth() === 11 || (day.getMonth() === 0 && day.getDate() <= 6)
const pages = { '/': 'home', '/about': 'about' }

// The boxes snow settles on: their top edges.
const boxes = [
  '.university-card', '.random-card',
  '.photobox', '.boxround', '.contact-tile', '.tile', '.aboutmephoto', '.boxcvmobile', '.socialboxsm', '.extras-box',
].join(',')

// Two outlines of a snow cap, drawn on a 200 × 16 sheet with the box edge at the bottom.
const caps = [
  'M0 16C8 14 10 9 22 8C34 7 40 4 56 5C70 6 76 3 92 4C108 5 112 7 128 6C144 5 150 3 166 5C180 7 188 9 194 12C197 14 199 15 200 16Z',
  'M0 16C6 13 14 10 28 9C42 8 48 5 64 6C80 7 88 4 104 5C118 6 126 8 142 7C158 6 168 6 180 9C190 11 196 14 200 16Z',
]
const capImage = d => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 16' preserveAspectRatio='none'><path fill='white' d='${d}'/><path fill='#e7edf6' d='M6 16C40 13 160 13 194 16Z'/></svg>`)}")`

// Page position from the layout alone: reveal and hover transforms do not move the snow.
function pagePosition(box) {
  let [left, top] = [0, 0]
  for (let node = box; node; node = node.offsetParent) {
    left += node.offsetLeft
    top += node.offsetTop
  }
  return [left, top]
}

export default {
  name: 'ChristmasSnow',
  data: () => ({ snowing: false }),
  watch: {
    '$route.path': 'update',
  },
  mounted() {
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.caps = new Map()
    this.update()
  },
  beforeDestroy() { this.stop() },
  methods: {
    update() {
      const page = inSeason() && pages[this.$route.path.replace(/(.)\/$/, '$1')]
      this.clearCaps()
      if (!page) {
        this.snowing = false
        return this.stop()
      }
      // After the page transition, then again once images have settled the layout.
      clearTimeout(this.settle)
      this.settle = setTimeout(() => this.placeCaps(), 700)
      if (!this.layer) this.start()
    },
    start() {
      this.layer = document.createElement('div')
      this.layer.className = 'snow-caps'
      this.layer.setAttribute('aria-hidden', 'true')
      document.body.appendChild(this.layer)
      this.watcher = new ResizeObserver(() => this.placeCaps())
      this.watcher.observe(document.body)
      if (this.still) return
      this.snowing = true
      this.$nextTick(() => {
        this.resize()
        window.addEventListener('resize', this.resize)
        this.before = performance.now()
        this.frame = requestAnimationFrame(this.fall)
      })
    },
    stop() {
      cancelAnimationFrame(this.frame)
      clearTimeout(this.settle)
      window.removeEventListener('resize', this.resize)
      if (this.watcher) this.watcher.disconnect()
      if (this.layer) this.layer.remove()
      this.layer = this.watcher = null
    },
    clearCaps() {
      this.caps.forEach(cap => cap.remove())
      this.caps.clear()
    },
    placeCaps() {
      if (!this.layer) return
      const all = [...document.querySelectorAll(boxes)].filter(box => box.closest('main'))
      // Only the outer box of nested ones, and only boxes that are shown.
      const found = all.filter(box => box.offsetWidth >= 80 && !all.some(other => other !== box && other.contains(box)))
      this.caps.forEach((cap, box) => {
        if (!found.includes(box)) { cap.remove(); this.caps.delete(box) }
      })
      found.forEach((box, i) => {
        let cap = this.caps.get(box)
        if (!cap) {
          cap = document.createElement('span')
          cap.className = 'snow-cap'
          cap.style.backgroundImage = capImage(caps[i % 2])
          cap.style.animationDuration = `${44 + (i % 3) * 10}s`
          this.layer.appendChild(cap)
          this.caps.set(box, cap)
        }
        const [left, top] = pagePosition(box)
        // Stay inside the rounded corners.
        const inset = Math.min(box.offsetWidth / 4, Math.max(8, parseFloat(getComputedStyle(box).borderTopLeftRadius) * 0.4 || 8))
        Object.assign(cap.style, {
          left: `${left + inset}px`,
          top: `${top - 13 + 4}px`,
          width: `${box.offsetWidth - inset * 2}px`,
        })
      })
    },
    resize() {
      const sky = this.$refs.sky
      if (!sky) return
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      this.width = window.innerWidth
      this.height = window.innerHeight
      sky.width = this.width * ratio
      sky.height = this.height * ratio
      this.pen = sky.getContext('2d')
      this.pen.setTransform(ratio, 0, 0, ratio, 0, 0)
      // Light snowfall: about one flake for every 11 000 px² of screen.
      const count = Math.round(Math.min(180, Math.max(40, this.width * this.height / 11000)))
      this.flakes = Array.from({ length: count }, () => this.flake(Math.random() * this.height))
    },
    flake(y = -6) {
      return {
        x: Math.random() * this.width,
        y,
        size: 0.9 + Math.random() * 1.1,
        speed: 14 + Math.random() * 20,
        sway: 6 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        tilt: Math.random() * Math.PI,
        alpha: 0.45 + Math.random() * 0.4,
      }
    },
    fall(now) {
      // Long gaps (a hidden tab) do not make the snow jump.
      const seconds = Math.min(0.05, (now - this.before) / 1000)
      this.before = now
      const pen = this.pen
      pen.clearRect(0, 0, this.width, this.height)
      this.flakes.forEach((flake, i) => {
        flake.y += flake.speed * seconds
        flake.phase += seconds * 0.8
        flake.tilt += seconds * 0.6
        if (flake.y > this.height + 6) this.flakes[i] = flake = this.flake()
        pen.fillStyle = `rgba(150, 174, 214, ${flake.alpha})`
        pen.beginPath()
        pen.ellipse(flake.x + Math.sin(flake.phase) * flake.sway, flake.y, flake.size * 1.3, flake.size * 0.8, flake.tilt, 0, Math.PI * 2)
        pen.fill()
      })
      this.frame = requestAnimationFrame(this.fall)
    },
  },
}
</script>

<style>
.snow-sky {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1030;
}
/* Snow caps sit in their own layer over the page, so boxes that clip their content still get them. */
.snow-caps {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  pointer-events: none;
  z-index: 1029;
}
.snow-cap {
  position: absolute;
  height: 13px;
  background: no-repeat bottom / 100% 100%;
  filter: drop-shadow(0 -0.5px 1px rgba(120, 140, 175, 0.3));
  transform: scaleY(0);
  transform-origin: bottom;
  animation: snow-settle 50s cubic-bezier(0.2, 0.6, 0.3, 1) 1.5s forwards;
}
@keyframes snow-settle {
  to { transform: scaleY(1); }
}
@media (prefers-reduced-motion: reduce) {
  .snow-cap { animation: none; transform: none; }
}
</style>
