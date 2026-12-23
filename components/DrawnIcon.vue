<template>
  <svg
    class="drawn-icon"
    viewBox="0 0 540 540"
    aria-hidden="true"
  >
    <defs>
      <!-- Same colours and direction as the .gradient class. -->
      <linearGradient :id="`${id}-gradient`" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#FFA857" />
        <stop offset="1" stop-color="#FF4466" />
      </linearGradient>
      <mask :id="`${id}-mask`" maskUnits="userSpaceOnUse" x="-300" y="-300" width="1140" height="1140">
        <path d="M-300-300H840V840H-300Z" fill="#fff" />
        <path ref="cover" :d="strokes[cover].d" fill="#000" />
      </mask>
    </defs>
    <g :mask="`url(#${id}-mask)`">
      <path
        v-for="stroke in behind"
        :key="stroke"
        ref="behind"
        :d="strokes[stroke].d"
        :fill="paint(stroke)"
        fill-opacity="0"
      />
    </g>
    <path
      v-for="stroke in inFront"
      :key="stroke"
      ref="inFront"
      :d="strokes[stroke].d"
      :fill="paint(stroke)"
      fill-opacity="0"
    />
  </svg>
</template>

<script>
import { drawIcon, drawings, DURATION, fills, HOLD, layers } from '~/utils/handDrawnIcons'

export default {
  name: 'DrawnIcon',
  props: {
    name: { type: String, required: true },
    // Plays the animation and holds its last pose, e.g. while the link is hovered.
    active: { type: Boolean, default: false },
  },
  data() {
    const { cover, behind } = layers[this.name]
    const names = Object.keys(drawings[this.name])
    return {
      id: `drawn-${this.name}`,
      strokes: drawIcon(this.name),
      cover,
      behind,
      // The covering shape comes first, its details are drawn on top of it.
      inFront: [cover, ...names.filter(stroke => stroke !== cover && !behind.includes(stroke))],
    }
  },
  watch: {
    active(active) { if (active) this.play() },
  },
  beforeDestroy() { cancelAnimationFrame(this.frame) },
  methods: {
    paint(stroke) {
      return { gradient: `url(#${this.id}-gradient)`, paper: '#fff' }[fills[stroke]] || 'none'
    },
    play() {
      if (this.frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const hold = HOLD[this.name]
      let time = 0
      let before = performance.now()
      const step = now => {
        // Long gaps (a busy or hidden page) do not skip the animation.
        const next = time + Math.min(50, Math.max(0, now - before))
        before = now
        // Hovered: stop at the held pose. Left: go on and settle.
        time = this.active && time <= hold ? Math.min(hold, next) : next
        this.frame = null
        if (time < DURATION) {
          this.render(drawIcon(this.name, time))
          this.frame = requestAnimationFrame(step)
          return
        }
        this.render(drawIcon(this.name))
        // Hovered again while settling.
        if (this.active) this.play()
      }
      this.frame = requestAnimationFrame(step)
    },
    // Straight to the DOM: no component update on every frame.
    render(strokes) {
      ['behind', 'inFront'].forEach(layer => this[layer].forEach((stroke, i) => {
        const path = this.$refs[layer][i]
        path.setAttribute('d', strokes[stroke].d)
        path.setAttribute('fill-opacity', strokes[stroke].fill)
      }))
      this.$refs.cover.setAttribute('d', strokes[this.cover].d)
    },
  },
}
</script>

<style scoped>
.drawn-icon { overflow: visible; stroke: currentColor; stroke-width: 19; stroke-linecap: round; stroke-linejoin: round; }
.drawn-icon mask path { stroke: none; }
</style>
