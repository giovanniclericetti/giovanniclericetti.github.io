<template>
  <div class="portfolio-sections">
    <section id="milan-projects" class="milan-section" aria-labelledby="milan-heading">
      <header class="section-heading">
        <h2 id="milan-heading">{{ italian ? 'Progetti selezionati AC Milan' : 'AC Milan Selected Projects' }}</h2>
        <p>{{ italian
          ? 'Lavorare per un club come AC Milan mi ha portato a esplorare diverse aree del design sportivo, dal branding per i partner alle presentazioni commerciali, agli eventi e al matchday. Ecco una selezione dei miei lavori.'
          : "Working for a club like AC Milan has taken me across many areas of sports design, from partner branding and commercial decks to events and matchday. Here's a selection of the work I've done." }}</p>
      </header>
      <div class="milan-grid">
        <div v-for="(key, index) in ['milan', 'milan2', 'milan3']" :key="key">
          <PortfolioCard v-bind="projects[key]" :class="[projects[key].class, ['acmilan', 'acmilan2', 'acmilan3'][index]]" class="d-none d-lg-block" />
          <PortfolioCard v-bind="projects[key]" :class="[projects[key].class, ['acmilan', 'acmilan2', 'acmilan3'][index]]" class="d-lg-none" mobile-layout />
        </div>
      </div>
    </section>

    <section id="university-projects" class="university-section" aria-labelledby="university-heading">
      <header class="section-heading">
        <h2 id="university-heading" class="gradient">{{ italian ? 'Progetti universitari e personali' : 'University and Passion Projects' }}</h2>
        <p>{{ italian
          ? 'All’università ho allenato lo sguardo alla struttura, alla composizione e al dettaglio grafico, attraverso progetti per i corsi del Politecnico di Milano e altri nati per pura passione. Eccone alcuni.'
          : 'At university I trained my eye for structure, composition and graphic detail, through projects for Politecnico di Milano courses and others born out of pure passion. Here are a few.' }}</p>
      </header>
      <div class="university-grid">
        <div v-for="(column, index) in universityColumns" :key="index" class="university-column">
          <UniversityCard v-for="key in column" :key="key" :project="projects[key]" :class="key" />
          <button v-if="index === 1" type="button" class="random-card" @click="openRandomProject">
            <span class="random-cover"><img src="/images/covers/university/random.png" alt="" width="584" height="640" loading="lazy"></span>
            <span class="random-copy">
              <span class="random-title gradient">{{ italian ? 'Un progetto a caso…' : 'Random Project…' }}</span>
              <span class="random-description">{{ italian ? 'Feeling curious? Fai scegliere il dado per te.' : 'Feeling curious? Let the dice choose for you.' }}</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
<script>
import projectContent from '~/utils/project-content'
export default {
  name: "PortfolioGrid",
  data() {
    return {
      projects: {

        milan3: {
          bio: projectContent.acmilan3.bio,
          pill1: projectContent.acmilan3.pill1,
          pill2: projectContent.acmilan3.pill2,
          pill3: projectContent.acmilan3.pill3,
          projectType: 'Work Experience',
          fullResolution: true,
          title: 'ACM Events & Matchday',
          projectname: 'ACM Events & Matchday',
          thumbnail: '/images/acm-partner-visibility/acm3.png',
          mobileThumbnail: '/images/mobile/events-card.webp',
          class: 'column card-extralarge biowhite',
          to: "acmilan3",
          workInProgress: false,
        },


        milan2: {
          bio: projectContent['acm-partner-visibility'].bio,
          pill1: projectContent['acm-partner-visibility'].pill1,
          pill2: projectContent['acm-partner-visibility'].pill2,
          pill3: projectContent['acm-partner-visibility'].pill3,
          projectType: 'Work Experience',
          fullResolution: true,
          title: 'ACM Partner Visibility',
          projectname: 'ACM Partner Visibility',
          thumbnail: '/images/acm-partner-visibility/acm2-card.png',
          mobileThumbnail: '/images/acm-partner-visibility/acm2_sm.png',
          class: 'column card-medium biowhite',
          to: "acm-partner-visibility",
          workInProgress: false,
        },


        avi: {
          bio: projectContent.audiovisualidentity.bio,
          pill1: projectContent.audiovisualidentity.pill1,
          pill2: projectContent.audiovisualidentity.pill2,
          pill3: projectContent.audiovisualidentity.pill3,
          projectType: 'Polimi Master Thesis',
          title: 'Audiovisual Identity',
          projectname: 'Audiovisual Identity',
          thumbnail: '/images/covers/university/audiovisual.png',
          mobileThumbnail: '/images/covers/university/audiovisual.png',
          category: ['coding', 'ux-ui', 'branding', 'graphic'],
          class: 'column card-small biowhite',
          to: "audiovisualidentity",
        },

        milan: {
          bio: projectContent.acmilan.bio,
          pill1: projectContent.acmilan.pill1,
          pill2: projectContent.acmilan.pill2,
          pill3: projectContent.acmilan.pill3,
          projectType: 'Work Experience',
          fullResolution: true,
          title: 'ACM Commercial Decks',
          projectname: 'ACM Commercial Decks',
          thumbnail: '/images/covers/cards/milan-card.jpg',
          mobileThumbnail: '/images/covers/cards/milan-card.jpg',
          category: ['confidential', 'visual', 'branding', 'graphic'],
          class: 'column card-medium biowhite',
          to: "acmilan",
        },

        disruptive: {
          bio: projectContent.disruptive.bio,
          pill1: projectContent.disruptive.pill1,
          pill2: projectContent.disruptive.pill2,
          pill3: projectContent.disruptive.pill3,
          projectType: 'Personal Project',
          title: 'Disruptive',
          thumbnail: '/images/covers/university/disruptive.png',
          projectname: 'Disruptive',
          mobileThumbnail: '/images/covers/university/disruptive.png',
          category: ['ux-ui', 'branding', 'graphic'],
          class: 'column card-medium biodark',
          to: "disruptive",
        },


        sourdata: {
          bio: projectContent.sourdata.bio,
          pill1: projectContent.sourdata.pill1,
          pill2: projectContent.sourdata.pill2,
          pill3: projectContent.sourdata.pill3,
          title: 'SourData',
          projectname: 'SourData',
          thumbnail: '/images/covers/university/sourdata.png',
          mobileThumbnail: '/images/covers/university/sourdata.png',
          category: ['coding', 'ux-ui', 'branding', 'graphic'],
          class: 'column card-extraextralarge biowhite',
          to: "sourdata",
        },

        previewpretest: {
          bio: projectContent.previewpretest.bio,
          pill1: projectContent.previewpretest.pill1,
          pill2: projectContent.previewpretest.pill2,
          pill3: projectContent.previewpretest.pill3,
          projectType: 'Personal Project',
          title: 'Preview Pretest',
          thumbnail: '/images/covers/university/preview.png',
          mobileThumbnail: '/images/covers/university/preview.png',
          projectname: 'Preview & Pretest',
          category: ['coding', 'ux-ui', 'branding', 'graphic'],
          class: 'column card-medium biowhite',
          to: "previewpretest",
        },

        referto: {
          bio: projectContent.referto.bio,
          pill1: projectContent.referto.pill1,
          pill2: projectContent.referto.pill2,
          pill3: projectContent.referto.pill3,
          title: 'Referto',
          thumbnail: '/images/covers/university/referto.png',
          mobileThumbnail: '/images/covers/university/referto.png',
          category: ['branding', 'graphic', 'ux-ui'],
          class: 'column card-large biodark md-biowhite',
          to: "referto",
          projectname: 'Referto Magazine',
        },

        carachioggia: {
          bio: projectContent.carachioggia.bio,
          pill1: projectContent.carachioggia.pill1,
          pill2: projectContent.carachioggia.pill2,
          pill3: projectContent.carachioggia.pill3,
          title: 'carachioggia',
          thumbnail: '/images/covers/cards/carachioggia-card.jpg',
          mobileThumbnail: '/images/covers/cards/carachioggia-card.jpg',
          category: ['coding'],
          class: 'column card-small biowhite',
          to: "carachioggia",
          projectname: 'Cara Chioggia ti scrivo'
        },


        bottleneck: {
          bio: projectContent.bottleneck.bio,
          pill1: projectContent.bottleneck.pill1,
          pill2: projectContent.bottleneck.pill2,
          pill3: projectContent.bottleneck.pill3,
          title: 'bottleneck',
          thumbnail: '/images/covers/university/bottleneck.png',
          mobileThumbnail: '/images/covers/university/bottleneck.png',
          category: ['branding', 'graphic'],
          class: 'column card-medium biowhite',
          to: "bottleneck",
          projectname: 'Bottleneck'
        },



      },
      currentCategory: false
    }
  },
  computed: {
    italian() { return this.$locale.state.language === 'it' },
    universityColumns() {
      return [['sourdata', 'bottleneck'], ['avi', 'previewpretest'], ['referto', 'disruptive']]
    },
  },
  watch: {
    italian() { this.$nextTick(this.scheduleCardTextFit) },
  },
  mounted() {
    this.fitObserver = new ResizeObserver(this.scheduleCardTextFit)
    this.fitObserver.observe(this.$el)
    window.addEventListener('resize', this.scheduleCardTextFit)
    document.fonts.ready.then(() => {
      if (!this._isDestroyed) this.scheduleCardTextFit()
    })
    this.scheduleCardTextFit()
  },
  beforeDestroy() {
    this.fitObserver.disconnect()
    window.removeEventListener('resize', this.scheduleCardTextFit)
    cancelAnimationFrame(this.fitFrame)
  },
  methods: {
    openRandomProject() {
      const keys = ['sourdata', 'avi', 'referto', 'bottleneck', 'previewpretest', 'disruptive', 'carachioggia']
      const key = keys[Math.floor(Math.random() * keys.length)]
      this.$router.push('/' + this.projects[key].to)
    },
    scheduleCardTextFit() {
      cancelAnimationFrame(this.fitFrame)
      this.fitFrame = requestAnimationFrame(this.fitCardText)
    },
    fitCardText() {
      const mobile = window.innerWidth < 992
      const italian = this.$locale.state.language === 'it'
      let titleSize = mobile ? 18 : 20
      // Keep tags readable; omit the designated tag only when the full row cannot fit.
      this.$el.style.setProperty('--card-pill-size', mobile ? '12px' : '14px')
      const textWidth = (element) => {
        const range = document.createRange()
        range.selectNodeContents(element)
        return range.getBoundingClientRect().width
      }
      this.$el.querySelectorAll('.titlemob').forEach((title) => {
        if (mobile || italian || !title.getClientRects().length) return
        const width = textWidth(title)
        const size = parseFloat(getComputedStyle(title).fontSize)
        if (width) titleSize = Math.min(titleSize, size * (title.clientWidth - 2) / width)
      })
      this.$el.querySelectorAll('.card-tags').forEach((row) => {
        if (!row.getClientRects().length) return
        const style = getComputedStyle(row)
        const available = row.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - 2
        const gap = parseFloat(style.columnGap) || 0
        const pills = Array.from(row.querySelectorAll('.pillshome'))
        pills.forEach((pill) => pill.classList.remove('is-overflow-hidden'))
        const required = pills.reduce((width, pill) => {
          const pillStyle = getComputedStyle(pill)
          return width + pill.getBoundingClientRect().width +
            (parseFloat(pillStyle.marginLeft) || 0) + (parseFloat(pillStyle.marginRight) || 0)
        }, gap * Math.max(0, pills.length - 1))
        if (required > available) {
          const removable = pills[Number(row.dataset.overflowRemove)]
          if (removable) removable.classList.add('is-overflow-hidden')
        }
      })
      for (const [property, size] of [['--card-title-size', titleSize]]) {
        const value = `${Math.max(1, Math.floor(size * 10) / 10)}px`
        if (this.$el.style.getPropertyValue(property) !== value) this.$el.style.setProperty(property, value)
      }
    },
  },

}


</script>


<style scoped lang="scss">
.section-heading {
  text-align: center;
  margin: 0 auto 48px;
  max-width: 760px;
}
.section-heading h2 {
  font-size: clamp(28px, 2.4vw, 32px);
  font-weight: 700;
  margin-bottom: 20px;
  margin-inline: auto;
}
#main-content .section-heading p { font-size: 16px; line-height: 1.4; margin: 0; text-wrap: balance; }
.milan-grid, .university-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px; }
.milan-grid { align-items: start; }
.university-section { margin-top: 80px; padding-bottom: 64px; }
.university-column { display: flex; flex-direction: column; gap: 26px; min-width: 0; }
.milan-section, .university-section { scroll-margin-top: 100px; }
.random-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #fff;
  border: 1px solid #dedede;
  border-radius: 30px;
  text-align: left;
  color: #222;
  cursor: pointer;
  width: 100%;
  flex-shrink: 0;
}
.random-cover { display: block; width: 25%; overflow: hidden; border-radius: 22px; }
.random-card img { display: block; width: 100%; height: auto; transition: transform 0.25s ease-out; }
.random-copy { flex: 1; min-width: 0; font-size: 15px; line-height: 1.4; }
.random-title { display: block; font-size: 22px; font-weight: 700; line-height: 1.2; margin-bottom: 5px; text-wrap: balance; }
.random-description { display: block; text-wrap: balance; }
.random-card:focus-visible { outline: 3px solid #ff4466; outline-offset: 4px; }
@media (hover: hover) and (pointer: fine) {
  .random-card:hover img { transform: scale(1.02); }
}
@media (prefers-reduced-motion: reduce) {
  .random-card img { transition: none; }
  .random-card:hover img { transform: none; }
}
.biowhite { --color-secondary: white; }
.biodark { --color-secondary: #222; }
@media (max-width: 991.98px) {
  .milan-grid { gap: 20px; }
  .university-grid { gap: 18px; }
  .university-column { gap: 18px; }
  .random-card { flex-direction: column; align-items: flex-start; }
  .random-cover { width: 64px; }
}
@media (min-width: 768px) and (max-width: 991.98px) {
  .random-copy { font-size: 14px; }
}
@media (max-width: 767.98px) {
  .section-heading { margin-bottom: 28px; }
  #main-content .section-heading p { font-size: 14px; }
  .milan-grid, .university-grid { grid-template-columns: 1fr; gap: 24px; }
  .university-column { display: contents; }
  .university-grid > .university-column > .sourdata { order: 0; }
  .university-grid > .university-column > .avi { order: 1; }
  .university-grid > .university-column > .referto { order: 2; }
  .university-grid > .university-column > .bottleneck { order: 3; }
  .university-grid > .university-column > .previewpretest { order: 4; }
  .university-grid > .university-column > .disruptive { order: 5; }
  .random-card { order: 6; flex-direction: row; align-items: center; }
  .random-cover { width: 76px; }
  .university-section { margin-top: 56px; padding-bottom: 24px; }
}
</style>
