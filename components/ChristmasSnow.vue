<template>
  <canvas v-if="snowing" ref="sky" class="snow-sky" aria-hidden="true" />
</template>

<script>
// Holiday season only (1 December to 6 January), and only on the About page.
const inSeason = (day = new Date()) => day.getMonth() === 11 || (day.getMonth() === 0 && day.getDate() <= 6)

export default {
  name: 'ChristmasSnow',
  data: () => ({ snowing: false }),
  watch: {
    '$route.path': 'update',
  },
  mounted() { this.update() },
  beforeDestroy() { this.stop() },
  methods: {
    update() {
      const snowing = inSeason() && this.$route.path.replace(/\/$/, '') === '/about'
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (snowing === this.snowing) return
      this.snowing = snowing
      if (!snowing) return this.stop()
      this.$nextTick(() => {
        this.resize()
        window.addEventListener('resize', this.resize)
        this.before = performance.now()
        this.frame = requestAnimationFrame(this.fall)
      })
    },
    stop() {
      cancelAnimationFrame(this.frame)
      window.removeEventListener('resize', this.resize)
    },
    resize() {
      const sky = this.$refs.sky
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
</style>
