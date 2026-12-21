<template>

  <div>

<div class="container mt-4 index">

  <IndexHeader class="homepage-header"></IndexHeader>

  <div class="homepage-intro">

    <h1 v-if="$locale.state.language === 'en'" class="titleindex english-intro">
      <span><span class="intro-row">Hey! I'm Giovanni,</span> <span class="intro-row">a <strong class="name gradient">Visual Designer</strong></span></span><br class="d-none d-md-inline">
      <span><span class="intro-row">working in the Sports</span> <span class="intro-row">Industry, focusing on</span> <span class="intro-row">Brand<br class="d-none d-md-inline"> Communication</span> <span class="intro-row">and Commercial</span> <span class="intro-row">Partnerships.</span></span>
    </h1>
    <h1 v-else class="titleindex italian-intro">
      <span class="d-lg-none">Ciao! Sono Giovanni, <span class="name gradient">Visual</span> <br><span class="intro-link-word"><span class="name gradient">Designer</span> nel Mondo dello Sport.</span></span>
      <span class="intro-line d-none d-lg-block">Ciao! Sono Giovanni, <span class="name gradient">Visual Designer</span> nel Mondo</span>
      <span class="intro-line"><span class="d-none d-lg-inline">dello Sport. </span><br class="d-lg-none">Collaboro con <span class="intro-link-word"><a class="hover-a-underline-animation" href="https://www.acmilan.com/">AC Milan</a>,</span> lavorando a progetti</span>
      <span class="intro-line">di <strong>Comunicazione Visiva</strong> e <strong>Partnership Commerciali</strong>.</span>
    </h1>

    <ExpertiseLinks />

  </div>

<PortfolioGrid class="mb-5"/>

</div>

  <PortfolioFooter/>

</div>


</template>

<script>
export default {
  name: 'IndexPage',
}
</script>

<style >
.index .homepage-intro strong { font-weight: 600; }
.index .homepage-intro .name { font-weight: 800; }
.index .italian-intro { text-wrap: balance; }
.intro-link-word { white-space: nowrap; }
.titleindex { font-family: 'Bricolage Grotesque'; font-size: 32px; font-weight: 400; color: inherit; }

.name{
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 34px;
  font-weight: 800;
}

.titleindex{
  width: 85%;
  line-height: 140%
}


.index .homepage-header {
  margin-bottom: 0 !important;
}

.index .homepage-intro {
  padding-block: 48px;
}

.index .homepage-intro .titleindex {
  margin-top: 0;
  margin-bottom: 0;
}

.index .titleindex {
  text-align: center;
  margin-left: auto;
  margin-right: auto;
}

.index {
  --color-primary: #FF4466;
}

.hover-a-underline-animation {
  display: inline-block;
  position: relative;
  color: black;
}

.hover-a-underline-animation:after {
  content: '';
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 2.5px;
  bottom: 5px;
  left: 0;
  background-color: black;
  transform-origin: bottom right;
  transition: transform 0.25s ease-out;
}

.hover-a-underline-animation:hover:after {
  transform: scaleX(1);
  transform-origin: bottom left;
}

a:hover {
  text-decoration: none;
  color: black;
}


@media (min-width: 992px) {
  .index .homepage-intro {
    padding-block: 96px;
  }

  .index .titleindex {
    width: 100%;
    font-size: clamp(20px, 2.25vw, 32px);
  }

  .index .intro-line {
    display: block;
    white-space: nowrap;
  }

}

@media (min-width: 768px) and (max-width: 991.98px) {
  .index .titleindex {
    width: 90%;
    font-size: 24px;
  }

  .index .name {
    font-size: 30px;
  }
}

/* Scale introductory copy smoothly through tablet and desktop widths. */
@media (min-width: 768px) {
  .index .titleindex {
    font-size: clamp(20px, 2.25vw, 32px);
    text-wrap: balance;
  }

  .index .titleindex .name {
    font-size: 1.0625em;
  }
}

@media (max-width: 767.98px) {
  .index .homepage-intro {
    padding-block: 48px;
  }

  .index .name {
    font-size: 21px;
  }

  .index .titleindex {
    text-align: left;
    margin-left: 0;
    margin-right: auto;
    width: 90%;
    font-size: 19px;
    line-height: 1.3;
  }
}



/* Phones: large statement type with generous air above and below; the copy
   wraps naturally in both languages so no line can leave the viewport. */
@media (max-width: 767.98px) {
  .portfolio-shell main .index .homepage-intro { padding-block: 64px 112px; }
  .portfolio-shell main .index .homepage-intro .titleindex {
    width: 100%;
    font-size: clamp(30px, 9.2vw, 42px);
    line-height: 1.16;
    letter-spacing: -0.02em;
    text-wrap: balance;
    overflow-wrap: break-word;
  }
  .portfolio-shell main .index .homepage-intro .titleindex .name { font-size: 1em; }
  .index .titleindex br { display: none; }
  .index .english-intro .intro-row { display: inline; white-space: normal; }
  .index .italian-intro > span > .intro-link-word { white-space: normal; }
}

@media (min-width: 992px) {
  .index .titleindex { font-size: clamp(28px, 2.6vw, 36px); line-height: 1.4; text-wrap: balance; }
  .index .intro-line { display: inline; white-space: normal; }
  .index .italian-intro .intro-line.d-lg-block { display: inline !important; }
  .index .homepage-intro { padding-bottom: 51px; }
}
</style>
