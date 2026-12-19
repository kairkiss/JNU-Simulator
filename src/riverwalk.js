import { islands, waterAt, onRoad } from './layout.js'
import * as T from 'three'
import { crossings } from './crossings.js'
import { PI, V, sign } from './art.js'

// Miter adjoining deck edges. At a right angle the inside railing must end
// before the corner, or the two arms block a player walking around the bend.
function edge(p, prev, next, t, r) {
  const join = (near) => {
    if (!near) return [p.dz, -p.dx]
    const k = 1 / (1 + p.dx * near.dx + p.dz * near.dz)
    return [(p.dz + near.dz) * k, -(p.dx + near.dx) * k]
  }
  const [a, b] = join(prev),
    [c, d] = join(next),
    f = t / p.d
  return [p.x + p.dx * t + (a + (c - a) * f) * r, p.z + p.dz * t + (b + (d - b) * f) * r]
}
export function riverwalk(b, solid, tree, flowers) {
  const { add, box, card, blob, pole } = b
  const rock = '#afafa8',
    ivory = '#f6f2e6',
    ink = '#344c56',
    brown = '#774931',
    metal = '#4d6268'
  for (const br of crossings) {
    const { width, parts, style, h } = br,
      w = width / 2
    const wood = style === 'timber',
      marble = style === 'marble',
      road = style === 'avenue' || style === 'stone'
    const wall = wood ? brown : marble ? ivory : '#d1cbbd',
      cap = wood ? '#bd7543' : marble ? '#fffcf3' : ivory
    const verts = [],
      colors = []
    const face = (a, b, c, d, m) => {
      const color = new T.Color(m)
      for (const v of [a, b, c, a, c, d]) {
        verts.push(...v)
        colors.push(color.r, color.g, color.b)
      }
    }
    for (const [i, p] of parts.entries()) {
      const angle = Math.atan2(p.dx, p.dz)
      const at = (t, r, y = 0) => {
        const [x, z] = edge(p, parts[i - 1], parts[i + 1], t, r)
        return [x, h(p.start + t) + y, z]
      }
      const run = (t, u, r, y, d, thick, m) => {
        const [x, Y, z] = at(t, r, y),
          [X, H, Z] = at(u, r, y),
          L = Math.hypot(X - x, Z - z)
        box(
          (x + X) / 2,
          (Y + H) / 2,
          (z + Z) / 2,
          d,
          thick,
          Math.hypot(L, H - Y) + 0.008,
          m,
          Math.atan2(X - x, Z - z),
          -Math.atan2(H - Y, L),
        )
      }
      const count = Math.ceil(p.d / (wood ? 0.32 : 1.17))
      for (let j = 0; j < count; j++) {
        const t = (p.d * j) / count,
          u = (p.d * (j + 1)) / count
        const strip = (l, r, m, y = 0) => face(at(t, l, y), at(u, l, y), at(u, r, y), at(t, r, y), m)
        const lane = style === 'avenue' ? 6.41 : w - 0.42
        if (road) {
          strip(-lane, lane, '#747f85')
          for (const k of [-1, 1]) {
            strip(lane * k, w * k, j % 2 ? '#d7d2c9' : '#d2cec5')
            strip((lane - 0.32) * k, (lane - 0.21) * k, ivory, 0.012)
          }
          if (j % 6 < 3) strip(-0.078, 0.078, '#fff2b0', 0.012)
        } else {
          strip(-w, w, wood ? ['#bb814f', '#bb8559', '#ab7446'][j % 3] : j % 2 ? '#e0ddcf' : '#ded9cc')
        }
        for (let k of [-1, 1]) {
          const r = w * k
          face(at(t, r), at(u, r), at(u, r, -0.47), at(t, r, -0.47), wood ? brown : rock)
          face(at(t, r, -0.13), at(u, r, -0.13), at(u, r, -0.19), at(t, r, -0.19), cap)
        }
      }
      for (let k of [-1, 1]) {
        const r = k * (w - 0.135),
          [a, , c] = at(0, r),
          [A, , C] = at(p.d, r)
        const n = Math.max(1, Math.round(Math.hypot(A - a, C - c) / (wood ? 1.51 : marble ? 1.93 : 2.45)))
        for (let j = 0; j <= n; j++) {
          const t = (p.d * j) / n,
            u = (p.d * (j + 1)) / n
          const [x, y, z] = at(t, r)
          if (j < n || i === parts.length - 1) {
            const large = j % 4 === 0 || j === n
            box(x, y + 0.51, z, large ? 0.32 : 0.21, 1.11, large ? 0.32 : 0.21, wall, angle)
            box(x, y + 1.095, z, large ? 0.41 : 0.28, 0.096, large ? 0.41 : 0.28, cap, angle)
            if (large && !wood) blob(x, y + 1.19, z, 0.127, 0.14, 0.127, cap)
            if (!j || j % 4 === 0) box(x, y - 0.33, z, 0.34, 0.83, 0.42, wood ? brown : rock, angle)
          }
          if (j === n) continue
          run(t, u, r, 0.092, 0.206, 0.18, wall)
          run(t, u, r, 0.94, 0.15, 0.126, cap)
          if (wood || style === 'stone') {
            for (let y of [0.39, 0.63]) run(t, u, r, y, 0.056, 0.068, wood ? brown : metal)
          } else {
            run(t, u, r, 0.32, 0.117, 0.09, wall)
            const m = marble ? 3 : 6
            for (let l = 1; l < m; l++) {
              const [X, Y, Z] = at(t + ((u - t) * l) / m, r)
              box(X, Y + 0.607, Z, 0.093, 0.56, 0.086, wall, angle)
            }
            if (style === 'avenue') run(t, u, r, 0.79, 0.126, 0.072, metal)
          }
          // A short chain of boxes approximates each tilted rail in the spatial index.
          const steps = Math.ceil(Math.hypot(A - a, C - c) / n / 0.52)
          for (let l = 0; l < steps; l++) {
            const [X, Y, Z] = at(t + ((u - t) * (l + 0.5)) / steps, r)
            solid(X, Z, 0.36, 0.36, Y + 1.13, Y - 0.08)
          }
        }
        if (road && p.d > 25) {
          for (const v of [0.17, 0.83]) {
            const [x, y, z] = at(v * p.d, r)
            pole(new V(x, y, z), new V(x, y + 5.64, z), 0.081, ink)
            box(x, y + 5.61, z, 1.17, 0.15, 0.37, ink, angle)
            box(x, y + 5.49, z, 1.08, 0.099, 0.31, '#fff7db', angle)
          }
        }
        if (br.actual && i === 0) {
          const t = Math.min(3, p.d * 0.31),
            [x, y, z] = at(t, r)
          box(x, y + 0.66, z, 0.38, 1.32, 2.38, wall, angle)
          box(x, y + 1.33, z, 0.47, 0.12, 2.57, ivory, angle)
          card(
            x - 0.205 * p.dz * k,
            y + 0.82,
            z + 0.205 * p.dx * k,
            2.07,
            0.65,
            sign(br.name, 480, 150, '#67523f', '#ebe3cf', 'KaiTi,serif'),
            angle - (k * PI) / 2,
          )
        }
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    geo.computeBoundingBox()
    const center = geo.boundingBox.getCenter(new V())
    geo.translate(-center.x, -center.y, -center.z)
    add(
      geo,
      new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }),
      center.x,
      center.y,
      center.z,
      1,
      1,
      1,
    )
  }
  // Sample only the exposed perimeter of the overlapping island lawns.
  for (const [u, v, a, d] of islands) {
    const n = Math.ceil(((a + d) * PI) / 0.86)
    for (let i = 0; i < n; i++) {
      const t = (i * 2 * PI) / n,
        c = Math.cos(t),
        s = Math.sin(t)
      const x = u + a * c,
        z = v + d * s,
        f = 0.5 + 0.5 * Math.sin(13 * t + v) * Math.sin(19 * t + u)
      if (!waterAt(x + 0.3 * c, z + 0.3 * s) || onRoad(x, z, 1.35)) continue
      blob(
        x,
        0.04,
        z,
        0.48 + 0.57 * f,
        0.21 + 0.45 * f,
        0.73 + 0.19 * f,
        ['#989483', '#afa894', '#bcb49d', '#aaa497'][i % 4],
        -t,
      )
      if (i % 4)
        blob(x - c, 0.14, z - s, 0.62 + f, 0.37 + f * 0.52, 0.78 + f, i % 3 ? '#759e47' : '#a1ba51', -t)
      else flowers(x - 1.6 * c, 0.62, z - 1.6 * s, 2.4, 1.44, i % 3)
    }
  }
  for (const [x, z] of [
    [-256, -55],
    [-241, -86],
    [-208, -92],
    [-222, -43],
    [-238, -48],
    [-181, -36],
    [-177, -61],
    [-201, -46],
    [-202, -25],
    [-253, -72],
    [-234, -56],
    [-228, -81],
    [-260, -67],
    [-245, -48],
    [-225, -39],
    [-216, -81],
    [-192, -75],
    [-175, -52],
    [-180, -43],
    [-200, -31],
    [-201, -85],
    [-248, -80],
    [-260, -59],
    [-215, -51],
    [-189, -58],
  ]) {
    if (waterAt(x, z) || onRoad(x, z, 1.5)) continue
    tree(x, z, x % 5 ? (x % 2 ? 1 : 0) : 2, 1.22 + Math.cos(z) * 0.25)
    for (let i = 0; i < 3; i++) flowers(x + i * 2, 0.74, z + 2, 2.66, 1.68, i)
  }
}
