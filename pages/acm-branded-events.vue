<template>
  <div class="acmilan branded-event branded-events-page">
    <div class="container pt-4">
      <ProjectHeader />
      <ProjectIntro
        title="Branded Events"
        :subtitle="project.intro" :project-type="project.projectType"
      :pill1="project.pill1" :pill2="project.pill2" :pill3="project.pill3" />
      <div class="pt-md-3 d-none d-md-block">
        <div v-responsive-background="'/images/acm-branded-events/cover.jpg'" data-image-src="/images/acm-branded-events/cover.jpg" class="cover-parallax" :aria-label="$t(&quot;Summer of Bud branded installation&quot;)" data-parallax-image v-parallax role="img"></div>
      </div>
      <div class="cover-mobile d-block d-md-none">
        <PortfolioImage src="/images/covers/milan/branded-events.jpg" :alt="$t(&quot;Summer of Bud branded installation&quot;)" loading="eager" fetchpriority="high" />
      </div>
      <section class="project-section" aria-labelledby="section-0">
        <div class="section-copy">
          <h4 aria-level="2" id="section-0">{{ $t("Christmas Party 2026", "acm-branded-events.sections.0.title") }}</h4>
          <p><RichText :text="project.sections[0].description" /></p>
        </div>
        <div class="linkedin-frame">
          <iframe :title="$t(&quot;Christmas Party 2026 — video&quot;)" src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7539668787382534144?compact=1" loading="lazy" allowfullscreen></iframe>
        </div>
        <div class="gallery-row" style="--columns: 0.92fr 1.32fr 0.7fr">
          <div v-responsive-background="'/images/acm-branded-events/christmas-entrance.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-entrance.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Branded screens at the Christmas party entrance&quot;)" style="--image-ratio: 0.92"></div>
          <div v-responsive-background="'/images/acm-branded-events/christmas-welcome-portal.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-welcome-portal.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Welcome portal at the Partner Christmas Gathering&quot;)" style="--image-ratio: 1.32"></div>
          <div v-responsive-background="'/images/acm-branded-events/christmas-stadium-screens.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-stadium-screens.jpg" class="gallery-image mobile-hidden" role="img" :aria-label="$t(&quot;Christmas content on the San Siro stadium screens&quot;)" style="--image-ratio: 0.7"></div>
        </div>
        <div class="gallery-row" style="--columns: 1.53fr 1.5fr">
          <div v-responsive-background="'/images/acm-branded-events/christmas-partner-ledwall.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-partner-ledwall.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;LED wall with photos of AC Milan and its partners at the Christmas party&quot;)" style="--image-ratio: 1.53"></div>
          <div v-responsive-background="'/images/acm-branded-events/christmas-table.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-table.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Christmas party dining table at San Siro&quot;)" style="--image-ratio: 1.5"></div>
        </div>
        <div class="gallery-row" style="--columns: 0.89fr 1.27fr 0.82fr">
          <div v-responsive-background="'/images/acm-branded-events/christmas-menu.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-menu.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Christmas party menu on a set table&quot;)" style="--image-ratio: 0.89"></div>
          <div v-responsive-background="'/images/acm-branded-events/christmas-letterboxes.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-letterboxes.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Wall of partner-branded Christmas letterboxes&quot;)" style="--image-ratio: 1.27"></div>
          <div v-responsive-background="'/images/acm-branded-events/christmas-lounge.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-lounge.jpg" class="gallery-image mobile-hidden" role="img" :aria-label="$t(&quot;Christmas lounge with letter-writing desk&quot;)" style="--image-ratio: 0.82"></div>
        </div>
        <div class="gallery-row" style="--columns: 2.24fr 2.24fr">
          <div v-responsive-background="'/images/acm-branded-events/christmas-parking-ledwall.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-parking-ledwall.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Partner Christmas Gathering LED walls at San Siro&quot;)" style="--image-ratio: 2.24"></div>
          <div v-responsive-background="'/images/acm-branded-events/christmas-stadium-exterior.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/christmas-stadium-exterior.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Holiday greetings on the screens outside San Siro&quot;)" style="--image-ratio: 2.24"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <section class="project-section" aria-labelledby="section-1">
        <div class="section-copy">
          <h4 aria-level="2" id="section-1">{{ $t("The Summer of Bud", "acm-branded-events.sections.1.title") }}</h4>
          <p><RichText :text="project.sections[1].description" /></p>
        </div>
        <div class="gallery-row" style="--columns: 1.6fr 1.36fr">
          <div v-responsive-background="'/images/acm-branded-events/summer-of-bud-installation.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/summer-of-bud-installation.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Summer of Bud branded installation&quot;)" style="--image-ratio: 1.6"></div>
          <div v-responsive-background="'/images/acm-branded-events/summer-of-bud-milanello.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/summer-of-bud-milanello.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Summer of Bud event at Milanello&quot;)" style="--image-ratio: 1.36"></div>
        </div>
        <div class="gallery-row" style="--columns: 1.24fr 1.75fr">
          <div v-responsive-background="'/images/acm-branded-events/summer-of-bud-san-siro-lounge.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/summer-of-bud-san-siro-lounge.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Bud branded totem in the San Siro hospitality area&quot;)" style="--image-ratio: 1.24"></div>
          <div v-responsive-background="'/images/acm-branded-events/summer-of-bud-san-siro-backdrop.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/summer-of-bud-san-siro-backdrop.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Bud and AC Milan backdrop and totem at San Siro&quot;)" style="--image-ratio: 1.75"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <section class="project-section" aria-labelledby="section-2">
        <div class="section-copy">
          <h4 aria-level="2" id="section-2">{{ $t("Corporate Event", "acm-branded-events.sections.2.title") }}</h4>
          <p><RichText :text="project.sections[2].description" /></p>
        </div>
        <div class="linkedin-frame">
          <iframe :title="$t(&quot;Corporate Event — video&quot;)" src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7462461063725502464?compact=1" loading="lazy" allowfullscreen></iframe>
        </div>
        <div class="gallery-row" style="--columns: 1.06fr 1.25fr 0.67fr">
          <div v-responsive-background="'/images/acm-branded-events/corporate-game-changers.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-game-changers.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Game Changers corporate event materials&quot;)" style="--image-ratio: 1.06"></div>
          <div v-responsive-background="'/images/acm-branded-events/corporate-terrazza-martini.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-terrazza-martini.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;The Art of Collaboration event at Terrazza Martini&quot;)" style="--image-ratio: 1.25"></div>
          <div v-responsive-background="'/images/acm-branded-events/corporate-upgrade-your-business.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-upgrade-your-business.jpg" class="gallery-image mobile-hidden" role="img" :aria-label="$t(&quot;Upgrade Your Business event screens&quot;)" style="--image-ratio: 0.67"></div>
        </div>
        <div class="gallery-row" style="--columns: 1.52fr 1.52fr">
          <div v-responsive-background="'/images/acm-branded-events/corporate-casa-milan-backdrop.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-casa-milan-backdrop.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Partner event backdrop at Casa Milan&quot;)" style="--image-ratio: 1.52"></div>
          <div v-responsive-background="'/images/acm-branded-events/corporate-dinner-menu.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-dinner-menu.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Partner dinner menu and table setting&quot;)" style="--image-ratio: 1.52"></div>
        </div>
        <div class="gallery-row" style="--columns: 1.26fr 1.38fr 0.73fr">
          <div v-responsive-background="'/images/acm-branded-events/corporate-msc-backdrop.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-msc-backdrop.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;AC Milan and MSC event backdrop&quot;)" style="--image-ratio: 1.26"></div>
          <div v-responsive-background="'/images/acm-branded-events/corporate-casa-milan-dinner.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-casa-milan-dinner.jpg" class="gallery-image" role="img" :aria-label="$t(&quot;Partner dinner setup at Casa Milan&quot;)" style="--image-ratio: 1.38"></div>
          <div v-responsive-background="'/images/acm-branded-events/corporate-table-number.jpg'" v-parallax data-parallax-image data-parallax-travel="32" data-image-src="/images/acm-branded-events/corporate-table-number.jpg" class="gallery-image mobile-hidden" role="img" :aria-label="$t(&quot;All Eyes on Milan table number&quot;)" style="--image-ratio: 0.73"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <ProjectNextPrevious
        thumbnail="/images/acm-events-matchday/GCR24765_0PQcufMC_20261102113848 2.png"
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
  data() { return { project: projectContent['acm-branded-events'], projectContent } },
  name: 'AcmBrandedEvents',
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

.linkedin-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius-medium, 20px);
  background: #000;
}
.linkedin-frame iframe {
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

.branded-events-page .cover-parallax {
  display: block;
  border-radius: var(--radius-medium, 20px);
  overflow: hidden;
}
.branded-events-page {
  background: var(--page-background);
}
.branded-events-page ::v-deep .subtitle {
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
  .branded-events-page ::v-deep .subtitle,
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
