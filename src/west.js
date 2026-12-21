import * as T from 'three'
import { V, PI, sign, canvas, paving, mesh } from './art.js'
import { glazing } from './library.js'
import { byId } from './districts.js'
import { onRoad, waterAt, approach } from './layout.js'

// East-facing medicine and north-facing computing use different local frames.
// u goes to the viewer's right, v towards the street. All dimensions in metres.
export function west(group, b, solid, plinth, tree, flowers) {
  const { box, add, card, pole, blob, shade } = b,
    glass = glazing()
  const white = '#f9f8ee',
    tile = '#e9e7df',
    dark = '#334859',
    steel = '#7e9098',
    cream = '#ded7c5',
    timber = '#af5434',
    green = '#47755c'
  function plane(x, z, a) {
    const c = Math.cos(a),
      s = Math.sin(a)
    const pos = (u, y, v) => new V(x + c * u + s * v, y, z - s * u + c * v)
    const beam = (u, y, v, w, h, d, m) => {
      let p = pos(u, y, v)
      box(p.x, p.y, p.z, w, h, d, m, a)
    }
    const print = (u, y, v, w, h, m) => {
      let p = pos(u, y, v)
      card(p.x, p.y, p.z, w, h, m, a)
    }
    const label = (u, y, v, w, h, text, fg = dark, bg = '') =>
      print(u, y, v, w, h, sign(text, Math.min(1750, Math.round((w / h) * 154)), 154, fg, bg))
    const panes = (u, y, v, w, h, n, mat = 0, fin = 0.108, depth = 0.18) => {
      beam(u, y, v - 0.15, w, h, 0.25, dark)
      for (let i = 0; i < n; i++) {
        const k = u + ((i - (n - 1) * 0.5) * w) / n
        print(k, y, v + 0.006, w / n - 0.076, h - 0.07, glass[mat])
        beam(k - (w / n) * 0.5, y, v + 0.05, fin, h, depth, fin > 0.2 ? white : steel)
      }
      beam(u + w * 0.5, y, v + 0.05, fin, h, depth, fin > 0.2 ? white : steel)
      for (let j of [-1, 1]) beam(u, y + j * h * 0.5, v + 0.03, w + 0.29, 0.17, depth + 0.05, white)
    }
    return { beam, print, label, panes, pos }
  }
  const ring = new T.TorusGeometry(0.32, 0.036, 6, 18)
  function cycles(x, z, n, a) {
    const { pos, beam } = plane(x, z, a)
    for (let i = 0; i < n; i++) {
      const u = i * 0.87,
        m = ['#43a8c5', '#eeab34', '#708082', '#46948e'][i % 4]
      for (const j of [-1, 1]) {
        add(ring, '#334148', ...pos(u, 0.41, j * 0.58).toArray(), 1, 1, 1, a + PI / 2)
        pole(pos(u, 0.41, j * 0.58), pos(u, 0.84, j * 0.39), 0.036, m)
        pole(pos(u, 0.41, j * 0.58), pos(u, 0.4, 0), 0.031, m)
      }
      pole(pos(u, 0.41, 0), pos(u, 0.82, 0.38), 0.033, m)
      pole(pos(u, 0.41, 0), pos(u, 0.92, -0.25), 0.031, m)
      beam(u, 0.94, -0.25, 0.22, 0.082, 0.29, dark)
      beam(u, 1.08, 0.39, 0.51, 0.061, 0.068, dark)
      beam(u, 0.96, 0.39, 0.048, 0.23, 0.048, steel)
      beam(u, 0.92, 0.62, 0.34, 0.25, 0.35, steel)
    }
  }
  function car(x, z, m, a = 0) {
    const { beam, pos } = plane(x, z, a)
    beam(0, 0.61, 0, 1.86, 0.71, 4.35, m)
    beam(0, 1.13, -0.14, 1.7, 0.59, 2.65, '#3b535f')
    beam(0, 1.46, -0.15, 1.62, 0.095, 2.41, m)
    beam(0, 0.47, 2.19, 1.28, 0.16, 0.049, dark)
    for (const j of [-1, 1]) {
      beam(j * 0.59, 0.75, 2.18, 0.55, 0.17, 0.079, white)
      beam(j * 0.85, 1.12, -0.17, 0.055, 0.61, 0.09, m)
      for (const k of [-1, 1]) {
        const p = pos(j * 0.88, 0.42, k * 1.42)
        blob(p.x, p.y, p.z, 0.31, 0.36, 0.31, '#27323c')
      }
    }
    shade(x, z, a ? 6 : 3.35, a ? 3.5 : 6, 0.112)
    solid(x, z, a ? 4.31 : 1.86, a ? 1.86 : 4.31, 1.52)
  }
  // Medicine: an upper two-storey ring floats above a continuous glass reveal.
  const med = byId.get(84).wings
  for (const [i, [x, z, w, d, n]] of med.entries()) {
    const tall = i < 4,
      H = tall ? 21.9 : n * 4.34
    solid(x, z, w, d, H)
    shade(x, z, w + 12, d + 14, 0.093)
    if (tall) {
      box(x, 4.33, z, w, 8.66, d, tile)
      box(x, 10.4, z, w - 0.1, 3.48, d - 0.08, dark)
      box(x, 17, z, w, 9.8, d, white)
      box(x, 21.96, z, w + 0.32, 0.23, d + 0.28, steel)
      box(x, 22.13, z, w - 0.76, 0.19, d - 0.83, '#8c908a')
    } else box(x, H / 2, z, w, H, d, white)
    for (let k = 0; k < 4; k++) {
      if (tall && ((i === 2 && k === 1) || (i === 0 && k === 0) || (i === 3 && k === 2))) continue
      const a = (k * PI) / 2,
        len = k % 2 ? d : w,
        r = k % 2 ? w / 2 : d / 2
      const { beam, panes } = plane(x + Math.sin(a) * r, z + Math.cos(a) * r, a)
      if (tall) {
        beam(0, 10.34, 0.042, len, 3.52, 0.22, dark)
        panes(0, 10.32, 0.194, len - 0.62, 3.1, Math.ceil(len / 2), 1)
        beam(0, 12.33, 0.47, len + 0.12, 0.61, 1.39, white)
      }
      const bays = Math.max(2, Math.round((len - 2) / 3.66))
      for (let j = 0; j < (tall ? 4 : n); j++) {
        const y = tall && j > 1 ? 14.77 + 4.12 * (j - 2) : 2.39 + 4.21 * j
        const wood = !tall && i === 5
        const width = (len - 2) / bays
        for (let m = 0; m < bays; m++) {
          const u = (m - (bays - 1) / 2) * width
          const glassWidth = wood ? width - 0.22 : j < 2 ? 1.42 : width - 0.55
          panes(u, y, 0.15, glassWidth, 3.04, 2, 1)
          for (const s of [-1, 1])
            beam(u + s * glassWidth * 0.5, y, 0.37, 0.19, 3.31, 0.65, wood ? timber : cream)
          if (wood) beam(u, y, 0.5, 0.16, 3.24, 0.65, timber)
        }
      }
    }
  }
  const E = plane(-490, 55, PI / 2)
  // White ceramic outer box, vertical blades, protected loggia and red return.
  E.beam(0, 12.26, 2.91, 65, 0.76, 6.41, white)
  E.beam(0, 21.72, 2.58, 65, 0.94, 7.18, white)
  E.beam(0, 12.76, 2.74, 64.7, 0.18, 6.41, steel)
  for (const k of [-1, 1]) E.beam(k * 31.72, 17.07, 2.64, 1.54, 10.27, 7.06, white)
  E.beam(-26.95, 17.01, 5.58, 9.44, 9.93, 1.11, white)
  E.beam(-26.94, 17.3, 4.1, 9.66, 8.92, 4.54, tile)
  E.panes(-10.1, 15.04, 5.58, 24.37, 4.02, 14, 0, 0.23, 1.08)
  E.panes(-10.1, 19.13, 5.58, 24.37, 3.86, 14, 0, 0.23, 1.08)
  E.beam(2.5, 17.03, 2.94, 0.68, 8.8, 6.02, tile)
  E.beam(30.83, 17.03, 2.91, 0.35, 8.64, 5.96, timber)
  for (let i = 0; i < 20; i++) E.beam(30.62, 17, 0.27 + i * 0.278, 0.14, 8.49, 0.09, '#cb724e')
  E.panes(16.6, 17, 0.14, 27.5, 8.4, 15, 1)
  E.beam(16.6, 17, 0.24, 27.71, 0.15, 0.21, steel)
  E.beam(16.57, 13.98, 5.77, 27.75, 0.085, 0.105, white)
  for (let i = 0; i < 27; i++) E.beam(3.12 + i * 1.052, 13.3, 5.77, 0.056, 1.4, 0.065, steel)
  E.label(-26.82, 16.78, 6.43, 6.66, 1.68, '医 学 院', '#50647a')
  E.label(-26.82, 15.39, 6.43, 7, 0.58, 'WUXI SCHOOL OF MEDICINE')
  E.print(-26.82, 19.22, 6.43, 2.32, 2.32, seal('医', '#31506c'))
  for (let i = 0; i < 31; i++) E.beam(-30.3 + i * 2, 11.849, 5.03, 0.31, 0.073, 0.24, '#fff7bc')
  E.panes(12.17, 4.18, 1.14, 23.5, 7.63, 13, 2)
  E.beam(12.17, 4.24, 1.24, 23.72, 0.42, 0.49, white)
  E.beam(12, 8.27, 1.44, 38.3, 0.73, 3.49, tile)
  for (let k = 0; k < 5; k++) {
    E.beam(5 + k * 3.54, 2.02, 1.38, 0.145, 3.88, 0.154, white)
    E.beam(5.46 + k * 3.54, 1.56, 1.42, 0.066, 1.05, 0.08, cream)
  }
  E.label(27.4, 7.52, 3.03, 5.68, 1.22, '江南大学', dark)
  E.beam(27.4, 4.38, 1.33, 6.97, 8.69, 3.31, white)
  E.beam(-13.5, 4.1, 0.86, 26, 8.2, 1.83, tile)
  solid(-487.31, 68.5, 5.39, 26, 8.2)
  solid(-488.5, 27.6, 3.1, 7, 8.7)
  // Quarter-round corner on the lower ceramic screen. The fin normals
  // turn from the east elevation into the entry reveal.
  const R = 3.48
  E.beam(-15, 4.1, 2.63, 22.9, 8.22, 5.39, tile)
  for (let i = 0; i < 28; i++) {
    const a = (i * PI) / 54
    const u = -3.54 + R * Math.sin(a),
      v = 2.02 + R * Math.cos(a)
    const p = E.pos(u, 4.1, v)
    box(p.x, 4.1, p.z, 0.135, 8.16, 0.39, white, PI / 2 + a)
    const q = E.pos(u - 0.29 * Math.sin(a), 4.1, v - 0.29 * Math.cos(a))
    box(q.x, 4.1, q.z, 0.25, 8.13, 0.23, tile, PI / 2 + a)
  }
  for (let j = 0; j < 105; j++) {
    const u = -26.54 + j * 0.219
    E.beam(u, 4.1, 5.52, 0.114, 8.16, 0.39, white)
  }
  for (const [u, y, w, h] of [
    [-24, 1.84, 1.51, 3.45],
    [-19, 4.8, 1.18, 0.68],
    [-16, 2.46, 1.14, 1.58],
    [-13, 5.69, 0.97, 0.56],
    [-10, 2.72, 1.41, 1.44],
    [-7, 4.68, 1.06, 0.7],
    [-5, 5.21, 1.25, 0.85],
  ]) {
    E.panes(u, y, 5.78, w, h, 1, 2)
  }
  for (let j = 0; j < 7; j++) E.beam(1.47 + j * 3.27, 8.21, 1.91, 2.8, 0.14, 1.91, '#ffe3ad')
  for (let i = 0; i < 30; i++) E.beam(-29 + i * 2, 11.78, 5.4, 0.215, 0.14, 0.18, '#fff1bf')
  for (const [x, z] of [
    [-468, 36],
    [-463, 56],
    [-480, 85],
    [-457, 40],
    [-458, 82],
    [-603, 18],
    [-522, 17],
  ]) {
    pole(new V(x, 0.12, z), new V(x, 4.12, z), 0.06, steel)
    box(x, 4.1, z, 0.21, 0.5, 0.21, '#fff2ce')
    box(x, 4.39, z, 0.33, 0.12, 0.33, dark)
  }
  // Colonnade between the southwest annex, auditorium and main volume.
  box(-550, 8.66, 100, 85.1, 0.47, 13.4, white)
  box(-550, 8.97, 100, 85, 0.12, 12.21, '#985f47')
  for (let j = 0; j < 22; j++) box(-590 + 3.81 * j, 9.24, 100, 0.33, 0.45, 13.44, cream)
  for (let i = 0; i < 4; i++)
    for (let s of [-1, 1]) {
      const x = -587 + i * 5.43,
        z = 100 + s * 5.26
      box(x, 4.3, z, 0.44, 8.6, 0.55, white)
      solid(x, z, 0.44, 0.55, 8.6)
    }
  plinth(-533, 55, 51, 41, 0, 0.078)
  for (const x of [-541, -520]) {
    box(x, 0.26, 55, 9, 0.49, 23, cream)
    for (let j = 0; j < 6; j++) flowers(x, 0.83, 46 + j * 3.6, 6.96, 2.86, j % 3)
  }
  for (let j = 0; j < 4; j++) box(-561 + j * 19, 23.44, 29, 5, 2.81, 9.6, tile)
  for (const [x, z, w, d] of [
    [-477, 61, 18, 53],
    [-458, 46, 43, 11],
    [-467, 52, 7, 77],
    [-460, 87, 23, 7],
    [-537, 10, 130, 8],
  ]) {
    box(x, 0.048, z, w, 0.071, d, '#78818b')
  }
  for (let i = 0; i < 7; i++) box(-477, 0.098, 64.22 + i * 2.93, 4.82, 0.02, 0.093, white)
  car(-477, 68.6, '#ae4735', PI / 2)
  car(-477, 71.55, white, PI / 2)
  car(-477, 77.4, '#396079', PI / 2)
  for (const [x, z] of [
    [-482, 22],
    [-478, 28],
    [-461, 32],
    [-457, 29],
    [-457, 110],
    [-462, 115],
    [-486, 96],
    [-493, 113],
    [-571, 89],
    [-582, 56],
    [-582, 43],
    [-550, 2],
    [-566, 4],
  ]) {
    tree(x, z, 0, 1.29)
    for (let i = 0; i < 3; i++) blob(x + i * 1.43, 0.59, z + 2, 1.68, 0.77, 1.33, green)
  }
  cycles(-482, 33, 8, PI / 2)
  for (let j = 0; j < 10; j++) {
    for (const z of [18, 114]) {
      const x = -599 + j * 10.37
      tree(x, z, j % 5 === 1 ? 2 : 0, 1.03 + 0.2 * Math.cos(j))
      for (let k = 0; k < 4; k++)
        blob(x + k * 1.5, 0.53, z + 2, 1.51, 0.63, 1.13, k % 2 ? green : '#79a250')
    }
  }
  for (let j = 0; j < 7; j++) {
    const x = -318 + j * 10.8
    tree(j === 3 ? -277 : x, -257, 0, 1.06)
    tree(x, -145, j % 4 === 0 ? 2 : 1, 1.12)
  }

  // The curved east end of Yifu Hall and the diagonal return on the
  // IoT building frame opposite sides of the computing forecourt.
  const cap = new T.CylinderGeometry(1, 1, 1, 48, 1, false, 0, PI)
  add(cap, tile, -263, 7.91, -235, 17.3, 15.82, 17.3)
  for (let j = 0; j <= 24; j++) {
    const a = (PI * j) / 24,
      x = -263 + 17.29 * Math.sin(a),
      z = -235 + 17.29 * Math.cos(a)
    const B = plane(x, z, a)
    box(x, 8.12, z, 0.28, 16.19, 0.46, cream, a)
    if (x > -263) {
      const inset = (x + 263) * 0.5
      solid(x - inset, z, 2 * inset + 0.45, 2.3, 15.95)
    }
    for (let floor = 0; floor < 5; floor++) {
      B.print(0, 1.82 + 3.13 * floor, 0.09, 2.18, 2.24, glass[(j + floor) % 3])
      B.beam(0, 3.09 + 3.13 * floor, 0.07, 2.38, 0.21, 0.56, white)
      B.beam(-1.07, 1.86 + 3.13 * floor, 0.21, 0.11, 2.49, 0.32, steel)
    }
    B.beam(0, 16.17, 0.08, 2.36, 0.45, 0.86, cream)
  }
  add(cap, '#707f87', -263, 15.94, -235, 17.01, 0.21, 17.01)
  const link = plane(-153, -224, PI / 4)
  link.beam(0, 7.92, 0, 37.2, 15.84, 11.31, tile)
  link.beam(0, 16.08, 0, 37.45, 0.37, 12.2, white)
  link.beam(0, 16.35, 0, 36.74, 0.24, 11.49, '#73868d')
  for (let i = -12; i <= 12; i++) {
    const { x, z } = link.pos(i * 1.42, 0, 0)
    solid(x, z, 8.69, 8.69, 16.32)
  }
  for (const k of [-1, 1]) {
    const { x, z } = link.pos(0, 0, 5.68 * k)
    const wing = plane(x, z, k === 1 ? PI / 4 : (5 * PI) / 4)
    for (let j = 0; j < 5; j++) {
      wing.panes(0, 1.86 + j * 3.13, 0.18, 36.63, 2.34, 16, 1, 0.239, 0.61)
      wing.beam(0, 3.07 + j * 3.13, 0.27, 37.21, 0.33, 1.09, cream)
    }
  }
  for (const [x, z, w] of [
    [-285, -243, 37],
    [-127, -237, 42],
    [-130, -171, 41],
  ]) {
    for (let j = 0; j < 28; j++) box(x + ((j - 13.5) * w) / 28, 17.96, z, 0.24, 0.39, 9.11, cream)
    for (let i of [-1, 1]) {
      box(x, 17.74, z + i * 4.27, w, 0.37, 0.34, steel)
      for (let j = 0; j <= 4; j++) box(x + ((j - 2) * w) / 4, 17.1, z + i * 4.27, 0.31, 1.8, 0.31, steel)
    }
  }
  for (let j = 0; j < 4; j++) {
    const x = -144 + 8 * j
    tree(x, -220, 0, 1.1)
    tree(x, -186, 1, 0.97)
    tree(-296 + 8 * j, -216, 0, 1.16)
    flowers(x + 1, 0.72, -218, 3.72, 1.69, j % 3)
  }
  // Computing precinct. Dark pilasters frame the white masonry and roof trellis.
  const ai = byId.get(58).wings
  for (const [i, [x, z, w, d, n]] of ai.entries()) {
    const H = 4 * n
    solid(x, z, w, d, H)
    box(x, H / 2, z, w, H, d, i === 0 ? '#b9b2a8' : tile)
    box(x, H + 0.09, z, w + 0.43, 0.26, d + 0.52, white)
    box(x, H + 0.29, z, w - 0.72, 0.17, d - 0.74, i === 1 ? '#8eac72' : '#859199')
    shade(x, z, w + 14, d + 12, 0.095)
    for (let k = 0; k < 4; k++) {
      if (i === 0 && k === 2) continue
      const l = k % 2 ? d : w,
        r = k % 2 ? w / 2 : d / 2,
        a = (k * PI) / 2
      const { panes, beam } = plane(x + r * Math.sin(a), z + r * Math.cos(a), a)
      for (let j = 0; j < n; j++) {
        const y = 2.28 + j * 4
        panes(0, y, 0.11, l - 1.53, 2.57, Math.ceil(l / 2.31), j % 3 === 2 ? 1 : 0, 0.162, 0.38)
        beam(0, y + 0.54, 0.31, l - 0.83, 0.109, 0.143, white)
        beam(0, y - 1.47, 0.35, l, 0.33, 0.77, cream)
      }
      for (let j = 0; j < Math.floor(l / 4.6); j++)
        beam(2.13 + j * 4.6 - l / 2, H / 2, 0.31, 0.54, H, 0.73, white)
    }
  }
  const A = plane(-206.5, -223, PI)
  A.beam(0, 12, 0.13, 50.98, 24, 0.32, white)
  for (let j = 0; j < 6; j++) {
    const y = 2.29 + j * 4
    for (let s of [-1, 1]) {
      A.panes(s * 16.1, y, 0.38, 14.85, 2.67, 8, j % 3 === 2 ? 1 : 0, 0.21, 0.81)
      A.beam(s * 16.1, y + 0.54, 0.64, 15.18, 0.105, 0.16, white)
      A.beam(s * 16.1, y - 1.52, 0.57, 15.49, 0.32, 1.18, tile)
    }
    A.panes(0, y, 0.48, 14.61, 3.46, 7, 1)
  }
  for (let k = -3; k <= 3; k++) A.beam(k * 2.25, 14.63, 0.84, 0.16, 19.28, 0.51, steel)
  for (let s of [-1, 1]) {
    A.beam(s * 7.97, 12.5, 0.69, 1.28, 25, 1.19, cream)
    A.beam(s * 24.46, 12.23, 0.72, 1.89, 24.42, 1.42, tile)
    A.beam(s * 7.06, 2.24, 4, 0.43, 4.48, 0.42, dark)
    solid(-206.5 - s * 7.06, -227, 0.49, 0.49, 4.46)
  }
  A.beam(0, 6.39, 1.24, 16.7, 3.61, 0.72, white)
  A.label(0, 6.96, 1.62, 14.3, 1.49, '人工智能与计算机学院')
  A.label(0, 5.58, 1.62, 14.71, 0.56, 'SCHOOL OF ARTIFICIAL INTELLIGENCE AND COMPUTER SCIENCE')
  A.beam(0, 4.44, 2.53, 18.1, 0.36, 5.11, steel)
  for (let i = -5; i <= 5; i++) A.beam(i * 1.51, 4.19, 2.72, 0.113, 0.22, 4.67, white)
  for (let i = 0; i < 36; i++) A.beam(-22.45 + i * 1.285, 25.42, -11, 0.21, 0.35, 14.61, cream)
  for (let i = 0; i < 3; i++) A.beam(0, 25.23, -4.1 - i * 6.87, 46.42, 0.48, 0.42, white)
  for (let s of [-1, 1])
    for (let j = 0; j < 6; j++) A.beam(s * 22.41, 24.78, -4.6 - j * 2.68, 0.35, 1.44, 0.41, white)
  const badge = canvas(224, 1410, (c) => {
    c.fillStyle = '#22394b'
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.font = 'bold 121px Microsoft YaHei'
    Array.from('人工智能与计算机学院').forEach((ch, j) => c.fillText(ch, 111, 75 + j * 139))
  })
  A.beam(-21.67, 12.54, 1.29, 6.43, 25.14, 1.38, white)
  A.print(-21.67, 12.08, 2.02, 2.43, 15.31, new T.MeshBasicMaterial({ map: badge, transparent: true }))
  A.print(-21.67, 21.67, 2.02, 2.71, 2.71, seal('AI', '#165c74'))
  for (let i = 0; i < 10; i++) {
    box(-231 + i * 5.26, 20.48, -168, 0.73, 0.23, 20.6, cream)
    if (i % 2 === 0) box(-230 + i * 5.26, 20.75, -168, 4.92, 0.82, 2.4, steel)
  }
  plinth(-206, -229, 59, 11, 0, 0.083)
  plinth(-205, -190, 47, 22, 0, 0.077)
  for (let k of [-1, 1])
    for (let i = 0; i < 4; i++) {
      blob(-205 + k * 13, 0.69, -198 + i * 4.1, 4.38, 1.22, 2.53, green)
    }
  // Side walks, hedging and the shaded approach from the lake.
  for (const [x, z] of [
    [-95, -101],
    [-100, -116],
    [-113, -103],
    [-89, -95],
    [-119, -97],
    [-75, -91],
    [-71, -115],
    [-83, -110],
    [-28, -90],
    [-29, -62],
    [-29, -106],
    [-163, -96],
    [-147, -86],
    [-155, -105],
    [-152, -115],
    [-98, -142],
    [-98, -163],
    [-183, -149],
    [-241, -156],
    [-248, -159],
    [-254, -162],
    [-261, -157],
    [-318, -210],
    [-318, -227],
    [-318, -240],
    [-194, -116],
    [-201, -137],
    [-289, -151],
    [-306, -145],
  ]) {
    if (waterAt(x, z) || onRoad(x, z, 1.3) || approach(x, z)) continue
    tree(x, z, x % 7 === 0 ? 2 : x % 2 === 0 ? 1 : 0, 1.11 + Math.sin(z) * 0.17)
    for (let k = 0; k < 4; k++) {
      blob(x + k * 1.21, 0.34, z + 0.43, 0.94, 0.68, 0.72, k % 2 ? '#8ab359' : '#659347')
      flowers(x + k * 1.21, 0.82, z + 0.54, 1.48, 1.15, k % 3)
    }
  }
  // Split forecourt drive. Both arms meet at the paved apron, around a planted island.
  const disc = new T.CylinderGeometry(1, 1, 1, 72)
  add(disc, '#90928e', -206, 0.049, -249, 31, 0.077, 21)
  add(disc, cream, -206, 0.102, -249, 21.08, 0.117, 12.75)
  add(disc, '#96bf65', -206, 0.163, -249, 20.51, 0.104, 12.29)
  for (let i = 0; i < 62; i++) {
    const a = (i * PI) / 31,
      x = -206 + 19.4 * Math.cos(a),
      z = -249 + 11.1 * Math.sin(a)
    if (Math.sin(a) > -0.65) blob(x, 0.45, z, 1.16, 0.52, 1.04, i % 4 ? '#619448' : '#88ae54')
    if (i % 2 === 1) flowers(x, 0.64, z, 1.62, 1.42, i % 3)
  }
  for (const [x, z] of [
    [-226, -245],
    [-189, -249],
    [-228, -252],
    [-193, -254],
    [-239, -225],
    [-244, -199],
    [-247, -220],
    [-250, -260],
    [-181, -250],
    [-284, -186],
    [-300, -185],
    [-258, -181],
    [-320, -174],
    [-193, -141],
    [-217, -143],
    [-228, -141],
    [-140, -104],
    [-88, -109],
    [-125, -116],
    [-136, -272],
  ]) {
    tree(x, z, 0, 1.28)
    flowers(x + 1, 0.65, z, 4, 2, 1)
  }
  cycles(-225, -227, 10, PI)
  cycles(-183, -227, 9, PI)
  for (let j = 0; j < 9; j++) box(-243, 0.1, -259 + j * 2.85, 4.35, 0.019, 0.115, white, 0.35)
  car(-241, -254.6, '#39657c', PI / 2)
  car(-242, -251.4, '#e5dcd1', PI / 2)
  // Hand-shaped landmark stone. The inscription is a game interpretation.
  const outline = [
    [-5.3, 0.16],
    [-5.52, 1.24],
    [-4.83, 1.56],
    [-4.32, 2.33],
    [-3.15, 2.47],
    [-1.91, 2.88],
    [-0.84, 2.78],
    [0.57, 3.07],
    [1.74, 2.77],
    [3.24, 2.66],
    [4.03, 2.17],
    [5.19, 1.84],
    [5.47, 1.04],
    [5, 0.12],
  ]
  const g = new T.ExtrudeGeometry(new T.Shape(outline.map(([u, y]) => new T.Vector2(u, y))), {
    depth: 1.62,
    bevelSize: 0.228,
    bevelThickness: 0.316,
    bevelSegments: 4,
  })
  const v = g.attributes.position,
    uv = g.attributes.uv
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      y = v.getY(i),
      z = v.getZ(i)
    v.setZ(i, z + 0.093 * Math.sin(x * 1.6 + y * 0.7) + 0.047 * Math.sin(y * 3.1 - x))
    uv.setXY(i, x / 4.76 + z * 0.12, y / 4.76)
  }
  g.computeVertexNormals()
  mesh(
    group,
    g,
    new T.MeshLambertMaterial({ map: paving('rock'), color: '#e5d4bf' }),
    -206,
    0.39,
    -254.8,
  ).rotation.y = PI
  solid(-206, -255.6, 11.5, 2.38, 3.47)
  const S = plane(-206, -257, PI)
  S.print(
    0,
    1.86,
    0.018,
    9.28,
    1.18,
    sign('人工智能与计算机学院', 1600, 212, '#852b1e', '', 'STKaiti,KaiTi,serif'),
  )
  for (let i = 0; i < 14; i++) {
    const x = -211.2 + i * 0.8
    blob(x, 0.478, -257.62, 0.75, 0.36, 0.71, green)
    flowers(x, 0.773, -257.76, 1.23, 0.86, i % 3)
  }
}
function seal(letter, col) {
  const map = canvas(256, 256, (c) => {
    c.fillStyle = col
    c.beginPath()
    c.arc(128, 128, 122, 0, 2 * PI)
    c.fill()
    c.strokeStyle = '#f2efe2'
    c.lineWidth = 6
    c.beginPath()
    c.arc(128, 128, 105, 0, 2 * PI)
    c.stroke()
    c.fillStyle = '#fff'
    c.font = 'bold 99px serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(letter, 128, 133)
  })
  return new T.MeshBasicMaterial({ map, transparent: true })
}
