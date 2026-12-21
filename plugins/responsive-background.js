import Vue from 'vue'
import {
  imageInfo,
  imageSource,
  imageVariant,
  imagePreview,
  previewsReady,
} from '~/utils/portfolio-images'

const entries = new Map()
let intersection
let resize
let frame

function update(el) {
  const entry = entries.get(el)
  if (!entry || !entry.visible) return
  const { width, height } = el.getBoundingClientRect()
  if (!width || !height) return
  const options =
    typeof entry.value === 'string' ? { src: entry.value } : entry.value
  // Preserve the homepage's original tablet/phone art direction.
  const src = imageSource(
    options.mobile && window.innerWidth < 768 ? options.mobile : options.src
  )
  const info = imageInfo(src)
  const travel =
    el.hasAttribute('data-parallax-image') &&
    el.dataset.parallaxMode !== 'frame' &&
    window.innerWidth >= 992 &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? Number(el.dataset.parallaxTravel || 64)
      : 0
  // Supersample desktop artwork so small lettering and cover details stay crisp.
  const pixelRatio = Math.max(
    window.devicePixelRatio || 1,
    window.innerWidth >= 992 ? 2 : 1
  )
  const required = info
    ? Math.max(width, ((height + travel) * info.width) / info.height) *
      pixelRatio
    : width * pixelRatio
  const url = imageVariant(
    src,
    options.fullResolution && window.innerWidth >= 992
      ? undefined
      : required * 1.06
  ).url
  if (entry.url === url) return
  entry.url = url
  if (!entry.loaded) el.classList.add('media-loading')
  el.classList.remove('media-error')
  const image = new Image()
  image.fetchPriority =
    el.getBoundingClientRect().top < window.innerHeight ? 'high' : 'auto'
  image.onload = () => {
    if (!entries.has(el) || entry.url !== url) return
    entry.loaded = true
    el.classList.remove('media-loading', 'media-error')
    el.style.backgroundImage = `url("${image.src}")`
    // Only the resource changes; the existing directive still owns motion/cropping.
    el.dispatchEvent(new Event('portfolio:image-ready'))
  }
  image.onerror = () => {
    if (!entries.has(el) || entry.url !== url) return
    if (image.src !== new URL(src, window.location.href).href) {
      image.src = src
      return
    }
    el.classList.remove('media-loading')
    if (!entry.loaded) el.classList.add('media-error')
  }
  image.src = url
}
function schedule() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = null
    entries.forEach((_, el) => update(el))
  })
}
Vue.directive('responsive-background', {
  inserted(el, binding) {
    if (!entries.size) {
      intersection =
        'IntersectionObserver' in window
          ? new IntersectionObserver(
              (records) => {
                records.forEach((record) => {
                  if (record.isIntersecting) {
                    entries.get(record.target).visible = true
                    update(record.target)
                    intersection.unobserve(record.target)
                  }
                })
              },
              { rootMargin: '350px' }
            )
          : null
      resize = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null
      window.addEventListener('resize', schedule, { passive: true })
    }
    const options =
      typeof binding.value === 'string' ? { src: binding.value } : binding.value
    const preview = imagePreview(
      options.mobile && window.innerWidth < 768 ? options.mobile : options.src
    )
    const showPreview = (url) => {
      el.style.backgroundImage = `url("${url}")`
      el.style.backgroundSize = 'cover'
      el.style.backgroundPosition = 'center'
    }
    if (preview) showPreview(preview)
    else
      // On the first page the previews may still be on their way.
      previewsReady.then(() => {
        const entry = entries.get(el)
        const late = imagePreview(
          options.mobile && window.innerWidth < 768 ? options.mobile : options.src
        )
        if (entry && !entry.loaded && late) showPreview(late)
      })
    const info = imageInfo(options.src)
    if (info)
      el.style.setProperty('--media-ratio', `${info.width} / ${info.height}`)
    entries.set(el, { value: binding.value, visible: !intersection })
    if (intersection) intersection.observe(el)
    if (resize) resize.observe(el)
    update(el)
  },
  update(el, binding) {
    const entry = entries.get(el)
    if (entry) {
      entry.value = binding.value
      update(el)
    }
  },
  unbind(el) {
    if (intersection) intersection.unobserve(el)
    if (resize) resize.unobserve(el)
    entries.delete(el)
    if (!entries.size) {
      if (intersection) intersection.disconnect()
      if (resize) resize.disconnect()
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
      frame = null
    }
  },
})
