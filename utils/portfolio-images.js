import manifest from '~/generated/image-manifest.json'

// The blurred previews of every image (~280KB compressed) stay out of the main
// bundle: the server renders them into each page, and the browser fetches the
// full set as a separate file after the page has started.
const previews = {}
export const previewsReady = process.server
  ? Promise.resolve(Object.assign(previews, require('~/generated/image-previews.json')))
  : import(/* webpackChunkName: "image-previews" */ '~/generated/image-previews.json')
      .then((module) => Object.assign(previews, module.default || module))
      .catch(() => previews)

export function imageSource(src) {
  if (/^(https?:|data:|blob:)/.test(src || '')) return src
  return (src || '').replace(/^~\/?static\//, '/').replace(/\/{2,}/g, '/')
}
export function imageInfo(src) {
  return manifest[imageSource(src)]
}
export function imageVariant(src, width) {
  src = imageSource(src)
  const info = imageInfo(src)
  if (!info) return { url: src }
  const required = Math.min(width || info.width, info.width)
  return info.variants
    .filter((v) => v.width >= required)
    .sort((a, b) => a.bytes - b.bytes)[0]
}
export function imageCandidates(src) {
  const info = imageInfo(src)
  if (!info) return undefined
  const candidates = info.variants.filter(
    (v) => imageVariant(src, v.width).url === v.url
  )
  return candidates.map((v) => `${v.url} ${v.width}w`).join(', ')
}

export function imagePreview(src) {
  return previews[imageSource(src)]
}
