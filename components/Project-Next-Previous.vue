<template>
  <div class="container-fluid project-next my-5 py-5">
    <div class="next-project-heading text-center">
      <p1>{{ $t(" Go to Next Project ") }}{{ $t(bio) }}</p1>
      <div class="next-project-title"><h4>{{ $t(nextproject) }}</h4></div>
    </div>

    <div class="d-flex justify-content-center mt-2 mt-md-0">
      <NuxtLink :to="to" :aria-label="$t(nextproject)" class="nextcard">
        <div class="nextcard-media">
          <div v-responsive-background="thumbnail" :data-image-src="thumbnail" class="nextcard-image" aria-hidden="true"></div>
        </div>
        <div class="nextcard-body">
          <span class="nextcard-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </span>
          <p class="nextcard-text">{{ $t(bionext) }}</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script>


export default {
  computed: {
    translationId() { return this.to.replace(/^\/|\/$/g, '') },
  },
  name: "ProjectNextPrevious",
  props: {
    title: String,
    thumbnail: String,
    bio: String,
    category: String,
    currentCategory: [String, Boolean],
    to: [String],
    pill1: String,
    pill2: String,
    pill3: String,
    nextproject: String,
    bionext: String,
  },
}





</script>

<style scoped lang="scss">
.next-project-title h4 {
  color: var(--color-primary);
  font-size: 30px;
  line-height: 1.2;
  margin: 4px 0 24px;
}

.nextcard {
  display: block;
  width: 60%;
  padding: 12px;
  background: #fff;
  border: 1px solid #dedede;
  border-radius: 32px;
  text-decoration: none;
  transition: border-color 0.3s ease;
}
.nextcard:hover { border-color: var(--color-primary); }

/* Same proportions as the desktop page cover. */
.nextcard-media {
  position: relative;
  aspect-ratio: var(--next-cover-ratio, 2.77);
  overflow: hidden;
  border-radius: var(--radius-medium, 20px);
  background: #f2f2f2;
}
.nextcard-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transform: scale(1.01);
  transition: transform 0.5s ease-in-out;
}
.nextcard:hover .nextcard-image { transform: scale(1.05); }

.nextcard-body {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 8px 6px;
}
.nextcard-arrow {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-primary);
  color: #fff;
}
.nextcard-text {
  margin: 0;
  color: #222;
  font-size: 17px;
  line-height: 1.4;
  text-align: left;
  text-wrap: balance;
}

@media (max-width: 991.98px) {
  .nextcard { width: 80%; }
}
@media (max-width: 767.98px) {
  .project-next { padding: 0 !important; margin-block: 56px !important; }
  .next-project-title h4 { font-size: 22px; line-height: 1.25; margin: 6px 0 16px; }
  .nextcard { width: 100%; padding: 10px; border-radius: 26px; }
  .nextcard-media { aspect-ratio: 16 / 9; border-radius: 18px; }
  .nextcard-body { gap: 12px; padding: 14px 4px 4px; }
  .nextcard-arrow { width: 36px; height: 36px; }
  .nextcard-text { font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) {
  .nextcard, .nextcard-image { transition: none; }
  .nextcard:hover .nextcard-image { transform: scale(1.01); }
}
</style>
