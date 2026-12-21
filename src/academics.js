import { PI, V, sin, cos, sign, canvas, rand, pick } from './art.js'
import { glazing } from './library.js'
import { halls, onRoad, waterAt } from './layout.js'
import * as T from 'three'

// Courtyards, teaching wings and covered passages. Both complexes share precast
// details, but have different footprints, entrances, glazing and infill panels.
export function academics(b, solid, plinth, tree, flowers, leaves) {
  const { box, card, shade, pole, add, blob } = b
  const windows = glazing(),
    pale = '#fff1d7',
    stone = '#d4c4aa',
    slate = '#495963',
    silver = '#a6afb3',
    jade = '#286466'
  const grille = new T.MeshLambertMaterial({
    map: canvas(128, 256, (c) => {
      c.fillStyle = '#4a6071'
      c.fillRect(0, 0, 128, 256)
      for (let i = 0; i < 26; i++) {
        c.fillStyle = '#bbbfbe'
        c.fillRect(0, i * 10, 128, 4)
      }
    }),
  })
  function block(x, z, w, d, n, id, lift = 0) {
    const st = 3.91,
      h = n * st,
      wall = id === 1 ? '#ede3cf' : '#efe4d9',
      trim = id === 1 ? '#baa283' : '#9c8175'
    box(x, lift + h / 2, z, w, h, d, wall)
    box(x, lift + 0.36, z, w + 0.21, 0.71, d + 0.23, trim)
    box(x, lift + h, z, w + 0.94, 0.31, d + 0.86, slate)
    box(x, lift + h + 0.25, z, w + 0.55, 0.23, d + 0.5, pale)
    box(x, lift + h + 0.42, z, w - 0.56, 0.18, d - 0.56, '#8b9497')
    if (!lift) solid(x, z, w, d, h)
    else {
      solid(x, z, w, d, h + lift, lift)
      for (let a of [-1, 1])
        for (let k of [-1, 1]) {
          const X = x + a * (w / 2 - 1.09),
            Z = z + k * (d / 2 - 1.09)
          box(X, lift * 0.5, Z, 0.91, lift, 0.91, pale)
          box(X, 0.456, Z, 1.23, 0.91, 1.23, stone)
          solid(X, Z, 0.93, 0.93, lift)
        }
    }
    shade(x, z, w + 12, d + 11, 0.096)
    for (let q = 0; q < 4; q++) {
      const angle = (q * PI) / 2,
        dx = cos(angle),
        dz = -sin(angle),
        len = q % 2 ? d : w,
        depth = q % 2 ? w : d
      const X = x - (dz * depth) / 2,
        Z = z + (dx * depth) / 2
      const band = (u, y, f, l, height, r, mat) =>
        box(X + dx * u - dz * f, y + lift, Z + dz * u + dx * f, l, height, r, mat, angle)
      const pane = (u, y, f, l, height, m) =>
        card(X + dx * u - dz * f, lift + y, Z + dz * u + dx * f, l, height, m, angle)
      const count = Math.max(2, Math.round(len / 4.1)),
        step = (len - 0.64) / count
      const narrow = len < 23 && !lift
      band(0, h - 0.27, 0.1, len, 0.16, 0.52, trim)
      band(0, h + 0.41, 0.06, len, 0.53, 0.36, pale)
      for (let j = 0; j < n; j++) {
        let y = j * st + 2.03
        band(0, y - 1.42, 0.165, len, 0.22, 0.62, stone)
        band(0, y + 1.27, 0.168, len, 0.16, 0.64, pale)
        for (let i = 0; i < count; i++) {
          let u = (i + 0.5 - count / 2) * step
          const end = narrow && (i === 0 || i === count - 1)
          pane(
            u,
            y,
            0.075,
            step - (end ? 1.68 : 0.43),
            2.52,
            end ? grille : windows[(j + i + id) % 6 === 0 ? 1 : 0],
          )
          if (!end) band(u, y - 1.22, 0.093, step - 0.29, 0.13, 0.46, slate)
        }
      }
      for (let i = 0; i <= count; i++) {
        const major = i % 3 === 0 || i === count
        band(
          (i - count / 2) * step,
          h / 2,
          0.2,
          major ? 0.57 : 0.235,
          h - 0.22,
          major ? 1 : 0.48,
          major ? wall : pale,
        )
      }
      if (!lift && len > 30) {
        for (let s of [-1, 1]) {
          const u = s * (len * 0.5 - step * 1.51)
          band(u, h * 0.52, 0.63, step * 0.95, h * 1.04, 1.22, stone)
          for (let j = 0; j < n; j++) {
            pane(u, 2.18 + j * st, 1.314, step * 0.74, 2.88, windows[1])
            band(u, 0.62 + j * st, 1.28, step * 0.91, 0.128, 0.43, slate)
          }
          band(u, h + 0.97, 0.62, step + 1.05, 0.33, 2.55, pale)
        }
      }
    }
    if (w > 32 && !lift) {
      for (let i = -1; i <= 1; i++) {
        let X = x + i * w * 0.322
        box(X, h + 1.03, z, 4.24, 1.3, 3.5, silver)
        box(X, h + 1.79, z, 4.56, 0.29, 3.8, pale)
        for (let s of [-1, 1]) card(X, h + 1.04, z + s * 1.761, 3.7, 0.96, grille, s === 1 ? 0 : PI)
      }
    }
  }
  for (const hall of halls) block(...hall)
  // Silhouettes seen from the bridge: solid stair cores and open roof frames.
  const numerals = [null, '①', '②'].map((c) => c && sign(c, 320, 320, '#694934', '', 'Arial, sans-serif'))
  for (const [x, z, d, h, k, id] of [
    [96, -94, 21, 20, -1, 1],
    [237, -94, 21, 20, 1, 1],
    [97, -139, 20, 20, -1, 1],
    [39, 193, 18, 16, -1, 2],
    [43, 229, 24, 20, -1, 2],
    [48, 280, 19, 20, -1, 2],
    [247, 229, 24, 20, 1, 2],
    [247, 280, 19, 20, 1, 2],
  ]) {
    box(x, h * 0.51, z, 5.18, h * 1.02, d + 0.52, pale)
    box(x + k * 2.65, h * 0.5, z, 0.23, h, d * 0.38, '#ded1b8')
    card(x + k * 2.8, h - 3.33, z, 4.55, 4.55, numerals[id], (k * PI) / 2)
    for (let j = 0; j < 4; j++) {
      for (let s of [-1, 1])
        card(x + k * 2.61, 2 + j * 3.62, z + s * d * 0.34, 1.3, 2.37, windows[1], (k * PI) / 2)
    }
    box(x, h + 0.55, z, 5.65, 0.33, d + 1.06, stone)
    solid(x, z, 5.18, d + 0.53, h)
    const X = x - k * 6.3
    for (let s of [-1, 1]) {
      box(X + s * 2.52, h + 1.92, z, 0.51, 4.1, d - 0.4, pale)
      box(X + s * 2.52, h + 5.46, z, 0.61, 0.88, d, stone)
      for (let i = -2; i <= 2; i++)
        box(X + s * 2.52, h + 4.36, z + (i * (d - 0.88)) / 4, 0.44, 2.37, 0.46, pale)
    }
    box(X, h + 3.96, z, 6.27, 0.33, d + 0.08, slate)
    box(X, h + 6, z, 6.22, 0.24, d + 0.21, pale)
    for (let s of [-1, 1]) box(X, h + 1.79, z + s * (d / 2 - 0.41), 4.96, 3.66, 0.49, stone)
  }
  // The entrances retain a column-free ground passage.
  function portal(x, z, s, id) {
    const angle = s === 1 ? 0 : PI,
      name = id === 1 ? '第一教学楼' : '第二教学楼'
    const size = id === 1 ? 20.3 : 21.7
    for (let k of [-1, 1]) {
      const X = x + (k * size) / 2
      if (id === 1) {
        const u = X + k * 3.42
        box(u, 12.34, z, 4.32, 24.68, 5.64, stone)
        solid(u, z, 4.32, 5.64, 24.68)
        for (let i = 0; i < 6; i++) {
          const y = 2.11 + i * 4
          card(u, y, z + 2.85, 3.51, 3.73, windows[2])
          box(u, y, z + 2.98, 0.22, 5.04, 0.21, pale, 0, 0, k * (i % 2 ? -0.706 : 0.706))
          box(u, y + 1.88, z + 2.97, 4.18, 0.25, 0.56, pale)
        }
        box(u, 24.94, z, 4.77, 0.64, 6.22, stone)
      }
      box(X, 13, z, 2.34, 26, 4.4, pale)
      box(X, 13, z + s * 2.24, 0.99, 24, 0.16, stone)
      box(X, 0.64, z, 2.53, 1.28, 4.84, slate)
      solid(X, z, 2.34, 4.4, 26)
      for (let j = 0; j < 6; j++) box(X, 3.5 + j * 3.85, z + s * 2.36, 1.06, 0.092, 0.18, slate)
      for (let j = 0; j < 3; j++) {
        const u = X + k * (2.38 + j * 1.29)
        box(u, 10, z - s * 1.03, 0.27, 20, 0.41, stone)
      }
    }
    box(x, 25.59, z, size + 3.2, 1.57, 4.86, pale)
    box(x, 26.43, z, size + 3.64, 0.2, 5.12, slate)
    box(x, 13.89, z - s * 1.1, size - 1.17, 16.51, 1.02, slate)
    for (let k = -3; k <= 3; k++) {
      let X = x + k * 2.62
      for (let j = 0; j < 4; j++) card(X, 8 + j * 3.8, z - s * 0.53, 2.51, 3.66, windows[2], angle)
      box(X + 1.29, 13.97, z - s * 0.41, 0.116, 15.63, 0.29, silver)
    }
    box(x, 6.03, z + s * 0.86, size + 1, 0.64, 6.16, slate)
    box(x, 6.44, z + s * 0.86, size + 1.27, 0.18, 6.35, pale)
    box(x, 7.82, z + s * 0.12, 12.96, 2.36, 0.55, jade)
    card(
      x,
      7.83,
      z + s * 0.43,
      11.98,
      2.23,
      sign(name, 1152, 202, '#ffedb9', '', 'STXingkai,KaiTi,serif'),
      angle,
    )
    for (let k = -3; k <= 3; k++) box(x + k * 2.58, 5.68, z + 2 * s, 1.38, 0.132, 0.49, '#fff1c5')
    if (id === 2) {
      for (let j = -4; j <= 4; j++) {
        box(x + j * 2.06, 16.94, z + s * 0.116, 0.23, 14.56, 0.57, pale)
        box(x + j * 2.06, 24.17, z + s * 0.49, 0.23, 0.21, 2.32, slate)
      }
      box(x, 24.34, z + s * 0.76, size, 0.3, 2.54, stone)
    } else {
      for (let j = 0; j < 4; j++) box(x, 10.1 + j * 3.76, z + s * 0.18, size - 0.89, 0.23, 1.21, pale)
    }
    for (let k of [-1, 1]) {
      for (let j = 0; j < 6; j++)
        box(x + k * 7.83, 5.61, z - s * (j * 2.71 + 2.7), 0.3, 0.13, 1.91, '#fff5cf')
      const X = x + k * 13.4,
        Z = z + s * 9.42
      box(X, 0.285, Z, 5.9, 0.58, 4.18, stone)
      solid(X, Z, 5.9, 4.18, 0.58)
      box(X, 0.7, Z, 5.54, 0.29, 3.75, '#508943')
      if (s === 1)
        for (let k = 0; k < 3; k++) card(X, 1.51, Z, 4.45, 2.42, leaves[id === 2 ? 1 : 2], (k * PI) / 3)
      for (let i = -1; i <= 1; i++) {
        flowers(X + i * 1.71, 1.03, Z + s * 1.33, 1.99, 1.25, id === 2 ? 1 : 2)
        card(X + i * 1.71, 1.06, Z, 2.8, 1.34, leaves[0])
      }
    }
    solid(x, z, size, 4.2, 26, 5.58)
  }
  portal(163.5, -86, 1, 1)
  portal(160, 291, 1, 2)
  portal(139.5, 214, -1, 2)
  // Bridges over the walkways and recessed entrance lobbies.
  for (let [x, z, s, id] of [
    [125, -129, 1, 1],
    [216, -83, 1, 1],
    [102, 217, -1, 2],
    [207, 289.5, 1, 2],
    [62, 217, -1, 2],
    [58, 202, 1, 2],
  ]) {
    const a = s === 1 ? 0 : PI
    box(x, 2.37, z, 9, 4.74, 1.26, slate)
    box(x, 4.49, z + s * 1.28, 10, 0.31, 4.24, pale)
    box(x, 4.73, z + s * 1.22, 10.3, 0.19, 4.5, slate)
    for (let k of [-1, 1]) {
      box(x + 4.2 * k, 2.14, z + s * 2.78, 0.38, 4.3, 0.53, silver)
      solid(x + 4.2 * k, z + s * 2.78, 0.39, 0.52, 4.55)
    }
    for (let k = -2; k <= 2; k++) {
      card(x + k * 1.6, 1.67, z + s * 0.66, 1.51, 3.2, windows[1], a)
      box(x + k * 1.6, 1.32, z + s * 0.69, 1.54, 0.115, 0.055, stone)
    }
    card(
      x,
      3.82,
      z + s * 0.68,
      6.46,
      0.782,
      sign(id === 1 ? '第一教学楼' : '第二教学楼', 720, 90, '#fff4ce', jade),
      a,
    )
    solid(x, z, 9, 1.32, 4.77)
  }
  // Landscaped courts are sheltered by galleries on piers.
  plinth(163, -83, 34, 21, 0)
  plinth(159, 303, 61, 25, 0)
  plinth(140, 206, 42, 21, 0)
  plinth(92, 230, 4, 102, 0)
  for (const [x, z, w, d] of [
    [140, -110, 19, 7],
    [124, -124, 23, 5],
    [181, -126, 15, 5],
    [103, 247, 55, 8],
    [110, 265, 43, 6],
    [170, 247, 17, 8],
    [208, 247, 27, 8],
    [209, 265, 28, 7],
    [191, 202, 47, 6],
    [116, 300, 39, 5],
    [212, 300, 46, 5],
  ]) {
    box(x, 0.147, z, w, 0.27, d, stone)
    box(x, 0.294, z, w - 0.43, 0.081, d - 0.45, '#78b750')
    for (let j = 0; j < w / 7; j++) {
      const X = x - w / 2 + 3.47 + 6.67 * j
      if (X > x + w / 2 - 1.5) break
      tree(X, z, j % 3 === 0 ? 2 : 0, 1.14)
      for (let a = 0; a < 3; a++) card(X, 0.717, z, 4.1, 1.81, leaves[1], (a * PI) / 3)
      flowers(X, 0.63, z + d / 2 - 0.35, 3.1, 1.08, j % 3)
    }
  }
  // Slatted benches flank the main walkways without blocking the passages.
  for (const [x, z, dir] of [
    [135, -59, 1],
    [190, -60, 1],
    [130, -112, -1],
    [181, -114, -1],
    [147, 307, 1],
    [175, 302, 1],
    [162, 201, -1],
    [127, 251, 1],
    [198, 260, -1],
    [101, 261, -1],
  ]) {
    for (let k of [-1, 1]) {
      box(x + k * 1.14, 0.28, z, 0.146, 0.59, 0.76, slate)
      box(x + k * 1.14, 0.738, z - dir * 0.35, 0.145, 0.79, 0.119, slate)
    }
    for (let j = -2; j <= 2; j++) box(x, 0.557, z + 0.139 * j, 2.96, 0.097, 0.119, '#ab6b3c')
    for (let j = 0; j < 3; j++) box(x, 0.749 + 0.17 * j, z - 0.374 * dir, 2.96, 0.136, 0.125, '#bd8050')
    solid(x, z, 2.96, 0.81, 1.16)
    shade(x, z, 4.7, 1.6, 0.114)
  }
  const hoop = new T.TorusGeometry(0.328, 0.032, 6, 18)
  for (let [a, z] of [
    [54, 295],
    [91, 295],
    [181, 297],
    [207, -78],
    [109, 209],
    [202, 211],
  ]) {
    for (let i = 0; i < 11; i++) {
      const x = a + i * 1.26,
        c = pick(['#db853e', '#60abc3', '#335165', '#3a8269'])
      for (let s of [-1, 1]) {
        add(hoop, slate, x, 0.394, z + s * 0.54, 1, 1, 1, PI / 2)
        pole(new V(x, 0.39, z + s * 0.54), new V(x, 0.76, z + s * 0.33), 0.029, c)
        pole(new V(x, 0.39, z + s * 0.54), new V(x, 0.36, z), 0.029, slate)
      }
      box(x, 0.77, z, 0.059, 0.061, 0.78, c)
      box(x, 0.92, z - 0.3, 0.176, 0.098, 0.24, slate)
      pole(new V(x, 0.76, z + 0.323), new V(x, 1.106, z + 0.43), 0.032, silver)
      box(x, 1.12, z + 0.43, 0.522, 0.073, 0.094, slate)
    }
    solid(a + 6.3, z, 13.36, 1.88, 1.14)
  }
}
