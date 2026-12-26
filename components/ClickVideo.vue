<template>
  <div class="click-video">
    <iframe
      v-if="active"
      ref="player"
      :title="title"
      :src="src"
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    ></iframe>
    <template v-else>
      <button
        type="button"
        class="click-video-play"
        :aria-label="`${$t('Play video')}: ${title}`"
        @click="play"
      >
        <span class="click-video-icon" aria-hidden="true">
          <svg width="22" height="24" viewBox="0 0 22 24"><path d="M2 2.2v19.6L20 12z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round" /></svg>
        </span>
        <span class="click-video-label">{{ $t('Play video') }}</span>
      </button>
      <div class="click-video-note">
        {{ $t(`Playing loads content from ${name}, which may use cookies.`) }}
        <NuxtLink to="/privacy">{{ $t('Privacy') }}</NuxtLink>
      </div>
    </template>
  </div>
</template>

<script>
// Nothing is requested from the video platform until the visitor clicks.
// The parent must be positioned: this component fills it.
const providers = {
  youtube: {
    name: 'YouTube',
    src: (id) =>
      `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&autoplay=1`,
  },
  vimeo: {
    name: 'Vimeo',
    src: (id, hash) =>
      `https://player.vimeo.com/video/${id}?h=${hash}&title=0&byline=0&portrait=0&dnt=1&autoplay=1`,
  },
  linkedin: {
    name: 'LinkedIn',
    src: (id) =>
      `https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${id}?compact=1`,
  },
}

export default {
  name: 'ClickVideo',
  props: {
    provider: {
      type: String,
      required: true,
      validator: (value) => value in providers,
    },
    videoId: { type: String, required: true },
    hash: { type: String, default: '' },
    title: { type: String, required: true },
  },
  data: () => ({ active: false }),
  computed: {
    name() {
      return providers[this.provider].name
    },
    src() {
      return providers[this.provider].src(this.videoId, this.hash)
    },
  },
  methods: {
    play() {
      this.active = true
      this.$nextTick(() => this.$refs.player && this.$refs.player.focus())
    },
  },
}
</script>

<style scoped>
.click-video {
  position: absolute;
  inset: 0;
  background: #171717;
  color: #fff;
  font-family: 'Bricolage Grotesque', sans-serif;
}
.click-video iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}
.click-video-play {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: 100%;
  height: 100%;
  padding: 0 16px 28px;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}
.click-video-play:focus-visible {
  outline: 3px solid #fff;
  outline-offset: -8px;
  border-radius: var(--radius-medium, 20px);
}
.click-video-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  padding-left: 5px;
  border-radius: 50%;
  background: var(--color-primary);
  transition: transform 0.25s ease-out;
}
.click-video-play:hover .click-video-icon {
  transform: scale(1.08);
}
.click-video-label {
  font-size: 18px;
  font-weight: 600;
}
.click-video-note {
  position: absolute;
  right: 16px;
  bottom: 16px;
  left: 16px;
  color: #d0d0d0;
  font-size: 13px;
  line-height: 1.4;
  text-align: center;
  text-wrap: balance;
  pointer-events: none;
}
.click-video-note a {
  color: #fff;
  text-decoration: underline;
  pointer-events: auto;
}
@media (max-width: 767.98px) {
  .click-video-play {
    gap: 8px;
    padding-bottom: 40px;
  }
  .click-video-icon {
    width: 56px;
    height: 56px;
  }
  .click-video-label {
    font-size: 16px;
  }
  .click-video-note {
    bottom: 12px;
    font-size: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .click-video-icon {
    transition: none;
  }
}
</style>
