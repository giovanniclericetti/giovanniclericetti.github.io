<template>

  <div class="mobile-nav-slot">
  <nav :aria-label="$t(&quot;Main navigation&quot;)" class="container-fluid header p-0 mb-3" :class="{ 'header-season': season }">

    <b-row class="p-0 m-0" align-h="between">
      <b-col cols="auto" class="p-0 gradient season-home">  <NuxtLink to="/" :aria-label="$t(&quot;All projects&quot;)"> <HeaderIcon symbol="g" /> </NuxtLink> </b-col>
      <b-col cols="auto" class="p-0 text-right season-about" align-self="center"> <NuxtLink to="/about" class="gradient hover-underline-animation" > <h5 class="m-0 gradient" >{{ $t(" About Me ") }}</h5> </NuxtLink> </b-col>
      <b-col v-if="season" cols="auto" class="p-0 season-switch" align-self="center"> <SnowSwitch /> </b-col>
    </b-row>


  </nav>
  </div>

</template>

<script>
import { inSeason } from '~/utils/snow'

export default {
  name: "Index-Header",
  // Holiday season (1 December – 6 January): snow switch on the left, the G in the centre, About Me on the right.
  data: () => ({ season: false }),
  mounted() { this.season = inSeason() },
}
</script>

<style scoped>

.header{
  color: var(--color-primary);
}

.header-season > .row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}
.header-season .season-switch { grid-column: 1; grid-row: 1; justify-self: start; }
.header-season .season-home { grid-column: 2; grid-row: 1; }
.header-season .season-about { grid-column: 3; grid-row: 1; justify-self: end; }
/* No line box around the icon and the link: their middles line up exactly. */
.header-season .season-switch,
.header-season .season-home,
.header-season .season-about { display: flex; align-items: center; }
.header-season .season-home a,
.header-season .season-about a { display: flex; align-items: center; }
/* The letters sit high in their line: nudged down to look centred on the icon. */
.header-season .season-about { transform: translateY(2px); }
/* On phones and tablets: just the switch and About Me. */
@media (max-width: 991.98px) {
  .header-season .season-home { display: none; }
}

a{
  text-decoration: none;
  color: var(--color-primary);
}



@media (max-width: 991.98px), (pointer: coarse) {
  a { display: inline-flex; min-width: 44px; min-height: 44px; align-items: center; }
}
</style>
