import * as T from 'three'
import { V, PI, cos, sin, pick, rand, mesh, paving, sign, canvas } from './art.js'
import { buildings, tracks, waterAt } from './layout.js'

export function landmarks(group, b, solid, flowers, tree, tile, plinth) {
  const { add, box, card, shade, blob, pole } = b
  const ivory = '#ffefd5',
    white = '#fff9ea',
    trim = '#ccb49a',
    deep = '#344b66',
    blue = '#5497ad',
    steel = '#7a99a6'
  function label(x, y, z, w, h, str, a = 0, color = '#2a4d59', bg = '') {
    card(x, y, z, w, h, sign(str, Math.max(384, (104 * w) / h), 104, color, bg), a)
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
  // Rounded race tracks with two straight sections and two semicircular bends.
  const trackSurface = new T.MeshLambertMaterial({
    map: canvas(1024, 1792, (ctx, w, h) => {
      ctx.fillStyle = '#c75b42'
      ctx.fillRect(0, 0, w, h)
      for (let j = 0; j <= 8; j++) {
        const inset = 4 + j * 10.35
        ctx.beginPath()
        ctx.roundRect(inset, inset, w - inset * 2, h - inset * 2, w / 2 - inset)
        if (j === 8) {
          ctx.fillStyle = '#65ab5e'
          ctx.fill()
        }
        ctx.lineWidth = 2.05
        ctx.strokeStyle = '#ffebe2'
        ctx.stroke()
      }
      ctx.fillStyle = '#fffbe4'
      for (let j = 0; j < 8; j++) {
        ctx.fillRect(4 + j * 10.35, h * 0.623 - j * 9, 10.35, 2)
        ctx.fillRect(w - 14 - j * 10.35, h * 0.339 + j * 9, 10.35, 2)
      }
    }),
  })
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
  stone(-295, -589, 4.4, 2.15, '牡丹园')
  for (let i = 0; i < 75; i++) {
    let x = -308 + rand() * 38,
      z = -629 + rand() * 31
    flowers(x, 0.56, z, 2.63, 1.65, i % 3)
  }
  // Four-bay window strips. Vary the blind heights without touching the seeded
  // tree placement stream or adding a draw call for every room.
  const glazing = Array.from(
    { length: 3 },
    (_, type) =>
      new T.MeshLambertMaterial({
        map: canvas(768, 160, (c, w, h) => {
          const g = c.createLinearGradient(0, 0, 0, h)
          g.addColorStop(0, '#344d60')
          g.addColorStop(0.19, ['#89b2c4', '#94b9c8', '#89b2b0'][type])
          g.addColorStop(0.68, ['#577691', '#455969', '#506d75'][type])
          g.addColorStop(1, '#3c5265')
          c.fillStyle = g
          c.fillRect(0, 0, w, h)
          for (let i = 0; i < 8; i++) {
            const x = i * 96
            c.fillStyle = ['#ece1be8f', '#ead5aa50', '#b9dada68'][(i + type) % 3]
            const blind = [9, 71, 9, 26, 43, 16, 17, 92][(i + type * 3) % 8]
            c.fillRect(x, 0, 95, blind)
            c.fillStyle = '#f2faff28'
            for (let j = 6; j < blind; j += 6) c.fillRect(x, j, 95, 1)
            for (let k = 0; k < 2; k++) {
              c.fillStyle = k ? '#f7ffff0e' : '#e1ecfa19'
              c.beginPath()
              c.moveTo(x + 18 + k * 26, 0)
              c.lineTo(x + 46 + k * 26, 0)
              c.lineTo(x + 4 + k * 26, h)
              c.lineTo(x - 13 + k * 26, h)
              c.fill()
            }
            c.fillStyle = '#334856'
            c.fillRect(x, 0, 4, h)
            c.fillStyle = '#e4e1cf'
            c.fillRect(x + 3, 0, 2, h)
            c.fillStyle = '#1b31414d'
            c.fillRect(x, 0, 96, 8)
            c.fillRect(x, 154, 96, 6)
          }
        }),
      }),
  )
  // Generic buildings use alternating bays, sills and recessed entrance portals
  for (let [x, z, w, d, n, name, kind, id] of buildings) {
    if (kind === 5 || kind === 7 || id === 90 || id === 84 || id === 58) continue
    let h = n * 3.13,
      wall = kind === 1 ? '#ffedd2' : pick(['#fffaec', '#efe6d7', '#f9e7cc']),
      base = kind === 2 ? '#be8861' : kind === 3 ? '#bc5940' : kind === 4 ? '#668591' : '#c8b299'
    solid(x, z, w, d, h + 0.6)
    box(x, h / 2, z, w, h, d, wall)
    if (kind !== 1 && kind !== 3) {
      box(x, h + 0.56, z, w - 0.43, 0.26, d - 0.45, '#838e90')
      for (const side of [-1, 1]) {
        box(x, h + 0.82, z + side * (d / 2 - 0.26), w, 0.61, 0.4, wall)
        box(x + side * (w / 2 - 0.26), h + 0.82, z, 0.4, 0.61, d, wall)
      }
      if (w >= 21) {
        for (let i = -1; i <= 1; i++) {
          box(x + 0.232 * w * i, h + 1.14, z, 4.62, 1.36, 3.17, steel)
          box(x + 0.232 * w * i, h + 1.86, z, 4.88, 0.16, 3.42, white)
        }
      }
    }
    shade(x, z, w * 1.7, d * 2.22, 0.102)
    if (kind === 3) {
      box(x, h + 0.78, z, w + 1.91, 0.88, d + 1.82, '#bc6947')
      for (let j = 0; j < 4; j++)
        box(x, h + 1.42 + j * 0.51, z, w - j * 2, 0.66, d * (0.93 - 0.215 * j), '#ac573d')
    }
    if (kind === 4) {
      box(x, h * 0.69, z, w + 0.75, h * 0.31, d + 0.67, steel)
      box(x, h + 0.83, z, w + 1.41, 0.96, d + 0.72, white)
    }
    if (kind === 2 && w > 24) {
      for (const s of [-1, 1]) {
        const X = x + s * (w * 0.5 - 3.35)
        box(X, h * 0.51, z, 4.43, h * 1.03, d + 1.27, trim)
        box(X, h + 0.64, z, 5.2, 0.58, d + 1.65, white)
        for (let j = 0; j < n; j++)
          for (const k of [-1, 1]) box(X, j * 3.13 + 1.78, z + k * (d / 2 + 0.71), 2.49, 2.35, 0.22, deep)
      }
    }
    if (kind === 1) {
      for (const s of [-1, 1]) {
        box(
          x,
          h + 1.15,
          z + s * d * 0.26,
          w + 1.56,
          0.42,
          d * 0.59,
          z > 0 ? '#687781' : '#6889a5',
          0,
          s * 0.224,
        )
        for (let j = 0; j < Math.floor(w / 5); j++)
          box(
            x - w / 2 + 2.68 + j * 5,
            h + 1.53,
            z + s * d * 0.26,
            4.26,
            0.14,
            d * 0.46,
            z > 0 ? '#607789' : '#53809b',
            0,
            s * 0.224,
          )
      }
      box(x, h + 2.19, z, w + 1.18, 0.36, 0.6, deep)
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
        const bays = Math.max(1, Math.round((w - 1.42) / 9.4)),
          step = (w - 1.42) / bays
        const face = side > 0 ? 0 : PI
        box(x, y, Z, w - 1.42, 1.98, 0.17, deep)
        for (let j = 0; j < bays; j++)
          card(
            x + (j + 0.5 - bays / 2) * step,
            y,
            Z + side * 0.094,
            step,
            1.91,
            glazing[(j + i + id) % 3],
            face,
          )
        card(X + side * 0.135, y, z, d * 0.553, 1.9, glazing[(i + id) % 3], (side * PI) / 2)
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
      if (kind === 1 && w > 19) {
        for (let j = 0; j < n; j++) {
          const y = 1.78 + j * 3.13
          box(x, y - 0.39, Z + side * 0.76, w - 1.54, 0.45, 0.089, '#74949e')
          for (let k = 1; k < w / 4.36; k++) {
            const u = x - w / 2 + k * 4.36
            box(u, y - 0.58, Z + side * 0.749, 0.121, 0.94, 0.14, wall)
            box(u + 0.75, y - 0.78, Z + side * 0.41, 1.04, 0.68, 0.56, '#d3d8d1')
            box(u + 0.75, y - 0.78, Z + side * 0.712, 0.71, 0.42, 0.05, '#8294a0')
          }
        }
      }
      if (name && w >= 10 && ![8, 21, 24, 78].includes(id) && !([9, 10, 12].includes(id) && side === 1)) {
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
        const L = Math.min(w - 0.53, Math.max(7.91, name.length * 1.32))
        let depth = 0
        for (let u = 1; u < 26; u++) {
          const reach = u < 13 ? Math.min(11, w / 2) : 2.25
          if ([-reach, 0, reach].some((dx) => waterAt(x + dx, Z + side * u))) break
          depth = u
        }
        const front = Math.min(13, depth)
        if (front) plinth(x, Z + (side * front) / 2, Math.min(22, w), front, 0, 0.064)
        if (depth > front) plinth(x, Z + (side * (front + depth)) / 2, 4.5, depth - front, 0, 0.061)
        const warm = [59, 62, 34, 84, 70, 65].includes(id)
        const tall = [63, 70, 64, 83, 58, 89, 22].includes(id)
        const fin = warm ? '#b48163' : tall ? '#365b69' : '#827462'
        if (kind !== 1 && w > 28) {
          for (const k of [-1, 1]) {
            const A = x + k * (L / 2 + 1.01)
            box(A, h * 0.51, Z + side * 0.73, 1.35, h * 1.035, 1.65, fin)
            for (let j = 0; j < n; j++) box(A, 2.3 + j * 3.13, Z + side * 1.62, 1.46, 0.125, 0.19, white)
            if (tall) {
              box(A, h + 1.45, Z, 1.35, 2.9, 2.28, fin)
              for (let j = 1; j < 5; j++)
                box(A + k * (j + 1) * 1.55, h * 0.5, Z + side * 0.481, 0.38, h, 1.36, white)
            }
            if (warm) {
              box(A + k * 1.51, h * 0.51, Z + side * 0.52, 1.22, h * 1.035, 1.56, wall)
              box(A + k * 0.81, h + 1.25, Z, 4, 2.47, 2.63, white)
            }
            const U = x + k * (L / 2 + 2.2)
            box(U, 0.33, Z + side * 5.8, 4.71, 0.64, 2.62, trim)
            box(U, 0.724, Z + side * 5.8, 4.88, 0.17, 2.72, white)
            for (let j = -1; j <= 1; j++) {
              blob(U + j * 1.45, 0.96, Z + side * 5.8, 0.92, 0.44, 0.96, '#52a04b')
              flowers(U + j * 1.45, 1.23, Z + side * 5.8, 1.57, 1.12, (id + j + 3) % 3)
            }
          }
          if (tall) box(x, h + 2.72, Z, L + 4.16, 0.42, 2.28, fin)
          if (warm || tall)
            for (let j = 0; j < n - 2; j++)
              box(x, 6.61 + j * 3.13, Z + side * 0.645, L + 2, 0.24, 1.82, wall)
        }
        box(x, 3.63, Z + side * 1.73, L + 0.81, 0.24, 3.93, fin)
        for (const k of [-1, 1])
          box(x + k * (L * 0.5 - 0.51), 1.74, Z + side * 2.84, 0.29, 3.48, 0.29, steel)
        for (let j = -2; j <= 2; j++) {
          box(x + 1.18 * j, 1.76, Z + side * 0.67, 1.06, 2.9, 0.14, '#4d7688')
          box(x + 1.18 * j, 1.5, Z + side * 0.77, 1.1, 0.077, 0.074, white)
        }

        box(x, 4.83, Z + side * 1.68, L, 1.67, 0.43, deep)
        label(x, 4.83, Z + side * 1.92, L - 0.36, 1.31, name, side > 0 ? 0 : PI, '#fff3cb')
      }
    }
  }
  // Stadium, running tracks, lanes, pitches, grandstands
  for (let [x, z, w, d] of tracks) {
    const shape = new T.Shape(),
      half = d - w
    shape.moveTo(w, -half)
    shape.lineTo(w, half)
    shape.absarc(0, half, w, 0, PI)
    shape.lineTo(-w, -half)
    shape.absarc(0, -half, w, PI, PI * 2)
    const geom = new T.ShapeGeometry(shape, 48)
    const pos = geom.attributes.position
    for (let i = 0; i < pos.count; i++)
      geom.attributes.uv.setXY(i, 0.5 + pos.getX(i) / (w * 2), 0.5 + pos.getY(i) / (d * 2))
    add(geom, trackSurface, x, 0.112, z, 1, 1, 1, 0, -PI / 2)
    for (let s of [-1, 1]) {
      box(x + s * w * 0.58, 0.143, z, 0.15, 0.02, d * 1.1, white)
      box(x, 0.143, z + s * d * 0.55, w * 1.16, 0.02, 0.15, white)
      if (s === 1 && x < 0) {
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
    add(new T.RingGeometry(9, 9.2, 56), white, x, 0.16, z, 1, 1, 1, 0, -PI / 2)
  }
}
