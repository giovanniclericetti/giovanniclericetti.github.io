<template>
  <article class="university-card">
    <NuxtLink :to="'/' + project.to" class="university-link">
      <div class="university-cover" :style="{ aspectRatio: coverRatio }">
        <div v-responsive-background="project.thumbnail" v-parallax
             :data-image-src="project.thumbnail" data-parallax-image data-parallax-travel="20"
             class="university-image" aria-hidden="true"></div>
      </div>
      <div class="university-copy">
        <h3>{{ $t(project.projectname) }}</h3>
        <p>{{ $t(project.bio) }}</p>
        <ul class="university-tags" :aria-label="$locale.state.language === 'it' ? 'Ambiti del progetto' : 'Project disciplines'">
          <li v-for="(pill, index) in pills" :key="index">{{ $t(pill, `${project.pillContext || project.to.split('#')[0]}.pill${index + 1}`) }}</li>
        </ul>
      </div>
    </NuxtLink>
  </article>
</template>

<script>
export default {
  name: 'UniversityCard',
  props: { project: { type: Object, required: true } },
  computed: {
    pills() { return [this.project.pill1, this.project.pill2, this.project.pill3].filter(Boolean) },
    coverRatio() {
      return this.project.coverRatio || {
        sourdata: '580 / 815',
        audiovisualidentity: '580 / 512',
        referto: '580 / 746',
        bottleneck: '580 / 523',
        previewpretest: '580 / 607',
        disruptive: '580 / 629',
      }[this.project.to]
    },
  },
}
</script>

<style scoped>
.university-card {
  background: #fff;
  border: 1px solid #dedede;
  border-radius: 32px;
  padding: 11px;
  min-width: 0;
  flex: 1 0 auto;
}
.university-link { display: flex; flex-direction: column; height: 100%; color: #222; border-radius: 23px; }
.university-link:focus-visible { outline: 3px solid var(--color-primary); outline-offset: 5px; }
.university-cover { position: relative; overflow: hidden; border-radius: 23px; flex: 1 0 auto; }
.university-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: transform 0.25s ease-out;
}
.university-copy { padding: 22px 8px 12px; }
.university-copy h3 {
  color: var(--color-primary);
  font-size: clamp(20px, 1.8vw, 24px);
  font-weight: 700;
  line-height: 1.15;
  margin: 0 0 6px;
}
#main-content .university-copy p { font-size: 15px; line-height: 1.4; margin: 0 0 12px; text-wrap: balance; }
/* Keep one row: a tag that does not fit wraps into the clipped area. */
.university-tags { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; max-height: 25px; overflow: hidden; padding: 0; margin: 0; }
.university-tags li {
  background: var(--color-primary);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  border-radius: 999px;
  padding: 5px 10px;
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  .university-link:hover .university-image { transform: scale(1.02); }
}
@media (prefers-reduced-motion: reduce) {
  .university-image { transition: none; }
  .university-link:hover .university-image { transform: none; }
}
@media (max-width: 767.98px) {
  .university-cover { aspect-ratio: 1 / 1 !important; }
}
@media (min-width: 768px) and (max-width: 991.98px) {
  .university-card { padding: 8px; border-radius: 24px; }
  .university-cover { border-radius: 17px; }
  .university-copy { padding: 16px 3px 8px; }
  .university-copy h3 { font-size: 20px; }
  #main-content .university-copy p { font-size: 14px; }
}
</style>
