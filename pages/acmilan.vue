<template>

  <div class="acmilan">



    <div class="container mt-4">

      <ProjectHeader/>

      <Project-Intro
        title="Commercial Decks"
        :subtitle="project.bio" :project-type="project.projectType"

      :pill1="project.pill1" :pill2="project.pill2" :pill3="project.pill3" />

      <div cols="12" md="12" class=" mt-md-0 py-md-3 py-md-2 d-none d-md-block "
      >



        <div role="img" :aria-label="$t(&quot;AC Milan commercial presentation design&quot;)" v-responsive-background="'/images/covers/hero/acm.svg'" data-image-src="/images/covers/hero/acm.svg" class="cover-parallax"




             data-parallax-image v-parallax></div>
      </div>


      <div cols="12" class="pt-0 my-4 cover-mobile d-block d-md-none" >

        <PortfolioImage src="/images/covers/sm/acm_sm.svg" :alt="$t(&quot;AC Milan commercial presentation design&quot;)" loading="eager" fetchpriority="high" />

      </div>

      <div class="text-center m-4 p-3">
        <p>{{ $t("This material is confidential. Get in touch to learn more.") }}</p>


        <a href="mailto:giovanni.clericetti@gmail.com" class="m-3 custom-outline-btn px-4 py-2 rounded-pill d-inline-block text-decoration-none">
          <p class="text-decoration-none">{{ $t(" Contact me ") }}</p>
        </a>

        </div>

      <section class="overview">
        <h4 aria-level="2">{{ $t(" Project Overview ", "acmilan.overviewTitle") }}</h4>
        <p>{{ $t(project.overview) }}</p>
        <p class="results-intro">{{ $t(project.resultsIntro) }}</p>
      </section>

      <section class="partnership-videos" :aria-label="$t('Partnership results')">
        <figure v-for="video in videos" :key="video.id" class="partnership-video">
          <figcaption>
            <h4 aria-level="3">{{ video.partner }}</h4>
            <p>{{ $t(video.type) }}</p>
          </figcaption>
          <div class="video-frame">
            <iframe :title="`${video.partner} — ${$t(video.type)} — video`" :src="`https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${video.id}?compact=1`" loading="lazy" allowfullscreen></iframe>
          </div>
        </figure>
      </section>

      <ProjectNextPrevious
        thumbnail="/images/acm-partner-visibility/9d3325330553433f.jpg"
        class="column card-large biowhite acmilan2"
        to="/acm-partner-visibility"
        nextproject="Partner Visibility"
      :pill1="projectContent['acm-partner-visibility'].pill1" :pill2="projectContent['acm-partner-visibility'].pill2" :pill3="projectContent['acm-partner-visibility'].pill3" :bionext="projectContent['acm-partner-visibility'].bio" />



    </div>


    <PortfolioFooter/>
  </div>


</template>

<script>
import projectContent from '~/utils/project-content'
export default {
  data() {
    return {
      project: projectContent.acmilan,
      projectContent,
      videos: [
        { partner: 'Generali', type: 'Stadium Naming Rights Partner', id: '7521672389727019009' },
        { partner: 'Boggi', type: 'Formalwear Partner', id: '7506381198793826304' },
        { partner: 'Clivet', type: 'Milanello Naming Rights Partner', id: '7377281439555338240' },
        { partner: 'DHL', type: 'Logistics', id: '7487813113761726465' },
      ],
    }
  },
  name: 'ac-milan',


}


</script>


<style scoped lang="scss">
.acmilan ::v-deep .project-pills {
  white-space: nowrap;
}
@media (max-width: 575.98px) {
  .acmilan ::v-deep .pillsmob {
    font-size: 12px;
  }
}


.cover-mobile{
  width: 100%;
  height: auto !important;
  background-size: contain;
  background-position: center center;
  border-radius: var(--radius-medium, 20px);
  overflow: hidden;



  img{
    width: 100%;
  }
}

.custom-outline-btn {
  border: 2px solid var(--color-primary);
  color: var(--color-primary);
  background-color: transparent;
  transition: all 0.2s ease;
}

.custom-outline-btn:hover {
  border: 2px solid var(--color-primary);
  background-color: var(--color-primary);
  color: #fff;
}

.custom-outline-btn:active,
.custom-outline-btn:focus,
.custom-outline-btn:visited {
  background-color: transparent;
  color: var(--color-primary);
  box-shadow: none;
  outline: none;
}

.acmilan ::v-deep .subtitle{
  max-width: 85%;
  text-wrap: balance;
}

.ref-3{
  height: 630px;
}

.ref-video{
  height: 530px;
}

.overview {
  max-width: 820px;
}

.results-intro {
  margin-top: 1.5em;
}

.partnership-videos {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  margin-top: 40px;
}

.partnership-video {
  margin: 0;
}

.partnership-video figcaption {
  margin-bottom: 12px;
}

.partnership-video h4 {
  margin-bottom: 0;
  color: var(--color-primary);
  font-weight: 700;
}

.partnership-video figcaption p {
  margin: 0;
}

.video-frame {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius-medium, 20px);
  background: #000;

  iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }
}

@media (max-width: 767.98px) {
  .partnership-videos {
    gap: 30px;
  }
}

.quartapill {
  visibility: hidden;
}

@media (max-width: 768px) {

  .acmilan ::v-deep .subtitle   {
    max-width: 100%;
  }

  .ref-pc{
    height: 270px;
  }

  .ref-video{
    height: 270px;
  }

  .ref-3{
    height: 400px;
  }
}

</style>
