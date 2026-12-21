import * as T from 'three'
import { V, PI, cos, sin, sign, canvas } from './art.js'
import { courts, gates } from './districts.js'
export function facilities(b, solid, plinth, flowers, tree) {
  const { box, card, add, pole, blob } = b
  const white = '#fffbef',
    metal = '#597181',
    deep = '#244258',
    cream = '#e3d6bd'
  const cyl = new T.CylinderGeometry(1, 1, 1, 80)
  const disk = (x, y, z, r, h, m) => add(cyl, m, x, y, z, r, h, r)
  // Pressed-metal circular arena south-west of the main stadium
  const x = 149,
    z = -413
  plinth(x, z, 117, 115, 0)
  disk(x, 7.2, z, 48, 14.4, '#668997')
  for (let i = 0; i < 32; i++) {
    const a = (i * PI) / 16,
      c = cos(a),
      s = sin(a)
    solid(x + 42 * s, z + 42 * c, 11.5, 11.5, 18)
    box(x + s * 48, 7.25, z + c * 48, 1.66, 14.5, 1.32, cream, a)
    box(x + s * 48.71, 7.29, z + c * 48, 0.58, 14.4, 0.28, white, a)
    for (let y of [4.18, 9.75, 14.1]) box(x + s * 48.36, y, z + c * 48, 9.71, 0.34, 0.54, white, a)
    for (let j = 0; j < 8; j++) {
      const r = j * 6,
        R = r + 6
      const pt = (n) =>
        new V(x + s * n, 14.7 + 13.14 * Math.sqrt(Math.max(0, 1 - (n / 50) ** 2)), z + c * n)
      pole(pt(r), pt(R), 0.16, cream)
    }
  }
  solid(x, z, 60, 60, 26)
  disk(x, 14.39, z, 50.2, 1.12, white)
  add(new T.SphereGeometry(1, 64, 18, 0, PI * 2, 0, PI / 2), white, x, 14.68, z, 50, 12.81, 50)
  disk(x, 27.68, z, 12.94, 0.88, metal)
  disk(x, 28.18, z, 12.31, 0.61, '#abc9d5')
  box(x, 4.5, z + 48.81, 23.2, 8.7, 3.5, deep)
  box(x, 4.5, z + 50.64, 25.56, 0.62, 7, white)
  for (let i = -5; i <= 5; i++) {
    box(x + i * 1.87, 2.16, z + 50.7, 1.68, 4.02, 0.2, '#7697a6')
    box(x + i * 1.87, 2.1, z + 51, 0.098, 4.31, 0.21, cream)
  }
  card(x, 6.66, z + 50.66, 13, 2.5, sign('体 育 馆', 755, 170, '#fff3b8'))
  for (let s of [-1, 1]) for (let j = 0; j < 5; j++) tree(x + s * (22 + 7 * j), -348, j % 3, 1.14)
  const surface = new T.MeshLambertMaterial({
    map: canvas(256, 512, (c) => {
      c.fillStyle = '#408d80'
      c.fillRect(0, 0, 256, 512)
      c.strokeStyle = '#f9efcb'
      c.lineWidth = 3
      c.strokeRect(21, 21, 214, 470)
      c.strokeRect(44, 21, 168, 470)
      c.strokeRect(44, 115, 168, 282)
      c.beginPath()
      c.moveTo(128, 115)
      c.lineTo(128, 397)
      c.moveTo(0, 256)
      c.lineTo(256, 256)
      c.stroke()
    }),
  })
  const pitch = new T.MeshLambertMaterial({
    map: canvas(512, 960, (c) => {
      for (let i = 0; i < 12; i++) {
        c.fillStyle = i % 2 ? '#509455' : '#65a461'
        c.fillRect(0, i * 80, 512, 80)
      }
      c.strokeStyle = '#f3f4db'
      c.lineWidth = 4
      c.strokeRect(16, 19, 480, 922)
      c.beginPath()
      c.arc(256, 480, 67, 0, 2 * PI)
      c.moveTo(16, 480)
      c.lineTo(496, 480)
      c.stroke()
      for (let y of [19, 941]) {
        let k = y === 19 ? 1 : -1
        c.strokeRect(113, y, 286, 139 * k)
        c.strokeRect(190, y, 132, 51 * k)
      }
    }),
  })
  const hardwood = new T.MeshLambertMaterial({
    map: canvas(384, 672, (c) => {
      c.fillStyle = '#308b85'
      c.fillRect(0, 0, 384, 672)
      c.strokeStyle = '#fff9da'
      c.lineWidth = 2.5
      c.strokeRect(12, 12, 360, 648)
      c.beginPath()
      c.arc(192, 336, 41, 0, 2 * PI)
      c.moveTo(12, 336)
      c.lineTo(372, 336)
      c.stroke()
      for (let i = 0; i < 2; i++) {
        c.fillStyle = '#d78057'
        c.fillRect(136, 12, 112, 138)
        c.strokeRect(136, 12, 112, 138)
        c.beginPath()
        c.arc(192, 150, 42, 0, 2 * PI)
        c.stroke()
        c.beginPath()
        c.moveTo(34, 12)
        c.arc(192, 57, 158, PI, 0, true)
        c.lineTo(350, 12)
        c.stroke()
        c.translate(384, 672)
        c.rotate(PI)
      }
    }),
  })
  const hoop = new T.TorusGeometry(0.23, 0.024, 5, 24)
  const net = new T.CylinderGeometry(0.223, 0.153, 0.38, 12, 1, true)
  const weave = new T.MeshBasicMaterial({ color: 0xfff7df, wireframe: true })
  for (const [X, Z, w, d, n, m, sport] of courts) {
    if (n === 1 && m === 1) {
      card(X, 0.083, Z, w, d, pitch, 0, -PI / 2)
      for (let side of [-1, 1]) {
        box(X, 2.53, Z + side * d * 0.48, 7.46, 0.18, 0.18, white)
        for (let a of [-1, 1]) box(X + a * 3.61, 1.31, Z + side * d * 0.48, 0.18, 2.61, 0.18, white)
      }
      continue
    }
    box(X, 0.04, Z, w, 0.079, d, '#c36d51')
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const u = X + ((i + 0.5) / n - 0.5) * w,
          v = Z + ((j + 0.5) / m - 0.5) * d
        if (sport === 'basketball') {
          const length = (d / m) * 0.92
          card(u, 0.095, v, 15.4, length, hardwood, 0, -PI / 2)
          for (let k of [-1, 1]) {
            const z = v + k * length * 0.44
            box(u, 1.55, z + k * 1.5, 0.16, 3.1, 0.16, deep)
            box(u, 3.1, z + k * 0.77, 0.13, 0.16, 1.56, metal)
            box(u, 3.48, z, 1.8, 1.06, 0.084, white)
            for (let s of [-1, 1]) {
              box(u + 0.31 * s, 3.32, z - k * 0.05, 0.04, 0.47, 0.037, '#d64e34')
              box(u, 3.32 + s * 0.23, z - k * 0.05, 0.65, 0.04, 0.037, '#d64e34')
            }
            add(hoop, '#df4d27', u, 3.05, z - k * 0.306, 1, 1, 1, 0, PI / 2)
            add(net, weave, u, 2.86, z - k * 0.306, 1, 1, 1)
            solid(u, z + k * 1.5, 0.16, 0.16, 3.18)
          }
          continue
        }
        card(u, 0.088, v, (w / n) * 0.89, (d / m) * 0.89, surface, 0, -PI / 2)
        for (let s of [-1, 1]) box(u + (w / n) * 0.441 * s, 0.59, v, 0.087, 1.17, 0.09, metal)
        box(u, 1.09, v, (w / n) * 0.88, 0.067, 0.087, white)
      }
  }
  for (let [X, Z, a, title] of gates) {
    if (Math.abs(sin(a)) < 0.5) continue
    const c = cos(a),
      s = sin(a)
    const beam = (u, y, v, w, h, d, m) => box(X + c * u + s * v, y, Z - s * u + c * v, w, h, d, m, a)
    plinth(X, Z, 54, 33, a)
    for (const k of [-1, 1]) {
      beam(k * 12, 3.31, 0, 3.1, 6.62, 4.36, cream)
      beam(k * 12, 3.21, 2.21, 1.74, 5.66, 0.32, metal)
      beam(k * 18, 2.34, 0, 8.4, 4.68, 5.6, deep)
      beam(k * 18, 4.8, 0, 9.6, 0.49, 6.6, white)
      for (let i = -2; i <= 2; i++) beam(k * 18 + i * 1.51, 2.54, 2.81, 1.34, 2.43, 0.146, '#87b5bf')
      solid(X + k * 16.4 * c, Z - k * 16.4 * s, c * c * 7 + 5, 5 + s * s * 7, 6.6)
      for (let j = 0; j < 5; j++) beam(k * (6.33 + j * 0.84), 0.46, 2, 0.18, 0.92, 0.18, metal)
    }
    const trim = '#4c6b75'
    beam(0, 6.7, 0, 31, 1.74, 5.6, trim)
    for (const k of [-1, 1]) {
      for (let j = -3; j <= 3; j++) beam(k * 18 + 1.12 * j, 2.64, -2.84, 0.95, 2.19, 0.17, '#8dadb9')
      for (let j = 0; j < 4; j++) {
        beam(k * 12, 1.12 + j, 2.36, 2.78, 0.12, 0.32, white)
        beam(k * 12, 1.12 + j, -2.36, 2.78, 0.12, 0.32, white)
      }
      for (const sign of [-1, 1]) {
        const u = k * 18.6,
          v = sign * 5.18
        beam(u, 0.31, v, 9.5, 0.58, 2.81, cream)
        for (let j = -2; j <= 2; j++) {
          const U = u + j * 1.77
          flowers(X + c * U + s * v, 0.96, Z - s * U + c * v, 1.99, 1.66, (j + 2) % 3)
          blob(X + c * U + s * v, 0.58, Z - s * U + c * v, 1.15, 0.43, 0.94, '#598743')
        }
      }
      beam(k * 11.12, 7.98, 0, 8.6, 0.49, 6.14, trim)
    }
    beam(0, 7.72, 0, 32, 0.42, 6.29, white)
    for (const k of [-1, 1])
      card(
        X + s * k * 2.831,
        6.71,
        Z + c * k * 2.831,
        11.3,
        1.59,
        sign('江 南 大 学   ' + title, 1024, 144, '#ffedb6'),
        a + (k > 0 ? 0 : PI),
      )
  }
  for (const [X, Z] of [
    [267, 467],
    [-448, 467],
    [26, -691],
  ]) {
    disk(X, 0.09, Z, 18, 0.079, '#808992')
    disk(X, 0.22, Z, 6, 0.31, cream)
    disk(X, 0.42, Z, 5.7, 0.22, '#6db553')
    solid(X, Z, 8, 8, 1.63)
    for (let j = 0; j < 18; j++)
      flowers(X + 4.6 * sin(j * 0.35), 0.94, Z + 4.6 * cos(j * 0.35), 1.84, 1.3, j % 3)
    blob(X, 1, Z, 2.37, 1.27, 2.36, '#488254')
  }
}
