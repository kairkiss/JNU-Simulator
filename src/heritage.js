import * as T from 'three'
import { PI, V, sin, cos, sign } from './art.js'
const ivory = '#f2e8d3',
  stone = '#c6b8a2',
  dark = '#263b50',
  tile = '#34536a',
  red = '#a33625',
  wood = '#702b21',
  gold = '#edba65'
const cylinder = new T.CylinderGeometry(1, 1, 1, 24)
const hex = new T.CylinderGeometry(1, 1, 1, 6)

// A sweep of tiled rafters. Each section rises towards the ridge and kicks
// upwards where a hip meets the outer edge. All panels share the same skin.
function canopy(b, x, y, z, faces, run, depth, height) {
  const positions = [],
    colors = []
  function quad(a, c, d, e, color) {
    const rgb = new T.Color(color)
    for (const p of [a, c, d, a, d, e]) {
      positions.push(p.x, p.y, p.z)
      colors.push(rgb.r, rgb.g, rgb.b)
    }
  }
  for (const at of faces) {
    const n = Math.ceil((run * 2) / 0.24)
    for (let i = 0; i < n; i++) {
      const u = (i * 2) / n - 1,
        v = ((i + 1) * 2) / n - 1
      const point = (u, t, dy = 0) => {
        const p = at(u, t)
        return new V(
          p[0],
          height * (0.18 * t + 0.82 * t * t) + depth * 0.24 * Math.pow(Math.abs(u), 5) * (1 - t) ** 2 + dy,
          p[1],
        )
      }
      const rail = (a, c, r, m) => b.pole(a.add(new V(x, y, z)), c.add(new V(x, y, z)), r, m)
      for (let j = 0; j < 6; j++) {
        const t = j / 6,
          h = (j + 1) / 6
        quad(point(u, t), point(v, t), point(v, h), point(u, h), i % 2 ? tile : '#3d5a70')
        quad(
          point(u, t, -0.2),
          point(u, h, -0.2),
          point(v, h, -0.2),
          point(v, t, -0.2),
          j % 2 ? wood : '#893727',
        )
        if (!i) rail(point(u, t, 0.05), point(u, h, 0.05), 0.108, dark)
        if (i === n - 1) rail(point(v, t, 0.05), point(v, h, 0.05), 0.108, dark)
        if (i % 2 === 0) rail(point(u, t, 0.015), point(u, h, 0.015), 0.038, dark)
      }
      quad(point(u, 0), point(u, 0, -0.18), point(v, 0, -0.18), point(v, 0), dark)
      quad(point(u, 0, -0.18), point(u, 0, -0.36), point(v, 0, -0.36), point(v, 0, -0.18), red)
      rail(point(u, 0, -0.27), point(v, 0, -0.27), 0.023, gold)
      rail(point(u, 0, 0.015), point(v, 0, 0.015), 0.079, dark)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  b.add(g, new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true }), x, y, z, 1, 1, 1)
}

export function heritage(b, solid, plinth, flowers, tree) {
  const { box, blob, add, pole, card, shade } = b
  const X = -233,
    Z = -66
  const radial = (a, r, y) => new V(X + r * sin(a), y, Z + r * cos(a))
  add(hex, stone, X, 0.24, Z, 5.6, 0.34, 5.6)
  add(hex, ivory, X, 0.49, Z, 5.36, 0.18, 5.36)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3,
      m = a + PI / 6,
      p = radial(a, 3.58, 0)
    solid(p.x, p.z, 0.51, 0.51, 4.75)
    for (const [y, r, h, c] of [
      [0.75, 0.41, 0.42, stone],
      [2.81, 0.225, 3.84, red],
      [1.05, 0.26, 0.12, gold],
      [4.28, 0.29, 0.093, gold],
      [4.52, 0.37, 0.28, wood],
    ]) {
      add(cylinder, c, p.x, y, p.z, r, h, r)
    }
    for (const [r, y, w, h, d, c] of [
      [3.09, 4.03, 3.62, 0.25, 0.25, red],
      [3.09, 4.57, 4.16, 0.25, 0.43, wood],
      [3.09, 4.68, 4.62, 0.09, 0.47, gold],
      [1.89, 5.93, 2.36, 1.5, 0.22, wood],
    ]) {
      const q = radial(m, r, y)
      box(q.x, q.y, q.z, w, h, d, c, m)
    }
    for (let k = -4; k <= 4; k++) {
      const q = radial(m, 2.024, 5.94)
      box(q.x + k * 0.222 * cos(m), q.y, q.z - k * 0.222 * sin(m), 0.08, 1.27, 0.12, red, m)
    }
    for (let j = 0; j < 3; j++) {
      const q = radial(a, 3.77 + j * 0.26, 4.33 + j * 0.215)
      box(q.x, q.y, q.z, 1.13 + j * 0.46, 0.19, 0.56, red, a)
    }
    pole(radial(a, 2.6, 4.34), radial(a, 5.89, 5.35), 0.13, red)
    if (i !== 1 && i !== 4) {
      const q = radial(m, 3.13, 1.06)
      box(q.x, q.y, q.z, 3.22, 0.19, 0.64, wood, m)
      box(q.x, 1.83, q.z, 3.43, 0.12, 0.17, red, m)
      for (let j = -4; j <= 4; j++)
        box(q.x + cos(m) * j * 0.34, 1.47, q.z - sin(m) * j * 0.34, 0.084, 0.74, 0.1, red, m)
    }
  }
  for (const [r, y, top, h] of [
    [6.12, 4.99, 2.03, 1.15],
    [4.17, 6.74, 0.18, 1.95],
  ]) {
    const sections = Array.from({ length: 6 }, (_, i) => (u, t) => {
      const a = ((i + 0.5) * PI) / 3,
        l = r + (top - r) * t
      return [l * (sin(a) * 0.8660254 + cos(a) * u * 0.5), l * (cos(a) * 0.8660254 - sin(a) * u * 0.5)]
    })
    canopy(b, X, y, Z, sections, r / 2, r - top, h)
  }
  add(cylinder, dark, X, 8.79, Z, 0.2, 0.81, 0.2)
  blob(X, 9.11, Z, 0.29, 0.43, 0.29, gold)
  box(X + 3.27, 4.01, Z, 2.22, 0.79, 0.17, gold, PI / 2)
  card(
    X + 3.37,
    4.01,
    Z,
    2.13,
    0.71,
    sign('爱 晓 亭', 600, 195, '#ffdb83', '#1b4047', 'KaiTi,serif'),
    PI / 2,
  )
  shade(X, Z, 16, 16, 0.087)
  for (let side of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const x = X + 7 + i * 0.91,
        z = Z + side * (4.38 + sin(i * 1.38))
      blob(x, 0.33, z, 0.9, 0.52 + 0.31 * cos(i), 0.89, i % 2 ? '#9b9789' : '#b6ad99')
      flowers(x, 0.65, z + side * 0.8, 2, 1.46, i % 3)
    }
  // Four stone piers and a stack of five individually pitched roofs.
  function roof(x, y, z, r, d, h) {
    const faces = []
    for (const k of [-1, 1]) {
      faces.push((u, t) => [u * (r - t * d), k * d * (1 - t)])
      faces.push((u, t) => [k * (r - t * d), u * d * (1 - t)])
    }
    canopy(b, x, y, z, faces, r, d, h)
    box(x, y + h, z, (r - d) * 2 + 0.42, 0.32, 0.35, dark)
    for (const k of [-1, 1]) blob(x + k * (r - d), y + h + 0.18, z, 0.15, 0.31, 0.17, dark)
  }
  const north = -1005
  plinth(26, north, 54, 42, 0, 0.083)
  for (const k of [-1, 1]) {
    for (const dx of [6, 14]) {
      const x = 26 + k * dx,
        h = dx === 6 ? 10.72 : 7.3
      solid(x, north, 1.59, 2.07, h)
      box(x, h / 2, north, 1.3, h, 1.64, ivory)
      for (const [y, w, t] of [
        [0.32, 1.83, 0.53],
        [0.75, 1.54, 0.29],
        [5.52, 1.53, 0.23],
        [6.91, 1.66, 0.31],
        [h - 0.42, 1.83, 0.38],
      ]) {
        box(x, y, north, w, t, w + 0.29, stone)
        box(x, y + t / 2, north, w + 0.07, 0.071, w + 0.42, ivory)
      }
      for (const s of [-1, 1])
        for (const j of [-1, 1]) box(x + j * 0.51, 3.13, north + s * 0.84, 0.06, 4.26, 0.06, stone)
    }
    roof(26 + k * 10, 7.93, north, 5.61, 2.25, 1.02)
    roof(26 + k * 7.53, 10.14, north, 3.71, 2.12, 1.14)
  }
  function lattice(x, y, w) {
    box(x, y, north, w, 1.43, 1.16, wood)
    for (const s of [-1, 1]) {
      for (let i = 0; i < w - 1; i++)
        for (const r of [-1, 1])
          box(x - w / 2 + 1 + i, y, north + s * 0.632, 0.086, 1.67, 0.086, ivory, 0, 0, r * 0.66)
      for (let j of [-1, 1]) {
        box(x, y + j * 0.79, north, w + 0.39, 0.34, 1.66, ivory)
        box(x, y + j * 0.67, north, w + 0.4, 0.11, 1.73, red)
      }
    }
  }
  for (const k of [-1, 1]) lattice(26 + k * 10, 6.5, 7)
  lattice(26, 7.77, 11)
  lattice(26, 9.83, 11)
  box(26, 11.96, north, 10.79, 2.77, 1.92, ivory)
  for (const k of [-1, 1]) {
    box(26, 11.99, north + k * 1.02, 8.65, 2.16, 0.25, gold)
    card(
      26,
      12,
      north + k * 1.16,
      8.46,
      2,
      sign(
        k < 0 ? '江 南 大 学' : '江南第一学府',
        1000,
        230,
        '#ffe28f',
        '#17354e',
        'STXingkai,KaiTi,serif',
      ),
      k > 0 ? 0 : PI,
    )
    for (let j = -4; j <= 4; j++) {
      box(26 + j * 1.16, 13.29, north + k * 1.26, 0.42, 0.4, 1.03, red)
      box(26 + j * 1.16, 13.54, north + k * 1.38, 0.81, 0.17, 1.32, wood)
    }
  }
  roof(26, 13.99, north, 7.62, 2.64, 1.17)
  solid(26, north, 12, 2.81, 15.2, 6.81)
  // The southern entrance is a broad travertine colonnade.
  const south = 793
  plinth(26, 826, 36, 42, 0, 0.053)
  box(26, 0.069, 830, 13, 0.044, 42, '#83919a')
  for (const side of [-1, 1]) {
    box(26 + 6.3 * side, 0.1, 830, 0.15, 0.02, 42, ivory)
    for (let i = 0; i < 5; i++) {
      const z = 810 + i * 8.56
      tree(26 + side * 13.4, z, i === 2 ? 2 : 1, 1.17)
      box(26 + side * 13.4, 0.23, z, 4.55, 0.35, 6.66, stone)
      box(26 + side * 13.4, 0.46, z, 4.3, 0.16, 6.31, '#699856')
    }
  }
  for (let i = 0; i < 6; i++) box(26, 0.1, 816 + 6 * i, 0.15, 0.02, 3, ivory)
  for (const k of [-1, 1]) {
    for (const offset of [7.68, 16.48, 24.2]) {
      const x = 26 + k * offset
      solid(x, south, 2.35, 2.7, 12)
      box(x, 5.82, south, 1.98, 11.54, 2.28, '#e1ceb1')
      for (const y of [0.45, 1.07, 10.61, 11.22]) box(x, y, south, 2.45, 0.39, 2.83, stone)
      for (let i = -3; i <= 3; i++)
        for (const side of [-1, 1])
          box(x + 0.273 * i, 5.77, south + side * 1.151, 0.07, 9.18, 0.069, '#a9957f')
      for (let i = 0; i < 6; i++) box(x, 1.79 + i * 1.53, south, 2.03, 0.046, 2.37, stone)
    }
    box(26 + k * 20.5, 9.85, south, 10, 1.15, 4.15, ivory)
    for (let j = -2; j <= 2; j++)
      flowers(26 + k * (16.53 + j * 1.4), 0.71, south + 2.34, 2.4, 1.57, j % 2 ? 1 : 0)
    for (let i = 0; i < 5; i++) tree(26 + k * 22.7, 771 - i * 10.46, i % 2, 1.37)
  }
  box(26, 12.49, south, 55.2, 2.43, 4.43, '#cbb799')
  box(26, 13.75, south, 56.3, 0.4, 5.27, ivory)
  box(26, 11.3, south, 55.75, 0.24, 5.12, stone)
  for (const k of [-1, 1]) {
    card(
      26,
      12.57,
      south + k * 2.26,
      13.1,
      2.17,
      sign('江 南 大 学', 1210, 202, '#ffeb9a', '', 'STXingkai,KaiTi,serif'),
      k > 0 ? 0 : PI,
    )
    solid(26 + k * 15.9, south, 19.6, 4.41, 13.95, 9)
  }
  solid(26, south, 15.6, 4.41, 13.95, 11.17)
  for (const [z, sg] of [
    [north, 1],
    [south, -1],
  ])
    for (const k of [-1, 1]) {
      for (let i = 0; i < 9; i++) {
        const x = 26 + k * 18.61,
          Z = z + sg * (7 + i * 2.07)
        blob(x, 0.55, Z, 1.57, 0.72, 1.42, '#57864b')
        flowers(x, 1, Z, 2.34, 1.08, i % 3)
      }
    }
}
