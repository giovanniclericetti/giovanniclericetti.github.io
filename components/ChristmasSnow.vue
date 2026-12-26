<template>
  <canvas v-if="snowing" ref="sky" class="snow-sky" aria-hidden="true" />
</template>

<script>
// Holiday season only: 1 December to 6 January.
const inSeason = (day = new Date()) => day.getMonth() === 11 || (day.getMonth() === 0 && day.getDate() <= 6)
// Homepage only.
const pages = { '/': 'home' }

// Where snow settles: boxes rest it on their top edge, text on the top of its letters.
const targets = [
  { selector: '.university-card, .random-card', kind: 'box' },
  { selector: '.footer', kind: 'box' },
  { selector: '.header-icon', kind: 'box', radius: 0.35 },
  { selector: '.header a[href="/about"] h5', kind: 'text' },
  { selector: '.homepage-intro .name', kind: 'text' },
]

// Two outlines of a snow cap, drawn on a 200 × 16 sheet with the edge at the bottom.
const caps = [
  'M0 16C8 14 10 9 22 8C34 7 40 4 56 5C70 6 76 3 92 4C108 5 112 7 128 6C144 5 150 3 166 5C180 7 188 9 194 12C197 14 199 15 200 16Z',
  'M0 16C6 13 14 10 28 9C42 8 48 5 64 6C80 7 88 4 104 5C118 6 126 8 142 7C158 6 168 6 180 9C190 11 196 14 200 16Z',
]
const capImage = d => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 16' preserveAspectRatio='none'><path fill='white' d='${d}'/><path fill='#e7edf6' d='M6 16C40 13 160 13 194 16Z'/></svg>`)}")`

// The edge snow rests on, in page coordinates: { left, top, width, height } of the cap.
function ledge(element, { kind, radius }) {
  if (kind === 'text') {
    // Text: the snow rests on top of the letters, measured on the tallest one in this font.
    const range = document.createRange()
    range.selectNodeContents(element)
    const letters = range.getClientRects()[0]
    if (!letters) return null
    const mark = document.createElement('span')
    mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
    element.appendChild(mark)
    const baseline = mark.getBoundingClientRect().top
    mark.remove()
    const style = getComputedStyle(element)
    const pen = document.createElement('canvas').getContext('2d')
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    const lettersTop = baseline - pen.measureText(element.textContent.trim()).actualBoundingBoxAscent
    const size = parseFloat(style.fontSize)
    const height = Math.min(10, Math.max(5, size * 0.22))
    const inset = letters.width * 0.03
    return { left: letters.left + inset, top: lettersTop - height + 2, width: letters.width - inset * 2, height }
  }
  const box = element.getBoundingClientRect()
  const corner = radius ? box.width * radius : parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0
  const inset = Math.min(box.width / 4, Math.max(6, corner * 0.4))
  const height = Math.min(13, Math.max(6, box.width * 0.14))
  // Small rounded icons: the snow sits on top, barely touching the edge.
  const overlap = radius ? 1 : 4
  return { left: box.left + inset, top: box.top - height + overlap, width: box.width - inset * 2, height }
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
      clearTimeout(this.resettle)
      this.resettle = setTimeout(() => this.placeCaps(), 2500)
      if (document.fonts) document.fonts.ready.then(() => this.placeCaps())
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
      window.addEventListener('pointermove', this.brush, { passive: true })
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
      clearTimeout(this.resettle)
      window.removeEventListener('resize', this.resize)
      window.removeEventListener('pointermove', this.brush)
      if (this.watcher) this.watcher.disconnect()
      if (this.layer) this.layer.remove()
      this.layer = this.watcher = null
    },
    placeCaps() {
      if (!this.layer) return
      const found = new Map()
      targets.forEach((target) => {
        document.querySelectorAll(target.selector).forEach((element) => {
          if (element.closest('main') && element.getClientRects().length) found.set(element, target)
        })
      })
      this.caps.forEach((pieces, element) => {
        if (!found.has(element)) { pieces.forEach(piece => piece.remove()); this.caps.delete(element) }
      })
      let count = 0
      found.forEach((target, element) => {
        const edge = ledge(element, target)
        if (!edge || edge.width < 12) return
        // Long edges get several drifts side by side, so the lumps keep their size.
        const pieces = this.caps.get(element) || []
        const wanted = Math.max(1, Math.round(edge.width / (target.kind === 'text' ? 110 : 260)))
        while (pieces.length < wanted) {
          const piece = document.createElement('span')
          piece.className = 'snow-cap'
          piece.style.backgroundImage = capImage(caps[count++ % 2])
          piece.style.animationDuration = `${44 + (count % 3) * 10}s`
          this.layer.appendChild(piece)
          pieces.push(piece)
        }
        pieces.splice(wanted).forEach(piece => piece.remove())
        this.caps.set(element, pieces)
        const step = edge.width / wanted
        pieces.forEach((piece, i) => Object.assign(piece.style, {
          left: `${edge.left + window.scrollX + step * i - (i ? 6 : 0)}px`,
          top: `${edge.top + window.scrollY}px`,
          width: `${step + (i ? 6 : 0)}px`,
          height: `${edge.height}px`,
        }))
      })
    },
    clearCaps() {
      this.caps.forEach(pieces => pieces.forEach(piece => piece.remove()))
      this.caps.clear()
    },
    // The mouse brushes settled snow off: that drift falls away in a few flakes and builds up again later.
    brush(event) {
      if (event.pointerType !== 'mouse' || this.brushing) return
      this.brushing = requestAnimationFrame(() => {
        this.brushing = null
        this.caps.forEach(pieces => pieces.forEach((piece) => {
          if (piece.classList.contains('snow-swept')) return
          const drift = piece.getBoundingClientRect()
          // Only snow that has already gathered a little.
          if (drift.height < 3) return
          const near = event.clientX > drift.left - 4 && event.clientX < drift.right + 4
            && event.clientY > drift.top - 8 && event.clientY < drift.bottom + 6
          if (near) this.sweep(piece, drift)
        }))
      })
    },
    sweep(piece, drift) {
      piece.classList.add('snow-swept')
      if (this.flakes) {
        for (let i = 0; i < Math.max(4, Math.round(drift.width / 18)); i++) {
          this.flakes.push({
            ...this.flake(drift.top + Math.random() * drift.height),
            x: drift.left + Math.random() * drift.width,
            speed: 40 + Math.random() * 40,
            alpha: 0.75,
            once: true,
          })
        }
      }
      // Snow gathers again: the settle animation restarts from nothing.
      setTimeout(() => {
        piece.classList.remove('snow-swept')
        piece.style.animationName = 'none'
        piece.getBoundingClientRect()
        piece.style.animationName = ''
      }, 12000)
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
        if (flake.y > this.height + 6 && !flake.once) this.flakes[i] = flake = this.flake()
        pen.fillStyle = `rgba(150, 174, 214, ${flake.alpha})`
        pen.beginPath()
        pen.ellipse(flake.x + Math.sin(flake.phase) * flake.sway, flake.y, flake.size * 1.3, flake.size * 0.8, flake.tilt, 0, Math.PI * 2)
        pen.fill()
      })
      // Flakes brushed off the snow fall only once.
      this.flakes = this.flakes.filter(flake => !flake.once || flake.y < this.height + 6)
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
  background: no-repeat bottom / 100% 100%;
  filter: drop-shadow(0 -0.5px 1px rgba(120, 140, 175, 0.3));
  transform: scaleY(0);
  transform-origin: bottom;
  animation: snow-settle 50s cubic-bezier(0.2, 0.6, 0.3, 1) 1.5s forwards;
}
.snow-cap.snow-swept { animation: snow-sweep 0.45s ease-out forwards; }
@keyframes snow-sweep {
  from { transform: scaleY(1); opacity: 1; }
  to { transform: translateY(-3px) scaleY(0.2); opacity: 0; }
}
@keyframes snow-settle {
  to { transform: scaleY(1); }
}
@media (prefers-reduced-motion: reduce) {
  .snow-cap { animation: none; transform: none; }
}
</style>
