<template>
  <div class="acmilan hall-of-fame-page">
    <div class="container pt-4">
      <ProjectHeader />
      <ProjectIntro
        title="Emirates Hall of Fame"
        :subtitle="project.intro" :project-type="project.projectType"
      :pill1="project.pill1" :pill2="project.pill2" />
      <div class="pt-md-3 d-none d-md-block">
        <div v-responsive-background="'/images/acm-hall-of-fame/cover.jpg'" data-image-src="/images/acm-hall-of-fame/cover.jpg" class="cover-parallax no-credit framed" :aria-label="$t(&quot;Emirates Hall of Fame identity and player cards&quot;)" data-parallax-image data-parallax-mode="frame" v-parallax role="img"></div>
      </div>
      <div class="cover-mobile no-credit framed d-block d-md-none">
        <PortfolioImage src="/images/acm-hall-of-fame/cover.jpg" :alt="$t(&quot;Emirates Hall of Fame identity and player cards&quot;)" loading="eager" fetchpriority="high" />
      </div>
      <section class="project-section" aria-labelledby="section-0">
        <div class="section-copy">
          <h4 aria-level="2" id="section-0">{{ $t("The start: cards and poll", "acm-hall-of-fame.sections.0.title") }}</h4>
          <p><RichText :text="project.sections[0].description" /></p>
        </div>
        <div class="gallery-row" style="--columns: 1.262fr 1.422fr">
          <div v-responsive-background="'/images/acm-hall-of-fame/cards-collection.jpg'" v-parallax data-parallax-image data-parallax-mode="frame" data-image-src="/images/acm-hall-of-fame/cards-collection.jpg" class="gallery-image no-credit framed" role="img" :aria-label="$t(&quot;Hall of Fame candidate cards&quot;)" style="--image-ratio: 1.262"></div>
          <div v-responsive-background="'/images/acm-hall-of-fame/website-members.jpg'" v-parallax data-parallax-image data-parallax-mode="frame" data-image-src="/images/acm-hall-of-fame/website-members.jpg" class="gallery-image no-credit framed" role="img" :aria-label="$t(&quot;Hall of Fame members page on the AC Milan website&quot;)" style="--image-ratio: 1.422"></div>
        </div>
      </section>
      <section class="project-section" aria-labelledby="section-1">
        <div class="section-copy">
          <h4 aria-level="2" id="section-1">{{ $t("The development: stadium materials", "acm-hall-of-fame.sections.1.title") }}</h4>
          <p><RichText :text="project.sections[1].description" /></p>
        </div>
        <div class="gallery-row" style="--columns: 1.75fr 1.23fr">
          <div v-responsive-background="'/images/acm-hall-of-fame/outdoor-billboard.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-hall-of-fame/outdoor-billboard.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Hall of Fame billboard outside San Siro&quot;)" style="--image-ratio: 1.75"></div>
          <div v-responsive-background="'/images/acm-hall-of-fame/stadium-screen.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-hall-of-fame/stadium-screen.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Hall of Fame graphics on the San Siro big screen&quot;)" style="--image-ratio: 1.23"></div>
        </div>
        <div class="gallery-row" style="--columns: 1.31fr 1.71fr">
          <div v-responsive-background="'/images/acm-hall-of-fame/video-tower.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-hall-of-fame/video-tower.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Hall of Fame content on a San Siro video tower&quot;)" style="--image-ratio: 1.31"></div>
          <div v-responsive-background="'/images/acm-hall-of-fame/pitchside-led.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-hall-of-fame/pitchside-led.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Hall of Fame predictor on the pitchside LED boards&quot;)" style="--image-ratio: 1.71"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <section class="project-section" aria-labelledby="section-2">
        <div class="section-copy">
          <h4 aria-level="2" id="section-2">{{ $t("The grand finale: the celebration", "acm-hall-of-fame.sections.2.title") }}</h4>
          <p><RichText :text="project.sections[2].description" /></p>
        </div>
        <div class="gallery-row" style="--columns: 1.5fr 1.48fr">
          <div v-responsive-background="'/images/acm-hall-of-fame/gullit-award.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-hall-of-fame/gullit-award.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Ruud Gullit with the Hall of Fame award&quot;)" style="--image-ratio: 1.5"></div>
          <div v-responsive-background="'/images/acm-hall-of-fame/ceremony-group.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-hall-of-fame/ceremony-group.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Hall of Fame ceremony on the San Siro pitch&quot;)" style="--image-ratio: 1.48"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
        <div class="video-frame">
          <iframe v-if="videoStarted" :title="$t(&quot;Ruud Gullit enters the AC Milan Hall of Fame — video&quot;)" :src="videoSrc" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          <button v-else type="button" class="video-poster" :aria-label="$t(&quot;Play video: Ruud Gullit enters the AC Milan Hall of Fame&quot;)" @click="playVideo">
            <img src="https://i.ytimg.com/vi/Rio97BMeDAw/maxresdefault.jpg" alt="" loading="lazy" decoding="async">
            <span class="video-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
          </button>
        </div>
        <a class="video-link" href="https://www.youtube.com/watch?v=Rio97BMeDAw" target="_blank" rel="noopener">{{ $t("Watch on YouTube") }} ↗</a>
      </section>
      <ProjectNextPrevious
        thumbnail="/images/covers/next/ev-next.jpg"
        class="column card-large biowhite acmilan3"
        to="/acmilan3"
        nextproject="Stadium Experience"
      :pill1="projectContent.acmilan3.pill1" :pill2="projectContent.acmilan3.pill2" :pill3="projectContent.acmilan3.pill3" :bionext="projectContent.acmilan3.bio" />
    </div>
    <PortfolioFooter />
  </div>
</template>

<script>
import projectContent from '~/utils/project-content'
export default {
  name: 'AcmHallOfFame',
  data() { return { project: projectContent['acm-hall-of-fame'], projectContent, videoStarted: false, videoSrc: '' } },
  methods: {
    // Load YouTube only on request; the origin lets the player identify the site.
    playVideo() {
      const origin = encodeURIComponent(window.location.origin)
      this.videoSrc = `https://www.youtube.com/embed/Rio97BMeDAw?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${origin}`
      this.videoStarted = true
    },
  },
}
</script>

<style scoped>
.cover-parallax,
.cover-mobile,
.gallery-image {
  position: relative;
}

.cover-parallax::after,
.cover-mobile::after,
.gallery-image::after {
  content: '@GettyImages';
  position: absolute;
  right: 12px;
  bottom: 8px;
  z-index: 1;
  color: #fff;
  font-size: 10px;
  font-weight: 400;
  line-height: 1.2;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.65);
  pointer-events: none;
}

/* Original designs carry no photo credit. */
.no-credit::after {
  content: none !important;
}

/* A light outline separates the pale graphics from the page background. */
.framed {
  border: 1px solid #dedede;
}

.video-frame {
  position: relative;
  margin-top: 30px;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius-medium, 20px);
  background: #000;
}
.video-poster {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: #000;
  cursor: pointer;
}
.video-poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease, filter 0.4s ease;
}
.video-play {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: var(--color-primary);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
  transform: translate(-50%, -50%);
  transition: transform 0.25s ease;
}
.video-play svg {
  width: 38px;
  height: 38px;
  margin-left: 5px;
  fill: #fff;
}
@media (hover: hover) and (pointer: fine) {
  .video-poster:hover img { transform: scale(1.02); filter: brightness(0.9); }
  .video-poster:hover .video-play { transform: translate(-50%, -50%) scale(1.08); }
}
.video-poster:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 4px;
}
.video-link {
  display: block;
  width: fit-content;
  margin: 12px auto 0;
  color: var(--color-primary);
  font-size: 14px;
  font-weight: 600;
}
@media (prefers-reduced-motion: reduce) {
  .video-poster img, .video-play { transition: none; }
}
.video-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.image-credits {
  text-align: center;
  margin-top: 16px;
  color: #767676;
  font-size: 12px;
  line-height: 1.5;
}

.hall-of-fame-page .cover-parallax {
  display: block;
  border-radius: var(--radius-medium, 20px);
  overflow: hidden;
}
.hall-of-fame-page {
  background: var(--page-background);
}
.hall-of-fame-page ::v-deep .subtitle {
  max-width: 85%;
  text-wrap: balance;
}
.section-copy {
  width: 80%;
  padding: 48px 0;
}
.section-copy p {
  text-wrap: pretty;
  margin-bottom: 0;
}
.section-copy + .gallery-row {
  margin-top: 0;
}
.cover-mobile {
  height: auto;
}
.cover-mobile img {
  display: block;
  width: 100%;
  height: auto;
}
.gallery-row {
  display: grid;
  gap: 30px;
  min-width: 0;
}
.gallery-row {
  margin-top: 30px;
}
.gallery-row > .gallery-image {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: var(--image-ratio);
  min-height: 0;
  overflow: hidden;
  background-size: cover;
  background-position: center;
  border-radius: var(--radius-medium, 20px);
}
@media (min-width: 768px) {
  .gallery-row {
    grid-template-columns: var(--columns);
  }
  /* The first image sets the row height; every sibling fills the same track. */
  .gallery-row > .gallery-image {
    height: 100%;
    aspect-ratio: auto;
  }
  .gallery-row > .gallery-image:first-child {
    height: auto;
    aspect-ratio: var(--image-ratio);
  }
}
@media (max-width: 767.98px) {
  .cover-mobile {
    margin-top: 40px;
    margin-bottom: 16px;
  }
  .video-play {
    width: 60px;
    height: 60px;
  }
  .video-play svg {
    width: 28px;
    height: 28px;
    margin-left: 4px;
  }
  .image-credits {
    width: calc(100% - 16px);
    max-width: 340px;
    margin: 10px auto 0;
    text-align: center;
    text-wrap: balance;
  }
  .gallery-image.mobile-hidden {
    display: none;
  }
  .hall-of-fame-page ::v-deep .subtitle,
  .section-copy {
    max-width: 100%;
    width: 100%;
  }
  .gallery-row {
    gap: 16px;
  }
  .gallery-row {
    grid-template-columns: 1fr;
    aspect-ratio: auto;
  }
  .gallery-row,
  .video-frame {
    margin-top: 16px;
  }
  .gallery-row > .gallery-image {
    height: auto;
    aspect-ratio: var(--image-ratio);
    border-radius: var(--radius-medium, 20px);
  }
}
</style>
