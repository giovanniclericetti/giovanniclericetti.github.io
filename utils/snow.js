import Vue from 'vue'

// Holiday season only: 1 December to 6 January, from Christmas 2027 on.
const FIRST_SEASON = new Date(2027, 11, 1)
export const inSeason = (day = new Date()) => day >= FIRST_SEASON
  && (day.getMonth() === 11 || (day.getMonth() === 0 && day.getDate() <= 6))

// Shared by the header switch and the snow itself; the visitor's choice is remembered between visits.
export const snow = Vue.observable({ enabled: true })

export function loadSnow() {
  try { snow.enabled = localStorage.getItem('snow') !== 'off' } catch (error) {}
}

export function setSnow(enabled) {
  snow.enabled = enabled
  try { localStorage.setItem('snow', enabled ? 'on' : 'off') } catch (error) {}
}
