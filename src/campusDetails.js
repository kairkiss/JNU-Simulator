import * as T from 'three'
import { PI, V, sin, cos, sign, canvas } from './art.js'
import { glazing } from './library.js'
import { byId } from './districts.js'

const ivory = '#f6f3e7',
  metal = '#526574',
  white = '#fcfcf4',
  navy = '#2b465a',
  warm = '#d9c7ab',
  jade = '#207466',
  red = '#b43f30'

// Works in facade coordinates, with the local normal facing the plaza.
export function campusDetails(b, solid, plinth, flowers) {
  const { add, box, card, blob, pole, shade } = b
  const glass = glazing()
  function front(x, z, a = 0) {
    const s = sin(a),
      c = cos(a)
    const point = (u, y, v) => new V(x + u * c + v * s, y, z - u * s + v * c)
    const beam = (u, y, v, w, h, d, m) => box(...point(u, y, v).toArray(), w, h, d, m, a)
    const pane = (u, y, v, w, h, m) => card(...point(u, y, v).toArray(), w, h, m, a)
    function block(u, v, w, d, h, min = 0) {
      const p = point(u, 0, v)
      solid(p.x, p.z, Math.abs(c * w) + Math.abs(s * d), Math.abs(s * w) + Math.abs(c * d), h, min)
    }
    function curtain(u, bottom, v, width, h, columns, rows) {
      const dx = width / columns,
        dy = h / rows
      beam(u, bottom + h / 2, v - 0.19, width, h, 0.34, navy)
      for (let i = 0; i < columns; i++) {
        const X = u + (i + 0.5 - columns / 2) * dx
        for (let j = 0; j < rows; j++) {
          const y = bottom + (j + 0.5) * dy
          pane(X, y, v + 0.02, dx - 0.065, dy - 0.073, glass[(i + j * 2) % 7 === 1 ? 1 : 2])
          beam(X, y + dy * 0.23, v + 0.076, dx, 0.059, 0.08, metal)
        }
        beam(X + dx / 2, bottom + h / 2, v + 0.093, 0.092, h, 0.16, metal)
      }
      for (let j = 1; j < rows; j++) beam(u, bottom + j * dy, v + 0.11, width, 0.128, 0.22, metal)
    }
    function lobby(w, h, v, title = '', rows = 4) {
      beam(0, h / 2, v / 2 - 0.02, w + 1.16, h, v, ivory)
      curtain(0, 0.18, v + 0.06, w, h - 0.46, Math.round(w / 1.86), rows)
      for (const side of [-1, 1]) {
        beam(side * (w / 2 + 0.51), h / 2, v * 0.5, 0.84, h + 0.41, v + 1.03, ivory)
        for (let i = 0; i < rows; i++)
          beam(side * (w / 2 + 0.51), ((i + 0.5) * h) / rows, v + 0.52, 0.7, 0.057, 0.06, warm)
        beam(side * w * 0.41, 1.96, v + 2.57, 0.36, 3.92, 0.37, ivory)
        block(side * w * 0.41, v + 2.57, 0.41, 0.41, 4)
        for (let i = 0; i < 3; i++) {
          const X = side * (i + 0.5) * 1.36
          pane(X, 1.68, v + 0.28, 1.29, 3.12, glass[1])
          beam(X + 0.661, 1.68, v + 0.33, 0.076, 3.21, 0.08, white)
          beam(X + side * 0.48, 1.42, v + 0.43, 0.06, 0.93, 0.08, '#deb872')
          beam(X, 1.17, v + 0.37, 1.29, 0.061, 0.062, ivory)
        }
      }
      beam(0, 3.97, v + 1.33, w + 1.6, 0.34, 3.87, white)
      beam(0, 4.2, v + 1.31, w + 1.8, 0.102, 4.08, metal)
      beam(0, h + 0.061, v * 0.57, w + 2.2, 0.33, v + 1.43, white)
      for (let j = -3; j <= 3; j++) beam((j * w) / 8, 3.77, v + 1.5, 0.71, 0.07, 1.68, '#fff2c1')
      if (title) {
        const l = Math.min(w, title.length * 1.17 + 1.65)
        beam(0, 5.53, v + 0.35, l + 0.36, 1.86, 0.34, navy)
        pane(0, 5.53, v + 0.55, l, 1.51, sign(title, 1056, 164, '#fdf0c6'))
      }
      block(0, v * 0.5, w + 1.81, v + 0.46, h + 0.22)
      const p = point(0, 0, v + 4.88)
      plinth(p.x, p.z, w + 3.74, 10.54, a, 0.081)
      shade(p.x, p.z, w + 8.57, 9, 0.088)
    }
    function stair(text, h, side = 1, color = jade) {
      const u = 3.22 * side
      beam(0, h / 2, 0.92, 12.46, h, 1.94, ivory)
      beam(0, h + 0.13, 0.73, 13, 0.41, 2.76, white)
      curtain(-u, 0.27, 2.01, 4.8, h - 0.52, 3, Math.round(h / 3.26))
      beam(u, h * 0.62, 1.94, 0.084, h * 0.58, 0.13, color)
      const map = canvas(180, 1536, (c) => {
        c.fillStyle = '#173c54'
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.font = 'bold 138px Microsoft YaHei'
        Array.from(text).forEach((ch, i) =>
          c.fillText(ch, 90, ((i + 0.5) * 1536) / Math.max(9, text.length)),
        )
      })
      pane(
        u + side * 0.98,
        h * 0.467,
        1.973,
        1.68,
        h * 0.796,
        new T.MeshBasicMaterial({ map, transparent: true }),
      )
      for (let i = 1; i < h / 3.21; i++) beam(u, i * 3.21, 1.91, 5.85, 0.042, 0.047, '#acb1ae')
      block(0, 0.94, 12.45, 2.07, h)
    }
    return { beam, point, curtain, lobby, pane, block, stair }
  }

  // Lake-facing teaching wings and the west entrance of Yifu Hall.
  front(-205, -156).lobby(11.5, 20.24, 1.29, '人工智能与计算机学院', 5)
  front(-137, -120).lobby(10.3, 16.26, 1.42, '自动化与智能科学学院', 5)
  front(-311, -224, -PI / 2).lobby(13.84, 16, 1.65, '逸夫楼', 5)
  front(133, -234).lobby(13.63, 9.66, 1.6, '钱 伟 长 楼', 3)
  front(-225, -321, PI / 2).lobby(15, 7.21, 1.27, '机械工程学院', 2)
  front(211.5, -214).lobby(11.52, 15.91, 1.21, '人文学院', 5)
  front(299, 278).lobby(12.18, 7, 1.32, '法学院', 2)
  front(354.5, 270).lobby(12.7, 15.92, 1.38, '外国语学院', 5)
  front(337, 366).lobby(16.2, 18.97, 1.56, '商 学 院', 6)
  front(367.5, 307).lobby(11.89, 10.8, 1.46, '国际教育学院', 3)
  front(387, 298, PI / 2).lobby(8.27, 10.34, 1.25, '北美学院', 3)
  front(-96, -716).lobby(22, 8.88, 2.44, '江 南 苑', 2)
  front(-647, -821).lobby(24, 8.96, 2.11, '梁 溪 苑', 2)
  front(190, 671).lobby(20, 8.83, 1.27, '广 溪 苑', 2)
  front(-287, 274, PI / 2).stair('食品学院', 22.1, 1, red)
  front(-284, 337, PI / 2).stair('生物工程学院', 22.1, -1, jade)
  front(-101, -414, PI / 2).stair('江南大学设计学院', 18.68, -1, metal)
  front(-475, 565, PI / 2).stair('未来食品科学中心', 26.13, 1, navy)
  front(-222, -519, PI / 2).stair('纺织科学与工程学院', 17.7)
  front(316, 214, PI).stair('马克思主义学院', 17.14, -1, red)
  front(-214, 219, PI / 2).stair('化学与材料工程学院', 18.9)
  for (const [x, z, side] of [
    [-287, 274, -1],
    [-284, 337, 1],
  ]) {
    const wing = front(x, z, PI / 2)
    for (let j = 0; j < 6; j++) {
      const y = 1.42 + j * 3.5
      wing.curtain(side * 8.73, y, 0.58, 4.36, 2.18, 3, 1)
      wing.beam(side * 8.73, y - 0.08, 0.52, 4.52, 0.16, 0.75, ivory)
      wing.beam(side * 8.73, y + 2.22, 0.56, 4.62, 0.16, 0.82, ivory)
    }
  }
  const north = front(147, -310, PI)
  north.curtain(0, 0.8, 1, 15.7, 18.9, 8, 5)
  north.beam(0, 5.74, 1.4, 14.01, 1.98, 0.35, navy)
  north.pane(0, 5.74, 1.6, 13.75, 1.61, sign('光电信息与物理科学学院', 1280, 150, '#ffefc6'))
  plinth(147, -319, 21, 18, 0, 0.081)
  plinth(133, -220, 19, 27, 0, 0.085)
  const math = front(133, -234)
  math.beam(0, 8.16, 1.91, 14.9, 2.38, 0.59, '#acb3b3')
  math.pane(0, 8.16, 2.22, 12.7, 1.77, sign('数学与数据科学学院', 1024, 140, '#2a4753'))
  // Bowed curtain wall of the student centre.
  const N = 16
  for (let i = 0; i < N; i++) {
    const a = ((i + 0.5 - N / 2) * PI) / N
    const x = -74 + 6.92 * cos(a),
      z = -464.5 + 10.5 * sin(a),
      ang = PI / 2 - Math.atan2(6.92 * sin(a), 10.5 * cos(a))
    const f = front(x, z, ang),
      w = (PI / N) * Math.hypot(6.92 * sin(a), 10.5 * cos(a))
    f.curtain(0, 0.13, 0, w + 0.04, 12.26, 1, 4)
    for (let j = 0; j <= 4; j++) f.beam(0, 0.26 + j * 3.08, 0.21, w + 0.18, 0.37, 0.69, ivory)
    solid((-74 + x) / 2, z, Math.max(0.4, x + 74), w, 12.7)
  }
  add(new T.CylinderGeometry(1, 1, 1, 48), white, -74, 12.69, -464.5, 7.34, 0.42, 10.87)
  const activity = front(-67, -464.5, PI / 2)
  activity.beam(0, 5.34, 0.74, 11.26, 1.73, 0.26, navy)
  activity.pane(0, 5.34, 0.89, 10.7, 1.43, sign('大学生活动中心', 940, 150, white))
  plinth(-64, -466, 12, 21, 0, 0.078)
  // Mature trees and footpaths around the central teaching courtyards.
  for (const [x, z, w, d] of [
    [-136, -109, 7, 21],
    [-205, -147, 8, 18],
    [-317, -224, 14, 12],
    [-279, 274, 21, 9],
    [-276, 337, 22, 11],
    [-83, -412, 34, 5],
    [147, -320, 8, 21],
    [310, 239, 6, 14],
    [333, 281, 6, 16],
    [-212, -321, 21, 9],
  ]) {
    plinth(x, z, w, d, 0, 0.082)
  }
  for (const [x, z] of [
    [-205, -148],
    [-138, -113],
    [-315, -224],
    [335, 378],
    [133, -223],
    [147, -320],
    [309, 205],
    [372, -343],
    [-263, 275],
    [-263, 336],
  ]) {
    for (const s of [-1, 1])
      for (let i = -3; i <= 3; i++) {
        const X = x + s * 10.8,
          Z = z + i * 1.47
        blob(X, 0.43, Z, 1.22, 0.56, 1.18, i % 2 ? '#669e48' : '#4d803e')
        if (i % 2) flowers(X, 0.83, Z, 1.95, 1.24, Math.abs(i) % 3)
      }
  }
  // East sports precinct: a railed 50 m pool under the floodlights.
  const [px, pz, pw, pd] = byId.get(95).wings[0]
  plinth(px, pz, pw + 13, pd + 10, 0, 0.078)
  solid(px, pz, pw, pd, 0.79)
  const water = new T.MeshLambertMaterial({
    map: canvas(512, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w, h)
      g.addColorStop(0, '#53dbde')
      g.addColorStop(0.48, '#2197ce')
      g.addColorStop(1, '#46cfd4')
      c.fillStyle = g
      c.fillRect(0, 0, w, h)
      c.strokeStyle = '#cbffff49'
      for (let i = 0; i < 600; i++) {
        c.beginPath()
        for (let j = 0; j < 12; j++) c.lineTo(((i * 79) % w) + j * 4 - 20, ((i * 37) % h) + 2 * sin(j + i))
        c.stroke()
      }
      c.fillStyle = '#116597'
      for (let i = 0; i < 10; i++) {
        const x = ((i + 0.5) * w) / 10
        c.fillRect(x - 1.45, 39, 3, h - 78)
        for (const y of [39, h - 39]) c.fillRect(x - 10, y - 1.5, 20, 3)
      }
    }),
  })
  card(px, 0.141, pz, pw, pd, water, 0, -PI / 2)
  for (let i = 0; i <= 10; i++) {
    const x = px + (i - 5) * 2.6
    for (let j = -12; j <= 12; j++)
      box(
        x,
        0.21,
        pz + j * 2.02,
        0.1,
        0.12,
        2,
        Math.abs(j) >= 10 ? red : j % 2 ? '#fffdeb' : i % 3 ? '#296cb0' : '#fbce54',
      )
    if (i === 10) continue
    for (const k of [-1, 1]) {
      const z = pz + k * 26.2
      box(x + 1.3, 0.43, z, 0.53, 0.68, 0.61, metal)
      box(x + 1.3, 0.82, z, 0.79, 0.13, 0.88, white)
      box(x + 1.3, 0.91, z, 0.72, 0.046, 0.81, '#2677ad')
      card(
        x + 1.3,
        0.45,
        z + k * 0.32,
        0.44,
        0.42,
        sign(String(i + 1), 96, 96, navy, white),
        k === 1 ? 0 : PI,
      )
    }
  }
  for (let s of [-1, 1]) {
    const x = px + s * 13.62
    box(x, 0.19, pz, 0.49, 0.23, pd + 1, white)
    box(px + s * 14.13, 0.102, pz, 0.46, 0.038, pd + 0.91, metal)
    for (let i = -2; i <= 2; i++) box(px + s * 14.13 + i * 0.081, 0.127, pz, 0.049, 0.036, pd + 0.91, white)
    for (let j = -2; j <= 2; j++) {
      const X = px + s * 17.04,
        z = pz + j * 11.89
      pole(new V(X, 0.13, z), new V(X, 9.92, z), 0.108, metal)
      box(X, 9.82, z, 0.63, 0.97, 2.66, metal)
      for (let i = -2; i <= 2; i++) box(X - 0.33 * s, 9.81, z + i * 0.45, 0.091, 0.73, 0.36, '#fffbd7')
    }
  }
  const annex = front(383, -473, PI / 2)
  box(375, 3.23, -473, 16, 6.46, 50, ivory)
  solid(375, -473, 16, 50, 6.5)
  annex.curtain(0, 0.46, 0.08, 48.4, 5.64, 23, 2)
  box(375, 6.68, -473, 16.7, 0.48, 50.72, white)
  const [x, z, w, d] = byId.get(75).wings[0]
  solid(x, z, w, d, 14.3)
  box(x, 6.27, z, w, 12.54, d, '#deded8')
  box(x, 0.86, z, w + 0.49, 1.68, d + 0.49, metal)
  for (let k of [-1, 1]) {
    const wall = front(x + (k * w) / 2, z, (k * PI) / 2)
    wall.curtain(0, 2, 0.17, d - 4, 8.9, 40, 3)
    for (let i = -8; i <= 8; i++) wall.beam(i * 4.89, 6.22, 0.41, 0.45, 12.53, 1, ivory)
    const end = front(x, z + (k * d) / 2, k === 1 ? 0 : PI)
    for (let s of [-1, 1]) end.curtain(24.74 * s, 0.82, 0.21, 16.38, 10.87, 9, 3)
    end.lobby(28.84, 11.85, 1.21, k === 1 ? '体育训练馆' : '', 3)
    for (let i = -40; i <= 40; i++) end.beam(i * 0.34, 8.81, 1.89, 0.092, 5.12, 0.57, metal)
    end.beam(0, 11.39, 1.94, 27.48, 0.25, 0.75, navy)
  }
  const arch = (u) => 12.69 + 4.79 * (1 - u * u)
  for (let j = 0; j < 38; j++) {
    const a = j / 19 - 1,
      c = (j + 1) / 19 - 1,
      dx = (w + 2) / 38,
      dy = arch(c) - arch(a),
      u = x + (a + c) * (w + 2) * 0.25
    box(
      u,
      (arch(a) + arch(c)) / 2,
      z,
      Math.hypot(dx, dy) + 0.06,
      0.33,
      d + 2.11,
      white,
      0,
      0,
      Math.atan2(dy, dx),
    )
    box(u, arch(a) + 0.16, z, 0.115, 0.18, d + 2.18, '#b4bec4')
    for (const k of [-1, 1])
      box(u, (arch(a) + 12.4) / 2, z + k * (d / 2 - 0.09), dx + 0.04, arch(a) - 12.1, 0.56, ivory)
  }
  plinth(x, -343, 63, 18, 0, 0.078)
  // Tensile fabric over the west stand, stitched at the support trusses.
  for (let bay = 0; bay < 9; bay++) {
    const start = -594 + bay * 10
    for (let j = 0; j < 10; j++) {
      const height = (v) => 14.13 - 1.35 * sin((v * PI) / 10)
      const h = height(j),
        next = height(j + 1)
      box(
        204,
        (h + next) / 2,
        start + j + 0.5,
        24,
        0.17,
        Math.hypot(1, next - h) + 0.07,
        white,
        0,
        -Math.atan2(next - h, 1),
      )
    }
    for (let k = 0; k < 2; k++) {
      const Z = start + k * 10
      pole(new V(195, 0, Z), new V(196, 15.35, Z), 0.154, metal)
      pole(new V(196, 15.23, Z), new V(215, 14.18, Z), 0.1, metal)
      pole(new V(195, 9.54, Z), new V(210, 14, Z), 0.121, metal)
    }
  }
  for (const X of [197, 338])
    for (const Z of [-615, -483]) {
      pole(new V(X, 0.1, Z), new V(X, 21, Z), 0.22, metal)
      box(X, 21, Z, 6.9, 2.66, 0.49, metal)
      for (let i = -4; i <= 4; i++)
        for (let j = -1; j <= 1; j++)
          box(X + 0.73 * i, 21 + j * 0.8, Z + (Z < -550 ? 0.29 : -0.29), 0.64, 0.64, 0.21, white)
    }
}
