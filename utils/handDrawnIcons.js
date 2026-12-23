// Hand-drawn icons of the homepage: line data and hover animations.
// Every frame is redrawn from the points, so the ink stays the same thickness
// while the shapes move.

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
    back: { closed: true, points: [88, 203, 88, 192, 87, 181, 85, 170, 86, 159, 93, 151, 103, 147, 114, 144, 124, 141, 135, 138, 145, 135, 156, 132, 167, 129, 177, 127, 188, 124, 199, 121, 209, 118, 220, 116, 231, 113, 241, 111, 252, 108, 263, 105, 273, 102, 284, 99, 295, 96, 305, 94, 316, 91, 327, 89, 337, 86, 348, 84, 359, 81, 369, 78, 380, 76, 391, 73, 402, 71, 412, 69, 423, 67, 434, 67, 441, 75, 446, 85, 451, 95, 457, 104, 462, 114, 465, 124, 457, 132, 450, 140, 445, 150, 442, 160, 444, 171, 448, 181, 455, 190, 465, 195, 476, 197, 487, 197, 494, 204, 497, 214, 500, 225, 503, 236, 507, 246, 509, 257, 508, 267, 498, 272, 488, 277, 478, 281, 467, 285, 457, 288, 447, 292, 436, 294, 425, 297, 415, 300, 404, 302, 393, 305, 383, 308, 372, 310, 361, 313, 351, 316, 340, 318, 329, 321, 318, 324, 308, 326, 297, 329, 286, 332, 276, 334, 265, 337, 254, 340, 244, 342, 233, 345, 222, 348, 212, 350, 201, 353, 190, 356, 180, 358, 169, 361, 158, 360, 150, 354, 145, 343, 141, 333, 137, 323, 133, 313, 130, 302, 131, 292, 138, 284, 141, 273, 142, 262, 140, 252, 133, 243, 125, 236, 114, 234, 103, 231, 97, 223, 92, 213] },
    backDash1: { closed: false, points: [372, 105, 375, 116, 379, 127] },
    backDash2: { closed: false, points: [386, 152, 388, 161, 391, 170] },
    backDash3: { closed: false, points: [396, 190, 398, 197, 400, 204] },
    backDash4: { closed: false, points: [405, 227, 408, 240, 411, 252] },
    star: { closed: true, points: [202, 267, 209, 275, 213, 285, 217, 296, 224, 304, 235, 306, 245, 308, 256, 312, 259, 320, 252, 328, 242, 334, 233, 340, 228, 350, 230, 361, 231, 372, 231, 383, 225, 388, 215, 383, 206, 377, 197, 370, 187, 367, 177, 372, 167, 377, 157, 381, 147, 380, 147, 369, 150, 358, 154, 347, 154, 337, 147, 328, 139, 320, 134, 311, 140, 303, 151, 301, 162, 301, 173, 299, 180, 291, 186, 281, 192, 272] },
    dash1: { closed: false, points: [342, 263, 339, 273, 337, 284] },
    dash2: { closed: false, points: [332, 315, 330, 325, 328, 336] },
    dash3: { closed: false, points: [323, 367, 321, 377, 320, 388] },
    dash4: { closed: false, points: [315, 417, 313, 427, 311, 438] },
    front: { closed: true, points: [345, 234, 334, 232, 323, 231, 312, 229, 301, 227, 291, 226, 280, 225, 269, 223, 258, 222, 247, 220, 236, 219, 225, 218, 214, 217, 203, 215, 192, 214, 181, 213, 170, 212, 159, 211, 148, 210, 137, 209, 126, 208, 115, 207, 104, 206, 93, 204, 82, 204, 71, 205, 61, 207, 54, 215, 52, 226, 50, 237, 47, 248, 45, 258, 43, 269, 49, 278, 59, 283, 67, 290, 73, 299, 75, 310, 75, 321, 71, 331, 64, 340, 55, 346, 45, 350, 34, 353, 30, 363, 29, 373, 28, 384, 28, 395, 27, 406, 27, 417, 34, 426, 44, 429, 55, 431, 66, 433, 77, 434, 88, 435, 99, 437, 110, 438, 121, 439, 132, 440, 143, 441, 153, 443, 164, 444, 175, 446, 186, 448, 197, 449, 208, 451, 219, 452, 230, 453, 241, 455, 252, 456, 263, 458, 274, 459, 284, 461, 295, 462, 306, 465, 317, 466, 328, 468, 339, 469, 350, 471, 361, 472, 372, 474, 383, 475, 394, 477, 404, 474, 409, 464, 412, 454, 414, 443, 417, 432, 420, 421, 422, 410, 416, 402, 406, 397, 398, 389, 393, 380, 390, 369, 391, 358, 395, 348, 402, 339, 410, 332, 421, 327, 431, 326, 439, 319, 441, 308, 443, 297, 444, 286, 444, 275, 445, 264, 442, 254, 432, 248, 421, 246, 411, 243, 400, 241, 389, 240, 378, 238, 367, 236, 356, 235] },
  },
  slides: {
    back: { closed: true, points: [125, 143, 125, 132, 126, 121, 128, 110, 133, 101, 141, 94, 152, 91, 163, 89, 174, 89, 185, 89, 196, 89, 207, 89, 218, 89, 229, 90, 240, 90, 251, 90, 262, 90, 273, 91, 284, 92, 295, 92, 305, 93, 316, 94, 327, 95, 338, 95, 349, 95, 360, 96, 371, 96, 382, 96, 393, 96, 404, 97, 415, 97, 426, 98, 437, 99, 448, 100, 459, 100, 470, 101, 481, 103, 491, 107, 499, 114, 503, 124, 504, 135, 505, 146, 504, 157, 504, 168, 503, 179, 502, 190, 501, 201, 500, 212, 499, 223, 499, 234, 498, 245, 497, 256, 496, 267, 495, 277, 494, 288, 493, 299, 492, 310, 492, 321, 491, 332, 490, 343, 489, 354, 488, 365, 484, 375, 476, 382, 465, 385, 454, 385, 443, 385, 432, 385, 421, 385, 410, 384, 399, 384, 388, 384, 377, 384, 366, 384, 355, 383, 344, 383, 333, 383, 322, 383, 311, 383, 300, 383, 290, 382, 279, 382, 268, 382, 257, 382, 246, 382, 235, 381, 224, 381, 213, 381, 202, 381, 191, 380, 180, 379, 169, 379, 158, 378, 147, 376, 138, 370, 131, 362, 128, 351, 126, 340, 124, 330, 124, 319, 124, 308, 124, 297, 123, 286, 123, 275, 123, 264, 123, 253, 123, 242, 123, 231, 124, 220, 124, 209, 124, 198, 125, 187, 125, 176, 125, 165, 126, 154] },
    front: { closed: true, points: [57, 157, 68, 155, 79, 154, 90, 153, 101, 153, 112, 152, 123, 150, 134, 151, 144, 152, 155, 152, 166, 151, 177, 151, 188, 151, 199, 151, 210, 151, 221, 150, 232, 150, 243, 150, 254, 150, 265, 150, 276, 149, 287, 149, 298, 149, 309, 148, 320, 148, 331, 148, 342, 148, 353, 148, 364, 148, 375, 149, 386, 149, 397, 150, 408, 151, 419, 152, 429, 156, 437, 163, 441, 173, 442, 184, 442, 195, 442, 206, 441, 217, 440, 228, 439, 239, 439, 250, 439, 261, 439, 272, 439, 283, 440, 294, 440, 305, 440, 316, 440, 327, 439, 338, 439, 349, 438, 360, 438, 371, 438, 382, 438, 393, 438, 404, 437, 414, 436, 425, 433, 436, 425, 443, 415, 448, 404, 450, 393, 450, 382, 450, 371, 449, 360, 449, 349, 449, 338, 449, 327, 449, 316, 449, 305, 450, 294, 450, 283, 450, 273, 449, 262, 449, 251, 449, 240, 449, 229, 450, 218, 451, 207, 451, 196, 450, 185, 450, 174, 449, 163, 449, 152, 450, 141, 450, 130, 451, 119, 451, 108, 451, 97, 451, 86, 450, 75, 450, 64, 450, 54, 448, 44, 442, 38, 433, 35, 422, 35, 411, 35, 400, 36, 390, 36, 379, 36, 368, 36, 357, 36, 346, 36, 335, 36, 324, 36, 313, 36, 302, 36, 291, 37, 280, 37, 269, 37, 258, 37, 247, 36, 236, 37, 225, 37, 214, 37, 203, 37, 192, 38, 181, 41, 171, 48, 162] },
    base: { closed: false, points: [88, 399, 99, 399, 110, 398, 121, 400, 132, 400, 143, 399, 155, 399, 166, 399, 177, 399, 188, 399, 199, 398, 210, 399, 221, 400, 232, 399, 243, 399, 255, 399, 266, 398, 277, 399, 288, 399, 299, 398, 310, 398, 321, 399, 332, 399, 344, 399, 355, 399, 366, 398, 377, 399, 388, 399] },
    bar1: { closed: false, points: [112, 399, 111, 388, 111, 377, 111, 365, 111, 354, 116, 345, 127, 343, 139, 343, 150, 342, 160, 344, 166, 354, 166, 365, 166, 377, 165, 388, 166, 399] },
    bar2: { closed: false, points: [207, 399, 207, 388, 206, 378, 206, 367, 206, 356, 206, 345, 206, 334, 206, 324, 207, 313, 214, 305, 224, 304, 235, 303, 246, 303, 256, 304, 263, 313, 263, 324, 263, 334, 263, 345, 263, 356, 263, 367, 263, 378, 263, 388, 263, 399] },
    bar3: { closed: false, points: [305, 399, 305, 388, 305, 377, 305, 366, 304, 355, 304, 345, 305, 334, 304, 323, 305, 312, 305, 301, 305, 290, 305, 279, 306, 268, 313, 261, 324, 260, 335, 260, 346, 260, 357, 260, 363, 268, 364, 279, 364, 290, 365, 301, 365, 312, 365, 323, 364, 334, 364, 345, 364, 355, 364, 366, 363, 377, 363, 388, 364, 399] },
    arrow: { closed: false, points: [122, 295, 130, 287, 139, 282, 148, 277, 159, 273, 169, 270, 180, 268, 191, 267, 201, 266, 212, 264, 223, 261, 233, 257, 243, 253, 253, 249, 262, 243, 272, 238, 281, 232, 290, 226, 299, 220, 308, 214, 316, 207, 325, 200, 333, 194, 342, 187] },
    head: { closed: false, points: [309, 187, 321, 188, 333, 188, 340, 193, 338, 205, 338, 217] },
  },
}

// Length of a hover animation, and the pose each icon holds while hovered: from
// there to the end it settles back to rest.
export const DURATION = 1550
export const HOLD = { visual: 910, tickets: 1080, slides: 1080 }

const easeInOut = t => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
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

const mix = (a, b, amount) => a + (b - a) * amount

// `count` evenly spaced points along a closed line, from its top left corner.
function outline({ points }, count = 72) {
  const line = []
  for (let i = 0; i < points.length; i += 2) line.push([points[i], points[i + 1]])
  const first = line.reduce((best, [x, y], i) => (x + y < line[best][0] + line[best][1] ? i : best), 0)
  const loop = [...line.slice(first), ...line.slice(0, first + 1)]
  const lengths = [0]
  for (let i = 1; i < loop.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(loop[i][0] - loop[i - 1][0], loop[i][1] - loop[i - 1][1]))
  }
  const result = []
  for (let n = 0, i = 1; n < count; n++) {
    const target = lengths[lengths.length - 1] * n / count
    while (lengths[i] < target) i++
    const rest = (target - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1)
    result.push(mix(loop[i - 1][0], loop[i][0], rest), mix(loop[i - 1][1], loop[i][1], rest))
  }
  return result
}

// The rectangle drawn by the pointer, inside the frame.
drawings.visual.shape = {
  closed: true,
  points: [152, 154, 190, 151, 228, 154, 262, 152, 294, 153, 306, 158, 309, 170, 307, 200, 310, 232, 307, 262, 309, 284, 304, 296, 292, 299, 260, 297, 224, 300, 190, 297, 156, 299, 144, 295, 140, 283, 142, 250, 139, 216, 142, 184, 140, 166, 144, 157],
}

// Both slides share a set of points, so that one can turn into the other.
const slideInFront = outline(drawings.slides.front)
const slideBehind = outline(drawings.slides.back)
drawings.slides.front.points = slideInFront
drawings.slides.back.points = slideBehind
// The chart of the slide that goes to the back.
const chart = ['base', 'bar1', 'bar2', 'bar3', 'arrow', 'head']
chart.forEach(stroke => { drawings.slides[`${stroke}Gone`] = drawings.slides[stroke] })

// Shapes in front hide what is behind them; the paper itself stays see-through.
export const layers = {
  visual: { cover: 'pointer', behind: ['top', 'left', 'right', 'bottom', 'tl', 'tr', 'bl', 'br', 'shape'] },
  tickets: { cover: 'front', behind: ['back', 'backDash1', 'backDash2', 'backDash3', 'backDash4'] },
  slides: { cover: 'front', behind: ['back', ...chart.map(stroke => `${stroke}Gone`)] },
}

// Shapes that fill up during the animation: site gradient or white paper.
export const fills = {
  shape: 'gradient', front: 'gradient', star: 'paper', bar1: 'paper', bar2: 'paper', bar3: 'paper',
}

// Each pose maps a stroke name to { move, from, to, fill, points }: `move`
// displaces the points, `from`/`to` keep only that part of the stroke, `fill`
// is the opacity of its colour.
const poses = {
  // The pointer leaves the corner, draws a rectangle in the frame and returns.
  visual(t) {
    const tip = [382, 343]
    const start = [140, 152]
    const end = [309, 299]
    const go = track(t, [90, 0], [370, 1])
    const drag = track(t, [430, 0], [790, 1])
    const home = track(t, [920, 0], [1230, 1])
    // A slightly curved way in, a straight drag, a straight way home.
    const x = mix(tip[0], start[0], go) + (end[0] - start[0]) * drag + (tip[0] - end[0]) * home
    const y = mix(tip[1], start[1], go) - 34 * Math.sin(Math.PI * go) + (end[1] - start[1]) * drag + (tip[1] - end[1]) * home
    const press = track(t, [0, 1], [70, 0.82], [160, 1], [370, 1], [430, 0.82], [800, 0.82], [910, 1], [1210, 1], [1270, 0.86], [1420, 1, spring])
    const ray = t < 600
      ? { from: track(t, [0, 0], [190, 1, easeOut]) }
      : { to: track(t, [1240, 0], [1430, 1, easeOut]) }
    const pop = track(t, [790, 1], [840, 1.09], [910, 1], [1270, 1], [1430, 0])
    const [centreX, centreY] = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2]
    return {
      shape: {
        move: (px, py) => [
          centreX + (mix(start[0], px, drag) - centreX) * pop,
          centreY + (mix(start[1], py, drag) - centreY) * pop,
        ],
        to: drag > 0.03 && pop > 0.06 ? 1 : 0,
        fill: 1,
      },
      pointer: { move: turn(tip[0], tip[1], 0, press, x - tip[0], y - tip[1]) },
      ray1: ray, ray2: ray, ray3: ray,
    }
  },

  // The two tickets are waved like a fan while the star spins.
  tickets(t) {
    const wave = track(t, [0, 0], [110, -0.22], [360, 1, easeOut], [600, -0.3], [830, 0.72], [1080, -0.12], [1350, 0])
    const apart = track(t, [90, 0], [360, 1, easeOut], [1000, 0.8], [1400, 0, spring])
    const front = turn(120, 420, -15 * wave, 1, -26 * apart, 14 * apart)
    const back = { move: turn(120, 380, 13 * wave, 1, 30 * apart, -22 * apart) }
    const spin = turn(200, 328, track(t, [140, 0], [900, 360]), track(t, [140, 1], [380, 1.24], [800, 1.24], [1000, 1, spring]))
    const colour = track(t, [130, 0], [280, 1], [1180, 1], [1420, 0])
    const dash = { move: front }
    return {
      back, backDash1: back, backDash2: back, backDash3: back, backDash4: back,
      front: { move: front, fill: colour },
      star: { move: (x, y) => front(...spin(x, y)), fill: colour },
      dash1: dash, dash2: dash, dash3: dash, dash4: dash,
    }
  },

  // The slides trade places: the one behind comes forward and gets its chart.
  slides(t) {
    const swap = 380 // Both slides are apart here, so they can change layer.
    const apart = track(t, [0, 0], [80, -0.06], [swap, 1], [760, 0])
    const change = track(t, [swap - 60, 0], [760, 1])
    // `depth` is 0 in the front position and 1 in the back one.
    const slide = (depth, side) => {
      const place = turn(mix(239, 313, depth), mix(300, 237, depth), 7 * side * apart, 1 - 0.16 * Math.max(0, apart), 156 * side * apart, 0)
      return {
        points: slideInFront.map((value, i) => mix(value, slideBehind[i], depth)),
        move: place,
        chart: (x, y) => place(x + 74 * depth, y - 63 * depth),
      }
    }
    const leaving = slide(change, -1)
    const coming = slide(1 - change, 1)
    if (t < swap) {
      const old = { move: leaving.chart }
      return {
        front: leaving,
        back: coming,
        base: old, bar1: old, bar2: old, bar3: old, arrow: old, head: old,
        ...hidden,
      }
    }
    // The old chart is wiped before its slide peeks out again on the other side.
    const gone = { move: leaving.chart, to: track(t, [swap, 1], [560, 0]) }
    const colour = track(t, [swap, 0], [540, 1], [1220, 1], [1460, 0])
    const bar = delay => {
      const height = track(t, [600 + delay, 0], [840 + delay, 1, spring])
      return {
        move: (x, y) => coming.chart(x, 399 + (y - 399) * height),
        to: height > 0.02 ? 1 : 0,
        fill: colour,
      }
    }
    const drawn = track(t, [780, 0], [1060, 1])
    const { points } = drawings.slides.arrow
    const tip = pointAt(points, drawn)
    const [endX, endY] = points.slice(-2)
    return {
      front: { ...coming, fill: colour },
      back: leaving,
      ...chart.reduce((all, stroke) => ({ ...all, [`${stroke}Gone`]: gone }), {}),
      base: { move: coming.chart, to: track(t, [500, 0], [680, 1]) },
      bar1: bar(0), bar2: bar(80), bar3: bar(160),
      arrow: { move: coming.chart, to: drawn },
      head: { move: (x, y) => coming.chart(x + tip[0] - endX, y + tip[1] - endY), to: drawn > 0.12 ? 1 : 0 },
    }
  },
}

const hidden = chart.reduce((all, stroke) => ({ ...all, [`${stroke}Gone`]: { to: 0 } }), {})

function pointAt(points, amount) {
  const position = amount * (points.length / 2 - 1)
  const i = Math.min(Math.floor(position), points.length / 2 - 2)
  const rest = position - i
  return [0, 1].map(axis => mix(points[i * 2 + axis], points[i * 2 + 2 + axis], rest))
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
 * Strokes of an icon as { name: { d, fill } }, `fill` being an opacity.
 * `time` is the position in the hover animation, 0 being at rest.
 */
export function drawIcon(name, time = 0) {
  const pose = poses[name](time)
  const strokes = {}
  Object.entries(drawings[name]).forEach(([stroke, { points: rest, closed }]) => {
    const { move, from = 0, to = 1, fill = 0, points: flat = rest } = pose[stroke] || {}
    if (to - from < 0.02) { strokes[stroke] = { d: '', fill: 0 }; return }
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
    if (move) points = points.map(([x, y]) => move(x, y))
    strokes[stroke] = { d: toPath(points, closed), fill: Math.round(fill * 100) / 100 }
  })
  return strokes
}
