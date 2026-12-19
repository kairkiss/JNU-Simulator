import { PI, sign, canvas } from './art.js'
import { byId } from './districts.js'
import { glazing } from './library.js'
import * as T from 'three'

// Frontage modules are clipped to the measured span of the first wing.
// u follows the facade from left to right, v points out towards the approach.
export function frontageDetails(b, solid) {
  const { box, card, add } = b,
    windows = glazing()
  const white = '#f7f3e6',
    blue = '#486978',
    slate = '#374956',
    red = '#a32d25',
    sand = '#cabda7'
  for (const [id, side] of [
    [70, -1],
    [63, 1],
    [83, -1],

    [59, -1],
    [64, -1],
    [31, -1],
    [62, -1],
    [34, -1],

    [89, 1],
    [22, -1],
    [88, -1],
  ]) {
    const { wings, name } = byId.get(id),
      [x, z, w, d, n] = wings[0],
      h = n * 3.13
    const Z = z + side * d * 0.5,
      angle = side === 1 ? 0 : PI
    const bar = (u, y, v, l, t, r, c) => box(x + side * u, y, Z + side * v, l, t, r, c)
    const pane = (u, y, v, l, t, m) => card(x + side * u, y, Z + side * v, l, t, m, angle)
    const label = (u, y, v, l, t, text, color, bg = '') =>
      pane(
        u,
        y,
        v,
        l,
        t,
        sign(text, Math.round((l / t) * 120), 120, color, bg, 'Microsoft YaHei, sans-serif'),
      )
    const wing = (u, l, rows, depth = 2.24) => {
      const top = h + rows
      bar(u, top / 2, depth * 0.5, l, top, depth, white)
      bar(u, top, depth * 0.52, l + 0.81, 0.43, depth + 0.82, slate)
      solid(x + u * side, Z + (side * depth) / 2, l, depth, top)
      return top
    }
    const screen = (u, width, depth, levels) => {
      const cols = Math.ceil(width / 3.3),
        step = width / cols
      for (let j = 0; j < levels; j++) {
        for (let i = 0; i < cols; i++)
          pane(
            u + (i + 0.5 - cols / 2) * step,
            1.7 + j * 3.13,
            depth + 0.058,
            step - 0.12,
            2.84,
            windows[(i + j) % 3 === 1 ? 1 : 2],
          )
        bar(u, 0.16 + j * 3.13, depth + 0.15, width, 0.21, 0.51, blue)
      }
      for (let i = 0; i <= cols; i++)
        bar(u + (i - cols / 2) * step, levels * 1.565, depth + 0.16, 0.143, levels * 3.13, 0.49, slate)
    }
    if (id === 70) {
      const u = -14,
        top = wing(u, 10, 5, 3.21)
      screen(u, 8.56, 3.21, n)
      bar(u, h + 2.47, 3.28, 9.21, 4.8, 0.25, white)
      label(u, h + 2.94, 3.44, 8.36, 2.57, 'SFST', red)
      label(u, h + 0.84, 3.44, 7.78, 1.43, '食品学院', slate)
      bar(u, top + 0.45, 0, 11.1, 0.37, 7.3, white)
      for (let i = 0; i < 5; i++) bar(u + 2 * i - 4, top + 0.67, 0, 0.23, 0.33, 7.91, slate)
      for (let s of [-1, 1])
        for (let k = 0; k < 6; k++) bar(s * 25, 2.96 + k * 3.13, 1.14, 20.6, 0.23, 1.52, white)
    } else if (id === 63) {
      for (let i = 0; i < 3; i++) {
        const u = -10.33 + i * 0.51
        bar(u, h - 2.3, 2.422, 0.34, 3.29 - i * 0.71, 0.13, slate)
      }
      bar(0, h - 2.3, 1.56, 23.3, 5.34, 1.57, white)
      label(0, h - 1.63, 2.371, 18.4, 2.46, '江南大学设计学院', slate)
      label(0, h - 3.81, 2.371, 16.8, 1.09, 'School of Design  Jiangnan University', slate)
      for (let s of [-1, 1]) {
        wing(22 * s, 18, 0.87)
        screen(22 * s, 16.78, 2.24, n)
        for (let j = 0; j <= n; j++) bar(22 * s, 3.13 * j, 2.38, 17.44, 0.34, 0.82, white)
      }
      bar(0, 3.84, 2.1, 22, 0.31, 5.23, slate)
      for (let k = -3; k <= 3; k++) bar(k * 2.98, 3.56, 3.11, 2.31, 0.24, 2.72, '#bfd3d1')
    } else if (id === 83 || id === 64 || id === 31 || id === 22) {
      const u = -w * 0.27,
        top = wing(u, 6, 3.17, 3)
      const tex = canvas(192, 1344, (c) => {
        c.textBaseline = 'middle'
        c.textAlign = 'center'
        c.fillStyle = slate
        c.font = 'bold 133px KaiTi,serif'
        const step = Math.min(166, 1314 / name.length)
        Array.from(name).forEach((v, i) => c.fillText(v, 96, 672 + step * (i - (name.length - 1) / 2)))
      })
      pane(u, top * 0.54, 3.05, 2.44, top * 0.86, new T.MeshBasicMaterial({ map: tex, transparent: true }))
      for (let s of [-1, 1]) bar(u + 2.69 * s, top * 0.5, 3.06, 0.49, top, 0.46, blue)
      for (let i = 0; i < 3; i++) {
        const U = w * 0.236 + 3.16 * i
        wing(U, 2.67, i === 1 ? 2 : 1, 1.74)
        screen(U, 2.3, 1.74, n)
      }
      if (id === 64) {
        bar(0, h - 1, 1.61, 20.6, 2.36, 0.45, white)
        label(0.88, h - 0.96, 1.86, 16.89, 1.24, 'School of Biotechnology', '#126955')
        const mark = canvas(160, 160, (c) => {
          c.strokeStyle = '#126955'
          c.lineWidth = 8
          c.beginPath()
          c.arc(80, 80, 72, 0, 2 * PI)
          c.stroke()
          for (let k of [-1, 1]) {
            c.beginPath()
            for (let i = 0; i <= 100; i++) c.lineTo(80 + k * 25 * Math.cos(i * 0.078), 30 + i)
            c.stroke()
          }
        })
        pane(-9, h - 1, 1.86, 1.97, 1.97, new T.MeshBasicMaterial({ map: mark, transparent: true }))
      }
      if (id === 83) for (let i = 0; i < 11; i++) bar(-9 + i * 1.82, h + 0.15, 0, 0.36, 0.47, 8.5, slate)
    } else if (id === 59 || id === 62) {
      // Twin stair cores and stone lintels stand proud of glazed return bays.
      for (let k of [-1, 1]) {
        const u = k * (w * 0.5 - 8)
        wing(u, 8.4, 3, 2.7)
        for (let j = 0; j < n; j++) {
          pane(u, 1.68 + j * 3.13, 2.79, 4.72, 2.44, windows[2])
          bar(u, 0.32 + j * 3.13, 2.91, 5.43, 0.4, 0.83, sand)
        }
        for (let j = 0; j < 5; j++) bar(u - 2.6 + j * 1.3, h / 2, 3.15, 0.22, h, 0.8, white)
        bar(u, h + 1.3, 2.88, 4.87, 1.1, 0.21, blue)
      }
      if (id === 59) label(0, h - 2.28, 1.87, 9.47, 1.91, '人 文 学 院', white, slate)
      else label(0, h - 2.28, 1.87, 11.24, 1.53, 'SCHOOL  OF  BUSINESS', white, slate)
    } else {
      for (let s of [-1, 1]) {
        const u = s * w * 0.293
        wing(u, w * 0.196, 1.54)
        screen(u, w * 0.163, 2.24, n)
        for (let j = 0; j < n; j++) bar(u, 0.33 + j * 3.13, 2.55, w * 0.2, 0.31, 0.74, white)
      }
      if (id === 88) {
        bar(0, h + 1, 1.28, 7.2, 6.22, 0.81, white)
        bar(0, h + 1, 1.79, 4.4, 1.31, 0.23, red)
        bar(0, h + 1, 1.79, 1.31, 4.4, 0.23, red)
      }
    }
  }
  // Traditional gables and recessed, timber-framed entrance of the old house.
  const x = 196.5,
    z = 568.5
  box(x, 2.09, z, 33, 4.18, 13, '#f2f0e5')
  solid(x, z, 33, 13, 7)
  for (let side of [-1, 1]) {
    box(x, 5.36, z + side * 3.64, 35, 0.32, 8.45, '#414850', 0, side * 0.367)
    box(x, 3.91, z + side * 7.49, 35.66, 0.32, 0.71, slate)
    for (let j = -4; j <= 4; j++) {
      const u = x + 3.6 * j
      box(u, 1.89, z + side * 6.63, 2.37, j === 0 ? 3.6 : 2.2, 0.3, '#5e3831')
      for (let k = -3; k <= 3; k++) box(u + 0.283 * k, 2.07, z + side * 6.81, 0.112, 1.51, 0.11, '#bf995f')
      box(u + 1.71, 1.96, z + side * 7.18, 0.24, 3.98, 0.24, '#623b2d')
    }
    card(
      x,
      3.12,
      z + side * 7.44,
      4.31,
      1.13,
      sign('谢家旧宅', 630, 150, '#ecd384', '#452d28', 'KaiTi,serif'),
      side === 1 ? 0 : PI,
    )
    for (let j = -2; j <= 2; j++) {
      const h = 7.34 - Math.abs(j) * 1.12
      box(x + 16.5 * side, h / 2, z + j * 2.82, 0.56, h, 2.82, white)
      box(x + 16.5 * side, h, z + j * 2.82, 0.83, 0.21, 3, slate)
    }
  }
  box(x, 6.94, z, 35.1, 0.42, 0.53, slate)
}
