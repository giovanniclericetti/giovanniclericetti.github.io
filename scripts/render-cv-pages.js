// Renders each page of the CV PDF to a JPEG for the on-page resume viewer.
// macOS only (PDFKit through JavaScript for Automation). Run from the project
// root after replacing static/documents/giovanniclericetti.pdf:
//   osascript -l JavaScript scripts/render-cv-pages.js
ObjC.import('AppKit')
ObjC.import('PDFKit')

function run() {
  const fm = $.NSFileManager.defaultManager
  const cwd = ObjC.unwrap(fm.currentDirectoryPath)
  const input = $.NSURL.fileURLWithPath(cwd + '/static/documents/giovanniclericetti.pdf')
  const outDir = cwd + '/static/documents/cv'
  const targetWidth = 1600

  const doc = $.PDFDocument.alloc.initWithURL(input)
  if (doc.isNil()) throw new Error('Cannot open the CV PDF')
  fm.removeItemAtPathError(outDir, null)
  fm.createDirectoryAtPathWithIntermediateDirectoriesAttributesError(outDir, true, $(), null)

  const pages = []
  for (let i = 0; i < doc.pageCount; i++) {
    const page = doc.pageAtIndex(i)
    const box = page.boundsForBox($.kPDFDisplayBoxMediaBox)
    const scale = targetWidth / box.size.width
    const width = targetWidth
    const height = Math.round(box.size.height * scale)
    const rep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
      null, width, height, 8, 4, true, false, $.NSDeviceRGBColorSpace, 0, 0)
    const ctx = $.NSGraphicsContext.graphicsContextWithBitmapImageRep(rep)
    $.NSGraphicsContext.saveGraphicsState
    $.NSGraphicsContext.setCurrentContext(ctx)
    ctx.imageInterpolation = $.NSImageInterpolationHigh
    $.NSColor.whiteColor.setFill
    $.NSRectFill($.NSMakeRect(0, 0, width, height))
    const transform = $.NSAffineTransform.transform
    transform.scaleBy(scale)
    transform.concat
    page.drawWithBoxToContext($.kPDFDisplayBoxMediaBox, ctx.CGContext)
    $.NSGraphicsContext.restoreGraphicsState
    const props = $.NSDictionary.dictionaryWithObjectForKey($(0.82), $.NSImageCompressionFactor)
    const data = rep.representationUsingTypeProperties($.NSBitmapImageFileTypeJPEG, props)
    const file = `${outDir}/page-${i + 1}.jpg`
    data.writeToFileAtomically(file, true)
    pages.push({ src: `/documents/cv/page-${i + 1}.jpg`, width, height })
  }
  $(JSON.stringify(pages, null, 2) + '\n').writeToFileAtomicallyEncodingError(outDir + '/pages.json', true, $.NSUTF8StringEncoding, null)
  return pages.map((p) => `${p.src} ${p.width}x${p.height}`).join('\n')
}
