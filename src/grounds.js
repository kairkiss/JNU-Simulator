import * as T from 'three'
import { PI, cos, sin, sign, rand, V } from './art.js'
import {
  approach,
  buildings,
  courts,
  tracks,
  sites,
  roads,
  waterAt,
  inside,
  bounds,
  onRoad,
} from './layout.js'

export function grounds(b, solid, plinth, tree, flowers, leaves) {
  const { pole, box, add, card, blob, shade } = b
  const steel = '#53697a',
    pale = '#eee5d2',
    white = '#fffcf3',
    jade = '#266967'
  const disc = new T.CylinderGeometry(1, 1, 1, 56)
  // Grandstand follows the straightaways and bends of the main track.
  for (const [x, z, count, step] of [
    [158, -673, 13, 9.6],
    [355, -642, 14, 8.7],
    [89, -499, 14, 9.4],
    [36, -674, 33, 9.3],
    [411, -655, 5, 8.1],
  ]) {
    for (let i = 0; i < count; i++) {
      const Z = z + i * step
      if (
        !onRoad(x, Z, 1.1) &&
        !approach(x, Z) &&
        !courts.some(([u, v, w, d]) => Math.abs(x - u) < w / 2 + 1 && Math.abs(Z - v) < d / 2 + 1) &&
        Math.hypot(x - 149, Z + 413) > 54
      )
        tree(x, Z, i % 6 === 2 ? 2 : 0, 1.12)
    }
  }
  for (let i = 0; i < 128; i++) {
    // Arc length parametrisation keeps adjacent seating blocks aligned.
    const step = (4 * 39 + 2 * PI * 62) / 128
    const quarter = (i % 32) * step
    const t = Math.floor(i / 32) % 2 === 0 ? quarter : 32 * step - quarter
    const a = Math.max(0, (t - 39) / 62)
    const c = cos(a) * (i > 32 && i < 96 ? -1 : 1),
      s = sin(a) * (i >= 64 ? -1 : 1)
    const angle = Math.atan2(c, s)
    const pos = (r, y) =>
      new V(268 + (62 + r) * c, y, -549 + (i < 64 ? 1 : -1) * Math.min(39, t) + (62 + r) * s)
    const block = (r, y, w, h, d, m) => {
      const v = pos(r, y)
      box(v.x, v.y, v.z, w, h, d, m, angle)
    }

    const door = i % 16 === 0 || i === 31 || i === 33
    if (!door) {
      block(8.94, 3.32, step * 1.28, 6.65, 1.13, steel)
      for (let j = 0; j < 7; j++) {
        const col =
          i % 8 === 0 ? white : ['#217b9e', '#e4ad47', '#369ab7', '#f8d473'][Math.floor(i / 8) % 4]
        block(0.34 + j * 1.3, 0.65 + j * 0.86, step * 1.17, 0.49, 1.91, col)
        block(0.34 + j * 1.3, 0.37 + j * 0.86, step * 1.18, 0.56, 1.92, pale)
      }
      block(9.27, 5.38, step * 1.2, 2.13, 0.74, steel)
      block(9.43, 6.65, step * 1.2, 0.59, 1.62, white)
      block(8.93, 1.76, step * 1.2, 3.57, 1.19, '#788990')
      block(9.68, 3.26, step * 1.19, 0.22, 0.72, white)
      block(9.71, 4.75, step * 1.15, 1.98, 0.42, '#48788b')
      for (let k = -1; k <= 1; k++) {
        const v = pos(10, 0)
        box(
          v.x + cos(angle) * k * step * 0.34,
          4.76,
          v.z - sin(angle) * k * step * 0.34,
          0.119,
          2.17,
          0.19,
          white,
          angle,
        )
      }
      if (i % 4 === 2) {
        block(9.72, 1.49, 2.23, 2.98, 0.32, '#385366')
        block(9.95, 1.51, 0.094, 3.07, 0.14, pale)
      }
      if (i % 2 === 1) {
        block(10.42, 3.6, 0.91, 7.33, 1.65, pale)
        const p = pos(9, 0)
        solid(p.x, p.z, step * 1.73, step * 1.73, 7)
      }
    } else {
      block(9, 6.05, step * 1.39, 1.77, 2.52, pale)
      block(9.48, 6.99, step * 1.69, 0.35, 3.66, white)
      if (i % 16 === 0)
        card(
          pos(10.41, 0).x,
          5.94,
          pos(10.41, 0).z,
          1.21,
          0.83,
          sign(String(i / 16 + 1).padStart(2, '0'), 168, 107, white, jade),
          angle,
        )
    }
  }
  for (const k of [-1, 1]) {
    const x = 268 + k * 12
    box(x, 7.51, -439.1, 17.52, 1.88, 1.75, white)
    card(x, 7.51, -438.17, 15.97, 1.52, sign(k < 0 ? '江 南 大 学' : '体 育 中 心', 1024, 148, jade))
    for (const dx of [-5.74, 5.74]) box(x + dx, 5.36, -439.22, 0.44, 3.33, 0.44, steel)
  }
  for (let k of [-1, 1]) {
    const z = -549 + k * 55.5
    for (let s of [-1, 1]) pole(new V(268 + 3.7 * s, 0.1, z), new V(268 + 3.7 * s, 2.56, z), 0.08, white)
    box(268, 2.55, z, 7.56, 0.16, 0.16, white)
    for (let j = 0; j < 2; j++) {
      let w = j ? 40 : 18,
        d = j ? 16 : 5.5
      box(268, 0.166, z - k * d, w, 0.03, 0.175, white)
      for (const s of [-1, 1]) box(268 + s * w * 0.5, 0.166, z - k * d * 0.5, 0.175, 0.03, d, white)
    }
  }
  for (let j = -4; j < 5; j++)
    box(268 + j * 7.9, 0.127, -549, 7.9, 0.012, 112, j % 2 ? '#6ab961' : '#72bf65')
  const X = -225,
    Z = -34
  // Hexagonal pavilion with upturned corners on the lake island.
  const hex = new T.CylinderGeometry(1, 1, 1, 6)
  add(hex, pale, X, 0.31, Z, 5.46, 0.54, 5.46)
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3,
      x = X + 3.39 * sin(a),
      z = Z + 3.39 * cos(a)
    box(x, 2.43, z, 0.41, 4.62, 0.41, '#87442f', a)
    pole(new V(x, 3.8, z), new V(X + 5.86 * sin(a), 4.96, Z + 5.86 * cos(a)), 0.146, steel)
    solid(x, z, 0.47, 0.47, 4.8)
  }
  for (let i = 0; i < 7; i++)
    add(hex, i % 2 ? steel : '#374e5c', X, 4.68 + i * 0.36, Z, 5.87 - i * 0.74, 0.4, 5.87 - i * 0.74)
  blob(X, 7.4, Z, 0.28, 0.62, 0.28, '#da9e44')
  for (let i = 0; i < 23; i++) {
    const x = -270 + i * 2,
      z = -79 + i * 2.04
    box(x, 0.064, z, 3.1, 0.093, 2.92, '#bb9066', 0.78)
  }
  // Wooden footbridges and guard rails along canal crossings
  for (const [x, z, d, a] of [
    [-376, -58, 24, -0.14],
    [-53, -260, 55, PI / 2],
    [-44, -691, 30, PI / 2],
    [-114, 467, 30, PI / 2],
    [-163, 315, 24, PI / 2],
  ]) {
    for (let side of [-1, 1]) {
      const l = x + side * 5.28 * cos(a),
        m = z - side * 5.28 * sin(a)
      box(l, 1.01, m, 0.14, 0.16, d, steel, a)
      for (let i = -d / 2; i <= d / 2; i += 2.4) {
        const u = l + i * sin(a),
          v = m + i * cos(a)
        box(u, 0.57, v, 0.26, 1.08, 0.26, pale, a)
      }
    }
  }
  // Arcaded shelter next to the Xie residence.
  for (let j = 0; j <= 18; j++) {
    const a = (j - 9) * 0.135,
      x = 195 + 33 * sin(a),
      z = 561 - 33 * cos(a)
    box(x, 4.23, z, 4.91, 0.42, 7.83, '#7196aa', -a)
    for (const k of [-1, 1]) {
      const u = x + k * 2.78 * sin(a),
        v = z - k * 2.78 * cos(a)
      box(u, 2.11, v, 0.36, 4.22, 0.36, white, -a)
      solid(u, v, 0.36, 0.36, 4.34)
    }
  }
  for (let j = 0; j < 2; j++)
    add(disc, j ? '#66a852' : pale, 195, 0.096 + j * 0.19, 568, 22 - j, 0.16, 22 - j)
  for (let j = 0; j < 22; j++)
    flowers(195 + 19.5 * cos(j * 0.286), 0.65, 568 + 19.5 * sin(j * 0.286), 2.7, 1.22, j % 3)
  // Parking and planting rows north of Wenhao Hall
  plinth(337, -153, 107, 69, 0, 0.071)
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 19; j++) {
      const x = 291 + 17 * i,
        z = -181 + 3.16 * j
      box(x, 0.093, z, 5.68, 0.02, 0.098, white)
      if (j % 6 === 1) {
        box(x, 0.19, z + 1.42, 5.87, 0.24, 2.38, '#7db551')
        if (i !== 2 && i !== 3) tree(x, z + 1.42, 0, 0.9)
      } else if ((i + j) % 3 === 0 && Math.abs(z + 164) > 5) {
        const c = ['#faf6ed', '#b04642', '#7595ac', '#48667a'][j % 4]
        box(x, 0.55, z + 1.53, 4.26, 0.73, 1.92, c)
        box(x, 1.076, z + 1.53, 2.56, 0.62, 1.81, steel)
        box(x, 1.427, z + 1.53, 2.37, 0.116, 1.91, c)
        for (let k of [-1, 1])
          for (let l of [-1, 1])
            blob(x + 1.44 * k, 0.36, z + 1.53 + l * 0.91, 0.346, 0.346, 0.163, '#2f3a45')
        solid(x, z + 1.53, 4.3, 1.91, 1.46)
      }
    }
  // Paths and low garden beds at the southern research precinct.
  for (const [x, z] of [
    [-514, -94],
    [-290, -590],
    [-96, 255],
    [183, 70],
  ]) {
    const wide = x === -96 ? 40 : 19
    for (let j = 0; j < 32; j++) {
      const a = (j * PI) / 16,
        X = x + sin(a) * wide,
        Z = z + cos(a) * wide
      plinth(X, Z, wide * 0.216, 2.46, a, 0.073)
      if (j % 4 === 0) {
        tree(X + sin(a) * 4, Z + cos(a) * 4, j % 3, 1.09)
        flowers(X - sin(a) * 3, 0.74, Z - cos(a) * 3, 3.08, 1.51, j % 3)
      }
    }
  }
  // Glazed canopies and stop names from the campus shuttle map.
  for (const [x, z, a, name] of [
    [-53, -699, 0, '第一食堂'],
    [34, -533, PI / 2, '体育中心'],
    [276, -288, PI / 2, '校医院'],
    [258, -62, -PI / 2, '世纪广场'],
    [258, 61, -PI / 2, '世纪广场'],
    [255, 283, -PI / 2, '第二教学楼'],
    [255, 612, -PI / 2, '第四食堂'],
    [7, 475, 0, '第三食堂'],
    [-272, 459, PI, '溪苑'],
    [-333, -695, PI, '梅园公寓'],
    [-527, -785, 0, '桂园公寓'],
    [-462, 112, -PI / 2, '无锡医学院'],
    [-441, 169, PI / 2, '生命科学与健康工程学院'],
    [-385, -278, -PI / 2, '机电中心'],
    [-364, -375, PI / 2, '环境与生态学院'],
  ]) {
    const c = cos(a),
      s = sin(a)
    const beam = (u, y, v, w, h, d, m) => box(x + c * u + s * v, y, z - s * u + c * v, w, h, d, m, a)
    for (let k of [-1, 1]) {
      beam(k * 3.32, 1.61, 0, 0.13, 3.21, 0.14, steel)
      solid(x + c * k * 3.32, z - s * k * 3.32, 0.17, 0.17, 3.19)
      beam(k * 1.75, 0.29, 0.71, 0.17, 0.56, 0.69, steel)
    }
    beam(0, 3.27, 0.71, 7.72, 0.22, 2.92, steel)
    beam(0, 3.42, 0.71, 7.89, 0.12, 3.04, '#8ab3bf')
    beam(0, 0.59, 0.67, 4.24, 0.12, 0.62, '#b87949')
    beam(0, 2.48, 0.06, 6.55, 0.89, 0.17, jade)
    for (const k of [-1, 1])
      card(
        x + s * 0.18 * k,
        2.48,
        z + c * 0.18 * k,
        5.95,
        0.66,
        sign(name + '站', 672, 94, white),
        a + (k < 0 ? PI : 0),
      )
  }
  // Plant along street edges and fill out woodland with lighter, distant clusters.
  const avoid = (x, z) =>
    approach(x, z) ||
    waterAt(x, z) ||
    onRoad(x, z, 1.05) ||
    !inside(bounds, x, z) ||
    (x > 0 && z > -335 && z < 348) ||
    (x > 40 && z < -340 && z > -697) ||
    (x < -480 && z < -387 && z > -580) ||
    (Math.abs(x + 217) < 76 && Math.abs(z + 27) < 75) ||
    buildings.some(([a, b, w, d]) => Math.abs(a - x) < w / 2 + 2.4 && Math.abs(b - z) < d / 2 + 2.4) ||
    sites.some(([, a, b]) => Math.hypot(a - x, b - z) < 11) ||
    courts.some(([a, b, w, d]) => Math.abs(x - a) < w / 2 + 1.4 && Math.abs(z - b) < d / 2 + 1.4) ||
    tracks.some(([a, b, w, d]) => Math.hypot(x - a, Math.max(0, Math.abs(z - b) - d + w)) < w + 12)
  for (const [w, ...points] of roads) {
    if (w < 8) continue
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        [X, Z] = points[i],
        d = Math.hypot(X - x, Z - z)
      for (let j = 6; j < d - 3; j += 10.5)
        for (let side of [-1, 1]) {
          const u = x + ((X - x) * j + side * (Z - z) * (w / 2 + 2.76)) / d,
            v = z + ((Z - z) * j - side * (X - x) * (w / 2 + 2.76)) / d
          if (avoid(u, v)) continue
          tree(u, v, j % 4 === 0 ? 2 : 1, 0.82 + rand() * 0.51)
          if (j % 3 === 0) flowers(u, 0.61, v, 2.4, 1.24, i % 3)
        }
    }
  }
  for (let i = 0; i < 8700; i++) {
    const x = rand() * 1420 - 945,
      z = rand() * 1870 - 1050
    if (avoid(x, z)) continue
    const h = 5.2 + rand() * 6.1,
      k = i % 7 === 1 ? 2 : i % 2
    box(x, h * 0.31, z, 0.28, h * 0.62, 0.29, '#654c3a')
    for (let j = 0; j < 3; j++)
      card(x, h * 0.71, z, h * 1.04, h * 0.79, leaves[k], (j * PI) / 3, 0.07, 0, true)
    shade(x, z, h * 0.94, h * 0.88, 0.075)
    solid(x, z, 0.28, 0.28, h * 0.61)
  }
}
