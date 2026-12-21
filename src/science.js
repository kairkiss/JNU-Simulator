import * as T from 'three'
import { PI, V, sign, canvas, oval } from './art.js'
import { glazing } from './library.js'
import { byId } from './districts.js'

// Qian Weichang Building. Long north wing, low south wing and glazed
// west link. The west elevation uses local U running south, facing -X.
export function science(b, solid, plinth, tree, flowers, leaves) {
  const { box, card, shade, blob, pole } = b
  const glazingMaps = glazing()
  const chalk = '#f1e9d9',
    ink = '#2b4457',
    granite = '#9b9d96',
    cap = '#485765',
    sill = '#d4cebf'
  const brick = new T.MeshLambertMaterial({
    map: canvas(256, 256, (c) => {
      c.fillStyle = '#a8a9a4'
      c.fillRect(0, 0, 256, 256)
      for (let j = 0; j < 32; j++)
        for (let i = -1; i < 12; i++) {
          c.fillStyle = ['#c4c2b8', '#c9c8be', '#cccac2', '#c6c6bd'][(i + 2 + j * 3 + i * j) % 4]
          c.fillRect(i * 24 + (j % 2) * 12, j * 8, 23, 7)
        }
    }),
  })
  const label = (str, x, y, z, w, h, angle = -PI / 2, bg = '', fg = '#ffefc2') =>
    card(
      x,
      y,
      z,
      w,
      h,
      sign(str, Math.min(1536, Math.round((180 * w) / h)), 180, fg, bg, 'STKaiti,KaiTi,serif'),
      angle,
    )
  for (const [index, [x, z, w, d, n]] of byId.get(45).wings.entries()) {
    const h = n * 4.05
    solid(x, z, w, d, h + 0.7)
    box(x, h / 2, z, w, h, d, brick)
    box(x, 0.45, z, w + 0.32, 0.89, d + 0.32, ink)
    box(x, h - 0.31, z, w + 0.6, 0.22, d + 0.64, cap)
    box(x, h + 0.16, z, w + 1.16, 0.59, d + 1.16, chalk)
    box(x, h + 0.46, z, w - 0.62, 0.16, d - 0.62, cap)
    shade(x, z, w + 12, d + 14, 0.095)
    for (let k = 0; k < 4; k++) {
      const a = (k * PI) / 2,
        l = k % 2 ? d : w,
        r = (k % 2 ? w : d) / 2,
        c = Math.cos(a),
        s = Math.sin(a)
      const band = (u, y, v, L, H, D, m) =>
        box(x + c * u + s * (r + v), y, z - s * u + c * (r + v), L, H, D, m, a)
      const bays = Math.max(2, Math.round((l - 3) / 4.06)),
        step = (l - 3) / bays
      if ((index === 1 && k % 2 === 0) || (index === 3 && k === 0)) continue
      for (let j = 0; j < n; j++) {
        const Y = j * 4.05 + 2.24
        band(0, Y - 1.39, 0.17, l - 0.39, 0.23, 0.64, granite)
        band(0, Y + 1.42, 0.215, l - 0.24, 0.24, 0.76, chalk)
        for (let i = 0; i < bays; i++) {
          const u = step * (i - (bays - 1) / 2)
          if (k === 3 && index === 1 && Math.abs(u) < 7) continue
          band(u, Y, 0.045, step - 0.31, 2.64, 0.17, ink)
          card(
            x + c * u + s * (r + 0.136),
            Y,
            z - s * u + c * (r + 0.136),
            step - 0.52,
            2.44,
            glazingMaps[(i + j) % 6 === 0 ? 1 : 2],
            a,
          )
          band(u, Y + 0.67, 0.19, step - 0.39, 0.087, 0.12, cap)
          for (let q of [-1, 1]) band(u + q * step * 0.16, Y, 0.18, 0.068, 2.55, 0.122, cap)
        }
      }
      for (let i = 0; i <= bays; i++) {
        const u = (i - bays * 0.5) * step
        if (k === 3 && index === 1 && Math.abs(u) < 7) continue
        band(u, h * 0.5, 0.27, i % 4 === 0 ? 0.63 : 0.34, h, 0.86, i % 4 === 0 ? sill : chalk)
      }
      for (let u of [-1, 1]) band(u * (l / 2 - 0.66), h * 0.5, 0.16, 1.31, h + 0.33, 0.59, brick)
    }
    for (let i = 0; i < Math.floor(w / 13); i++) {
      const X = x + (i + 0.5 - Math.floor(w / 13) / 2) * 12.3
      box(X, h + 1.1, z, 4.6, 1.27, 2.81, '#90a3ab')
      box(X, h + 1.8, z, 4.74, 0.16, 3.02, chalk)
      for (let j = 0; j < 5; j++) box(X, h + 0.67 + j * 0.194, z + 1.44, 3.94, 0.082, 0.106, ink)
    }
  }
  for (const x of [110, 174]) {
    box(x, 21.63, -298, 6, 2.51, 16, brick)
    box(x, 22.94, -298, 6.47, 0.22, 16.6, chalk)
  }
  // High entrance surround, recessed mullions, canopy and two LED lines.
  const z = -267
  box(110, 8.37, z, 2.3, 16.74, 15.81, ink)
  for (let i = -4; i <= 4; i++) {
    const Z = z + i * 1.57
    for (let j = 0; j < 4; j++) card(108.79, 2.13 + j * 3.88, Z, 1.53, 3.76, glazingMaps[2], -PI / 2)
    box(108.64, 8.36, Z + 0.78, 0.27, 16.48, 0.088, granite)
  }
  for (let k = -1; k <= 1; k++) {
    box(108.52, 1.67, z + k * 3.13, 0.38, 3.34, 3.09, cap)
    for (let s of [-1, 1]) {
      const Z = z + k * 3.13 + s * 0.757
      card(108.298, 1.72, Z, 1.396, 2.94, glazingMaps[1], -PI / 2)
      box(108.181, 1.48, Z - s * 0.55, 0.125, 1.26, 0.072, '#e8ca8c')
      box(108.24, 1.59, Z, 0.06, 0.09, 1.43, chalk)
    }
  }
  for (let s of [-1, 1]) {
    const Z = z + s * 7.81
    box(108.51, 8.67, Z, 3.39, 17.34, 1.67, brick)
    box(106.72, 8.74, Z, 0.29, 17.2, 1.29, chalk)
    box(108.52, 0.62, Z, 3.81, 1.24, 2.01, cap)
    solid(108.5, Z, 3.48, 1.69, 17.52)
    for (let j = 0; j < 18; j++) box(106.55, 0.67 + j * 0.91, Z, 0.053, 0.026, 1.37, granite)
    const X = 104.6
    box(X, 2.06, Z, 0.37, 4.12, 0.43, ink)
    solid(X, Z, 0.45, 0.46, 4.12)
    for (let i = 0; i < 4; i++)
      pole(
        new V(103.27, 4.52, z + s * (1.51 + 1.8 * i)),
        new V(108.36, 6.16, z + s * (1.51 + 1.8 * i)),
        0.049,
        cap,
      )
  }
  box(108.39, 17.09, z, 4, 0.57, 17.74, chalk)
  box(106.13, 4.15, z, 6.57, 0.48, 17.98, ink)
  box(106.13, 4.44, z, 6.7, 0.155, 18.12, sill)
  for (let i = -5; i <= 5; i++) box(106, 3.877, z + i * 1.48, 4, 0.074, 0.16, '#fff8cf')
  box(108.22, 5.29, z, 0.81, 1.23, 13.86, '#231f2b')
  label('厚 重 数 理    博 学 至 新', 107.78, 5.33, z, 10.6, 0.737, -PI / 2, '', '#ff6546')
  box(108.23, 7.4, z, 1.23, 2.8, 14.73, brick)
  label('钱 伟 长 楼', 107.57, 7.48, z, 9.72, 2.04, -PI / 2, '', '#41372e')
  for (let y of [8.96, 12.24, 15.88]) box(108.16, y, z, 1.44, 0.31, 14.43, sill)
  solid(109.8, z, 3.43, 14.08, 17)
  // Vertical faculty inscription on the taller wing.
  box(102.35, 10.59, -292.9, 1.65, 21.21, 6.45, brick)
  box(101.45, 10.73, -292.9, 0.17, 20.1, 5.53, chalk)
  box(102.1, 21.16, -292.9, 2.47, 0.36, 6.82, cap)
  const ins = canvas(256, 1536, (c) => {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold 128px KaiTi,serif'
    c.fillStyle = '#283e51'
    Array.from('光电信息与物理科学学院').forEach((v, i) => c.fillText(v, 128, 72 + i * 139))
  })
  card(
    101.32,
    10.92,
    -292.9,
    2.76,
    17.47,
    new T.MeshBasicMaterial({ map: ins, transparent: true }),
    -PI / 2,
  )
  box(101.37, 7.72, -240.85, 1.6, 4.83, 12.64, brick)
  label('数学与数据科学学院', 100.52, 8.09, -240.85, 11.13, 1.35, -PI / 2, '', '#234f69')
  label(
    'SCHOOL  OF  MATHEMATICS  AND  DATA  SCIENCE',
    100.52,
    6.96,
    -240.85,
    10.6,
    0.428,
    -PI / 2,
    '',
    '#255471',
  )
  solid(102, -292.9, 1.5, 6.4, 21)
  solid(101.5, -240.85, 1.72, 12.4, 12)
  // West forecourt, pedestrian path and garden.
  plinth(92, -267, 39, 40, 0, 0.075)
  plinth(71, -267, 7, 7, 0, 0.077)
  plinth(149, -266, 42, 35, 0, 0.072)
  for (let s of [-1, 1]) {
    for (let i = 0; i < 3; i++) box(95, 0.083, z + s * (7.2 + i * 0.37), 22, 0.012, 0.19, cap)
    const Z = z + s * 13.54
    box(95, 0.318, Z, 9, 0.64, 3.2, granite)
    box(95, 0.684, Z, 9.28, 0.13, 3.43, sill)
    solid(95, Z, 9, 3.4, 0.72)
    for (let i = -1; i <= 1; i++) {
      blob(95 + i * 2.83, 0.91, Z, 1.56, 0.48, 1.41, '#468354')
      flowers(95 + i * 2.83, 1.41, Z, 2.77, 1.32, i + 1)
    }
    tree(94, Z + s * 15.3, s === 1 ? 2 : 0, 1.04)
    tree(102, Z, s === 1 ? 0 : 1, 0.79)
    for (let j = 0; j < 6; j++) tree(90 + j * 9, -321 + s * 4, j % 3, 1.26)
  }
  for (const [x, Z] of [
    [136, -257],
    [148, -218],
    [119, -217],
    [100, -217],
    [189, -303],
  ]) {
    tree(x, Z, 2, 1.36)
    for (let i = 0; i < 3; i++) card(x, 0.94, Z, 5.1, 2, leaves[1], (i * PI) / 3)
    shade(x, Z, 7, 5, 0.088)
  }
  for (let j = 0; j < 21; j++) {
    let X = 126 + 4.2 * j
    box(X, 0.21, -195, 3.9, 0.39, 4.02, granite)
    box(X, 0.5, -195, 3.78, 0.34, 3.81, '#53934d')
  }
  for (let k = 0; k < 3; k++) {
    let X = 56 + k * 6
    for (let i = 0; i < 15; i++) box(X, 0.084, -299 + i * 2.74, 5.1, 0.018, 0.11, chalk)
  }
  plinth(57, -280, 27, 44, 0, 0.066)
  // Rows of parking and planted strips south of the western forecourt.
  box(59, 0.043, -228, 40, 0.063, 41, '#889296')
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 13; j++) {
      const x = 43 + i * 9.91,
        Z = -247 + j * 3.13
      box(x, 0.082, Z, 5.35, 0.014, 0.112, chalk)
      if (j % 5 === 1) {
        box(x, 0.27, Z + 1.52, 5.95, 0.51, 2.26, granite)
        box(x, 0.54, Z + 1.52, 5.64, 0.19, 2.09, '#739454')
        tree(x, Z + 1.52, i % 2, 0.96)
      }
    }
  for (let i = 0; i < 4; i++) tree(38 + i * 11, -313, 0, 1.39)
  for (const i of [0, 1, 2, 5, 6, 7]) tree(105 + i * 7.9, -226, i % 3, 1.19)
  // Granite courses, shade trees and lights around the paved inner court.
  plinth(144, -268, 54, 38, 0, 0.076)
  for (let i = 0; i <= 10; i++) {
    box(130 + 3.88 * i, 0.081, -271, 0.062, 0.008, 30, granite)
    box(149, 0.081, -284 + i * 2.72, 42, 0.008, 0.073, granite)
  }
  for (const X of [131, 163])
    for (const Z of [-281, -261]) {
      box(X, 0.26, Z, 0.37, 0.52, 0.37, cap)
      pole(new V(X, 0.3, Z), new V(X, 4.4, Z), 0.076, ink)
      box(X, 4.36, Z, 1.24, 0.136, 0.43, ink)
      box(X, 4.26, Z, 1.14, 0.085, 0.31, '#fffadd')
      solid(X, Z, 0.31, 0.31, 4.34)
      shade(X, Z, 1.86, 1.45, 0.091)
    }
  // Yellow parking bays between Tian Jiabing and the ring junction.
  box(218, 0.05, -303, 62, 0.084, 39, '#68747d')
  for (let i = 0; i < 20; i++)
    for (const Z of [-318, -289]) {
      const X = 190 + 2.94 * i
      box(X, 0.104, Z, 0.086, 0.014, 5.64, '#f7d575')
      if (i % 5 !== 1 || Math.abs(X - 211) < 6) continue
      box(X + 1.47, 0.52, Z, 1.87, 0.78, 4.18, i % 2 ? '#c3d5d9' : '#9b4e42')
      box(X + 1.47, 1.06, Z, 1.71, 0.61, 2.37, ink)
      box(X + 1.47, 1.39, Z, 1.68, 0.09, 2.22, i % 2 ? '#e7eff1' : '#b75848')
      solid(X + 1.47, Z, 1.8, 4.1, 1.42)
    }

  // Huangshan Road / Liangjiang Road. The island is raised above both streets.
  const disk = new T.CylinderGeometry(1, 1, 1, 64)
  for (const [r, y, h, m] of [
    [17.7, 0.064, 0.092, sill],
    [16.97, 0.094, 0.076, '#7c8790'],
    [7.18, 0.161, 0.165, chalk],
    [6.63, 0.28, 0.22, granite],
    [6.44, 0.393, 0.118, '#83ae5d'],
  ]) {
    b.add(disk, m, 266, y, -331, r, h, r)
  }
  for (let j = 0; j < 26; j++) {
    const a = (2 * PI * j) / 26,
      c = Math.cos(a),
      s = Math.sin(a)
    box(266 + s * 11.4, 0.141, -331 + c * 11.4, 1.44, 0.01, 0.138, chalk, a)
    flowers(266 + s * 5.78, 0.77, -331 + c * 5.78, 1.42, 1.12, j % 2)
  }
  solid(266, -331, 8, 8, 0.49)
  tree(266, -331, 0, 1.36)
  for (let k of [-1, 1])
    for (let j = -5; j <= 5; j++) {
      box(266 + 21 * k, 0.099, -331 + j * 0.89, 3.22, 0.014, 0.42, chalk)
      box(266 + j * 0.89, 0.099, -331 + 21 * k, 0.42, 0.014, 3.22, chalk)
    }
  for (const [X, Z] of [
    [248, -342],
    [284, -320],
    [94, -325],
    [94, -206],
  ]) {
    pole(new V(X, 0, Z), new V(X, 3.85, Z), 0.073, ink)
    solid(X, Z, 0.18, 0.18, 3.81)
    for (const side of [-1, 1]) {
      label(
        X === 94 && Z === -206 ? '华山路' : '黄山路',
        X,
        3.53,
        Z + side * 0.084,
        3.38,
        0.78,
        side === 1 ? 0 : PI,
        '#247674',
        '#fff',
      )
      if (X > 200)
        label('两江路', X + side * 0.084, 2.72, Z, 3.38, 0.78, (side * PI) / 2, '#247674', '#fff')
    }
  }
}
