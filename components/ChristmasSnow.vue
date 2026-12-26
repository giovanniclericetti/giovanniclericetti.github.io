<template>
  <canvas v-if="season" ref="sky" class="snow-sky" aria-hidden="true" />
</template>

<script>
// Holiday season only: 1 December to 6 January.
const inSeason = (day = new Date()) => day.getMonth() === 11 || (day.getMonth() === 0 && day.getDate() <= 6)

export default {
  name: 'ChristmasSnow',
  data: () => ({ season: false }),
  mounted() {
    if (!inSeason()) return
    this.season = true
    document.documentElement.classList.add('snow-season')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    this.$nextTick(() => {
      this.resize()
      window.addEventListener('resize', this.resize)
      this.before = performance.now()
      this.frame = requestAnimationFrame(this.fall)
    })
  },
  beforeDestroy() {
    cancelAnimationFrame(this.frame)
    window.removeEventListener('resize', this.resize)
    document.documentElement.classList.remove('snow-season')
  },
  methods: {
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

/* Snow settles on the top edge of the home cards, slowly, over the first minute. */
.snow-season .university-card,
.snow-season .random-card { position: relative; }
.snow-season .university-card::before,
.snow-season .random-card::before {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: calc(100% - 4px);
  height: 13px;
  background: no-repeat bottom / 100% 100% url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 16' preserveAspectRatio='none'%3E%3Cpath fill='white' d='M0 16C8 14 10 9 22 8C34 7 40 4 56 5C70 6 76 3 92 4C108 5 112 7 128 6C144 5 150 3 166 5C180 7 188 9 194 12C197 14 199 15 200 16Z'/%3E%3Cpath fill='%23e7edf6' d='M6 16C40 13 160 13 194 16Z'/%3E%3C/svg%3E");
  filter: drop-shadow(0 -0.5px 1px rgba(120, 140, 175, 0.3));
  transform: scaleY(0);
  transform-origin: bottom;
  animation: snow-settle 50s cubic-bezier(0.2, 0.6, 0.3, 1) 2s forwards;
  pointer-events: none;
  z-index: 2;
}
.snow-season .university-card:nth-child(even)::before,
.snow-season .random-card::before {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 16' preserveAspectRatio='none'%3E%3Cpath fill='white' d='M0 16C6 13 14 10 28 9C42 8 48 5 64 6C80 7 88 4 104 5C118 6 126 8 142 7C158 6 168 6 180 9C190 11 196 14 200 16Z'/%3E%3Cpath fill='%23e7edf6' d='M6 16C40 13 160 13 194 16Z'/%3E%3C/svg%3E");
  animation-duration: 64s;
}
@keyframes snow-settle {
  0% { transform: scaleY(0); }
  100% { transform: scaleY(1); }
}
@media (prefers-reduced-motion: reduce) {
  .snow-season .university-card::before,
  .snow-season .random-card::before { animation: none; transform: none; }
}
</style>
