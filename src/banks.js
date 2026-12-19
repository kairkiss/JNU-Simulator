import * as T from 'three'
import { V, PI, cos, sin, rand, pick, canvas } from './art.js'
import { lakes, decks, onRoad, onDeck, waterAt, onBridge } from './layout.js'

// Wind is expressed in each instance's local coordinates, keeping the base
// of rooted plants (and the top of hanging branches) fixed.
export function breeze(materials, willow) {
  const clock = { value: 0 }
  for (const m of materials) {
    const hanging = m === willow
    m.customProgramCacheKey = () => (hanging ? 'willow' : 'leaf')
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uWind = clock
      shader.vertexShader =
        'uniform float uWind;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
      #include <begin_vertex>
      #ifdef USE_INSTANCING
      float phase = dot(instanceMatrix[3].xz,vec2(.31,.24));
      float tip = ${hanging ? '1.-uv.y' : 'uv.y'};
      transformed.x+=tip*tip*(.019*sin(phase+uWind*1.7)+.008*sin(phase*.53+uWind*2.63+position.y*4.));
      #endif
    `,
        )
    }
  }
  const warmer = new T.Color('#edbdab')
  return (time, dusk) => {
    clock.value = time
    for (const m of materials) m.color.set(0xffffff).lerp(warmer, dusk)
  }
}

export function banks(b, solid, flowers, leaves) {
  const { card, box, add, pole, blob, shade } = b
  const stone = '#c3bbad',
    post = '#645a50',
    iron = '#35454d',
    oak = '#be875a'
  const disc = new T.CylinderGeometry(1, 1, 1, 48)
  // The water garden has three separate rounded overlooks.
  for (const [x, z] of decks) {
    add(disc, stone, x, -0.071, z, 5.58, 0.28, 5.58)
    add(disc, '#e7d9bf', x, 0.074, z, 5.24, 0.021, 5.24)
    for (let j = -7; j <= 7; j++) {
      const a = (j * PI) / 11,
        X = x + sin(a) * 5.32,
        Z = z + cos(a) * 5.32
      box(X, 0.63, Z, 0.2, 1.19, 0.2, stone, a)
      box(X, 1.25, Z, 0.25, 0.14, 0.25, iron, a)
      solid(X, Z, 0.29, 0.29, 1.25)
      if (j === 7) continue
      for (const h of [0.46, 1.09]) {
        const u = a + PI / 22
        box(x + sin(u) * 5.27, h, z + cos(u) * 5.27, 1.57, 0.089, 0.091, iron, u)
      }
    }
  }
  // A timber landing and stone coping along the western library terrace.
  for (let i = 0; i < 81; i++)
    box(-169 + (i - 40) * 0.382, 0.005, 158, 0.37, 0.156, 9, i % 4 === 0 ? '#ae7854' : oak)
  for (const [x, z, n, a] of [
    [-184, 154, 15, 0],
    [-184, 162, 15, 0],
    [-154, 154, 4, PI / 2],
    [-53.87, -20, 20, PI / 2],
    [-47.86, -41, 10, PI / 2],
    [-47.86, 21, 10, PI / 2],
  ]) {
    for (let i = 0; i <= n; i++) {
      const X = x + 2 * i * cos(a),
        Z = z + 2 * i * sin(a)
      const wood = x < -100
      box(X, 0.49, Z, 0.24, 1.07, 0.24, wood ? post : stone)
      box(X, 1.056, Z, 0.31, 0.143, 0.31, wood ? iron : '#e4ddcc')
      solid(X, Z, 0.25, 0.25, 1.12)
      if (i < n) {
        for (let h of [0.42, 0.936])
          box(X + cos(a), h, Z + sin(a), 2.02, 0.114, 0.125, wood ? post : stone, -a)
        box(X + cos(a), 0.024, Z + sin(a), 2.03, 0.17, 0.38, wood ? post : stone, -a)
      }
    }
  }
  // Three-dimensional reeds and iris leaves rise between the boulders.
  const sedge = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    alphaTest: 0.5,
    map: canvas(192, 160, (c) => {
      for (let i = 0; i < 88; i++) {
        const x = rand() * 144 + 24,
          h = rand() * 105 + 34,
          d = rand() * 68 - 34
        c.fillStyle = pick(['#468359', '#7baa42', '#a2cf4d', '#c4dd75', '#488855'])
        c.beginPath()
        c.moveTo(x, 160)
        c.quadraticCurveTo(x, 166 - h, x + d, 161 - h)
        c.quadraticCurveTo(x + 7, 176 - h, x + 6, 160)
        c.fill()
      }
    }),
  })
  for (let [x, z, X, Z, n] of [
    [-158, 190, -92, 193, 40],
    [-80, 191, -15, 188, 40],
    [38, 176, 105, 178, 39],
    [-39, 41, -32, 76, 27],
    [91, 112, 151, 138, 49],
    [26, 95, 48, 103, 14],
    [49, 103, 84, 98, 17],
    [-52, -16, -56, 25, 22],
  ]) {
    for (let j = 0; j < n; j++) {
      const t = (j + rand()) / n,
        u = x + t * (X - x) + rand() * 1.7 - 0.85,
        v = z + t * (Z - z) + rand() * 1.7 - 0.85
      if (onDeck(u, v) || onBridge(u, v, 2) || onRoad(u, v, 0.5)) continue
      for (let a of [0, 1.26, 2.17]) card(u, 0.473, v, 2.11, 1.13, sedge, a)
      if (j % 4 === 2) {
        for (let i = 0; i < 5; i++) {
          const top = new V(u + rand() - 0.5, rand() * 0.57 + 0.89, v + rand() - 0.5)
          pole(new V(top.x, 0.02, top.z), top, 0.018, '#638034')
          blob(top.x, top.y, top.z, 0.048, 0.215, 0.047, '#95613c')
        }
      }
      if (!waterAt(u, v)) {
        shade(u, v, 2.63, 1.92)
        if (j % 4 === 0) flowers(u, 0.72, v, 1.91, 1.34, j % 3)
      }
    }
  }
  // Fringes on the smaller channels. Avoid bridges and sample the
  // boundary on both sides so no line of reeds crosses open water.
  for (const lake of lakes.slice(1)) {
    for (let i = 0; i < lake.length; i++) {
      const [x, z] = lake[i],
        [X, Z] = lake[(i + 1) % lake.length]
      const n = Math.ceil(Math.hypot(X - x, Z - z) / 1.33)
      for (let j = 0; j < n; j++) {
        const u = x + ((X - x) * j) / n,
          v = z + ((Z - z) * j) / n
        if (onRoad(u, v, 1) || Math.cos(j * 0.23 + i) > 0.61 || u > 420 || u < -615 || v > 750 || v < -855)
          continue
        if (
          [
            [-1, 0],
            [1, 0],
            [0, 1],
            [0, -1],
          ].every(([a, b]) => waterAt(u + a, v + b))
        )
          continue
        const t = (1 + Math.sin(u * 5.3 + v * 2.46)) * 0.5
        for (let a of [t, 1.57 + t]) card(u, 0.48 + t * 0.19, v, 2.63, 1.43 + t * 0.63, sedge, a)
        if (j % 3 === 0) blob(u + 0.42, 0.08, v, 0.83, 0.31 + 0.4 * t, 0.67, '#9a9d87', t * 3)
        if (j % 6 === 1) flowers(u, 0.62, v, 1.91, 1.43, i % 3)
      }
    }
  }
  // A darker carriageway joins the curved deck, with stone verges either side.
  for (const [x, z, X, Z] of [
    [-20, 25, -19, 87],
    [17, 174, 27, 198],
    [27, 198, 27, 313],
  ]) {
    const d = Math.hypot(X - x, Z - z),
      angle = Math.atan2(X - x, Z - z)
    box((X + x) / 2, 0.052, (Z + z) / 2, 8.88, 0.048, d, '#788890', angle)
    for (let s of [-1, 1]) {
      box(
        (X + x) / 2 + s * 4.18 * cos(angle),
        0.08,
        (Z + z) / 2 - s * 4.18 * sin(angle),
        0.12,
        0.006,
        d,
        '#f2ebd1',
        angle,
      )
    }
    for (let i = 1.1; i < d - 1.1; i += 5.1) {
      if (Math.abs(z + i - 83) < 3 || Math.abs(z + i - 205) < 3) continue
      box(x + i * sin(angle), 0.08, z + i * cos(angle), 0.122, 0.008, 2.22, '#f4df9b', angle)
    }
  }
  // Paired promenade borders and striped street crossings.
  for (let side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = -19 + side * 8.27,
        z = 44 + i * 4.74
      if (onRoad(x, z, 0.56) || waterAt(x, z)) continue
      card(x, 0.72, z, 5, 1.68, leaves[1], PI / 2)
      flowers(x - side * 0.69, 0.59, z, 3.16, 1.24, i % 3)
    }
  }
  for (let [x, z, n] of [
    [-19, 83, 7],
    [27, 205, 7],
    [160, 319, 9],
    [163, -72, 7],
  ]) {
    for (let i = 0; i < n; i++) {
      let a = x === 27 || x === -19
      box(
        x + (a ? 1 : 0) * (i - (n - 1) / 2) * 1.22,
        0.084,
        z + (a ? 0 : 1) * (i - (n - 1) / 2) * 1.22,
        a ? 0.58 : 4.5,
        0.012,
        a ? 3.3 : 0.54,
        '#fff9e8',
      )
    }
  }
  return sedge
}
