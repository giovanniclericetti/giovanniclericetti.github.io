// Hand-drawn icons of the homepage: line data, wobble and click animations.
// Every frame is redrawn from the points, so the ink stays the same thickness
// while the shapes stretch, and the line "boils" like traditional animation.

// Centre lines traced from the hand-drawn originals: flat [x, y, x, y…] lists on a 540 × 540 sheet.
export const drawings = {
  visual: {
    top: { closed: false, points: [109, 96, 120, 95, 131, 95, 141, 94, 152, 93, 163, 93, 174, 93, 185, 93, 195, 92, 206, 93, 217, 93, 228, 94, 238, 95, 249, 95, 260, 95, 271, 96, 282, 98, 292, 99, 303, 99, 314, 99, 325, 97, 335, 97, 346, 97, 357, 98] },
    left: { closed: false, points: [73, 126, 73, 137, 72, 148, 72, 158, 70, 169, 69, 180, 67, 190, 67, 201, 66, 212, 67, 223, 67, 234, 67, 244, 67, 255, 67, 266, 68, 277, 68, 288, 68, 298, 68, 309, 69, 320] },
    right: { closed: false, points: [386, 128, 385, 139, 385, 149, 385, 160, 385, 171, 386, 182, 387, 192, 387, 203, 386, 214, 386, 225, 386, 235, 385, 246, 384, 257, 383, 267, 382, 278, 381, 289, 380, 300, 382, 310] },
    bottom: { closed: false, points: [99, 352, 110, 352, 121, 351, 132, 351, 144, 353, 155, 354, 166, 354, 177, 354, 188, 353, 199, 352, 210, 350, 221, 349, 233, 348, 244, 348, 255, 348, 266, 348, 277, 347, 288, 346, 299, 345, 311, 343, 322, 343, 333, 343, 344, 344] },
    tl: { closed: true, points: [58, 68, 68, 66, 79, 66, 90, 66, 100, 67, 108, 74, 109, 85, 109, 95, 107, 106, 105, 116, 97, 123, 87, 125, 76, 126, 66, 126, 55, 123, 47, 117, 45, 106, 46, 96, 47, 85, 50, 75] },
    tr: { closed: true, points: [365, 70, 375, 68, 386, 67, 397, 67, 407, 68, 416, 74, 419, 84, 419, 95, 418, 106, 417, 116, 410, 124, 399, 126, 389, 128, 378, 128, 367, 126, 359, 120, 356, 110, 355, 100, 356, 89, 358, 78] },
    bl: { closed: true, points: [49, 321, 60, 319, 71, 318, 82, 320, 93, 323, 98, 332, 99, 343, 99, 354, 97, 365, 92, 374, 82, 378, 71, 379, 60, 379, 49, 378, 41, 371, 38, 361, 38, 350, 38, 339, 41, 328] },
    br: { closed: true, points: [354, 310, 364, 308, 375, 307, 386, 307, 397, 309, 405, 316, 408, 326, 407, 337, 407, 348, 412, 358, 406, 366, 396, 371, 385, 373, 375, 371, 364, 370, 353, 368, 346, 361, 342, 350, 343, 340, 344, 329, 347, 318] },
    pointer: { closed: true, points: [383, 345, 394, 345, 404, 349, 414, 355, 423, 361, 433, 366, 442, 372, 451, 378, 461, 384, 470, 391, 476, 400, 467, 407, 457, 412, 458, 422, 464, 431, 471, 440, 476, 450, 473, 460, 464, 467, 453, 467, 445, 460, 438, 451, 430, 443, 422, 437, 413, 443, 405, 452, 396, 453, 391, 443, 389, 432, 387, 421, 385, 410, 383, 399, 382, 388, 380, 377, 378, 366, 379, 355] },
    ray1: { closed: false, points: [433, 275, 439, 266, 446, 258, 452, 250, 460, 242] },
    ray2: { closed: false, points: [453, 302, 462, 296, 473, 291, 483, 286, 493, 282] },
    ray3: { closed: false, points: [461, 334, 471, 335, 482, 335, 492, 336, 502, 337] },
  },
  tickets: {
    back: { closed: true, points: [92, 202, 89, 192, 87, 181, 85, 170, 86, 159, 93, 151, 103, 147, 113, 144, 124, 141, 135, 138, 145, 135, 156, 132, 166, 129, 177, 127, 188, 124, 198, 121, 209, 119, 220, 116, 231, 113, 241, 111, 252, 108, 262, 105, 273, 102, 284, 99, 294, 97, 305, 94, 316, 91, 326, 89, 337, 86, 348, 84, 358, 81, 369, 78, 380, 76, 391, 73, 401, 71, 412, 69, 423, 67, 434, 67, 441, 75, 446, 85, 451, 95, 457, 104, 462, 114, 465, 124, 457, 132, 450, 140, 445, 149, 442, 160, 444, 171, 448, 181, 455, 190, 465, 195, 475, 197, 486, 197, 494, 204, 497, 214, 500, 225, 503, 235, 506, 246, 509, 256, 508, 267, 498, 272, 488, 277, 478, 281, 468, 285, 457, 288, 447, 292, 438, 299, 428, 299, 417, 300, 406, 303, 395, 306, 385, 309, 374, 312, 364, 315, 353, 317, 342, 320, 332, 323, 323, 329, 312, 329, 301, 332, 290, 335, 280, 337, 269, 340, 259, 343, 248, 345, 237, 343, 228, 348, 219, 354, 208, 357, 200, 364, 190, 368, 179, 370, 169, 376, 159, 380, 149, 378, 141, 370, 131, 367, 120, 364, 116, 354, 114, 343, 112, 332, 110, 321, 108, 311, 106, 300, 104, 289, 101, 278, 99, 267, 97, 257, 95, 246, 93, 235, 91, 224, 93, 213] },
    backDash1: { closed: false, points: [372, 105, 375, 116, 379, 127] },
    backDash2: { closed: false, points: [386, 152, 388, 161, 391, 170] },
    backDash3: { closed: false, points: [396, 190, 398, 197, 400, 204] },
    backDash4: { closed: false, points: [405, 227, 408, 240, 411, 252] },
    body: { closed: false, points: [345, 234, 334, 232, 323, 231, 312, 229, 301, 227, 291, 226, 280, 225, 269, 223, 258, 222, 247, 220, 236, 219, 225, 218, 214, 217, 203, 215, 192, 214, 181, 213, 170, 212, 159, 211, 148, 210, 137, 209, 126, 208, 115, 207, 104, 206, 93, 204, 82, 204, 71, 205, 61, 207, 54, 215, 52, 226, 50, 237, 47, 248, 45, 258, 43, 269, 49, 278, 59, 283, 67, 290, 73, 299, 75, 310, 75, 321, 71, 331, 64, 340, 55, 346, 45, 350, 34, 353, 30, 363, 29, 373, 28, 384, 28, 395, 27, 406, 27, 417, 34, 426, 44, 429, 55, 431, 66, 433, 77, 434, 88, 435, 99, 437, 110, 438, 121, 439, 132, 440, 143, 441, 153, 443, 164, 444, 175, 446, 186, 448, 197, 449, 208, 451, 219, 452, 230, 453, 241, 455, 252, 456, 263, 458, 274, 459, 284, 461, 295, 462, 306, 465] },
    stub: { closed: false, points: [345, 234, 356, 235, 367, 236, 378, 238, 389, 240, 400, 241, 411, 243, 421, 246, 432, 248, 442, 254, 445, 264, 444, 275, 444, 286, 443, 297, 441, 308, 439, 319, 431, 326, 421, 327, 410, 332, 402, 339, 395, 348, 391, 358, 390, 369, 393, 380, 398, 389, 406, 397, 416, 402, 422, 410, 420, 421, 417, 432, 414, 443, 412, 454, 409, 464, 404, 474, 394, 477, 383, 475, 372, 474, 361, 472, 350, 471, 339, 469, 328, 468, 317, 466, 306, 465] },
    star: { closed: true, points: [202, 267, 209, 275, 213, 285, 217, 296, 224, 304, 235, 306, 245, 308, 256, 312, 259, 320, 252, 328, 242, 334, 233, 340, 228, 350, 230, 361, 231, 372, 231, 383, 225, 388, 215, 383, 206, 377, 197, 370, 187, 367, 177, 372, 167, 377, 157, 381, 147, 380, 147, 369, 150, 358, 154, 347, 154, 337, 147, 328, 139, 320, 134, 311, 140, 303, 151, 301, 162, 301, 173, 299, 180, 291, 186, 281, 192, 272] },
    dash1: { closed: false, points: [342, 263, 339, 273, 337, 284] },
    dash2: { closed: false, points: [332, 315, 330, 325, 328, 336] },
    dash3: { closed: false, points: [323, 367, 321, 377, 320, 388] },
    dash4: { closed: false, points: [315, 417, 313, 427, 311, 438] },
  },
  slides: {
    back: { closed: true, points: [126, 143, 125, 132, 126, 121, 128, 110, 133, 101, 141, 94, 152, 91, 163, 89, 174, 89, 185, 89, 195, 89, 206, 89, 217, 89, 228, 90, 239, 90, 250, 90, 261, 90, 272, 91, 283, 92, 294, 92, 305, 93, 316, 94, 327, 95, 338, 95, 349, 95, 360, 96, 371, 96, 382, 96, 393, 96, 404, 97, 415, 97, 425, 98, 436, 99, 447, 99, 458, 100, 469, 101, 480, 102, 490, 106, 499, 113, 502, 124, 504, 134, 505, 145, 505, 156, 504, 167, 503, 178, 502, 189, 501, 200, 500, 211, 499, 222, 499, 233, 498, 244, 497, 255, 496, 266, 495, 276, 494, 287, 493, 298, 492, 309, 492, 320, 491, 331, 490, 342, 489, 353, 488, 364, 485, 374, 477, 382, 466, 384, 455, 385, 444, 385, 433, 384, 422, 384, 411, 384, 400, 384, 389, 384, 378, 383, 368, 384, 357, 385, 346, 383, 335, 382, 324, 382, 313, 382, 302, 381, 291, 381, 280, 381, 269, 382, 259, 380, 248, 380, 237, 380, 226, 380, 215, 381, 205, 378, 194, 376, 183, 376, 172, 374, 162, 372, 151, 372, 141, 367, 134, 359, 130, 349, 128, 338, 127, 327, 126, 316, 125, 305, 126, 294, 129, 284, 126, 274, 124, 263, 125, 252, 125, 241, 125, 230, 125, 219, 125, 208, 125, 197, 125, 186, 126, 175, 127, 164, 128, 154] },
    front: { closed: true, points: [57, 157, 68, 155, 79, 154, 90, 153, 101, 153, 112, 152, 123, 150, 134, 151, 144, 152, 155, 152, 166, 151, 177, 151, 188, 151, 199, 151, 210, 151, 221, 150, 232, 150, 243, 150, 254, 150, 265, 150, 276, 149, 287, 149, 298, 149, 309, 148, 320, 148, 331, 148, 342, 148, 353, 148, 364, 148, 375, 149, 386, 149, 397, 150, 408, 151, 419, 152, 429, 156, 437, 163, 441, 173, 442, 184, 442, 195, 442, 206, 441, 217, 440, 228, 439, 239, 439, 250, 439, 261, 439, 272, 439, 283, 440, 294, 440, 305, 440, 316, 440, 327, 439, 338, 439, 349, 438, 360, 438, 371, 438, 382, 438, 393, 438, 404, 437, 414, 436, 425, 433, 436, 425, 443, 415, 448, 404, 450, 393, 450, 382, 450, 371, 449, 360, 449, 349, 449, 338, 449, 327, 449, 316, 449, 305, 450, 294, 450, 283, 450, 273, 449, 262, 449, 251, 449, 240, 449, 229, 450, 218, 451, 207, 451, 196, 450, 185, 450, 174, 449, 163, 449, 152, 450, 141, 450, 130, 451, 119, 451, 108, 451, 97, 451, 86, 450, 75, 450, 64, 450, 54, 448, 44, 442, 38, 433, 35, 422, 35, 411, 35, 400, 36, 390, 36, 379, 36, 368, 36, 357, 36, 346, 36, 335, 36, 324, 36, 313, 36, 302, 36, 291, 37, 280, 37, 269, 37, 258, 37, 247, 36, 236, 37, 225, 37, 214, 37, 203, 37, 192, 38, 181, 41, 171, 48, 162] },
    base: { closed: false, points: [88, 399, 99, 399, 110, 398, 121, 400, 132, 400, 143, 399, 155, 399, 166, 399, 177, 399, 188, 399, 199, 398, 210, 399, 221, 400, 232, 399, 243, 399, 255, 399, 266, 398, 277, 399, 288, 399, 299, 398, 310, 398, 321, 399, 332, 399, 344, 399, 355, 399, 366, 398, 377, 399, 388, 399] },
    bar1: { closed: false, points: [112, 399, 111, 388, 111, 377, 111, 365, 111, 354, 116, 345, 127, 343, 139, 343, 150, 342, 160, 344, 166, 354, 166, 365, 166, 377, 165, 388, 166, 399] },
    bar2: { closed: false, points: [207, 399, 207, 388, 206, 378, 206, 367, 206, 356, 206, 345, 206, 334, 206, 324, 207, 313, 214, 305, 224, 304, 235, 303, 246, 303, 256, 304, 263, 313, 263, 324, 263, 334, 263, 345, 263, 356, 263, 367, 263, 378, 263, 388, 263, 399] },
    bar3: { closed: false, points: [305, 399, 305, 388, 305, 377, 305, 366, 304, 355, 304, 345, 305, 334, 304, 323, 305, 312, 305, 301, 305, 290, 305, 279, 306, 268, 313, 261, 324, 260, 335, 260, 346, 260, 357, 260, 363, 268, 364, 279, 364, 290, 365, 301, 365, 312, 365, 323, 364, 334, 364, 345, 364, 355, 364, 366, 363, 377, 363, 388, 364, 399] },
    arrow: { closed: false, points: [122, 295, 130, 287, 139, 282, 148, 277, 159, 273, 169, 270, 180, 268, 191, 267, 201, 266, 212, 264, 223, 261, 233, 257, 243, 253, 253, 249, 262, 243, 272, 238, 281, 232, 290, 226, 299, 220, 308, 214, 316, 207, 325, 200, 333, 194, 342, 187] },
    head: { closed: false, points: [309, 187, 321, 188, 333, 188, 340, 193, 338, 205, 338, 217] },
  },
}

export const DURATION = 950

const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2)
const easeOut = t => 1 - (1 - t) ** 3
const spring = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2

// Keyframes as [time, value, easing towards this value].
const track = (t, ...frames) => {
  if (t <= frames[0][0]) return frames[0][1]
  for (let i = 1; i < frames.length; i++) {
    const [end, value, ease = easeInOut] = frames[i]
    const [start, from] = frames[i - 1]
    if (t < end) return from + (value - from) * ease((t - start) / (end - start))
  }
  return frames[frames.length - 1][1]
}

const turn = (cx, cy, degrees, scale = 1, dx = 0, dy = 0) => {
  const cos = Math.cos(degrees * Math.PI / 180) * scale
  const sin = Math.sin(degrees * Math.PI / 180) * scale
  return (x, y) => [
    cx + dx + (x - cx) * cos - (y - cy) * sin,
    cy + dy + (x - cx) * sin + (y - cy) * cos,
  ]
}

// Each pose maps a stroke name to { move, from, to }: `move` displaces the
// points, `from`/`to` keep only that part of the stroke.
const poses = {
  // The pointer grabs the corner, squeezes the frame and lets it spring back.
  visual(t) {
    const pull = track(t, [110, 0], [430, 1], [500, 1], [760, 0, spring])
    const dx = -118 * pull
    const dy = -92 * pull
    const press = track(t, [0, 1], [100, 0.84], [500, 0.84], [680, 1, spring])
    // Rays burst on the click and again when the corner is released.
    const from = t < 480 ? track(t, [0, 0], [170, 1, easeOut]) : 0
    const to = t < 480 ? 1 : track(t, [600, 0], [800, 1, easeOut])
    const ray = { from, to }
    // The sides stretch between the inner edges of the two handles they join.
    return {
      top: { move: (x, y) => [x + dx * (x - 109) / 248, y] },
      left: { move: (x, y) => [x, y + dy * (y - 126) / 194] },
      right: { move: (x, y) => [x + dx, y + dy * (y - 128) / 182] },
      bottom: { move: (x, y) => [x + dx * (x - 99) / 245, y + dy] },
      tr: { move: (x, y) => [x + dx, y] },
      bl: { move: (x, y) => [x, y + dy] },
      br: { move: (x, y) => [x + dx, y + dy] },
      pointer: { move: turn(382, 343, 0, press, dx, dy) },
      ray1: ray, ray2: ray, ray3: ray,
    }
  },

  // The tickets fan out, the star spins and the stub is torn off and put back.
  tickets(t) {
    const fan = track(t, [0, 0], [280, 1, spring], [620, 1], [880, 0, spring])
    const tear = track(t, [230, 0], [420, 1, easeOut], [600, 1], [800, 0])
    const front = turn(70, 400, 5 * fan)
    const back = { move: turn(90, 330, -9 * fan) }
    const rip = turn(312, 462, 13 * tear, 1, 46 * tear, 6 * tear)
    const stub = (x, y) => front(...rip(x, y))
    const spin = turn(200, 328, track(t, [60, 0], [640, 360]), track(t, [40, 1], [260, 1.22], [440, 1.22], [700, 1, spring]))
    const dash = { move: front, to: tear > 0.04 ? 0 : 1 }
    const edge = tear > 0.04 ? 1 : 0
    return {
      back, backDash1: back, backDash2: back, backDash3: back, backDash4: back,
      body: { move: front },
      bodyEdge: { move: front, to: edge },
      stub: { move: stub },
      stubEdge: { move: stub, to: edge },
      star: { move: (x, y) => front(...spin(x, y)) },
      dash1: dash, dash2: dash, dash3: dash, dash4: dash,
    }
  },

  // The next slide peeks out, the bars grow one by one, the arrow is redrawn.
  slides(t) {
    const peek = track(t, [0, 0], [240, 1, spring], [600, 1], [860, 0, spring])
    const bar = delay => {
      const height = track(t, [0, 1], [130, 0.04], [200 + delay, 0.04], [460 + delay, 1, spring])
      return { move: (x, y) => [x, 399 + (y - 399) * height] }
    }
    const drawn = t < 130 ? track(t, [0, 1], [130, 0]) : track(t, [430, 0], [760, 1, easeOut])
    const last = drawings.slides.arrow.points
    const tip = pointAt(last, drawn)
    const [endX, endY] = last.slice(-2)
    return {
      back: { move: turn(290, 250, 4 * peek, 1, 20 * peek, -24 * peek) },
      front: { move: turn(270, 380, -2 * peek) },
      bar1: bar(0), bar2: bar(110), bar3: bar(220),
      arrow: { to: drawn },
      head: {
        move: (x, y) => [x + tip[0] - endX, y + tip[1] - endY],
        to: drawn > 0.12 ? 1 : 0,
      },
    }
  },
}

// Zigzag edges that only show while the stub is torn off.
const torn = [345, 234, 334, 257, 347, 280, 330, 302, 341, 326, 323, 348, 334, 372, 316, 394, 326, 418, 309, 440, 306, 465]
drawings.tickets.bodyEdge = { closed: false, points: torn }
drawings.tickets.stubEdge = { closed: false, points: torn }

// Shapes in front hide what is behind them; the paper itself stays see-through.
export const covers = {
  visual: { shapes: ['pointer'], hides: ['right', 'bottom', 'br'] },
  tickets: { shapes: ['body', 'stub'], hides: ['back', 'backDash1', 'backDash2', 'backDash3', 'backDash4'] },
  slides: { shapes: ['front'], hides: ['back'] },
}

function pointAt(points, amount) {
  const position = amount * (points.length / 2 - 1)
  const i = Math.min(Math.floor(position), points.length / 2 - 2)
  const rest = position - i
  return [0, 1].map(axis => points[i * 2 + axis] + (points[i * 2 + 2 + axis] - points[i * 2 + axis]) * rest)
}

const round = value => Math.round(value * 10) / 10

function toPath(points, closed) {
  const middle = (a, b) => `${round((a[0] + b[0]) / 2)} ${round((a[1] + b[1]) / 2)}`
  const at = point => `${round(point[0])} ${round(point[1])}`
  const count = points.length
  if (closed) {
    let path = `M${middle(points[count - 1], points[0])}`
    points.forEach((point, i) => { path += `Q${at(point)} ${middle(point, points[(i + 1) % count])}` })
    return path + 'Z'
  }
  let path = `M${at(points[0])}`
  for (let i = 1; i < count - 1; i++) path += `Q${at(points[i])} ${middle(points[i], points[i + 1])}`
  return path + `L${at(points[count - 1])}`
}

/**
 * Paths of an icon as { strokeName: d }.
 * `time` is the position in the click animation (null = at rest), `wobble` the
 * strength of the shaky line and `take` the number of the redrawn frame.
 */
export function drawIcon(name, time = null, wobble = 0, take = 0) {
  const pose = time === null ? poses[name](DURATION) : poses[name](time)
  const paths = {}
  Object.entries(drawings[name]).forEach(([stroke, { points: flat, closed }]) => {
    const { move, from = 0, to = 1 } = pose[stroke] || {}
    if (to - from < 0.02) { paths[stroke] = ''; return }
    let points = []
    for (let i = 0; i < flat.length; i += 2) points.push([flat[i], flat[i + 1]])
    if (from > 0 || to < 1) {
      const last = points.length - 1
      points = [
        pointAt(flat, from),
        ...points.filter((_, i) => i > from * last && i < to * last),
        pointAt(flat, to),
      ]
    }
    points = points.map(([x, y]) => {
      const [px, py] = move ? move(x, y) : [x, y]
      if (!wobble) return [px, py]
      // Smooth noise over the sheet: strokes that touch keep touching.
      const seed = take * 2.4
      return [
        px + wobble * (Math.sin(x * 0.031 + y * 0.052 + seed) + Math.sin(y * 0.021 - x * 0.067 + seed * 1.7)) / 1.6,
        py + wobble * (Math.sin(x * 0.055 - y * 0.027 + seed * 1.3) + Math.sin(x * 0.024 + y * 0.071 - seed)) / 1.6,
      ]
    })
    paths[stroke] = toPath(points, closed)
  })
  return paths
}
