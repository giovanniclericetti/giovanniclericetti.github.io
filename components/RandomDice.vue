<template>
  <span class="dice-frame" aria-hidden="true">
    <span class="dice-hop">
      <span class="dice">
        <span v-for="(pips, side) in faces" :key="side" class="dice-face" :class="side">
          <svg class="dice-ink" viewBox="0 0 100 100"><path :d="outlines[side]" /></svg>
          <span v-for="cell in pips" :key="cell" class="dice-pip" :style="{ gridArea: cell }" />
        </span>
      </span>
    </span>
  </span>
</template>

<script>
// Pips sit on a 3x3 grid ("row / column"); opposite faces add up to seven.
const corners = ['1 / 1', '1 / 3', '3 / 1', '3 / 3']

// A hand-drawn rounded square: a little wobble, and the line runs past its start.
function outline(seed) {
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5 }
  const [lo, hi, r] = [1, 99, 20]
  const centres = [[hi - r, lo + r], [hi - r, hi - r], [lo + r, hi - r], [lo + r, lo + r]]
  const points = []
  centres.forEach(([cx, cy], corner) => {
    for (let step = 0; step <= 4; step++) {
      const angle = (corner - 1 + step / 4) * Math.PI / 2
      points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)])
    }
  })
  points.push(points[0], points[1])
  const ink = points.map(([x, y]) => [x + random() * 2.5, y + random() * 2.5])
  ink[ink.length - 1] = [ink[ink.length - 1][0] + 2, ink[ink.length - 1][1] + 1]
  return ink.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
}
const outlines = Object.fromEntries(
  ['top', 'front', 'right', 'left', 'back', 'bottom'].map((side, i) => [side, outline(i * 7919 + 13)]),
)

export default {
  name: 'RandomDice',
  data: () => ({ outlines }),
  computed: {
    faces: () => ({
      top: ['2 / 2'],
      front: [...corners, '2 / 2'],
      right: ['1 / 3', '2 / 2', '3 / 1'],
      left: corners,
      back: ['1 / 1', '3 / 3'],
      bottom: [...corners, '2 / 1', '2 / 3'],
    }),
  },
}
</script>

<style scoped>
.dice-frame {
  --size: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 584 / 640;
  overflow: hidden;
  background: linear-gradient(135deg, #FFA857, #FF4466);
  perspective: 260px;
}
.dice-hop, .dice, .dice-face { display: block; transform-style: preserve-3d; }
.dice {
  position: relative;
  width: var(--size);
  height: var(--size);
  transform: rotateX(-28deg) rotateY(-38deg);
  transition: transform 2s cubic-bezier(0.2, 0.75, 0.2, 1);
}
.dice-face {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template: repeat(3, 1fr) / repeat(3, 1fr);
  place-items: center;
  padding: calc(var(--size) * 0.13);
  border-radius: calc(var(--size) * 0.2);
  background: #fff;
}
/* Ink core: fills the gaps left by the rounded corners, so the edges read as one thick line. */
.dice-face::before {
  content: '';
  position: absolute;
  inset: 2px;
  background: #29272b;
  transform: translateZ(-2px);
}
.dice-ink {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: none;
  stroke: #29272b;
  stroke-width: calc(var(--size) * 0.085);
  stroke-linecap: round;
  stroke-linejoin: round;
}
.dice-ink path { vector-effect: non-scaling-stroke; }
/* Slightly uneven dots, like ink pressed with a marker. */
.dice-pip { width: calc(var(--size) * 0.19); height: calc(var(--size) * 0.21); border-radius: 52% 48% 50% 50% / 55% 50% 50% 45%; background: #29272b; }
.dice-pip:nth-child(odd) { transform: rotate(-14deg); }
.dice-pip:nth-child(even) { transform: rotate(10deg); }
.top { transform: rotateX(90deg) translateZ(calc(var(--size) / 2)); }
.top .dice-pip { width: calc(var(--size) * 0.2); height: calc(var(--size) * 0.17); }
.bottom { transform: rotateX(-90deg) translateZ(calc(var(--size) / 2)); }
.front { transform: translateZ(calc(var(--size) / 2)); }
.back { transform: rotateY(180deg) translateZ(calc(var(--size) / 2)); }
.right { transform: rotateY(90deg) translateZ(calc(var(--size) / 2)); }
.left { transform: rotateY(-90deg) translateZ(calc(var(--size) / 2)); }

@media (min-width: 768px) and (max-width: 991.98px) {
  .dice-frame { --size: 30px; }
}
@media (hover: hover) and (pointer: fine) {
  .random-card:hover .dice { transform: rotateX(692deg) rotateY(772deg); }
  .random-card:hover .dice-hop { animation: dice-hop 1.4s ease-out; }
}
.random-card:focus-visible .dice { transform: rotateX(692deg) rotateY(772deg); }
@keyframes dice-hop {
  0%, 55%, 100% { transform: none; }
  25% { transform: translateY(-11px); }
  72% { transform: translateY(-4px); }
}
@media (prefers-reduced-motion: reduce) {
  .dice { transition: none; transform: rotateX(-28deg) rotateY(-38deg) !important; }
  .random-card:hover .dice-hop { animation: none; }
}
</style>
