import * as T from 'three'
import { avenue } from './avenue.js'
import { V, PI, tau, sin, cos, rand, pick, sign, canvas, mesh, paving } from './art.js'
import { axis, eastRoads, onRoad, waterAt } from './layout.js'
import { buildLibrary, glazing } from './library.js'
import { eastGate, bronzeFountain } from './monuments.js'

export function buildEast(group, b, solid, tree, flowers, plinth, tile, leaves, petals) {
  const { add, box, card, blob, shade, pole } = b
  const white = '#fff9ea',
    cream = '#edddc5',
    grey = '#465662',
    dark = '#365064',
    metal = '#7d8b90',
    limestone = '#d6c8b1'
  const windows = glazing()
  const roadPattern = canvas(256, 256, (c) => {
    c.fillStyle = '#9097a1'
    c.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 33000; i++) {
      c.fillStyle = i % 3 ? '#2838432a' : '#fffcf541'
      c.fillRect(rand() * 256, rand() * 256, rand() * 2.8, rand() * 2.4)
    }
  })
  roadPattern.wrapS = roadPattern.wrapT = T.RepeatWrapping
  const asphalt = new T.MeshLambertMaterial({ map: roadPattern })
  asphalt.onBeforeCompile = (sh) => {
    sh.vertexShader =
      'varying vec2 worldTile;\n' +
      sh.vertexShader.replace(
        '#include <project_vertex>',
        `
 worldTile=(instanceMatrix*vec4(transformed,1.)).xz*.32;
 #include <project_vertex>`,
      )
    sh.fragmentShader =
      'varying vec2 worldTile;\n' +
      sh.fragmentShader.replace('#include <map_fragment>', 'diffuseColor *= texture2D(map,worldTile);')
  }
  for (let [w, ...line] of eastRoads) {
    for (let j = 1; j < line.length; j++) {
      let [x, z] = line[j - 1],
        [u, v] = line[j],
        a = Math.atan2(u - x, v - z),
        d = Math.hypot(u - x, v - z)
      if (w < 8) plinth((u + x) / 2, (z + v) / 2, w, d + w * 0.55, a)
      else box((x + u) / 2, 0.022, (z + v) / 2, w, 0.052, d + 1.65, asphalt, a)
    }
  }
  for (let x of [267, 405]) {
    const width = x === 267 ? 13 : 8
    for (let z = -279; z <= 210; z += 6) if (Math.abs(z) > 30) box(x, 0.054, z, 0.117, 0.008, 3, white)
    for (let s of [-1, 1]) {
      for (let j = -4; j <= 4; j++) {
        box(x + (j * (width - 1)) / 9, 0.056, s * 29, 0.56, 0.011, 4.36, white)
        box(x + s * (width * 0.5 + 2.43), 0.056, s * 21 + j * 0.94, 4.37, 0.011, 0.44, white)
      }
      for (let j of [-1, 1]) {
        box(x + j * (width * 0.5 - 0.21), 0.061, s * 72, 0.08, 0.012, 79, white)
        plinth(x + j * (width * 0.5 + 1.63), s * 75, 2.64, 84, 0)
      }
    }
  }
  plinth(83, -14, 21, 121, 0)
  plinth(168, 0, 170, 19.49, 0)
  plinth(241.95, 0, 37.12, 58, 0)
  plinth(172, -75, 170, 10, 0)
  plinth(337, 0, 14, 13, 0)
  plinth(344, -43, 112, 10, 0)
  plinth(346, 44, 106, 13, 0)
  plinth(47, 82, 45, 6, 0)
  box(437, 0.017, 0, 59, 0.056, 46, asphalt)
  box(468, 0.016, 0, 11, 0.057, 531, asphalt)
  for (let i = -50; i <= 50; i++) if (Math.abs(i) > 21) box(468, 0.048, i * 5, 0.11, 0.011, 2.49, white)
  for (let z = -108; z <= 108; z += 5) if (Math.abs(z) > 26) box(468, 0.048, z, 0.11, 0.011, 2.49, white)
  // Realigned flag platform between the two lawns.
  box(338, 0.078, 0, 6.48, 0.078, 12.6, limestone)
  for (let i = 0; i < 3; i++) box(339, 0.135 + i * 0.18, 0, 3.72 - i * 0.39, 0.19, 7.81 - i * 0.38, cream)
  solid(339, 0, 3.8, 7.81, 0.618)
  const flags = []
  const flag = canvas(384, 256, (c) => {
    c.fillStyle = '#e63328'
    c.fillRect(0, 0, 384, 256)
    for (let [x, y, r] of [
      [63, 65, 37],
      [124, 16, 12],
      [149, 49, 12],
      [150, 86, 12],
      [122, 116, 12],
    ]) {
      c.fillStyle = '#ffdf55'
      c.beginPath()
      for (let j = 0; j < 10; j++) {
        let a = (j * PI) / 5 - PI / 2,
          s = j % 2 ? r * 0.4 : r
        c.lineTo(x + cos(a) * s, y + sin(a) * s)
      }
      c.fill()
    }
  })
  for (let i = -1; i <= 1; i++) {
    let z = i * 2.71,
      h = i ? 8.7 : 9.64
    pole(new V(339, 0.5, z), new V(339, h, z), 0.088, metal)
    solid(339, z, 0.2, 0.2, h)
    blob(339, h, z, 0.154, 0.154, 0.154, '#e9c65b')
    if (!i) {
      const geo = new T.PlaneGeometry(3.9, 2.6, 25, 8)
      const m = mesh(
        group,
        geo,
        new T.MeshLambertMaterial({ map: flag, side: T.DoubleSide }),
        340.39,
        h - 1.66,
        z - 1.38,
      )
      m.rotation.y = 0.78
      flags.push(m)
    }
  }
  // Radial lane markings, banded kerbs and tactile paving
  for (let z of [-1, 1]) {
    for (let j = 0; j < 14; j++) {
      box(294 + j * 7.8, 0.058, 21 * z, 3.51, 0.012, 0.1, white)
    }
    for (let x of [304, 370]) {
      for (let side of [1, -1]) {
        box(x, 0.084, z * 21 + side * 4.91, 56, 0.18, 0.24, limestone)
        box(x, 0.083, z * 21 + side * 4.73, 56, 0.14, 0.077, white)
      }
    }
    for (let i = 0; i < 27; i++) {
      box(99.4 + i * 4.74, 0.079, z * 17.86, 4.69, 0.15, 0.37, cream)
    }
    if (z === 1)
      for (let i = 0; i < 5; i++) box(337.95 + i * 0.08, 0.076, 0, 0.043, 0.036, 30.95, '#d2a65a')
  }
  // Arc lamps, paired benches and lawns
  function lamp(x, z, h = 5.25) {
    const pt = (y, a = 0, c = 0) => new V(x + a, y, z + c)
    pole(pt(0), pt(1.24), 0.245, grey)
    pole(pt(1.1), pt(h - 0.41), 0.122, white)
    for (let i = 0; i < 6; i++) pole(pt(0.18 + i * 0.18), pt(0.23 + i * 0.18), 0.26, metal)
    for (let i of [-1, 1]) for (let j of [-1, 1]) pole(pt(h - 0.9), pt(h, i * 0.4, j * 0.4), 0.041, dark)
    blob(x, h - 0.34, z, 0.25, 0.31, 0.25, '#fffae1')
    blob(x, h, z, 0.75, 0.094, 0.75, dark)
    shade(x, z, 1.6, 1.61, 0.089)
    solid(x, z, 0.4, 0.4, h)
  }
  function bench(x, z, s) {
    for (let i of [-1, 1]) box(x + i * 1.1, 0.28, z, 0.18, 0.49, 0.6, grey)
    for (let i = -2; i <= 2; i++) box(x, 0.526, z + i * 0.13, 2.83, 0.098, 0.11, '#ac6746')
    for (let i = 0; i < 3; i++) box(x, 0.71 + i * 0.132, z + s * 0.28, 2.84, 0.11, 0.089, '#a76347')
    shade(x, z, 4, 1.53, 0.09)
    solid(x, z, 2.85, 0.61, 0.92)
  }
  for (let s of [-1, 1]) {
    for (let x of [284, 307, 329, 354, 372, 395]) {
      lamp(x, s * 15, 5.71)
      if (x !== 329 && x !== 354) bench(x, s * 14.56 - 2 * s, s)
    }
    for (let x = 279; x < 404; x += 8) {
      if (x > 321 && x < 363) continue
      const z = s * 29.8
      tree(x, z, x % 3 === 0 ? 2 : 0, 1.34)
      for (let j = 0; j < 3; j++) card(x, 0.81, z, 6.55, 2.16, leaves[1], (j * PI) / 3)
    }
    for (let x of [304, 370]) {
      for (let k = 0; k < 2; k++) {
        let Z = s * (14.71 + k * 0.68)
        box(x, 0.12, Z, 54, 0.16, 0.21, limestone)
      }
    }
    for (let j = 0; j < 3; j++) {
      const x = 116 + j * 39.53
      box(x, 0.125, s * 5.39, 32.1, 0.21, 7.39, limestone)
      box(x, 0.238, s * 5.39, 31.86, 0.12, 6.93, '#6aa440')
      for (let k = 0; k < 5; k++) {
        let u = x + 6.26 * (k - 2)
        for (let l = 0; l < 4; l++) {
          let Z = s * (2.43 + 1.43 * l)
          card(u, 0.55, Z, 6.57, 1.04, petals[(j + k + l) % 3])
        }
        for (let a of [-1, 1]) box(u, 0.38, s * (5.4 + 3.27 * a), 0.56, 0.52, 0.56, cream)
      }
    }
    for (let x = 103; x <= 222; x += 12) lamp(x, s * 10.2)
    for (let x = 102; x <= 220; x += 8.4) {
      tree(x, s * 19.34, pick([0, 0, 1, 3, 2]), 1.28)
      for (let k = 0; k < 3; k++) card(x, 0.78, s * 19.32, 5.28, 2.56, leaves[1], (k * PI) / 3)
    }
    for (let j = 0; j < 5; j++) {
      const X = 224 + j * 7.3
      bench(X, s * 19, s)
      bench(X, s * 26, s)
      box(X, 0.16, s * 22.52, 4.69, 0.22, 4.85, limestone)
      tree(X, s * 22.5, 0, 0.87)
    }
    for (let j = 0; j < 4; j++) {
      let X = 288 + j * 33
      for (let k = -2; k <= 2; k++) flowers(X + k * 1.42, 0.48, s * 15.2, 1.84, 0.89, k === 0 ? 1 : 0)
    }
  }
  // University avenue crossing and paving outside the reading hall
  for (let s of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const X = 92 + i * 14
      box(X, 0.075, 9.69 * s, 13.72, 0.08, 0.14, limestone)
    }
    for (let i = 1; i < 6; i++) {
      box(84, 0.15, s * 3.2 * i, 0.47, 0.34, 0.47, limestone)
      box(84, 0.382, s * 3.2 * i, 0.5, 0.14, 0.5, white)
      solid(84, s * 3.2 * i, 0.5, 0.5, 0.45)
    }
  }
  // Colonnaded lecture hall north of the entrance, with cantilever and red stair recess
  const wall = (x, z, w, d, h, c = cream) => {
    box(x, h * 0.5, z, w, h, d, c)
    solid(x, z, w, d, h)
    box(x, h - 0.42, z, w + 0.59, 0.18, d + 0.67, grey)
    box(x, h + 0.08, z, w + 0.86, 0.55, d + 0.91, white)
    box(x, 0.62, z, w + 0.37, 1.19, d + 0.47, limestone)
    shade(x, z, w * 1.54, d * 1.51, 0.082)
  }
  wall(328, -82, 76, 48, 17.56)
  wall(315, -55, 50, 7, 16.53)
  wall(353, -54, 22, 7, 15.1)
  wall(316, -81, 47, 34, 19, limestone)
  for (let j = 0; j < 3; j++) {
    paneRow(322, -51.38, 7, 2, 1.6 + 4.41 * j, 3.3, 0, 1)
    paneRow(305, -51.41, 26, 7, 1.6 + 4.41 * j, 3.3, 0, 0)
  }
  for (let k = 0; k < 3; k++) {
    paneRow(340, -50.36, 32, 9, 1.19 + k * 4.26, 3.56, 0, 1)
    box(339.6, 4.98 + k * 4.29, -50.22, 32, 0.22, 0.51, grey)
  }
  box(341, 16.28, -50.89, 49, 1.93, 9.64, cream)
  box(341, 17.3, -50.89, 49, 0.17, 9.64, grey)
  box(359.45, 9.87, -49.98, 7.52, 10.86, 1.16, '#b65431')
  for (let i = 0; i < 2; i++) {
    box(359.88, 6.56 + i * 3.95, -48.1, 8.66, 0.6, 2.48, white, 0, 0, i ? 0.453 : -0.453)
    box(359.88, 7.42 + i * 3.95, -46.91, 8.66, 0.64, 0.18, cream, 0, 0, i ? 0.453 : -0.453)
  }
  box(363.6, 8.1, -48.65, 2.81, 16.14, 5.4, cream)
  solid(363.6, -48.65, 2.81, 5.4, 16)
  for (let j = 0; j < 7; j++) solid(329 + j * 4.16, -44.13, 0.43, 0.48, 4.31)
  solid(359.88, -48.1, 8.66, 3.6, 12)
  for (let i = 0; i < 5; i++) {
    let X = 332.77 + i * 3.91
    box(X, 1.82, -49.94, 3.64, 3.64, 0.37, dark)
    for (let j of [-1, 1]) {
      card(X + 0.85 * j, 1.83, -49.73, 1.59, 3.34, windows[0])
      box(X + 0.21 * j, 1.65, -49.66, 0.047, 0.92, 0.081, '#deb066')
    }
  }
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 3; i++) box(364.25, 13.13 + j * 0.63, -49.22 + i * 0.71, 1.8, 0.41, 0.43, grey)

  box(319.6, 8.14, -48.61, 3.64, 16.09, 5.34, cream)
  solid(319.6, -48.61, 3.64, 5.34, 16.1)
  box(341.75, 4.32, -46.95, 27.3, 0.48, 7.2, grey)
  for (let i = 0; i < 7; i++) box(329 + i * 4.16, 2.14, -44.13, 0.42, 4.31, 0.46, white)
  for (let k = 0; k < 5; k++)
    card(
      363.6,
      13.36 - k * 1.45,
      -45.88,
      1.53,
      1.53,
      sign('文浩科学馆 '.charAt(k), 160, 160, '#573f2b', '', 'KaiTi,serif'),
    )
  for (let j = 0; j < 9; j++) box(366.17, 8.93, -65 - j * 4.46, 0.28, 16.7, 0.81, white)
  for (let d of [-58, -63, -77, -90]) {
    box(366.32, 11, d, 1.13, 11.62, 3.2, limestone)
    for (let j = 0; j < 9; j++) box(366.92, 8 + j * 0.92, d, 0.13, 0.13, 2.73, grey)
  }
  for (let j = 0; j < 3; j++) {
    paneRow(364.19, -54.52, 6, 2, 1.1 + j * 4.32, 3.21, PI / 2, 1)
    box(364.36, 4.38 + j * 4.32, -54.32, 0.66, 0.23, 6.61, grey)
    paneRow(366.2, -80, 40, 9, 1.93 + j * 4.53, 2.54, PI / 2, 1)
    paneRow(289.88, -81, 42, 10, 2 + j * 4.53, 2.53, -PI / 2, 1)
    paneRow(328, -106.13, 69, 16, 2 + j * 4.52, 2.53, PI, 1)
  }
  for (let i = 0; i < 5; i++) {
    paneRow(337, 67.45, 79, 19, 1.08 + i * 3.7, 2.36, 0, 0)
    paneRow(369, 115.62, 15, 4, 1.08 + i * 3.7, 2.36, 0, 0)
  }

  function paneRow(x, z, w, n, y, h, a, i) {
    for (let k = 0; k < n; k++) {
      let u = ((k + 0.5 - n / 2) * w) / n
      card(x + cos(a) * u, y + h / 2, z - sin(a) * u, w / n - 0.15, h, windows[i], a)
    }
  }
  // Two courtyards of the administration block and the angled conference wing
  wall(337, 59, 83, 16.55, 19.4)
  wall(370, 83, 17, 65, 19.44)
  wall(344, 86, 7, 55, 19.32)
  for (let z of [85, 110]) wall(354, z, 15, 7, 19.3)
  wall(315, 74, 33, 12, 12.9)
  for (let j = 0; j < 5; j++) {
    paneRow(337, 50.63, 80, 23, 1.12 + j * 3.72, 2.47, PI, 0)
    paneRow(378.61, 83, 61, 18, 1.13 + j * 3.72, 2.53, PI / 2, 0)
    box(337, 3.53 + j * 3.72, 50.24, 82, 0.18, 1.01, grey)
    box(379, 3.53 + j * 3.72, 83, 1.16, 0.18, 64, grey)
  }
  for (let j = 0; j < 5; j++) {
    paneRow(295.37, 59, 15.4, 4, 1.12 + j * 3.72, 2.48, -PI / 2, 0)
    paneRow(340.39, 90.6, 44, 11, 1.12 + j * 3.72, 2.48, -PI / 2, 0)
    paneRow(361.37, 75, 13, 3, 1.12 + j * 3.72, 2.48, -PI / 2, 1)
    paneRow(361.37, 97, 16, 4, 1.12 + j * 3.72, 2.48, -PI / 2, 1)
  }
  for (let i = -6; i <= 6; i++) box(337 + i * 6.72, 9.6, 50, 0.64, 19.1, 1.73, white)
  for (let i = -4; i <= 4; i++) box(379, 9.6, 83 + i * 7.5, 1.78, 19.1, 0.68, white)
  box(339, 9.64, 49.66, 15.6, 19.21, 1.13, grey)
  for (let j = 0; j < 5; j++) paneRow(339, 48.99, 14, 4, 1.08 + 3.69 * j, 2.96, PI, 1)
  box(339, 4.26, 46.93, 17, 0.52, 6.81, cream)
  card(339, 6.22, 48.86, 7, 1.78, sign('行 政 楼', 702, 164, '#fff1cc', '#334854'), PI)
  for (let j = 0; j < 5; j++) {
    paneRow(377.1, 50.62, 4.4, 2, 1.2 + 3.73 * j, 2.5, PI, 0)
  }
  for (let j = 0; j < 5; j++) {
    for (let z of [106.42, 113.58]) paneRow(354, z, 14.7, 4, 1.19 + j * 3.7, 2.39, z > 110 ? 0 : PI, 0)
    paneRow(344, 113.62, 6.1, 2, 1.19 + j * 3.7, 2.39, 0, 0)
  }
  for (let j = 0; j < 3; j++) {
    paneRow(315, 80.18, 31, 9, 1.22 + j * 3.94, 2.54, 0, 2)
    paneRow(298.32, 74, 11, 3, 1.22 + j * 3.94, 2.54, -PI / 2, 2)
  }
  // Garden walk, shaded seating and campus bikes
  for (let x of [132, 181]) {
    for (let s of [-1, 1])
      for (let k of [-1, 1])
        pole(new V(x + 7 * k, 0, 52 + 2.7 * s), new V(x + 7 * k, 3.61, 52 + 2.7 * s), 0.14, white)
    for (let k = 0; k <= 14; k++) box(x - 7 + k, 3.8, 52, 0.17, 0.28, 6.44, cream)
    for (let s of [-1, 1]) {
      box(x, 3.52, 52 + s * 2.67, 15, 0.4, 0.18, white)
      bench(x, 52 + s * 1.99, s)
    }
  }
  for (let i = 0; i < 210; i++) {
    let x = 84 + rand() * 368,
      z = rand() * 219 - 106
    if (
      Math.abs(z) < 32 ||
      Math.abs(x - 267) < 13 ||
      Math.abs(x - 405) < 10 ||
      Math.abs(z - 52) < 6 ||
      Math.abs(z + 71) < 7 ||
      Math.abs(z + 39) < 5
    )
      continue
    if (onRoad(x, z, 1.2)) continue
    if (x < 126 && z > 51) continue
    if (
      x < 102 ||
      (x > 277 && x < 389) ||
      (z < -69 && x < 263) ||
      [99, 151, 215].some((r) => Math.abs(x - r) < 5)
    )
      continue
    tree(x, z, pick([0, 0, 1, 2, 3]), 0.88 + rand() * 0.96)
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 6; j++) tree(3, s * (26 + j * 10), j % 3 ? 1 : 2, 1.46)
  }
  for (let z of [-113, -74, 86, 110])
    for (let x = 283; x < 402; x += 10) {
      if (x >= 290 && z !== -113 && x < 381) continue
      tree(x, z, 0, 1.37)
    }
  const hoop = new T.TorusGeometry(0.32, 0.037, 6, 24)
  for (let j = 0; j < 16; j++) {
    let x = 109 + j * 1.57,
      z = -78.5,
      paint = pick(['#089fa5', '#eb9934', '#527aaf'])
    for (let s of [-1, 1]) {
      add(hoop, grey, x, 0.385, z + s * 0.59, 1, 1, 1, PI / 2)
      pole(new V(x, 0.38, z + s * 0.59), new V(x, 0.81, z + s * 0.33), 0.031, paint)
      pole(new V(x, 0.38, z + s * 0.59), new V(x, 0.39, z), 0.032, grey)
    }
    box(x, 0.81, z, 0.064, 0.062, 0.8, paint)
    box(x, 0.95, z - 0.29, 0.19, 0.08, 0.27, dark)
    pole(new V(x, 0.79, z + 0.34), new V(x, 1.19, z + 0.42), 0.032, metal)
    box(x, 1.19, z + 0.42, 0.53, 0.065, 0.07, grey)
  }
  solid(120.8, -78.5, 24, 2, 1.13)
  buildLibrary(group, b, solid, windows, flowers)
  eastGate(group, b, solid, tree, flowers, windows, leaves)
  // Grove and meandering paths south of the library.
  for (let i = 0; i < 530; i++) {
    const x = 95 + rand() * 159,
      z = 59 + rand() * 83
    if (onRoad(x, z, 1.7) || waterAt(x, z + 2) || (x < 124 && z < 98)) continue
    if (i % 2) tree(x, z, pick([0, 0, 1, 3, 2]), 0.88 + rand() * 1.21)
    else {
      for (let j = 0; j < 3; j++) card(x, 0.89, z, 4.5, 2.31, leaves[i % 3], (j * PI) / 3)
      if (i % 4 === 0) flowers(x + 0.5, 0.51, z, 2.66, 1.1, 2)
    }
  }
  for (let x = 288; x < 392; x += 5) {
    for (let z of [-112, 119]) if (!onRoad(x, z, 1.4)) tree(x, z, pick([0, 1, 3]), 1 + rand() * 0.83)
  }
  for (let s of [-1, 1])
    for (let j = 0; j < 16; j++) {
      const z = s * (31.5 + j * 5.9)
      for (let x of [414, 425, 452]) {
        if (Math.abs(z) < 49 || onRoad(x, z, 1.2)) continue
        tree(x + rand() * 4, z, j % 5 === 0 ? 2 : 1, 0.94 + rand() * 0.97)
      }
    }
  for (let x of [135, 188, 232]) {
    const z = x === 135 ? 95 : x === 188 ? 119 : 121
    bench(x, z, 1)
    lamp(x + 2.9, z)
  }
  // Raised flowerbeds where the axial gardens meet.
  for (let s of [-1, 1]) {
    box(155.5, 0.39, s * 3.61, 9.86, 0.51, 3.74, cream)
    box(155.5, 0.67, s * 3.61, 9.4, 0.16, 3.39, '#98af72')
    for (let j = -2; j <= 2; j++) flowers(155.5 + j * 1.68, 1.02, s * 3.53, 2.23, 1.1, 0)
    solid(155.5, s * 3.61, 9.86, 3.74, 0.74)
  }
  // The paired carriageways and planted median outside the playable campus.
  box(483, 0.018, 0, 18.9, 0.052, 531, asphalt)
  box(502, 0.018, 0, 14.4, 0.052, 531, asphalt)
  box(528, 0.018, 0, 73, 0.052, 19, asphalt)
  plinth(512, 0, 5, 530, 0)
  for (let s of [-1, 1]) {
    for (let j = 0; j < 22; j++) {
      const z = s * (17 + j * 11.5)
      for (let x of [475, 493.6, 516]) {
        if (x === 475 && j < 2) continue
        tree(x, z, j % 4 === 1 ? 1 : 0, 1.27 + 0.26 * sin(j * 3))
        for (let k = -1; k <= 1; k++) card(x, 1.01, z + 3.5 * k, 5.11, 2.54, leaves[0], PI / 2)
      }
      if (j % 2 === 0) lamp(510, z, 8.27)
    }
    for (let j = 0; j < 44; j++) {
      let z = s * (13.5 + 5.7 * j)
      for (let x of [480, 484.3, 488.6, 499.5, 504]) box(x, 0.051, z, 0.11, 0.009, 2.67, white)
    }
    for (let j = 0; j < 17; j++) box(480 + j * 1.65, 0.061, s * 12, 0.94, 0.011, 4.16, white)
    for (let x of [473.5, 478.6, 492.6, 494.6, 509.3]) box(x, 0.103, 139 * s, 0.27, 0.209, 250, limestone)
    for (let z = 45; z < 255; z += 37) {
      const h = 14 + (z % 5) * 3
      wall(552, z * s, 30, 27, h, '#d3d6c9')
      for (let j = 1; j < h - 1; j += 3.15) paneRow(536.83, z * s, 23, 7, j, 2.05, -PI / 2, 0)
    }
    // Parking markings flank the library forecourt.
    plinth(87, s * 32, 15, 22, 0)
    for (let i = 0; i <= 7; i++) box(88, 0.077, s * (23 + 2.62 * i), 5.4, 0.014, 0.129, white)
    for (let i = 0; i < 7; i++) box(85.91, 0.148, s * (24.31 + 2.62 * i), 0.18, 0.18, 1.32, grey)
  }
  for (let z = -55; z <= 55; z += 10) if (Math.abs(z) > 10) tree(530, z, 1, 1.55)
  avenue(b, solid, leaves, petals)
  const animateWater = bronzeFountain(group, b, solid)
  return (t, p, q) => {
    animateWater(t, p, q)
    for (let m of flags) {
      const a = m.geometry.attributes.position
      for (let i = 0; i < a.count; i++) {
        const x = a.getX(i) + 1.95
        a.setZ(i, 0.107 * x * sin(3 * x - t * 4 + 1.43 * a.getY(i)))
      }
      a.needsUpdate = true
    }
  }
}
