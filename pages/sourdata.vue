<template>

  <div class="project-page sourdata">

    <div class="container mt-4">

      <ProjectHeader/>


      <Project-Intro
        title="SourData"
        :subtitle="project.bio" :project-type="project.projectType"
        pill4="Speculative"





      :pill1="project.pill1" :pill2="project.pill2" :pill3="project.pill3" />

      <div cols="12" md="12" class=" mt-md-0 py-md-3 py-md-2 d-none d-md-block ">

        <div role="img" :aria-label="$t(&quot;SourData brand identity and speculative data collection devices&quot;)" v-responsive-background="'/images/covers/hero/sourdata.jpg'" data-image-src="/images/covers/hero/sourdata.jpg" class="cover-parallax"
             data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 2240 / 900"></div>
      </div>


      <div cols="12" class="pt-0 my-4 cover-mobile d-block d-md-none" >

        <PortfolioImage :alt="$t(&quot;SourData brand identity and speculative data collection devices&quot;)" class=""
     src="/images/covers/sm/sourdata_sm.jpg"
 loading="eager" fetchpriority="high" style="height: auto;" />

      </div>

      <ProjectDescription
        overview-title="Introduction"
        role-title="My contribution"
        :description="project.overview"
        team="E. Ceriani, G. Fulghieri, F. Nozza, M. Zagaria"
        :role="project.contribution"
        delivery="Final Synthesis Bachelor Lab, 2021-2022"
        class="my-md-3"
      >
        <template #role-copy>
          <ProjectCopy :text="project.contribution" :emphasis="project.contributionEmphasis" />
        </template>
        <template #overview-copy>
          <ProjectCopy :text="project.overview" :emphasis="project.emphasis" />
        </template>


        <template #link>
          <div class="mt-md-4 pt-1 mt-4">
            <a href="https://itback.altervista.org/" target="_blank">
              <ProjectLink textlink="Explore the Project"></ProjectLink>
            </a>
          </div>
        </template>

      </ProjectDescription>

      <div>

      </div>

      <b-row class="mt-4">

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;SourData devices displayed in presentation packaging&quot;)" v-responsive-background="'/images/sourdata/sourdata_2.jpg'" data-image-src="/images/sourdata/sourdata_2.jpg" class="img-parallax imgproject h600"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 2240 / 1300"></div></div>
        </b-col>

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">

          <div style="padding:56.25% 0 0 0;position:relative;" class="projectbox">
            <iframe :title="$t(project.bio + ' — video')" loading="lazy" src="https://player.vimeo.com/video/728646170?h=c26dc4bb98&title=0&byline=0&portrait=0"
                    style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>

        </b-col>

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;Blue campaign posters introducing SourData products&quot;)" v-responsive-background="'/images/sourdata/sourdata_4.png'" data-image-src="/images/sourdata/sourdata_4.png" class="img-parallax imgproject h400"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 2240 / 888"></div></div>
        </b-col>

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">

          <ProjectDescription2
            :title="$t(project.sections[0].title, 'sourdata.sections.0.title')"
            :description="project.sections[0].description" :emphasis="project.sections[0].emphasis"
          /> </b-col>

        <b-col cols="12" md="4" class="d-none d-md-block py-md-3 py-2 px-3">
        <div class="imgbox">
          <div role="img" :aria-label="$t(&quot;Pink SourData wordmark on a typographic grid&quot;)" v-responsive-background="'/images/sourdata/sourdata_5.png'" data-image-src="/images/sourdata/sourdata_5.png" class="img-parallax imgproject h500"
               data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 682 / 1042"></div></div>
        </b-col>


        <b-col cols="12" md="8" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;Product descriptions and illustrations for the SourData collection&quot;)" v-responsive-background="'/images/sourdata/sourdata_6.png'" data-image-src="/images/sourdata/sourdata_6.png" class="img-parallax imgproject h500"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 1520 / 1100"></div></div>
        </b-col>

        <b-col cols="12" md="12" class="d-none d-md-block py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;Diagram showing the SourData collection and exchange process&quot;)" v-responsive-background="'/images/sourdata/sourdata_9.png'" data-image-src="/images/sourdata/sourdata_9.png" class="img-parallax imgproject h400"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 2240 / 900"></div></div>
        </b-col>

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">
          <ProjectDescription2
            :title="$t(project.sections[1].title, 'sourdata.sections.1.title')"
            :description="project.sections[1].description" :emphasis="project.sections[1].emphasis"
          /> </b-col>

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;Pink SourData packaging and collection devices beside fruit&quot;)" v-responsive-background="'/images/sourdata/sourdata_3.png'" data-image-src="/images/sourdata/sourdata_3.png" class="img-parallax imgproject h500"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 2240 / 1100"></div></div>
        </b-col>

        <b-col cols="12" md="6" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;SourData devices displayed beside a rose&quot;)" v-responsive-background="'/images/sourdata/sourdata_11.png'" data-image-src="/images/sourdata/sourdata_11.png" class="img-parallax imgproject h500"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 1090 / 1100"></div></div>
        </b-col>

        <b-col cols="12" md="6" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;SourData collection devices and printed instructions&quot;)" v-responsive-background="'/images/sourdata/sourdata_10.png'" data-image-src="/images/sourdata/sourdata_10.png" class="img-parallax imgproject h500"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 1090 / 1100"></div></div>
        </b-col>

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">

          <div style="padding:56.25% 0 0 0;position:relative;" class="projectbox">

            <iframe :title="$t(project.bio + ' — video')" loading="lazy" src="https://player.vimeo.com/video/753126993?h=81c5baeaa7&title=0&byline=0&portrait=0"
                    style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>

        </b-col>



        <b-col cols="12" md="4" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;Hand inserting a pink data token into the collection hub&quot;)" v-responsive-background="'/images/sourdata/sourdata_7.png'" data-image-src="/images/sourdata/sourdata_7.png" class="img-parallax imgproject h500"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 872 / 1344"></div></div>
        </b-col>

        <b-col cols="12" md="8" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;SourData personal-data dashboard with charts&quot;)" v-responsive-background="'/images/sourdata/sourdata_8.png'" data-image-src="/images/sourdata/sourdata_8.png" class="img-parallax imgproject h500"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 1292 / 1000"></div></div>
        </b-col>

        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">
          <div class="imgbox">
            <div role="img" :aria-label="$t(&quot;Overview of pink and blue SourData website screens&quot;)" v-responsive-background="'/images/sourdata/sourdata_12.png'" data-image-src="/images/sourdata/sourdata_12.png" class="img-parallax imgproject h600"
                 data-parallax-mode="frame" data-parallax-image v-parallax style="--media-ratio: 2240 / 1400"></div></div>
        </b-col>


        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">
          <ProjectDescription2
            :title="$t(project.sections[2].title, 'sourdata.sections.2.title')"
            :description="project.sections[2].description" :emphasis="project.sections[2].emphasis"
          /> </b-col>


        <b-col cols="12" md="12" class=" py-md-3 py-2 px-3">

          <div style="padding:56.25% 0 0 0;position:relative;" class="projectbox">
            <iframe :title="$t(project.bio + ' — video')" loading="lazy" src="https://player.vimeo.com/video/728645150?h=1e9d32eb71&title=0&byline=0&portrait=0"
                    style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>

        </b-col>

      </b-row>

      <ProjectNextPrevious
        thumbnail="/images/covers/cards/milan-card-v2.jpg"
        class="column card-large biowhite acmilan"
        to="/acmilan"
        nextproject="ACM Commercial Decks"
      :pill1="projectContent.acmilan.pill1" :pill2="projectContent.acmilan.pill2" :pill3="projectContent.acmilan.pill3" :bionext="projectContent.acmilan.bio" />


    </div>


    <PortfolioFooter/>
  </div>


</template>

<script>
import projectContent from '~/utils/project-content'
export default {
  data() { return { project: projectContent.sourdata, projectContent } },
  name: 'sour-data',

};


</script>


<style lang="scss">


.sourdata .subtitle {
  max-width: 90%;
}

.cover-mobile{
  width: 100%;
  height: 300px;
  background-size: contain;
  background-position: center;
  border-radius: var(--radius-medium, 20px);
  overflow: hidden;

  img{
    width: 100%;
  }
}

.sourdata .subtitle {
  max-width: 90%;
  line-height: 120%;
}

</style>
