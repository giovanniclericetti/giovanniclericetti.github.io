<template>
  <div class="container about-extras-wrap">
    <div class="about-extras">
      <div class="extras-box tools-box">
        <h4 class="tools-title">{{ $t("Tools I use everyday") }}</h4>
        <ul class="tools-stack">
          <li v-for="(app, index) in apps" :key="app.name" class="tool" :style="{ '--i': index - (apps.length - 1) / 2, '--r': app.rotate + 'deg', zIndex: app.z }">
            <img :src="app.src" :alt="app.name" width="120" height="120" draggable="false" />
          </li>
        </ul>
      </div>

      <div
        ref="viewport"
        class="extras-box photos-box"
        :class="{ dragging }"
        @pointerdown="onDown"
        @pointermove="onMove"
        @pointerup="onUp"
        @pointercancel="onUp"
        @lostpointercapture="onUp"
        @mouseenter="hover = true"
        @mouseleave="hover = false"
      >
        <div ref="track" class="photos-track">
          <div v-for="copy in 3" :key="copy" class="photos-group" :aria-hidden="copy > 1 ? 'true' : null">
            <div v-for="photo in photos" :key="photo" class="photo-card">
              <PortfolioImage :src="photo" alt="" loading="eager" sizes="(min-width: 992px) 240px, 200px" draggable="false" />
            </div>
          </div>
        </div>
        <p class="photos-caption">{{ $t("A few Memories from Uni and AC Milan") }}</p>
      </div>
    </div>
  </div>
</template>

<script>
const AUTO_SPEED = 40 // px per second
const FRICTION = 3.2 // how quickly a fling slows down to the auto speed

export default {
  name: 'AboutExtras',
  data() {
    return {
      apps: [
        { name: 'Keynote', src: '/images/aboutme/apps/keynote.png', rotate: -10, z: 2 },
        { name: 'Adobe Illustrator', src: '/images/aboutme/apps/illustrator.png', rotate: -4, z: 3 },
        { name: 'Figma', src: '/images/aboutme/apps/figma.png', rotate: 3, z: 4 },
        { name: 'ChatGPT', src: '/images/aboutme/apps/chatgpt.png', rotate: 11, z: 1 },
        { name: 'Adobe Photoshop', src: '/images/aboutme/apps/photoshop.png', rotate: 16, z: 0 },
      ],
      photos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/images/aboutme/photos/${n}.png`),
      dragging: false,
      hover: false,
    }
  },
  mounted() {
    this.offset = 0
    this.velocity = -AUTO_SPEED
    this.direction = -1 // -1 drifts left, 1 drifts right; a drag sets it
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.measure()
    window.addEventListener('resize', this.measure)
    this.last = performance.now()
    this.frame = requestAnimationFrame(this.tick)
  },
  beforeDestroy() {
    cancelAnimationFrame(this.frame)
    window.removeEventListener('resize', this.measure)
  },
  methods: {
    measure() {
      const group = this.$refs.track && this.$refs.track.firstElementChild
      this.groupWidth = group ? group.getBoundingClientRect().width : 0
      const track = this.$refs.track
      this.cards = track ? [...track.querySelectorAll('.photo-card')].map((el) => ({
        el,
        center: this.leftInTrack(el, track) + el.offsetWidth / 2,
      })) : []
      this.viewWidth = this.$refs.viewport ? this.$refs.viewport.clientWidth : 0
    },
    tick(now) {
      const dt = Math.min(0.05, (now - this.last) / 1000)
      this.last = now
      if (!this.groupWidth) this.measure()
      if (!this.dragging) {
        // Ease back to the automatic drift (slower while hovered) after a fling.
        const target = this.reduced ? 0 : this.direction * AUTO_SPEED * (this.hover ? 0.35 : 1)
        this.velocity += (target - this.velocity) * Math.min(1, FRICTION * dt)
        this.offset += this.velocity * dt
      }
      this.render()
      this.frame = requestAnimationFrame(this.tick)
    },
    render() {
      const w = this.groupWidth
      if (!w) return
      // Keep the visible position inside the middle copy, so there is always a full copy
      // on both sides and the strip loops seamlessly like a continuous ring.
      this.offset = ((this.offset % w) + w) % w - 2 * w
      this.$refs.track.style.transform = `translate3d(${this.offset}px,0,0)`
      this.bend()
    },
    // Layout position inside the track (the 3D groups can act as offset parents).
    leftInTrack(el, track) {
      let left = 0
      for (let node = el; node && node !== track; node = node.offsetParent) left += node.offsetLeft
      return left
    },
    // Wrap the strip around a vertical cylinder: photos turn away and shrink towards the edges.
    bend() {
      const half = this.viewWidth / 2
      if (!half || !this.cards) return
      const radius = half / 0.7 // a wide curve: the box edges sit about 40° around
      for (const card of this.cards) {
        const x = card.center + this.offset - half
        const angle = x / radius
        if (Math.abs(angle) > 1.5) {
          if (card.hidden !== true) { card.el.style.visibility = 'hidden'; card.hidden = true }
          continue
        }
        if (card.hidden !== false) { card.el.style.visibility = ''; card.hidden = false }
        const shiftX = radius * Math.sin(angle) - x
        const depth = radius * (Math.cos(angle) - 1)
        card.el.style.transform = `translate3d(${shiftX.toFixed(1)}px,0,${depth.toFixed(1)}px) rotateY(${angle.toFixed(4)}rad)`
      }
    },
    onDown(event) {
      if (event.button !== 0) return
      this.dragging = true
      this.pointerX = event.clientX
      this.pointerT = performance.now()
      this.dragVelocity = 0
      this.dragDistance = 0
      this.$refs.viewport.setPointerCapture(event.pointerId)
    },
    onMove(event) {
      if (!this.dragging) return
      const now = performance.now()
      const dx = event.clientX - this.pointerX
      const dt = Math.max(1, now - this.pointerT) / 1000
      this.offset += dx
      this.dragDistance += dx
      this.dragVelocity = this.dragVelocity * 0.6 + (dx / dt) * 0.4
      this.pointerX = event.clientX
      this.pointerT = now
      this.render()
    },
    onUp() {
      if (!this.dragging) return
      this.dragging = false
      // Throw: the release speed carries on and decays back to the drift.
      const stale = performance.now() - this.pointerT > 80
      this.velocity = stale ? 0 : Math.max(-3000, Math.min(3000, this.dragVelocity))
      // Keep drifting the way the photos were last pushed.
      if (!stale && Math.abs(this.dragVelocity) > 20) this.direction = Math.sign(this.dragVelocity)
      else if (Math.abs(this.dragDistance) > 4) this.direction = Math.sign(this.dragDistance)
    },
  },
}
</script>

<style scoped>
/* The About sections are spaced by a flex gap: pull these boxes up so they sit
   at the same 20px (16px on smaller screens) as the tiles of the block above. */
.about-extras-wrap { padding: 0; margin-top: -60px; }
.about-extras {
  display: grid;
  grid-template-columns: 31.7% minmax(0, 1fr);
  gap: 20px;
}
.extras-box {
  height: 240px;
  border-radius: var(--radius-large, 35px);
  background: #fff;
  overflow: hidden;
}

/* Tools */
.tools-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
}
.tools-title {
  margin: 0;
  color: #666;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 24px;
  font-weight: 700;
}
.tools-stack {
  position: relative;
  display: flex;
  justify-content: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tool {
  position: relative;
  width: 72px;
  height: 72px;
  margin: 0 -12px;
  transform: rotate(var(--r));
  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), margin 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.tool img {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 23%;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 8px 18px rgba(0, 0, 0, 0.14);
  user-select: none;
  -webkit-user-drag: none;
}
/* Hover: the stack fans out, straightens and grows; the icon under the cursor pops a little more. */
.tools-box:hover .tool {
  margin: 0 -2px;
  transform: rotate(calc(var(--r) * 0.3)) translateY(-6px) scale(1.1);
}
.tools-box:hover .tool:hover {
  transform: rotate(0deg) translateY(-12px) scale(1.2);
  z-index: 5 !important;
}

/* Photos */
.photos-box {
  perspective: 900px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
}
.photos-box.dragging { cursor: grabbing; }
.photos-track {
  position: relative;
  transform-style: preserve-3d;
  display: flex;
  width: max-content;
  will-change: transform;
}
.photos-group {
  transform-style: preserve-3d;
  display: flex;
  gap: 14px;
  padding-right: 14px;
}
.photo-card {
  flex: none;
  height: 150px;
  aspect-ratio: 343 / 258;
  border-radius: 22px;
  overflow: hidden;
  pointer-events: none;
}
.photos-caption {
  margin: 0;
  color: #666;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  pointer-events: none;
  backface-visibility: hidden;
  will-change: transform;
}
.photo-card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  -webkit-user-drag: none;
}

@media (max-width: 767.98px) {
  .extras-box.tools-box { height: 150px; gap: 14px; }
  .tools-title { font-size: 20px; text-align: center; }
  /* The phone stylesheet removes shadows site-wide; the app icons need theirs. */
  .tools-box .tool img { box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 6px 14px rgba(0, 0, 0, 0.14) !important; }
  .photos-caption { font-size: 16px; }
  .tool { width: 64px; height: 64px; margin: 0 -10px; }
  .tools-box:hover .tool { margin: 0 6px; }
}
@media (max-width: 991.98px) {
  .about-extras-wrap { margin-top: -32px; }
  .about-extras { grid-template-columns: 1fr; gap: 16px; }
  .extras-box { height: 210px; border-radius: var(--radius-medium, 23px); }
  .photo-card { height: 125px; border-radius: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .tool { transition: none; }
}
</style>
