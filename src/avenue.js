import * as T from 'three'
import { canvas, sign, V, PI, cos, sin, tau } from './art.js'

// Street furniture is placed alongside the traversable strips. All text is generated locally.
export function avenue(b, solid, leaves, petals) {
  const { box, blob, card, pole, shade, add } = b
  const basalt = '#43515a',
    stone = '#e6d6bc',
    ivory = '#fff9e7',
    jade = '#126256'
  const direction = (lines, heading) =>
    new T.MeshBasicMaterial({
      map: canvas(864, 548, (c, w, h) => {
        c.fillStyle = jade
        c.fillRect(0, 0, w, h)
        c.fillStyle = '#f8cc7c'
        c.fillRect(0, 0, 13, h)
        c.font = 'bold 53px Microsoft YaHei,sans-serif'
        c.fillText(heading, 46, 70)
        c.font = '23px Arial'
        c.fillText('JIANGNAN UNIVERSITY', 505, 64)
        for (const [i, [label, arrow]] of lines.entries()) {
          const y = 106 + i * 144
          c.fillStyle = '#e8fffbab'
          c.fillRect(42, y, 778, 2)
          c.fillStyle = ivory
          c.font = 'bold 65px Microsoft YaHei,sans-serif'
          c.fillText(label, 51, y + 96, 615)
          c.font = 'bold 82px Arial'
          c.fillText(arrow, 684, y + 97)
        }
      }),
    })
  const toGate = direction(
    [
      ['东门', '↑'],
      ['文浩科学馆', '←'],
      ['行政楼', '→'],
    ],
    '蠡湖校区',
  )
  function board(x, z, name, lines) {
    box(x, 0.24, z, 0.67, 0.45, 2.65, stone)
    for (const s of [-1, 1]) box(x, 1.47, z + s * 0.93, 0.129, 2.76, 0.13, basalt)
    box(x, 2.17, z, 0.16, 1.48, 2.34, basalt)
    box(x, 2.946, z, 0.26, 0.08, 2.47, '#be9f66')
    card(x + 0.086, 2.17, z, 2.29, 1.44, direction(lines, name), PI / 2)
    card(x - 0.086, 2.17, z, 2.29, 1.44, toGate, -PI / 2)
    shade(x, z, 3.6, 5, 0.085)
    solid(x, z, 0.6, 2.57, 2.97)
  }
  board(414, -14, '东门', [
    ['公益图书馆', '↑'],
    ['文浩科学馆', '→'],
    ['行政楼', '←'],
  ])
  board(277, 12, '江南大道', [
    ['百年九鼎', '↑'],
    ['公益图书馆', '↑'],
    ['第一教学楼', '→'],
  ])
  board(220, -8.05, '馆前广场', [
    ['公益图书馆', '↑'],
    ['第一教学楼', '→'],
    ['湖畔花园', '←'],
  ])
  board(95, 22, '公益图书馆', [
    ['图书馆东入口', '↑'],
    ['小蠡湖', '↖'],
    ['曲水桥', '↖'],
  ])
  const pass = sign('人 行 通 道', 700, 160, ivory, jade)
  const badge = sign('江南大学  ·  东门', 1024, 160, '#fffddd', '#235358', 'KaiTi,serif')
  const arrow = sign('↑', 128, 152, '#daffdd', '#078571')
  const fronds = new T.BufferGeometry(),
    v = [],
    c = []
  function leaf(point, color) {
    v.push(...point)
    c.push(...new T.Color(color).toArray())
  }
  // Arching, feathered cycad fronds on the two foreground beds.
  for (let j = 0; j < 30; j++) {
    const a = j * 2.39996,
      length = 0.56 + (0.62 * j) / 30
    const spine = (t, l = 0) => [
      cos(a) * t * length + sin(a) * l,
      t * (1.42 - (0.37 + (0.64 * j) / 30) * t),
      sin(a) * t * length - cos(a) * l,
    ]
    const tint = ['#3c8033', '#779c27', '#286037', '#88b536'][j % 4]
    for (let i = 1; i < 16; i++) {
      const t = i / 16
      for (let s of [-1, 1]) {
        leaf(spine(t), tint)
        leaf(spine(t + 0.09), tint)
        leaf(spine(t + 0.16, 0.152 * s * sin(PI * t)), j % 2 ? '#98c850' : '#5b9b30')
      }
    }
  }
  fronds.setAttribute('position', new T.Float32BufferAttribute(v, 3))
  fronds.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  fronds.computeVertexNormals()
  const fern = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
  const drain = new T.MeshLambertMaterial({
    map: canvas(128, 256, (c, w, h) => {
      c.fillStyle = '#666875'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#2d3940'
      for (let i = 0; i < 12; i++) for (let x of [10, 69]) c.fillRect(x, 8 + 20 * i, 49, 13)
    }),
  })
  const street = new T.MeshBasicMaterial({
    map: canvas(288, 688, (c, w, h) => {
      c.fillStyle = '#166859'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#e9bf6a'
      c.fillRect(0, 0, w, 18)
      c.fillStyle = '#fef8df'
      c.textAlign = 'center'
      c.font = 'bold 135px KaiTi,serif'
      Array.from('江南大道').forEach((ch, i) => c.fillText(ch, 144, 155 + 135 * i))
      c.font = '28px Arial'
      c.fillText('JIANGNAN AVE', 144, 638)
    }),
  })
  for (let s of [-1, 1]) {
    for (const z of [6.54, 12.7, 17.46]) {
      blob(458, 0.61, z * s, 0.196, 0.45, 0.196, '#654333')
      add(fronds, fern, 458, 0.74, z * s, 1.12, 1.12, 1.12, s * z)
    }
    // Low gatehouse soffit, vertical fins and pedestrian reader bands.
    const end = 32.3 * s
    for (let i = -5; i <= 5; i++) box(443.19, 2.06, end + i * 0.734, 0.19, 3.97, 0.074, '#88634a')
    box(443.52, 3.62, end, 0.24, 0.81, 7.95, stone)
    card(443.66, 3.59, end, 4.83, 0.71, badge, PI / 2)
    for (let i = 0; i < 4; i++) {
      const z = s * (16.9 + i * 3.31)
      box(433.47, 0.56, z, 0.18, 0.77, 0.49, '#d1d1ca')
      box(433.57, 0.74, z, 0.05, 0.106, 0.477, '#52ceb4')
      card(433.61, 0.51, z, 0.245, 0.282, arrow, PI / 2)
      box(432.5, 0.472, z, 0.82, 0.068, 0.486, '#90afba')
      if (i === 3) continue
      for (let k = 0; k < 8; k++) box(435.43, 0.065, z + s * (0.49 + k * 0.334), 2.91, 0.012, 0.181, ivory)
    }
    box(433, 2.21, 27.34 * s, 0.15, 4.42, 0.151, basalt)
    box(433, 4.03, 25.35 * s, 0.22, 0.77, 4.07, stone)
    card(433.12, 4.03, 25.35 * s, 3.84, 0.685, pass, PI / 2)
    solid(433, 27.34 * s, 0.2, 0.2, 4.42)
    for (let x of [395, 354, 307, 284]) {
      box(x, 4.82, s * 14.31, 0.109, 0.08, 1.36, basalt)
      card(x, 4.09, s * 14.23, 0.603, 1.42, street, PI / 2)
      card(x - 0.015, 4.09, s * 14.23, 0.603, 1.42, street, -PI / 2)
    }
    for (let x = 282; x <= 397; x += 11) {
      card(x, 0.065, 25.54 * s, 0.49, 0.76, drain, 0, -PI / 2)
      if (x > 332 && x < 344) continue
      // Thin inlaid borders to the lawns and flush ground lights.
      box(x, 0.191, s * 15.2, 0.63, 0.13, 0.43, basalt)
      box(x, 0.268, s * 15.2, 0.52, 0.04, 0.35, '#fff3bc')
    }
    for (let i = 0; i < 15; i++) {
      const x = 102 + 8.4 * i,
        z = 19.34 * s
      for (let k = 0; k < 3; k++) {
        const a = (k * tau) / 3
        pole(new V(x + cos(a) * 1.31, 0.08, z + sin(a) * 1.31), new V(x, 2.43, z), 0.061, '#86613f')
      }
      pole(new V(x, 2.15, z), new V(x, 2.32, z), 0.325, '#535e4a')
      if (i % 3 === 0) card(x, 0.089, 17.26 * s, 0.65, 0.92, drain, 0, -PI / 2)
    }
    for (const x of [116, 155.53, 195.06]) {
      for (let i = 0; i < 16; i++) {
        const u = x - 14.96 + i * 1.99
        for (let k of [2.43, 8.31]) {
          if (k === 2.43 && Math.abs(u - 155.5) < 5) continue
          card(u, 0.57, k * s, 2.19, 0.771, petals[k > 6 ? 1 : 0], PI / 2)
        }
      }
      for (let j = 0; j < 4; j++) {
        const u = x - 11.77 + j * 7.81
        for (let k = 0; k < 3; k++) card(u, 0.87, s * 6.35, 2.08, 1.54, leaves[1], (k * PI) / 3)
      }
    }
    for (let i = 0; i < 7; i++) {
      const x = 101.3 + i * 19
      box(x, 0.34, 1.93 * s, 0.46, 0.52, 0.41, basalt)
      box(x, 0.646, 1.93 * s, 0.45, 0.15, 0.399, ivory)
      box(x, 0.745, 1.93 * s, 0.54, 0.08, 0.51, '#505e65')
      solid(x, s * 1.93, 0.46, 0.42, 0.78)
    }
    // Stone paving outside the portico.
    for (let i = 0; i < 9; i++) {
      const z = s * (1.55 + 3.1 * i)
      box(86, 0.072, z, 16, 0.012, 0.085, '#abada8')
      if (i > 1) box(85, 0.079, z, 0.32, 0.012, 0.32, '#777d7c', PI / 4)
    }
    for (let x of [79, 90.8, 94]) box(x, 0.073, s * 14, 0.18, 0.013, 28, '#a39b8c')
    for (let x of [98, 136, 174.5, 215]) {
      box(x, 0.097, s * 6.2, 0.28, 0.028, 6.6, '#b09f85')
    }
    for (let x of [99, 142, 211, 252, 316, 379]) {
      let z = s * (x < 270 ? 24.6 : 28.9)
      box(x, 0.58, z, 0.78, 1.08, 1.66, basalt)
      for (let k of [-1, 1]) {
        box(x, 0.47, z + k * 0.4, 0.82, 0.73, 0.67, k === 1 ? '#468990' : '#4f7465')
        box(x, 0.956, z + k * 0.4, 0.82, 0.18, 0.56, '#192b34')
      }
      box(x, 1.18, z, 0.93, 0.1, 1.83, stone)
      solid(x, z, 0.8, 1.66, 1.24)
    }
  }
}
