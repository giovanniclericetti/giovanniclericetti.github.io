<template>
  <div class="acmilan branded-events-page">
    <div class="container pt-4">
      <ProjectHeader />
      <ProjectIntro
        title="ACM Branded Events"
        :subtitle="project.bio" :project-type="project.projectType"
      :pill1="project.pill1" :pill2="project.pill2" :pill3="project.pill3" />
      <div class="pt-md-3 d-none d-md-block">
        <div v-responsive-background="'/images/acm-events-matchday/branded-events-hero.jpg'" data-image-src="/images/acm-events-matchday/branded-events-hero.jpg" class="cover-parallax" :aria-label="$t(&quot;Summer of Bud branded installation&quot;)" data-parallax-image v-parallax role="img"></div>
      </div>
      <div class="cover-mobile d-block d-md-none">
        <PortfolioImage src="/images/covers/milan/branded-events.jpg" :alt="$t(&quot;Summer of Bud branded installation&quot;)" loading="eager" fetchpriority="high" />
      </div>
      <section class="project-section" aria-labelledby="project-overview">
        <div class="section-copy">
          <h4 aria-level="2" id="project-overview">{{ $t("Project Overview", "acm-branded-events.overviewTitle") }}</h4>
          <p>{{ $t(project.overview) }}</p>
        </div>
        <div class="gallery-row overview-gallery">
          <div v-responsive-background="'/images/acm-events-matchday/VL_L8956_rFaGwTjP 1.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/VL_L8956_rFaGwTjP 1.png" class="gallery-image" role="img" :aria-label="$t(&quot;The Art of Collaboration event at Terrazza Martini&quot;)" style="--image-ratio: 3 / 2"></div>
          <div v-responsive-background="'/images/acm-events-matchday/FS8_5480_Bf7DMWoV 2.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/FS8_5480_Bf7DMWoV 2.png" class="gallery-image" role="img" :aria-label="$t(&quot;AC Milan and MSC event backdrop&quot;)" style="--image-ratio: 3 / 2"></div>
        </div>
      </section>
      <section class="project-section" aria-labelledby="section-0">
        <div class="section-copy">
          <h4 aria-level="2" id="section-0">{{ $t("Partner Experiences", "acm-branded-events.sections.0.title") }}</h4>
          <p>{{ $t(project.sections[0].description) }}</p>
        </div>
        <div class="gallery-row experience-row">
          <div v-responsive-background="'/images/acm-events-matchday/SA1_8305_1iBhF4js_20260714110000 3.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/SA1_8305_1iBhF4js_20260714110000 3.png" class="gallery-image" role="img" :aria-label="$t(&quot;Summer of Bud event at Milanello&quot;)" style="--image-ratio: 3 / 2"></div>
          <div v-responsive-background="'/images/acm-events-matchday/DSC00778 2.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/DSC00778 2.png" class="gallery-image" role="img" :aria-label="$t(&quot;AC Milan and Bud branded beer dispenser&quot;)" style="--image-ratio: 3 / 4"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <section class="project-section" aria-labelledby="section-1">
        <div class="section-copy">
          <h4 aria-level="2" id="section-1">{{ $t("Business Events", "acm-branded-events.sections.1.title") }}</h4>
          <p>{{ $t(project.sections[1].description) }}</p>
        </div>
        <div class="gallery-row business-row">
          <div v-responsive-background="'/images/acm-events-matchday/image 634.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/image 634.png" class="gallery-image" role="img" :aria-label="$t(&quot;Game Changers corporate event materials&quot;)" style="--image-ratio: 1.05"></div>
          <div v-responsive-background="'/images/acm-events-matchday/FR3_3362_eSsy4dY7.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/FR3_3362_eSsy4dY7.png" class="gallery-image" role="img" :aria-label="$t(&quot;Play on the Pitch event backdrop and reception area&quot;)" style="--image-ratio: 1.2"></div>
          <div v-responsive-background="'/images/acm-events-matchday/FS3_4829_F0QJd8l6.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/FS3_4829_F0QJd8l6.png" class="gallery-image mobile-hidden" role="img" :aria-label="$t(&quot;Upgrade Your Business event screens&quot;)" style="--image-ratio: 2 / 3"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <section class="project-section" aria-labelledby="section-2">
        <div class="section-copy">
          <h4 aria-level="2" id="section-2">{{ $t("Dinners & Hospitality", "acm-branded-events.sections.2.title") }}</h4>
          <p>{{ $t(project.sections[2].description) }}</p>
        </div>
        <div class="gallery-row dinner-row">
          <div v-responsive-background="'/images/acm-events-matchday/MM4_2032_BA0C394l_20260522100607 2.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/MM4_2032_BA0C394l_20260522100607 2.png" class="gallery-image" role="img" :aria-label="$t(&quot;Partner dinner setup at Casa Milan&quot;)" style="--image-ratio: 2 / 1"></div>
          <div v-responsive-background="'/images/acm-events-matchday/MM4_2041_Wbw6dYom_20260522100547 2.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/MM4_2041_Wbw6dYom_20260522100547 2.png" class="gallery-image" role="img" :aria-label="$t(&quot;Partner dinner menu and table setting&quot;)" style="--image-ratio: 5 / 4"></div>
        </div>
        <div class="gallery-row hospitality-row">
          <div v-responsive-background="'/images/acm-events-matchday/FR3_3197_JEHvr5s2 3.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/FR3_3197_JEHvr5s2 3.png" class="gallery-image" role="img" :aria-label="$t(&quot;Partner event backdrop at Casa Milan&quot;)" style="--image-ratio: 3 / 2"></div>
          <div v-responsive-background="'/images/acm-events-matchday/SA1_4663_VxJtEMSd_20261019095155 2.png'" v-parallax data-parallax-image data-image-src="/images/acm-events-matchday/SA1_4663_VxJtEMSd_20261019095155 2.png" class="gallery-image" role="img" :aria-label="$t(&quot;Bud Corner hospitality branding&quot;)" style="--image-ratio: 3 / 2"></div>
        </div>
      <p class="image-credits">{{ $t("Selected photographs are sourced from Getty Images and are used solely to provide visual context for the design work presented. All image rights remain with their respective copyright holders.") }}</p>
      </section>
      <ProjectNextPrevious
        thumbnail="/images/covers/next/ev-next.jpg"
        class="column card-large biowhite acmilan3"
        to="/acmilan3"
        nextproject="ACM Events &amp; Matchday"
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
.overview-gallery {
  grid-template-columns: 4fr 3fr;
}
.experience-row {
  grid-template-columns: 2fr 1fr;
}
.business-row {
  grid-template-columns: 35fr 41fr 22fr;
}
.dinner-row {
  grid-template-columns: 3fr 2fr;
}
.hospitality-row {
  grid-template-columns: 1fr 1fr;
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
