<template>

  <div class="project-intro">

    <h1 class="titoloprog"> {{ $t(title) }} </h1>
    <p class="subtitle"><RichText :text="subtitle" /></p>

    <div class="project-pills d-md-block d-none">
      <b-badge v-if="projectType" pill class="pills project-type-pill mx-0 mr-2 my-3 p-2 px-3">{{ $t(projectType) }}</b-badge>
      <b-badge pill class="pills mx-0 mr-2 p-2 px-3"> {{ $t(pill1, `${translationId}.pill1`) }}</b-badge>
      <b-badge pill class="pills mx-0 mr-2  p-2 px-3"> {{ $t(pill2, `${translationId}.pill2`) }}</b-badge>
      <b-badge v-if="pill3" pill class="pills mx-0 mr-2 my-3 p-2 px-3"> {{ $t(pill3, `${translationId}.pill3`) }}</b-badge>
    </div>

    <div class="project-pills d-block d-md-none">
      <b-badge v-if="projectType" pill class="pillsmob project-type-pill mx-0 mr-1 my-2 p-1 px-2">{{ $t(projectType) }}</b-badge>
      <b-badge pill class="pillsmob mx-0 mr-1 my-2  p-1 px-2"> {{ $t(pill1, `${translationId}.pill1`) }}</b-badge>
      <b-badge pill class="pillsmob mx-0 mr-1 my-2  p-1 px-2"> {{ $t(pill2, `${translationId}.pill2`) }}</b-badge>
      <b-badge v-if="pill3" pill class="pillsmob mx-0 mr-1 my-2  p-1 px-2"> {{ $t(pill3, `${translationId}.pill3`) }}</b-badge>
    </div>

  </div>
</template>

<script>
export default {
  computed: {
    translationId() { return this.$route.path.replace(/^\/|\/$/g, '') },
  },
  name: 'Project-Intro',
  props: ['pill1', 'pill2', 'pill3', 'pill4', 'title', 'subtitle', 'projectType']


}
</script>

<style>
.project-pills {
  white-space: nowrap;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
}


#main-content .project-intro .project-pills {
  white-space: normal;
  overflow: visible;
}

.project-intro .project-pills .project-type-pill {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid currentColor;
}

.titoloprog {
  font-size: 64px;
}

.subtitle {
  line-height: 120%;
}

/* Use the full content width before wrapping, consistently across projects. */
#main-content .project-intro > .subtitle {
  width: 100%;
  max-width: 100%;
  text-wrap: balance;
}

.pillsmob {
  border-radius: var(--radius-medium, 20px);
  background-color: var(--color-primary);
  border: none;
  font-family: 'Bricolage Grotesque';
  font-weight: 400;
  font-size: 14px;
  color:white}

@media (max-width: 767.98px) {
  .pillsmob { font-size: 13px; }

  .subtitle {
    max-width: 100vw;
    line-height: 120%;
  }

  .titoloprog{
    width: 90%;
    font-size: clamp(28px, 7.5vw, 40px);
    line-height: 1.05;
    overflow-wrap: anywhere;
    padding-top: 5px;
  }
}



/* Keep the previous desktop h3 typography after correcting semantics. */
.project-intro > .subtitle { font-size: 24px; font-weight: 400; }
@media (max-width: 991.98px) {
  .project-intro .project-pills { white-space: normal; overflow: visible; }
  .project-intro .badge { max-width: 100%; white-space: normal; line-height: 1.25; }
}

</style>

