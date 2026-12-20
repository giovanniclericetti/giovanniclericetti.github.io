<template>
  <span class="dice-frame" aria-hidden="true">
    <span class="dice-hop">
      <span class="dice">
        <span v-for="(pips, side) in faces" :key="side" class="dice-face" :class="side">
          <span v-for="cell in pips" :key="cell" class="dice-pip" :style="{ gridArea: cell }" />
        </span>
      </span>
    </span>
  </span>
</template>

<script>
// Pips sit on a 3x3 grid ("row / column"); opposite faces add up to seven.
const corners = ['1 / 1', '1 / 3', '3 / 1', '3 / 3']
export default {
  name: 'RandomDice',
  computed: {
    faces: () => ({
      top: ['2 / 2'],
      front: ['1 / 1', '3 / 3'],
      right: ['1 / 3', '2 / 2', '3 / 1'],
      left: corners,
      back: [...corners, '2 / 2'],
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
  transition: transform 1.6s cubic-bezier(0.2, 0.75, 0.2, 1);
}
.dice-face {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template: repeat(3, 1fr) / repeat(3, 1fr);
  place-items: center;
  padding: calc(var(--size) * 0.13);
  border-radius: calc(var(--size) * 0.18);
  background: #fff;
}
/* Solid core: fills the gaps left by the rounded corners. */
.dice-face::before {
  content: '';
  position: absolute;
  inset: 2px;
  background: #e9dcd8;
  transform: translateZ(-2px);
}
.dice-pip { width: calc(var(--size) * 0.18); height: calc(var(--size) * 0.18); border-radius: 50%; background: #1e1e1e; }
.top { transform: rotateX(90deg) translateZ(calc(var(--size) / 2)); }
.top .dice-pip { width: calc(var(--size) * 0.29); height: calc(var(--size) * 0.29); background: #ff4466; }
.bottom { transform: rotateX(-90deg) translateZ(calc(var(--size) / 2)); }
.front { transform: translateZ(calc(var(--size) / 2)); background: #f6eeec; }
.back { transform: rotateY(180deg) translateZ(calc(var(--size) / 2)); background: #f6eeec; }
.right { transform: rotateY(90deg) translateZ(calc(var(--size) / 2)); background: #ebdfdc; }
.left { transform: rotateY(-90deg) translateZ(calc(var(--size) / 2)); background: #ebdfdc; }

@media (min-width: 768px) and (max-width: 991.98px) {
  .dice-frame { --size: 30px; }
}
@media (hover: hover) and (pointer: fine) {
  .random-card:hover .dice { transform: rotateX(692deg) rotateY(772deg); }
  .random-card:hover .dice-hop { animation: dice-hop 1.1s ease-out; }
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
