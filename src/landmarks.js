import * as T from 'three'
import { V, PI, tau, cos, sin, pick, rand, mesh, paving, sign, canvas } from './art.js'
import { buildings, tracks } from './layout.js'

export function landmarks(group, b, solid, flowers, tree, tile) {
  const { add, box, card, shade, blob, pole } = b
  const ivory = '#ffefd5',
    white = '#fff9ea',
    trim = '#ccb49a',
    deep = '#344b66',
    blue = '#5497ad',
    steel = '#7a99a6'
  function label(x, y, z, w, h, str, a = 0, color = '#2a4d59', bg = '') {
    card(x, y, z, w, h, sign(str, Math.max(384, (160 * w) / h), 160, color, bg), a)
  }
  function stone(x, z, w, h, str) {
    const outline = [
      [-0.5, 0.12],
      [-0.46, 0.59],
      [-0.39, 0.91],
      [-0.2, 0.98],
      [0.05, 0.96],
      [0.32, 1],
      [0.43, 0.88],
      [0.505, 0.34],
      [0.475, 0.08],
      [0.24, 0.025],
      [-0.44, 0],
    ]
    const shape = new T.Shape(outline.map(([u, v]) => new T.Vector2(u * w, v * h)))
    const geo = new T.ExtrudeGeometry(shape, {
      depth: h * 0.43,
      bevelSize: h * 0.085,
      bevelThickness: h * 0.1,
      bevelSegments: 2,
    })
    geo.rotateY(PI / 2)
    let uv = geo.attributes.uv,
      pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getZ(i) + pos.getX(i) * 0.3) / h, pos.getY(i) / h)
    mesh(group, geo, new T.MeshLambertMaterial({ map: paving('rock') }), x - h * 0.25, 0.24, z)
    const font = '"STXingkai","华文行楷","KaiTi",serif'
    card(
      x + h * 0.29,
      h * 0.55 + 0.25,
      z,
      w * 0.92,
      h * 0.84,
      sign(str, 1300, 390, str === '江南大学' ? '#282238' : '#a32f22', '', font, 500),
      PI / 2,
    )
    solid(x, z, h * 0.73, w * 1.1, h + 0.52)
  }
  function disc(x, y, z, rx, rz, h, col) {
    add(new T.CylinderGeometry(1, 1, 1, 72), col, x, y, z, rx, h, rz)
  }
  guardian({
    box: (x, y, z, ...rest) => box(x - 25, y, z - 11, ...rest),
    blob: (x, y, z, ...rest) => blob(x - 25, y, z - 11, ...rest),
    pole: (a, b, ...rest) => pole(a.add(new V(-25, 0, -11)), b.add(new V(-25, 0, -11)), ...rest),
    add: (g, m, x, y, z, ...rest) => add(g, m, x - 25, y, z - 11, ...rest),
    label: (x, y, z, ...rest) => label(x - 25, y, z - 11, ...rest),
    solid: (x, z, ...rest) => solid(x - 25, z - 11, ...rest),
  })
  function guardian({ box, blob, pole, add, label, solid }) {
    // Dragon-headed lake guardian, embossed shell, horns and toes
    const bronze = '#64503f',
      patina = '#52796a',
      gold = '#bd8d51'
    box(-19, 0.45, 0, 7, 0.87, 6, trim)
    box(-19, 0.94, 0, 7.33, 0.24, 6.35, white)
    solid(-19, 0, 7, 6, 4.5)
    blob(-18.67, 1.99, 0, 2.59, 1.32, 1.82, bronze)
    blob(-18.6, 2.18, 0, 2.83, 0.17, 1.97, patina)
    for (let j = -2; j <= 2; j++)
      for (let k = -1; k <= 1; k++) {
        let x = j * 0.83,
          z = k * 0.94,
          y = 2.1 + 1.26 * Math.sqrt(Math.max(0, 1 - (x * x) / 7 - (z * z) / 3.3))
        add(
          new T.CylinderGeometry(0.49, 0.6, 0.18, 6),
          patina,
          -18.65 + x,
          y,
          z,
          1,
          1,
          1,
          0,
          z * 0.41,
          -x * 0.23,
        )
        blob(-18.65 + x, y + 0.09, z, 0.29, 0.08, 0.28, gold)
      }
    blob(-20.98, 2.73, 0, 0.57, 1.49, 0.61, bronze)
    blob(-21.32, 4, 0, 0.83, 0.65, 0.65, bronze)
    blob(-22.01, 3.86, 0, 0.56, 0.39, 0.48, patina)
    for (let s of [-1, 1]) {
      pole(new V(-21, 4.42, s * 0.38), new V(-20.57, 5.2, s * 0.65), 0.109, gold)
      blob(-21.59, 4.17, s * 0.56, 0.18, 0.16, 0.09, gold)
      for (let k of [-1, 1]) {
        blob(-18.7 + k * 1.76, 1.35, s * 1.55, 0.65, 0.4, 0.63, patina)
        for (let i = -1; i <= 1; i++)
          blob(-19.21 + k * 1.76, 1.23, s * 1.55 + i * 0.3, 0.24, 0.16, 0.14, gold)
      }
    }
    label(-19, 0.56, 3.03, 3, 0.63, '太 湖 神 鼋', 0, '#fff3b7', '#385e54')
    for (let s of [-1, 1]) {
      for (let j = 0; j < 7; j++) {
        let x = -18.7 + 2.11 * cos((j * PI) / 6),
          z = s * 1.67 * sin((j * PI) / 6)
        blob(x, 2.54, z, 0.205, 0.157, 0.18, gold)
      }
      for (let i = 0; i < 5; i++) blob(-21.45, 2.25 + i * 0.25, s * 0.21, 0.18, 0.079, 0.15, patina)
      pole(new V(-21.03, 4.46, s * 0.42), new V(-20.21, 4.97, s * 0.79), 0.107, gold)
      pole(new V(-21.9, 3.76, s * 0.32), new V(-22.27, 3.41, s * 0.76), 0.054, gold)
      blob(-21.61, 4.19, s * 0.675, 0.101, 0.115, 0.061, '#192834')
    }
  }
  stone(-104, -115, 4.4, 2.15, '牡丹园')
  for (let i = 0; i < 75; i++) {
    let x = -94 + rand() * 15,
      z = -116 + rand() * 12
    flowers(x, 0.56, z, 2.63, 1.65, i % 3)
  }
  // Generic buildings use alternating bays, sills and recessed entrance portals
  for (let [x, z, w, d, n, name, kind] of buildings) {
    let h = n * 3.13,
      wall = kind === 1 ? '#ffedd2' : pick(['#fffaec', '#efe6d7', '#f9e7cc']),
      base = kind === 2 ? '#c07752' : '#c8b299'
    solid(x, z, w, d, h + 0.6)
    box(x, h / 2, z, w, h, d, wall)
    shade(x, z, w * 1.7, d * 2.22, 0.102)
    if (kind === 1) {
      for (let s of [-1, 1]) {
        for (let j = 0; j < 4; j++) {
          box(x - w * 0.32 + j * w * 0.2, h + 0.67, z + s * 2, 2.42, 0.57, 1.56, '#919fa0')
          box(x - w * 0.32 + j * w * 0.2, h + 0.97, z + s * 2, 2.81, 0.15, 1.82, '#546f79', 0, 0.13)
        }
      }
    }
    box(x, 0.78, z, w + 0.19, 1.56, d + 0.2, base)
    box(x, h, z, w + 0.82, 0.41, d + 0.86, deep)
    box(x, h + 0.34, z, w + 1.38, 0.33, d + 1.23, wall)
    box(x - w * 0.3, h + 0.78, z, 4.8, 1.4, d * 0.49, base)
    for (let side of [-1, 1]) {
      let Z = z + side * (d * 0.5 + 0.08),
        X = x + side * (w * 0.5 + 0.08)
      for (let i = 0; i < n; i++) {
        const y = 1.84 + i * 3.13
        box(x, y, Z, w - 1.42, 1.98, 0.17, i % 3 === 1 ? '#528aa3' : '#497087')
        box(X, y, z, 0.25, 1.94, d * 0.56, blue)
        box(X + side * 0.18, y + 0.48, z, 0.15, 0.085, d * 0.58, white)
        box(X + side * 0.18, y - 1, z, 0.49, 0.17, d * 0.58, base)
        box(x, y + 0.42, Z + side * 0.107, w - 1.42, 0.081, 0.115, white)
        box(x, y + 1.05, Z, w - 0.75, 0.18, 0.69, trim)
        box(x, y - 0.98, Z, w - 0.62, 0.19, kind === 1 ? 1.51 : 0.53, base)
        if (kind === 1) box(x, y - 0.28, Z + side * 0.71, w - 1, 0.15, 0.19, deep)
      }
      for (let j = 1; j < w - 1; j += 2.35) {
        box(x - w / 2 + j, h * 0.5, Z, 0.36, h, 0.54, wall)
        box(x - w / 2 + j + 1, h * 0.5, Z, 0.08, h, 0.36, trim)
      }
      for (let j = 1; j < d * 0.56; j += 1.8) box(X, h * 0.5, z - d * 0.28 + j, 0.4, h, 0.32, wall)
      if (name) {
        box(x, 3.2, Z, 6.75, 6.38, 0.72, deep)
        box(x, h - 0.26, Z, 9.5, 0.58, 2.4, white)
        box(x, h * 0.5, Z, 5.81, h - 1.1, 0.59, blue)
        for (let k = -2; k <= 2; k++)
          box(x + k * 1.27, h * 0.5 + 3.1, Z + side * 0.32, 0.16, h - 6.4, 0.14, steel)
        for (let k of [-1, 1]) box(x + k * 4.12, h * 0.5, Z, 0.59, h, 1.91, wall)
        for (let i = 0; i < 3; i++)
          box(x, 0.106 * i + 0.13, Z + side * (1.51 - i * 0.51), 8.86, 0.131, 2.38, trim)
        box(x, 3.28, Z + side * 0.89, 7.2, 0.4, 2.36, white)
        for (let j of [-1, 1]) box(x + j * 3.43, h * 0.5, Z, 0.69, h, 1.4, base)
        for (let j = -2; j <= 2; j++) box(x + 1.13 * j, 1.53, Z + side * 0.44, 0.14, 3, 0.17, steel)
        label(x, 4.83, Z + side * 0.42, 6, 1.1, name, side > 0 ? 0 : PI, '#ffffee')
      }
    }
  }
  // Stadium, running tracks, lanes, pitches, grandstands
  for (let [x, z, w, d] of tracks) {
    disc(x, 0.07, z, w, d, 0.08, '#df775c')
    for (let i = 1; i <= 6; i++) {
      const line = new T.RingGeometry(0.994, 1, 96)
      add(line, white, x, 0.119, z, w - i * 0.86, d - i * 0.86, 1, 0, -PI / 2)
    }
    disc(x, 0.098, z, w - 6, d - 6, 0.05, '#63bb59')
    for (let s of [-1, 1]) {
      box(x + s * w * 0.58, 0.143, z, 0.15, 0.02, d * 1.14, white)
      box(x, 0.143, z + s * d * 0.57, w * 1.16, 0.02, 0.15, white)
      if (s === 1) {
        for (let k = 0; k < 6; k++)
          box(
            x - w - 4.2 + k * 0.85,
            2 - k * 0.316,
            z,
            0.87,
            4 - k * 0.631,
            d,
            k % 2 ? '#2a969f' : '#5b99bb',
          )
        for (let k = -2; k <= 2; k++) box(x - w - 4.1, 3.32, z + k * d * 0.23, 0.27, 6.64, 0.27, steel)
        box(x - w - 1, 6.53, z, 9, 0.3, d + 2, white, 0, 0, 0.14)
        solid(x - w - 2, z, 5, d, 5)
      }
    }
    box(x, 0.14, z, w * 1.15, 0.02, 0.18, white)
    add(new T.RingGeometry(3.85, 4, 48), white, x, 0.16, z, 1, 1, 1, 0, -PI / 2)
  }
  disc(35, 4, -254.0, 16, 16, 8, blue)
  solid(35, -254.0, 31.7, 31.7, 12)
  disc(35, 8, -254.0, 17, 17, 0.6, white)
  add(new T.SphereGeometry(1, 48, 20), ivory, 35, 8, -254.0, 17, 5, 17)
  for (let j = 0; j < 32; j++)
    box(35 + 16 * cos((j * PI) / 16), 4, -254.0 + 16 * sin((j * PI) / 16), 0.44, 8, 0.44, white)
  disc(35, 12.8, -254.0, 5, 5, 0.6, steel)
  for (let y of [1, 3.9, 7.6, 8.68]) disc(35, y, -254.0, 16.31, 16.31, 0.19, steel)
  box(35, 4, -237.81, 13, 8, 0.58, deep)
  for (let s of [-1, 1]) {
    box(35 + 6.27 * s, 4, -237.0, 1, 8, 1.64, white)
    for (let k = 0; k < 3; k++) box(35 + s * (0.91 + k * 1.63), 2, -237.45, 1.46, 3.91, 0.24, blue)
  }
  box(35, 4.4, -236.72, 15.7, 0.47, 3.4, ivory)
  label(35, 5.86, -237.43, 10, 1.89, '体 育 中 心', 0, '#ffffff', deep)
  for (let s of [-1, 1]) {
    box(27 + s * 8, 3.7, 400.0, 3, 7.4, 4, white)
    box(27 + s * 8, 3.56, 402.03, 2.23, 5.77, 0.16, trim)
    box(27 + s * 8, 0.48, 400.0, 3.7, 0.87, 4.5, deep)
    box(27 + s * 10, 5.8, 400.0, 8, 0.58, 5.42, trim)
    for (let k = 0; k < 10; k++) box(27 + s * (10 + k), 0.89, 400.0, 0.19, 1.8, 0.24, steel)
    box(27 + s * 14.5, 1.54, 400.0, 9, 0.16, 0.28, deep)
    solid(27 + s * 8, 400.0, 3, 4, 8)
  }
  box(27, 7, 400.0, 29, 1.7, 5, deep)
  box(27, 8.1, 400.0, 31, 0.49, 6, white)
  label(27, 7, 402.61, 8, 1.7, '江 南 大 学', 0, '#ffe694')
}
