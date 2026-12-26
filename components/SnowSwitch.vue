<template>
  <button type="button" role="switch" class="snow-switch" :aria-checked="String(snow.enabled)" :aria-label="$locale.state.language === 'it' ? 'Neve' : 'Snow'" @click="toggle">
    <span class="snow-switch-knob" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 12L12.0 2.0M12.0 5.5L14.1 3.4M12.0 5.5L9.9 3.4M12 12L3.3 7.0M6.4 8.8L5.6 5.9M6.4 8.8L3.5 9.5M12 12L3.3 17.0M6.4 15.2L3.5 14.5M6.4 15.2L5.6 18.1M12 12L12.0 22.0M12.0 18.5L9.9 20.6M12.0 18.5L14.1 20.6M12 12L20.7 17.0M17.6 15.3L18.4 18.1M17.6 15.3L20.5 14.5M12 12L20.7 7.0M17.6 8.8L20.5 9.5M17.6 8.8L18.4 5.9" /></svg>
    </span>
  </button>
</template>

<script>
import { setSnow, snow } from '~/utils/snow'

export default {
  name: 'SnowSwitch',
  data: () => ({ snow }),
  methods: {
    toggle() { setSnow(!snow.enabled) },
  },
}
</script>

<style scoped>
/* On and off for the holiday snow, in the header. */
.snow-switch {
  position: relative;
  display: block;
  flex-shrink: 0;
  width: 54px;
  height: 30px;
  padding: 0;
  border: 1px solid #dedede;
  border-radius: 999px;
  background: #e2dfdf;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.07);
  cursor: pointer;
  transition: background 0.2s ease;
}
.snow-switch[aria-checked="true"] { border-color: transparent; background: linear-gradient(135deg, #FFA857, #FF4466); }
.snow-switch:focus-visible { outline: 3px solid #ff4466; outline-offset: 3px; }
.snow-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease;
}
.snow-switch[aria-checked="true"] .snow-switch-knob { transform: translateX(24px); }
.snow-switch-knob svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: #9aa9bf;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.snow-switch[aria-checked="true"] .snow-switch-knob svg { stroke: #ff6a5e; }
@media (prefers-reduced-motion: reduce) {
  .snow-switch, .snow-switch-knob { transition: none; }
}
</style>
