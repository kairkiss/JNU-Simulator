import * as T from 'three'
import { V, PI, sin, cos, mesh, canvas, rand, pick, sign } from './art.js'
import { axis } from './layout.js'

// Pane atlas combines blue sky, interior shades, aluminium framing and fine blinds.
export function glazing() {
  return [0, 1, 2].map((i) => {
    const tex = canvas(384, 384, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 55, h)
      const palette = [
        ['#416b83', '#86b5c2', '#436680'],
        ['#283e51', '#597989', '#233b49'],
        ['#5a97b1', '#a0cbd6', '#457891'],
      ][i]
      g.addColorStop(0, palette[0])
      g.addColorStop(0.66, palette[1])
      g.addColorStop(1, palette[2])
      c.fillStyle = g
      c.fillRect(0, 0, w, h)
      for (let k = 0; k < 3; k++) {
        c.fillStyle = k === 1 ? '#112d4544' : '#f0fbff16'
        c.fillRect(k * 128, 0, 128, h)
        for (let v = 0; v < 20; v++) {
          c.fillStyle = v % 3 ? '#162d4211' : '#ffffff16'
          c.fillRect(k * 128, 80 + v * 14, 125, 3)
        }
        c.fillStyle = '#344857'
        c.fillRect(k * 128, 0, 6, h)
        c.fillStyle = '#c3dce2'
        c.fillRect(6 + k * 128, 0, 2, h)
      }
      for (let v of [0, 79, 304, 380]) {
        c.fillStyle = '#344757'
        c.fillRect(0, v, w, 6)
        c.fillStyle = '#acc5d2'
        c.fillRect(0, v + 6, w, 2)
      }
      c.fillStyle = '#ffffff13'
      c.beginPath()
      c.moveTo(105, 0)
      c.lineTo(305, 0)
      c.lineTo(128, h)
      c.lineTo(0, h)
      c.lineTo(0, 214)
      c.fill()
    })
    return new T.MeshLambertMaterial({ map: tex, emissive: '#142833' })
  })
}
export function buildLibrary(group, b, solid, windows, flowers) {
  const { add, box, card, blob, pole, shade } = b
  const cream = '#f4e1c9',
    light = '#fff3dc',
    ochre = '#d0b599',
    frame = '#475361',
    grey = '#69737c',
    pale = '#e6d6c6',
    peak = '#46758b'
  const pane = (x, y, z, w, h, a = PI / 2, i = 0) => card(x, y, z, w, h, windows[i], a)
  function mass(x, z, w, d, h, c = cream) {
    box(x, h * 0.5, z, w, h, d, c)
    solid(x, z, w, d, h)
    box(x, h + 0.16, z, w + 0.52, 0.38, d + 0.55, frame)
    box(x, h - 0.36, z, w + 0.76, 0.36, d + 0.76, light)
    shade(x, z, w * 1.49, d * 1.39, 0.095)
  }
  // Repeated bays are set behind projecting sills, stone piers and ribbon courses.
  function bays(x, z, length, n, h, floors, a, top = 0) {
    const dx = cos(a),
      dz = -sin(a),
      nx = sin(a),
      nz = cos(a),
      spacing = length / n,
      step = h / floors
    function band(u, y, f, w, height, d, c) {
      box(x + dx * u + nx * f, y + top, z + dz * u + nz * f, w, height, d, c, a)
    }
    for (let j = 0; j < floors; j++) {
      const y = (j + 0.53) * step
      band(0, step * j + 0.22, 0.08, length, 0.15, 0.41, ochre)
      band(0, y - step * 0.34, 0.12, length, 0.18, 0.61, light)
      band(0, y + step * 0.34, 0.05, length, 0.19, 0.23, ochre)
      for (let k = 0; k < n; k++) {
        const u = spacing * (k + 0.5) - length / 2
        pane(
          x + dx * u + nx * 0.08,
          top + y,
          z + dz * u + nz * 0.08,
          spacing - 0.62,
          step * 0.64,
          a,
          (j * 7 + k * 13) % 11 === 1 ? 1 : 0,
        )
      }
    }
    for (let k = 0; k <= n; k++) {
      let u = spacing * k - length / 2
      band(u, h / 2, 0.15, k % 2 ? 0.39 : 0.67, h, k % 2 ? 0.53 : 0.92, light)
    }
  }
  // North and south reading wings frame a recessed five-bay entrance.
  mass(39, -58, 57, 76, 21.9)
  mass(39, 46, 57, 52, 21.9)
  mass(30, 0, 49, 41, 21.9)
  mass(60.8, 0, 13.4, 42, 22.2, frame)
  for (let s of [-1, 1]) {
    let len = s === 1 ? 50 : 74,
      z = s * (20 + len / 2)
    bays(67.5, z, len, Math.round(len / 4.5), 21.4, 5, PI / 2)
    bays(10.5, z, len, Math.round(len / 3.5), 20.9, 5, -PI / 2)
    bays(39, s === 1 ? 72 : -96, 55, 13, 21.4, 5, s === 1 ? 0 : PI)
    // Roof parapets and short stair towers
    mass(20, s === 1 ? 67 : -91, 11, 10, 24.2, light)
    box(20, 16, s === 1 ? 72.11 : -96.11, 1.9, 15.6, 0.25, grey)
    for (let j = 0; j < 6; j++) box(20, 9 + j * 2.51, s === 1 ? 72.29 : -96.29, 2, 0.14, 0.12, light)
    for (let k = 0; k < 6; k++) {
      let Z = s * (24 + k * 7.92)
      box(61.6, 22.76, Z, 5, 1.31, 3.6, grey)
      box(61.6, 23.5, Z, 5.31, 0.15, 3.94, pale)
    }
  }
  // Parapets, raised skylights and inset roof decks surrounding the two light wells.
  for (let [x, z, w, d] of [
    [39, -56, 37, 41],
    [42, 39, 24, 19],
  ]) {
    box(x, 22.31, z, w, 0.21, d, '#25333f')
    box(x, 22.53, z, w - 2, 0.26, d - 2, '#526669')
    box(x, 22.74, z, w * 0.66, 0.28, d * 0.8, '#91babd')
    for (let i = -4; i <= 4; i++) box(x + i * w * 0.076, 22.95, z, 0.17, 0.14, d * 0.81, frame)
    for (let i = -3; i <= 3; i++) box(x, 22.96, z + i * d * 0.13, w * 0.67, 0.16, 0.16, grey)
    for (let s of [-1, 1]) {
      box(x + (s * w) / 2, 22.78, z, 1, 1.49, d + 1, cream)
      box(x, 22.78, z + (s * d) / 2, w, 1.49, 1, cream)
      box(39, 22.56, z + s * (d / 2 + 5.91), 55, 0.49, 0.41, light)
    }
  }
  for (let x of [11, 67]) {
    for (let [z, len] of [
      [-58, 76],
      [46, 52],
    ]) {
      box(x, 22.48, z, 0.51, 1.17, len, ochre)
      box(x, 23.12, z, 0.75, 0.16, len, light)
    }
  }
  // South reading room follows the round footprint seen from Qushui bridge.
  const cx = 53,
    cz = 45,
    r = 30
  const cyl = new T.CylinderGeometry(1, 1, 1, 90)
  function disk(y, radius, h, m) {
    add(cyl, m, cx, y, cz, radius, h, radius)
  }
  disk(7.86, r, 15.72, frame)
  for (let y of [0.64, 5.15, 9.73, 14.34, 15.72]) disk(y, r + 0.52, y === 15.72 ? 0.84 : 0.6, light)
  for (let i = 0; i < 24; i++) {
    const theta = -1.025 + i * 0.125
    for (let y of [2.92, 7.44, 12.05])
      pane(cx + (r + 0.181) * cos(theta), y, cz + (r + 0.181) * sin(theta), 3.82, 3.95, PI / 2 - theta, 2)
    const a = theta + 0.0625
    box(cx + r * cos(a), 7.7, cz + r * sin(a), 0.64, 14.15, 0.48, light, -a)
  }
  for (let i = -29; i <= 29; i += 2) {
    const depth = 2 * Math.sqrt(r * r - i * i)
    solid(cx + i, cz, 2.03, depth, 15.7)
  }
  // Lakeside loggia and louvred stair cores
  box(-0.21, 4.86, 0, 0.77, 9.6, 34.8, '#cfb59e')
  for (let k = -2; k <= 2; k++) {
    pane(-0.67, 3.08, 5.44 * k, 5.33, 5.93, -PI / 2, 1)
    pane(-0.71, 7.9, 5.44 * k, 4.22, 0.77, -PI / 2, 1)
  }
  for (let k = 0; k < 6; k++) box(-1.04, 3.14, (k - 2.5) * 5.44, 1.25, 6.24, 1.33, cream)
  box(-0.71, 6.57, 0, 1.42, 0.74, 31, light)
  box(-0.69, 9.31, 0, 1.43, 0.61, 34.86, cream)
  solid(-0.63, 0, 1.41, 29, 9.5)
  for (let k of [-1, 1]) {
    for (let i = 0; i < 5; i++) pane(4.92, 2.21 + i * 4.16, k * 18.51, 4.21, 3.64, -PI / 2)
  }
  // West tower, eight vertical window strips and a narrow glazed central notch.
  const X = axis.tower,
    W = 36,
    Y = 66
  mass(X, 0, 35.8, W, Y, pale)
  for (let s of [-1, 1]) {
    const A = s === 1 ? PI / 2 : -PI / 2,
      face = X + s * 17.9
    box(face + s * 0.28, 39.2, 0, 0.81, 54, 4.76, peak)
    for (let i = 0; i < 12; i++) pane(face + s * 0.739, 11.55 + i * 4.04, 0, 4.54, 3.98, A, 2)
    for (let k = -2; k <= 2; k++) box(face + s * 0.76, 39.1, k * 0.94, 0.13, 54, 0.111, frame)
    for (let j = 0; j < 36; j++) box(face + s * 0.77, 12.6 + j * 1.5, 0, 0.13, 0.076, 4.75, grey)
    for (let side of [-1, 1]) {
      const mid = side * 10.1
      box(face + s * 0.29, 35.71, mid, 0.85, 52.8, 15.15, cream)
      for (let k = 0; k < 4; k++) {
        let z = side * (4.63 + 3.07 * k + (k >= 2 ? 1.34 : 0))
        for (let j = 0; j < 12; j++) {
          const y = 11.5 + 4.04 * j
          pane(face + s * 0.923, y, z, 2.46, 3.36, A, j % 5 === 3 ? 1 : 0)
          box(face + s * 0.83, y - 1.76, z, 0.48, 0.21, 2.58, light)
        }
      }
      for (let k = 0; k < 6; k++) pane(face + s * 0.943, 60.31, side * (4.25 + k * 2.23), 0.94, 2.15, A, 1)
      for (let j = 0; j < 13; j++) box(face + s * 0.828, 9.48 + j * 4.04, mid, 0.32, 0.127, 15.12, ochre)
      for (let z of [2.87, 9.9, 17.34])
        box(face + s * 0.8, 35.9, side * z, 0.46, 52.76, z === 9.9 ? 0.89 : 0.58, light)
      box(face + s * 0.67, 62, mid, 1.46, 0.36, 15.53, light)
      box(face + s * 0.55, 62.32, mid, 1.33, 0.19, 15.47, grey)
    }
    for (let side of [-1, 1]) {
      bays(X + side * 12.64, s * 18, 9.4, 3, 48.48, 12, s === 1 ? 0 : PI, 9.4)
    }
    box(X, 40, s * 18.21, 12.6, 56, 2.43, cream)
    box(X, 40, s * 19.51, 1.44, 55, 0.45, frame)
    for (let j = 0; j < 13; j++) {
      box(X, 14.05 + j * 4.04, s * 19.65, 12.7, 0.148, 0.44, ochre)
      for (let v of [-1, 1]) box(X + v * 4.58, 15.88 + j * 4.04, s * 19.55, 0.38, 0.52, 0.32, grey)
    }
    box(X, 68.23, s * 18.31, 13, 0.4, 2.69, frame)
  }
  // Chamfered blue lantern and its continuous structural grid.
  box(X, 67, 0, 27, 8.2, 20, peak)
  box(X, 66.08, 0, 36.81, 0.74, 36.87, frame)
  for (const s of [-1, 1]) {
    box(X + s * 18.16, 63.61, 0, 0.73, 1.08, 36.65, grey)
    for (let j = -6; j <= 6; j++) {
      box(X + s * 18.21, 64.98, j * 2.76, 0.95, 2.08, 0.47, cream)
    }
  }
  let cap = new T.CylinderGeometry(Math.SQRT2 * 5.45, Math.SQRT2 * 10, 6.6, 4)
  cap.rotateY(PI / 4)
  let roof = mesh(group, cap, '#70a4b9', X, 74.31, 0)
  roof.scale.x = 1.35
  for (let s of [-1, 1]) {
    for (let k = -7; k <= 7; k++) {
      for (let side of [false, true]) {
        let pt = (y, f) =>
          side
            ? new V(X + (13.5 * f * k) / 7, y, s * 10.04 * f)
            : new V(X + s * 13.55 * f, y, (10 * f * k) / 7)
        pole(pt(63, 1), pt(71, 1), 0.068, frame)
        pole(pt(71, 1), pt(77.6, 0.545), 0.068, frame)
      }
    }
  }
  for (let i = 0; i <= 9; i++) {
    let f = 1 - (Math.max(0, i - 5) * 0.455) / 4
    box(X, 63.03 + (i <= 5 ? i * 1.59 : 7.95 + (i - 5) * 1.65), 0, 27.17 * f, 0.1, 20.23 * f, frame)
  }
  const ent = sign('公益图书馆    ·    LIBRARY', 960, 126, '#ffedbc', '#264043')
  const openBook = new T.MeshBasicMaterial({
    map: canvas(256, 256, (c) => {
      c.fillStyle = '#145b58'
      c.fillRect(0, 0, 256, 256)
      c.strokeStyle = '#ffe8ae'
      c.lineWidth = 6
      c.beginPath()
      c.arc(128, 128, 110, 0, 2 * PI)
      c.stroke()
      for (let s of [-1, 1]) {
        c.beginPath()
        c.moveTo(128, 99)
        c.lineTo(128 + s * 68, 73)
        c.lineTo(128 + s * 68, 151)
        c.lineTo(128, 179)
        c.closePath()
        c.stroke()
        c.beginPath()
        c.moveTo(128 + s * 12, 95)
        c.lineTo(128 + s * 12, 160)
        c.stroke()
      }
    }),
  })
  // Top bridge and deep graphite portico.
  box(66, 20.25, 0, 8.05, 5.22, 42.5, cream)
  box(67.2, 22.95, 0, 6.1, 0.32, 43.33, frame)
  for (let j = -2; j <= 2; j++) {
    const z = j * 8.03
    for (let s of [-1, 1]) pane(70.07, 20, z + s * 1.67, 3.29, 2.84, PI / 2, 0)
    box(70.17, 21.9, z, 0.18, 0.34, 0.5, grey)
    for (let k = 0; k < 3; k++) {
      for (let s of [-1, 1]) pane(67.62, 5.03 + k * 4.48, z + s * 1.82, 3.57, 3.99, PI / 2, 1)
      box(67.75, 7.16 + 4.49 * k, z, 0.3, 0.39, 7.8, grey)
    }
    for (let s of [-1, 1]) {
      box(67.99, 3.13, z + s * 1.06, 0.22, 2.8, 2, frame)
      pane(68.123, 3.15, z + s * 1.06, 1.89, 2.62, PI / 2, 0)
      box(68.15, 3.1, z + s * 1.06, 0.05, 0.139, 1.96, pale)
      box(68.12, 3.13, z + s * 0.12, 0.12, 2.84, 0.1, light)
      box(68.24, 3.13, z + s * 0.34, 0.1, 0.69, 0.068, '#d2ac59')
    }
    // Glazed canopies with edge channels, underside lamps and door transoms.
    for (let k = -2; k <= 2; k++) {
      box(68.88, 4.71, z + k * 1.365, 2.91, 0.086, 1.32, '#6c98a2')
      box(68.88, 4.699, z + (k + 0.5) * 1.365, 2.93, 0.166, 0.078, frame)
    }
    box(70.36, 4.69, z, 0.142, 0.205, 6.95, frame)
    box(68.26, 4.351, z, 0.23, 0.49, 4.27, frame)
    card(68.384, 4.36, z, 3.61, 0.436, ent, PI / 2)
    box(68.304, 1.799, z, 0.44, 0.055, 4.32, ochre)
    for (let d of [-1, 1]) {
      box(68.37, 3.062, z + d * 2.145, 0.49, 2.69, 0.124, grey)
      for (let i = 0; i < 2; i++) box(68.26, 1.88 + i * 2.16, z + d, 0.12, 0.075, 1.99, frame)
      for (let i = 0; i < 2; i++) box(68.297, 2.81 + 0.58 * i, z + d * 0.34, 0.14, 0.057, 0.084, ochre)
      box(68.37, 3.1, z + d * 0.34, 0.057, 0.645, 0.07, '#e4c087')
      box(69.27, 4.611, z + d * 1.83, 0.62, 0.049, 0.231, '#fff4dd')
      card(68.207, 3.46, z + d * 1.38, 0.293, 0.293, openBook, PI / 2)
    }
    solid(68, z, 0.48, 4, 4.7)
    for (let k of [-1, 1])
      pole(new V(68, 5.85, z + k * 2.75), new V(70.33, 4.85, z + k * 2.75), 0.033, frame)
  }
  for (let i = 0; i <= 5; i++) {
    let z = (i - 2.5) * 8.03
    box(69.12, 9.58, z, 3.17, 16.1, 1.37, '#38424b')
    box(70.73, 9.62, z, 0.12, 15.69, 0.89, '#515966')
    box(69.08, 1.95, z, 3.61, 0.5, 1.86, grey)
    for (let k = 0; k < 9; k++) box(70.81, 2.3 + 1.78 * k, z, 0.067, 0.031, 1.34, '#27343d')
    for (let k of [-1, 1]) box(70.82, 9.62, z + 0.49 * k, 0.079, 15.64, 0.049, '#c5b693')
    solid(69.1, z, 3.31, 1.42, 18)
  }
  box(68.08, 12.24, 0, 0.6, 1.93, 7.7, '#75412a')
  card(
    68.42,
    12.24,
    0,
    7.54,
    1.87,
    sign('公益图书馆', 1024, 218, '#ffe3a1', '', 'STXingkai,KaiTi,serif', 500),
    PI / 2,
  )
  for (let s of [-1, 1]) {
    box(68.41, 12.24 + s * 0.925, 0, 0.055, 0.062, 7.63, '#cab078')
    box(68.41, 12.24, s * 3.78, 0.055, 1.87, 0.061, '#cab078')
    for (let k = 0; k < 3; k++) {
      const z = s * (12.23 + k * 2.33)
      box(71.01, 2.09, z, 1.31, 0.711, 2.18, '#957054')
      box(71.01, 2.427, z, 1.412, 0.14, 2.23, '#edd5af')
      blob(71.01, 2.56, z, 0.69, 0.392, 1.12, '#558741')
      flowers(71, 2.86, z, 1.63, 0.942, k % 2)
      solid(71.01, z, 1.31, 2.18, 2.96)
    }
  }
  for (let j = 0; j < 12; j++) {
    const h = 1.73 - 0.14 * j
    box(72.71 + j * 0.46, h / 2, 0, 0.47, h, 38.8, pale)
    box(72.93 + j * 0.46, h - 0.014, 0, 0.05, 0.041, 38.8, ochre)
  }
  box(69.88, 0.865, 0, 5.2, 1.73, 38.8, pale)
  for (let s of [-1, 1]) {
    for (let n of [10.6, 19.3]) {
      for (let i = 0; i <= 3; i++) {
        let x = 72.42 + i * 1.78
        pole(new V(x, 1.85 - i * 0.53, s * n), new V(x, 2.78 - i * 0.53, s * n), 0.044, grey)
      }
      pole(new V(72.42, 2.78, s * n), new V(77.76, 1.19, s * n), 0.065, grey)
    }
    box(74.5, 1, s * 21.11, 7.6, 1.96, 3.3, ochre)
    for (let j = 0; j < 6; j++) {
      blob(72 + j * 1.02, 2.44, s * 21, 1.1, 0.92, 1.62, '#498454')
      flowers(72 + j, 2.84, s * 20.3, 1.91, 1.14, 0)
    }
    solid(74.5, s * 21.11, 7.6, 3.3, 2.9)
  }
}
