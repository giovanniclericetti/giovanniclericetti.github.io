<template>
  <svg
    class="drawn-icon"
    viewBox="0 0 540 540"
    aria-hidden="true"
  >
    <mask :id="maskId" maskUnits="userSpaceOnUse" x="-150" y="-150" width="840" height="840">
      <path d="M-150-150H690V690H-150Z" fill="#fff" />
      <path ref="cover" :d="coverPath(paths)" fill="#000" />
    </mask>
    <g :mask="`url(#${maskId})`">
      <path v-for="stroke in behind" :key="stroke" ref="behind" :d="paths[stroke]" />
    </g>
    <path v-for="stroke in inFront" :key="stroke" ref="inFront" :d="paths[stroke]" />
  </svg>
</template>

<script>
import { covers, drawIcon, drawings, DURATION } from '~/utils/handDrawnIcons'

const FRAME = 1000 / 24 // Drawn at 24 frames per second…
const TAKE = 110 // …with a new shaky line every few frames.
const WOBBLE = 3.5

export default {
  name: 'DrawnIcon',
  props: {
    name: { type: String, required: true },
    // Lets the line tremble, e.g. while the link is hovered.
    alive: { type: Boolean, default: false },
  },
  data() {
    const { hides } = covers[this.name]
    return {
      maskId: `drawn-icon-${this.name}`,
      paths: drawIcon(this.name),
      behind: hides,
      inFront: Object.keys(drawings[this.name]).filter(stroke => !hides.includes(stroke)),
    }
  },
  watch: {
    alive() { this.run() },
  },
  beforeDestroy() { cancelAnimationFrame(this.frame) },
  methods: {
    // Plays the click animation; resolves when it is over.
    play() {
      if (this.calm()) return Promise.resolve()
      return new Promise(resolve => {
        this.began = performance.now()
        this.finish = resolve
        this.run()
      })
    },
    calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches },
    run() {
      if (this.frame || this.calm()) return
      let drawnAt = 0
      const step = now => {
        const playing = this.began != null
        if (playing && now - this.began >= DURATION) {
          this.began = null
          this.finish()
        }
        if (this.began == null && !this.alive) {
          this.frame = null
          this.render(drawIcon(this.name))
          return
        }
        if (now - drawnAt >= FRAME - 4) {
          drawnAt = now
          const time = this.began == null ? null : Math.max(0, now - this.began)
          this.render(drawIcon(this.name, time, WOBBLE, Math.floor(now / TAKE) % 60))
        }
        this.frame = requestAnimationFrame(step)
      }
      this.frame = requestAnimationFrame(step)
    },
    coverPath(paths) {
      return covers[this.name].shapes.map(shape => paths[shape]).join('')
    },
    // Straight to the DOM: no component update 24 times per second.
    render(paths) {
      this.behind.forEach((stroke, i) => this.$refs.behind[i].setAttribute('d', paths[stroke]))
      this.inFront.forEach((stroke, i) => this.$refs.inFront[i].setAttribute('d', paths[stroke]))
      this.$refs.cover.setAttribute('d', this.coverPath(paths))
    },
  },
}
</script>

<style scoped>
.drawn-icon { overflow: visible; fill: none; stroke: currentColor; stroke-width: 19; stroke-linecap: round; stroke-linejoin: round; }
.drawn-icon mask path { stroke: none; }
</style>
