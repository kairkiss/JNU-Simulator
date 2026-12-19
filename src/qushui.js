import * as T from 'three'
import { V, PI, cos, sin, mesh, paving, sign } from './art.js'
import { arch, bridgeX, bridge } from './layout.js'

// Each section uses the same centreline and grade as the walkable surface.
// Slice the masonry between successive arch samples to keep the centre void open.
export function qushui(group, b, solid) {
  const { box, pole, blob, card } = b
  const grey = '#96a1a7',
    white = '#f3ecdc',
    stone = '#d4d2c6',
    dark = '#64737e'
  const spans = [
    [103.5, 10.6, 3.06],
    [130.5, 14.2, 5.03],
    [157.5, 10.6, 3.06],
  ]
  const positions = [],
    uv = [],
    colors = []
  function quad(a, b, c, d, tone) {
    const [x, y, z] = a
    const side = Math.abs(d[0] - x) > 8 || Math.abs(b[0] - x) > 8
    for (const v of [a, b, c, a, c, d]) {
      positions.push(...v)
      uv.push((side ? v[0] : v[2]) * 0.33, (side ? v[2] : v[1]) * 0.33)
      colors.push(tone, tone, tone)
    }
  }
  const soffit = (z) => {
    for (const [mid, r, h] of spans) {
      const u = (z - mid) / r
      if (Math.abs(u) <= 1) return h * Math.sqrt(1 - u * u)
    }
    return -0.44
  }
  const point = (z, dx, h) => [bridgeX(z) + dx, h, z]
  const W = bridge.halfWidth
  for (let i = 0; i < 348; i++) {
    const a = bridge.start + i * 0.25,
      d = a + 0.25
    for (let s of [-1, 1]) {
      const x = (W - 0.17) * s
      quad(point(a, x, soffit(a)), point(d, x, soffit(d)), point(d, x, arch(d)), point(a, x, arch(a)), 0.94)
    }
    quad(
      point(a, -W + 0.17, soffit(a)),
      point(a, W - 0.17, soffit(a)),
      point(d, W - 0.17, soffit(d)),
      point(d, -W + 0.17, soffit(d)),
      0.6,
    )
    quad(
      point(a, -W, arch(a) + 0.058),
      point(d, -W, arch(d) + 0.058),
      point(d, W, arch(d) + 0.058),
      point(a, W, arch(a) + 0.058),
      1.45,
    )
  }
  const g = new T.BufferGeometry()
  for (const [name, attr, count] of [
    ['position', positions, 3],
    ['uv', uv, 2],
    ['color', colors, 3],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(attr, count))
  g.computeVertexNormals()
  const tiles = paving('brick')
  mesh(group, g, new T.MeshLambertMaterial({ map: tiles, side: T.DoubleSide, vertexColors: true }), 0, 0, 0)
  const tablet = sign('曲 水 桥', 960, 242, '#364c4b', '#ece6d9', 'KaiTi,STKaiti,serif')
  function beam(a, d, dx, h, w, t, color) {
    const A = new V(...point(a, dx, arch(a) + h)),
      B = new V(...point(d, dx, arch(d) + h)),
      v = B.clone().sub(A)
    const mid = A.lerp(B, 0.5)
    box(
      mid.x,
      mid.y,
      mid.z,
      w,
      t,
      v.length() + 0.035,
      color,
      Math.atan2(v.x, v.z),
      -Math.asin(v.y / v.length()),
    )
  }
  for (const s of [-1, 1]) {
    for (const [mid, r, h] of spans) {
      for (let i = 0; i < 47; i++) {
        const a = (PI * (i + 0.5)) / 47,
          z = mid - r * cos(a),
          height = h * sin(a)
        const dz = r * sin(a),
          dx = (dz * (3 + (66 * (z - 87)) / 87)) / 87,
          dy = h * cos(a)
        const L = Math.hypot(dx, dy, dz)
        box(
          bridgeX(z) + s * (W - 0.13),
          height + 0.205,
          z,
          0.31,
          0.38,
          ((L * PI) / 47) * 0.976,
          i % 3 ? grey : '#c5c3b6',
          Math.atan2(dx, dz),
          -Math.asin(dy / L),
        )
      }
    }
    for (let i = 0; i < 40; i++) {
      const z = 87 + (i * 87) / 40,
        u = z + 87 / 40,
        edge = s * (W - 0.29)
      beam(z, u, s * W, -0.087, 0.48, 0.27, stone)
      beam(z, u, edge, 0.246, 0.48, 0.28, grey)
      beam(z, u, edge, 1.25, 0.26, 0.19, white)
      beam(z, u, edge, 0.59, 0.205, 0.11, stone)
      beam(z, u, s * (W - 1.77), 0.072, 0.11, 0.019, '#ece8d0')
      for (let j = 1; j <= 3; j++) {
        const q = z + ((u - z) * j) / 4
        box(bridgeX(q) + edge, arch(q) + 0.806, q, 0.13, 0.85, 0.127, white)
      }
      const cx = bridgeX((z + u) / 2) + edge
      solid(cx, (z + u) / 2, Math.abs(bridgeX(u) - bridgeX(z)) + 0.25, u - z, arch((z + u) / 2) + 1.6)
    }
    for (let i = 0; i <= 40; i++) {
      const z = 87 + (i * 87) / 40,
        x = bridgeX(z) + s * (W - 0.29),
        y = arch(z)
      const yaw = Math.atan((3 + (66 * i) / 40) / 87)
      box(x, y + 0.875, z, 0.381, 1.53, 0.389, stone, yaw)
      for (let h of [0.33, 1.41, 1.62]) box(x, y + h, z, 0.462, 0.113, 0.47, white, yaw)
      blob(x, y + 1.787, z, 0.156, 0.179, 0.156, stone)
      if (i % 10 === 0) {
        pole(new V(x, y + 1.64, z), new V(x, y + 4.86, z), 0.068, dark)
        pole(new V(x, y + 1.64, z), new V(x, y + 2.32, z), 0.11, grey)
        for (let k of [-1, 1]) {
          pole(new V(x, y + 4.3, z), new V(x, y + 4.78, z + 0.57 * k), 0.049, dark)
          blob(x, y + 4.92, z + 0.57 * k, 0.173, 0.243, 0.173, '#fff3bd')
          blob(x, y + 5.11, z + 0.57 * k, 0.281, 0.064, 0.281, dark)
        }
      }
    }
    const z = 130.5,
      x = bridgeX(z) + s * (W - 0.29),
      yaw = Math.atan(36 / 87)
    box(x, 7.57, z, 0.53, 1.25, 4.5, stone, yaw)
    box(x, 8.21, z, 0.66, 0.163, 4.71, white, yaw)
    for (const k of [-1, 1])
      card(x + 0.28 * k * cos(yaw), 7.57, z - 0.28 * k * sin(yaw), 3.69, 0.98, tablet, yaw + (k * PI) / 2)
  }
}
