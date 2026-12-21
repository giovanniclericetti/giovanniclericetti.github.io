<template>
  <div class="acmilan acm-clivet clivet-page">
    <div class="container pt-4">
      <ProjectHeader />
      <ProjectIntro
        title="Clivet Fan Contest"
        :subtitle="project.intro" :project-type="project.projectType"
      :pill1="project.pill1" :pill2="project.pill2" />
      <div class="pt-md-3 d-none d-md-block">
        <div v-responsive-background="'/images/acm-clivet/cover.jpg'" data-image-src="/images/acm-clivet/cover.jpg" class="cover-parallax no-credit" :aria-label="$t(&quot;Clivet Christmas campaign and contest postcard&quot;)" data-parallax-image data-parallax-mode="frame" v-parallax role="img"></div>
      </div>
      <div class="cover-mobile no-credit d-block d-md-none">
        <PortfolioImage src="/images/acm-clivet/cover.jpg" :alt="$t(&quot;Clivet Christmas campaign and contest postcard&quot;)" loading="eager" fetchpriority="high" />
      </div>
      <section class="project-section" aria-labelledby="section-0">
        <div class="section-copy">
          <h4 aria-level="2" id="section-0">{{ $t("The Postcards and the Contest", "acm-clivet.sections.0.title") }}</h4>
          <p><RichText :text="project.sections[0].description" /></p>
        </div>
        <div class="gallery-row" style="--columns: 1.5fr 1.5fr">
          <div v-responsive-background="'/images/acm-clivet/postcard-hand.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-clivet/postcard-hand.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Clivet contest postcard at San Siro&quot;)" style="--image-ratio: 1.5"></div>
          <div v-responsive-background="'/images/acm-clivet/postcards-seats.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-clivet/postcards-seats.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Clivet postcards placed on the San Siro seats&quot;)" style="--image-ratio: 1.5"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <section class="project-section" aria-labelledby="section-1">
        <div class="section-copy">
          <h4 aria-level="2" id="section-1">{{ $t("Cross-Media Communication", "acm-clivet.sections.1.title") }}</h4>
          <p><RichText :text="project.sections[1].description" /></p>
        </div>
        <div class="gallery-row" style="--columns: 1.375fr 1.88fr">
          <div v-responsive-background="'/images/acm-clivet/led-cube-match-sponsor.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-clivet/led-cube-match-sponsor.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Clivet match sponsor graphics on the San Siro LED cube&quot;)" style="--image-ratio: 1.375"></div>
          <div v-responsive-background="'/images/acm-clivet/video-tower-qr.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-clivet/video-tower-qr.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Clivet contest QR code on a San Siro video tower&quot;)" style="--image-ratio: 1.88"></div>
        </div>
        <div class="gallery-row" style="--columns: 1.73fr 1.58fr">
          <div v-responsive-background="'/images/acm-clivet/led-cube-contest.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-clivet/led-cube-contest.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Clivet contest graphics on the LED cubes outside San Siro&quot;)" style="--image-ratio: 1.73"></div>
          <div v-responsive-background="'/images/acm-clivet/big-screen-campaign.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-clivet/big-screen-campaign.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Clivet Christmas campaign on the San Siro big screen&quot;)" style="--image-ratio: 1.58"></div>
        </div>
        <div class="gallery-row" style="--columns: 1.118fr 1.63fr">
          <div v-responsive-background="'/images/acm-clivet/social-posts.jpg'" v-parallax data-parallax-image data-parallax-mode="frame" data-image-src="/images/acm-clivet/social-posts.jpg" class="gallery-image no-credit" role="img" :aria-label="$t(&quot;Clivet contest social media posts&quot;)" style="--image-ratio: 1.118"></div>
          <div v-responsive-background="'/images/acm-clivet/pitchside-led.jpg'" v-parallax data-parallax-image data-parallax-travel="24" data-image-src="/images/acm-clivet/pitchside-led.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Clivet branding on the pitchside LED boards&quot;)" style="--image-ratio: 1.63"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <ProjectNextPrevious
        thumbnail="/images/acm-events-matchday/GCR24765_0PQcufMC_20261102113848 2.png"
        class="column card-large biowhite acmilan3"
        to="/acmilan3"
        nextproject="Stadium Experience"
        :bionext="projectContent.acmilan3.bio" />
    </div>
    <PortfolioFooter />
  </div>
</template>

<script>
import projectContent from '~/utils/project-content'
export default {
  name: 'AcmClivet',
  data() { return { project: projectContent['acm-clivet'], projectContent } },
  mounted() {
    const images = this.$el.querySelectorAll('.gallery-row > .gallery-image')
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    images.forEach((image) => image.classList.add('scroll-reveal'))
    this.revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        target.classList.add('is-visible')
        this.revealObserver.unobserve(target)
      })
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 })
    // Start once the page transition is over, so the entrance is actually seen.
    const root = document.documentElement
    const start = () => images.forEach((image) => this.revealObserver.observe(image))
    if (!root.classList.contains('page-is-transitioning')) return start()
    this.transitionWatch = new MutationObserver(() => {
      if (root.classList.contains('page-is-transitioning')) return
      this.transitionWatch.disconnect()
      start()
    })
    this.transitionWatch.observe(root, { attributes: true, attributeFilter: ['class'] })
  },
  beforeDestroy() {
    if (this.revealObserver) this.revealObserver.disconnect()
    if (this.transitionWatch) this.transitionWatch.disconnect()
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

/* Scroll entrance: each photo rises, opens from a rounded mask and settles
   from a slight zoom. Uses translate/scale so the parallax transform is untouched. */
.gallery-image.scroll-reveal {
  opacity: 0;
  translate: 0 56px;
  scale: 1.04;
  clip-path: inset(10% 6% 0 6% round var(--radius-medium, 20px));
  transition:
    opacity 0.7s ease,
    translate 1.1s cubic-bezier(0.22, 1, 0.36, 1),
    scale 1.3s cubic-bezier(0.22, 1, 0.36, 1),
    clip-path 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}
.gallery-image.scroll-reveal.is-visible {
  opacity: 1;
  translate: 0 0;
  scale: 1;
  clip-path: inset(0 0 0 0 round var(--radius-medium, 20px));
}
@media (min-width: 768px) {
  .gallery-row > .gallery-image.scroll-reveal:nth-child(2) { transition-delay: 0.12s; }
}

.image-credits {
  text-align: center;
  margin-top: 16px;
  color: #767676;
  font-size: 12px;
  line-height: 1.5;
}

.clivet-page .cover-parallax {
  display: block;
  border-radius: var(--radius-medium, 20px);
  overflow: hidden;
}
.clivet-page {
  background: var(--page-background);
}
.clivet-page ::v-deep .subtitle {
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
  .clivet-page ::v-deep .subtitle,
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
  .gallery-row {
    margin-top: 16px;
  }
  .gallery-row > .gallery-image {
    height: auto;
    aspect-ratio: var(--image-ratio);
    border-radius: var(--radius-medium, 20px);
  }
}
</style>
