<template>
  <transition name="cv-viewer">
    <div v-if="open" class="cv-viewer" @click.self="close" @keydown="trapFocus">
      <div ref="panel" class="cv-panel" role="dialog" aria-modal="true" :aria-label="$t('Resume preview')">
        <div class="cv-toolbar">
          <!-- "My Resume" already means "Scarica il mio CV" on the Italian tiles, so the title has its own Italian. -->
          <p class="cv-title">{{ $locale.state.language === 'it' ? 'Il mio CV' : 'My Resume' }}</p>
          <div class="cv-actions">
            <a class="cv-download" :href="pdf" download="Giovanni-Clericetti-CV.pdf">
              <span>{{ $t('Download') }}</span>
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </a>
            <button ref="closeButton" type="button" class="cv-close" :aria-label="$t('Close')" @click="close">
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </button>
          </div>
        </div>
        <div class="cv-pages">
          <img
            v-for="(page, index) in pages"
            :key="page.src"
            :src="pageSource(page.src)"
            :srcset="pageCandidates(page.src)"
            sizes="(min-width: 900px) 850px, 100vw"
            :width="page.width"
            :height="page.height"
            :alt="$t('Resume page') + ' ' + (index + 1)"
            :loading="index ? 'lazy' : 'eager'"
            class="cv-page"
          >
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import pages from '~/static/documents/cv/pages.json'
import { imageCandidates, imageVariant } from '~/utils/portfolio-images'

const PDF = '/documents/giovanniclericetti.pdf'

export default {
  name: 'CvViewer',
  data() {
    return { open: false, pages, pdf: PDF }
  },
  watch: {
    '$route.path'() { if (this.open) this.close() },
  },
  mounted() {
    // Every "My Resume" link points at the PDF: preview it here first.
    this.onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href]')
      if (!link || link.closest('.cv-viewer') || link.getAttribute('href') !== PDF) return
      event.preventDefault()
      this.show(link)
    }
    this.onKey = (event) => { if (this.open && event.key === 'Escape') this.close() }
    document.addEventListener('click', this.onClick, true)
    document.addEventListener('keydown', this.onKey)
  },
  beforeDestroy() {
    document.removeEventListener('click', this.onClick, true)
    document.removeEventListener('keydown', this.onKey)
    document.documentElement.classList.remove('cv-viewer-open')
  },
  methods: {
    // WebP versions from the image optimizer, sized to the panel.
    pageSource(src) { return imageVariant(src, 1280).url },
    pageCandidates(src) { return imageCandidates(src) },
    show(trigger) {
      this.trigger = trigger
      this.open = true
      document.documentElement.classList.add('cv-viewer-open')
      this.$nextTick(() => this.$refs.closeButton && this.$refs.closeButton.focus({ preventScroll: true }))
    },
    close() {
      this.open = false
      document.documentElement.classList.remove('cv-viewer-open')
      if (this.trigger) this.trigger.focus({ preventScroll: true })
    },
    trapFocus(event) {
      if (event.key !== 'Tab' || !this.$refs.panel) return
      const items = this.$refs.panel.querySelectorAll('a[href], button')
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    },
  },
}
</script>

<style>
.cv-viewer-open,
.cv-viewer-open body {
  overflow: hidden;
}
</style>

<style scoped>
.cv-viewer {
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(32, 24, 28, 0.5);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.cv-panel {
  display: flex;
  flex-direction: column;
  width: min(880px, 100%);
  max-height: 100%;
  overflow: hidden;
  border-radius: 28px;
  background: var(--page-background, #f6f2f2);
  box-shadow: 0 24px 64px rgba(32, 21, 28, 0.28);
}

.cv-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 16px 16px 28px;
}

.cv-title {
  margin: 0;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 18px;
  font-weight: 700;
  color: #29272b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cv-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.cv-download,
.cv-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  border: 0;
  border-radius: 999px;
  font-weight: 700;
  font-size: 16px;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.2s ease, filter 0.2s ease;
}

.cv-download {
  padding: 0 20px;
  color: #fff;
  background: linear-gradient(114deg, #FFC793 -8.26%, #FF7B93 106.3%);
}

.cv-close {
  width: 44px;
  color: #29272b;
  background: #fff;
}

.cv-download:hover,
.cv-close:hover {
  color: inherit;
  filter: brightness(0.97);
  transform: translateY(-1px);
}
.cv-download:hover { color: #fff; }

.cv-download:focus-visible,
.cv-close:focus-visible {
  outline: 2px solid #29272b;
  outline-offset: 2px;
}

.cv-pages {
  display: grid;
  gap: 16px;
  padding: 0 16px 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

.cv-page {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 20px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(50, 21, 28, 0.08);
}

/* Fade in while the panel rises from below, like the rest of the site. */
.cv-viewer-enter-active,
.cv-viewer-leave-active {
  transition: opacity 0.35s ease;
}
.cv-viewer-enter-active .cv-panel,
.cv-viewer-leave-active .cv-panel {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.cv-viewer-enter,
.cv-viewer-leave-to {
  opacity: 0;
}
.cv-viewer-enter .cv-panel,
.cv-viewer-leave-to .cv-panel {
  transform: translateY(32px);
}

@media (max-width: 767.98px) {
  .cv-viewer {
    padding: 12px;
    padding-top: max(12px, env(safe-area-inset-top));
    padding-bottom: max(12px, env(safe-area-inset-bottom));
  }
  .cv-panel {
    height: 100%;
    border-radius: 23px;
  }
  .cv-toolbar {
    padding: 10px 10px 10px 18px;
  }
  .cv-title {
    font-size: 16px;
  }
  .cv-download {
    padding: 0 16px;
  }
  .cv-pages {
    gap: 10px;
    padding: 0 10px 10px;
  }
  .cv-page {
    border-radius: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cv-viewer-enter-active,
  .cv-viewer-leave-active,
  .cv-viewer-enter-active .cv-panel,
  .cv-viewer-leave-active .cv-panel {
    transition: none;
  }
}
</style>
