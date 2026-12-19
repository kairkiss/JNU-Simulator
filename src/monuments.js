import * as T from 'three'
import { V, PI, tau, sin, cos, rand, pick, mesh, canvas, oval, paving, sign } from './art.js'
import { axis } from './layout.js'
export function eastGate(group, b, solid, tree, flowers, windows, leaves) {
  const { add, box, card, blob, shade, pole } = b
  const x = axis.stone
  const stone = '#e9d8c3',
    clad = '#667985',
    edge = '#a4b1b0'
  const cyl = new T.CylinderGeometry(1, 1, 1, 104)
  add(cyl, '#d4cfba', x, 0.067, 0, 16.67, 0.146, 16.67)
  const tiles = paving('brick')
  tiles.repeat.set(8, 8)
  add(cyl, new T.MeshLambertMaterial({ map: tiles, color: '#d9dfdf' }), x, 0.087, 0, 16.38, 0.129, 16.38)
  for (let r of [12.4, 15.77])
    add(new T.RingGeometry(r - 0.14, r, 112), '#8a928e', x, 0.158, 0, 1, 1, 1, 0, -PI / 2)
  shade(x, 0, 21, 26, 0.165)
  // Individual perimeter blocks of the oval rockery
  add(cyl, '#689142', x, 0.25, 0, 4.6, 0.47, 10.68)
  const stoneGeo = new T.DodecahedronGeometry(1, 1)
  for (let i = 0; i < 74; i++) {
    const a = (tau * i) / 74,
      X = x + 4.68 * cos(a),
      z = 10.62 * sin(a)
    add(
      stoneGeo,
      pick(['#946451', '#a97353', '#775346', '#b1755d', '#ca986c']),
      X,
      0.35,
      z,
      0.51 + rand() * 0.18,
      0.37 + rand() * 0.1,
      0.61,
      rand() * PI,
      0.1,
      rand() * 0.2,
    )
    if (i % 2 === 0) solid(X, z, 1, 1, 0.66)
  }
  solid(x, 0, 7.78, 17.95, 0.85)
  for (let i = 0; i < 28; i++) {
    let a = (i * tau) / 28
    const X = x + 3.47 * cos(a),
      z = 8.92 * sin(a)
    for (let k = 0; k < 3; k++) card(X, 0.84, z, 2.7, 1.32, leaves[1], (k * PI) / 3)
    if (i < 14 || i > 19) flowers(X, 0.89, z, 1.86, 0.88, Math.abs(z) > 5 ? 0 : i % 2)
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      let X = x - 1.32 + j * 0.46,
        Z = s * (6.3 + rand())
      for (let k = 0; k < 3; k++)
        card(X, s === 1 ? 1.63 : 2.11, Z, 4.89, s === 1 ? 3.3 : 4.56, leaves[j % 2], k * 1.03)
    }
  }
  // A single faceted block, with a flatter polished inscription surface.
  const outline = [
    [-5.18, 0.1],
    [-5.55, 0.77],
    [-5.42, 1.7],
    [-4.92, 2.49],
    [-4.63, 2.72],
    [-4.31, 3.33],
    [-3.22, 3.46],
    [-2.77, 3.28],
    [-1.09, 3.38],
    [-0.32, 3.23],
    [1.37, 3.44],
    [1.96, 3.29],
    [3.81, 3.48],
    [4.36, 3.33],
    [4.68, 2.86],
    [4.82, 2.22],
    [5.62, 0.77],
    [5.7, 0.48],
    [5.14, 0.11],
    [3.9, 0.02],
    [1.88, 0.1],
    [-1.4, 0.05],
    [-3.3, 0.13],
  ]
  let rings = [
      [-1.34, 0.8],
      [-0.81, 0.985],
      [0.42, 1],
      [0.93, 0.965],
      [1.23, 0.899],
      [1.28, 0.77],
    ],
    pos = [],
    uv = [],
    colors = []
  const points = rings.map(([d, r], k) =>
    outline.map(([u, v]) => [
      d + (k >= 4 ? 0 : 0.22 * (rand() - 0.5)),
      1.76 + (v - 1.76) * r + (k === 5 ? 0 : 0.138 * (rand() - 0.5)),
      -u * r,
    ]),
  )
  function tri(a, b, c, l) {
    for (let p of [a, b, c]) {
      pos.push(...p)
      uv.push((-p[2] + 0.4 * p[0]) / 3.7, (p[1] + 0.12 * p[0]) / 3.7)
      colors.push(l, l, l)
    }
  }
  for (let j = 0; j < outline.length; j++) {
    const k = (j + 1) % outline.length
    for (let i = 0; i < rings.length - 1; i++) {
      let a = points[i],
        b = points[i + 1],
        v = i === 4 ? 0.96 : 0.7 + rand() * 0.27
      tri(a[j], a[k], b[k], v)
      tri(a[j], b[k], b[j], v * 0.974)
    }
    tri(points[5][j], points[5][k], [1.28, 1.7, 0], 1)
    tri(points[0][j], points[0][k], [-1.41, 1.7, 0], 0.89)
  }
  let geo = new T.BufferGeometry()
  for (let [key, arr, n] of [
    ['position', pos, 3],
    ['uv', uv, 2],
    ['color', colors, 3],
  ])
    geo.setAttribute(key, new T.Float32BufferAttribute(arr, n))
  geo.computeVertexNormals()
  const granite = paving('rock')
  const ctx = granite.image.getContext('2d')
  for (let i = 0; i < 420; i++) {
    let x = rand() * 512,
      y = rand() * 512
    ctx.strokeStyle = pick(['#fffae527', '#6f482b17', '#9d69331f'])
    ctx.lineWidth = rand() * 3.9
    ctx.beginPath()
    ctx.moveTo(x, y)
    for (let k = 0; k < 12; k++) {
      x += rand() * 8 - 3
      y += rand() * 7
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  mesh(
    group,
    geo,
    new T.MeshLambertMaterial({ map: granite, vertexColors: true, side: T.DoubleSide }),
    x,
    0.49,
    0,
  )
  solid(x, 0, 2.76, 10.66, 3.98)
  const brush = canvas(2048, 560, (c, w, h) => {
    c.font = '500 465px STXingkai,华文行楷,KaiTi,STKaiti,serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    for (let [i, ch] of [...'江南大学'].entries()) {
      c.save()
      c.translate([269, 791, 1256, 1767][i], [300, 291, 319, 290][i])
      c.rotate([-0.06, -0.08, 0.027, -0.11][i])
      c.transform(0.953, 0, -0.116, [0.93, 1, 0.81, 0.99][i], 0, 0)
      c.fillStyle = '#fff1bb'
      c.fillText(ch, 4, 7)
      c.fillStyle = '#37293a'
      c.fillText(ch, 0, 0)
      c.fillStyle = '#162037'
      c.fillText(ch, 1, -4)
      c.restore()
    }
  })
  card(
    x + 1.296,
    2.256,
    0,
    8.02,
    2.19,
    new T.MeshBasicMaterial({ map: brush, transparent: true, depthWrite: false }),
    PI / 2,
  )
  for (let i = 0; i < 22; i++) {
    let a = ((i + 0.5) * tau) / 22,
      X = x + 15.49 * cos(a),
      Z = 15.49 * sin(a)
    if (Math.abs(cos(a)) < 0.29) continue
    box(X, 0.39, Z, 0.39, 0.47, 0.39, '#dedaca', -a)
    box(X, 0.518, Z, 0.417, 0.128, 0.416, clad, -a)
    box(X, 0.62, Z, 0.49, 0.125, 0.49, stone, -a)
    shade(X, Z, 1.29, 1.29, 0.166)
    solid(X, Z, 0.41, 0.41, 0.622)
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 16; j++) {
      const a = (j - 7) * 0.065
      const X = 457 + 0.99 * cos(a),
        Z = s * (6.4 + j * 0.77)
      blob(X, 0.27, Z, 1.93, 0.3, 0.8, '#569242')
      flowers(X - 0.94, 0.62, Z, 2.54, 1.01, j % 4 === 0 ? 2 : 0)
    }
    for (let j = 0; j < 14; j++) {
      let z = s * (1.07 + j * 0.55),
        x = 436 + 3.71 * Math.sqrt(1 - (z * z) / 95)
      flowers(x, 0.859, z, 1.3, 0.905, j < 6 ? 1 : 0)
    }
    for (let j = 0; j < 4; j++) {
      let z = s * (26.24 + j * 2.86)
      tree(448 + j * 2.8, z, j % 2 === 0 ? 0 : 2, 1.48)
    }
  }
  // Bands of red flowers and clipped shrubs outside the roundabout
  for (let k = -8; k <= 8; k++) {
    let z = k * 1.26
    flowers(462, 0.64, z, 1.88, 1.11, Math.abs(k) < 3 ? 2 : 0)
    flowers(462.61, 0.65, z, 1.66, 0.89, Math.abs(k) < 3 ? 0 : 1)
  }
  box(462, 0.19, 0, 3.24, 0.37, 22.82, '#619e35')
  box(463.54, 0.133, 0, 0.26, 0.26, 23, stone)
  // Low flanking gatehouses with a recessed security window and open pedestrian lanes
  for (let s of [-1, 1]) {
    let Z = s * 32.3
    box(435, 1.94, Z, 15, 3.86, 7.6, stone)
    solid(435, Z, 15, 7.6, 4)
    box(435, 2.17, Z, 15.23, 1.72, 7.72, clad)
    for (let i = -2; i <= 2; i++)
      card(435 + 2.9 * i, 2.16, Z - s * 3.88, 2.78, 1.55, windows[1], s > 0 ? PI : 0)
    for (let i = -1; i <= 1; i++) card(442.65, 2.16, Z + 2.4 * i, 2.24, 1.55, windows[0], PI / 2)
    box(435, 4.03, Z, 18, 0.68, 9.72, clad)
    box(435, 4.45, Z, 18.41, 0.19, 10.13, stone)
    box(437, 5.75, Z, 10, 0.58, 9.54, stone)
    for (let k of [-1, 1]) {
      box(441.67, 3, Z + k * 4.52, 0.66, 6, 0.62, stone)
      solid(441.67, Z + k * 4.52, 0.66, 0.62, 6)
    }
    box(435, 5.74, Z + s * 11, 3.23, 0.6, 14, stone)
    box(435, 2.8, Z + s * 17.5, 3.3, 5.67, 0.56, stone)
    box(435, 0.95, Z + s * 14, 1.2, 1.9, 20, clad)
    card(442.71, 3.43, Z, 3.3, 0.61, sign('江南大学   东门', 880, 132, '#294738'), PI / 2)
    for (let i = 0; i < 4; i++) {
      let z = s * (16.9 + i * 3.31)
      box(432, 0.48, z, 2.9, 0.96, 0.46, clad)
      box(432, 1, z, 2.94, 0.09, 0.49, edge)
      box(433.08, 1.34, z, 0.15, 0.65, 0.24, clad)
      box(433.2, 1.65, z, 0.086, 0.32, 0.31, '#195c68')
      box(433.25, 1.69, z, 0.039, 0.12, 0.208, '#81f5b0')
      solid(432, z, 2.9, 0.49, 1.15)
    }
    for (let a of [0, 1]) {
      const X = 421 + 24 * a,
        Z = s * 26.4
      pole(new V(X, 0, Z), new V(X, 5.91, Z), 0.087, clad)
      box(X, 5.15, Z, 1.34, 0.098, 0.15, clad)
      for (let j of [-1, 1]) box(X + j * 0.54, 5.31, Z, 0.52, 0.2, 0.23, stone, 0, 0, -0.2)
    }
    for (let j = 0; j < 21; j++) {
      let X = 419 + j * 1.97,
        Z = s * 29.19
      if (X > 425 && X < 445) continue
      box(X, 0.49, Z, 0.082, 0.97, 0.09, edge)
      box(X, 0.92, Z, 1.98, 0.087, 0.09, stone)
      for (let i = 0; i < 5; i++) box(X - 0.77 + 0.38 * i, 0.55, Z, 0.04, 0.67, 0.039, stone)
    }
    for (let j = 0; j < 9; j++) tree(404 + j * 7.2, s * (40 + rand() * 5), j % 3 === 0 ? 2 : 1, 1.52)
    for (let k = 0; k < 7; k++) {
      for (let j = 0; j < 3; j++) card(415, 0.74, s * (1 + k * 2.1), 3.3, 1.62, leaves[1], (j * PI) / 3)
      flowers(415.8, 0.83, s * (1 + k * 2.05), 2.92, 1.12, k % 3)
    }
  }
}
export function bronzeFountain(group, b, solid) {
  const { box, pole, add, blob, card, shade } = b
  const X = axis.ding,
    copper = '#352e29',
    patina = '#454d43',
    bronze = '#a28356',
    red = '#884839',
    red2 = '#a46752'
  const square = (y, w, h, c) => box(X, y, 0, w, h, w, c)
  solid(X, 0, 14.64, 14.64, 1.89)
  solid(X, 0, 3.5, 3.5, 4.98)
  shade(X, 0, 23, 23, 0.089)
  square(0.23, 15.75, 0.36, '#d3c3a9')
  square(0.52, 14.7, 0.59, red)
  square(0.815, 14.86, 0.078, red2)
  const water = new T.ShaderMaterial({
    uniforms: { clock: { value: 0 } },
    vertexShader: `
      varying vec2 pt;
      void main(){
        vec4 local=instanceMatrix*vec4(position,1.);
        pt=local.xz-vec2(${X.toFixed(1)},0.);
        gl_Position=projectionMatrix*modelViewMatrix*local;
      }`,
    fragmentShader: `
      varying vec2 pt; uniform float clock;
      void main(){
        float r=length(pt);
        float a=atan(pt.y,pt.x);
        float n=sin(pt.x*9.+sin(pt.y*3.+clock)+clock)*.4+cos(pt.y*10.+pt.x*3.+clock*1.4)*.25;
        float glint=sin(r*19.-clock*5.+n+cos(24.*a)*.21);
        float foam=1.-smoothstep(.01,.47,abs(r-2.05));
        vec3 c=mix(vec3(.016,.232,.28),vec3(.06,.581,.59),.59+.24*n+.11*glint);
        c+=smoothstep(.73,1.,glint)*(.097+foam*.5)+foam*vec3(.19,.27,.26);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  })
  square(0.867, 14.24, 0.048, water)
  square(1.11, 10.3, 0.64, red)
  square(1.44, 10.42, 0.09, red2)
  square(1.496, 9.87, 0.028, water)
  square(1.71, 2.74, 0.46, red)
  square(1.96, 2.92, 0.11, red2)
  // Reliefs on both broad faces. Mirrored spiral and hooked brow borders.
  const relief = canvas(1536, 650, (c, w, h) => {
    c.fillStyle = '#373b2e'
    c.fillRect(0, 0, w, h)
    for (let side of [-1, 1]) {
      c.save()
      c.translate(w / 2, 0)
      c.scale(side, 1)
      for (let i = 0; i < 10; i++) {
        let x = i * 74 + 4
        for (let y of [22, 541]) {
          c.lineJoin = 'round'
          c.strokeStyle = '#847858'
          c.lineWidth = 9
          c.beginPath()
          c.moveTo(x, y)
          c.lineTo(x + 58, y)
          c.lineTo(x + 58, y + 69)
          c.lineTo(x + 15, y + 69)
          c.lineTo(x + 15, y + 19)
          c.lineTo(x + 39, y + 19)
          c.lineTo(x + 39, y + 54)
          c.stroke()
        }
      }
      for (let i of [0, 1, 2]) {
        c.strokeStyle = ['#1a211b', '#847555', '#575a44'][i]
        c.lineWidth = [38, 24, 15][i]
        c.stroke(
          new Path2D(
            'M30 479 V192 H102 V412 H228 V350 H166 V266 H288 L338 323 H463 L482 295 H627 V375 H546 V419 H698 V246 H500 L434 171 H227 V205 H397 L445 255 H306 M625 209 H536 V149 H692 M172 201 V126 H39 M111 479 H271 L339 389 H378 V485 H322 M424 392 V462 H484 L498 497 H698',
          ),
        )
      }
      c.restore()
    }
  })
  for (let s of [-1, 1]) {
    card(X + s * 1.065, 3.745, 0, 2.34, 0.942, new T.MeshLambertMaterial({ map: relief }), (s * PI) / 2)
    for (let k of [-1, 1]) {
      let z = s * 0.737,
        x = X + k * 0.879
      pole(new V(x, 2, z), new V(x, 3.24, z), 0.176, copper)
      for (let y of [2.09, 2.27, 2.89, 3.12]) blob(x, y, z, 0.209, 0.07, 0.21, patina)
    }
    // Raised rectangular loop handles and relief decoration
    const z = s * 1.11
    for (let k of [-1, 1]) box(X + k * 0.51, 4.57, z, 0.139, 0.69, 0.176, patina)
    box(X, 4.88, z, 1.15, 0.16, 0.186, copper)
    for (let i = -3; i < 4; i++) {
      let x = X + i * 0.255
      box(x, 3.76, s * 1.21, 0.107, 0.54, 0.069, patina, 0, 0, i * 0.24)
    }
    for (let k of [-1, 1]) {
      let x = X + s * 0.96,
        u = k * 0.59
      box(x, 3.72, u, 0.092, 0.78, 1.03, patina)
      for (let i of [-1, 1]) box(x + s * 0.117, 3.74, u + i * 0.54, 0.092, 0.92, 0.042, patina)
      blob(x + s * 0.13, 3.71, u, 0.081, 0.07, 0.071, bronze)
    }
  }
  for (let j = 0; j < 4; j++) {
    let a = (j * PI) / 2
    for (let k = -5; k <= 5; k++) {
      box(
        X + cos(a) * 7.371 + sin(a) * k * 1.29,
        0.55,
        sin(a) * 7.371 - cos(a) * k * 1.29,
        0.079,
        0.47,
        0.018,
        '#674137',
        -a,
      )
    }
    for (let k = -4; k <= 4; k++) {
      box(
        X + cos(a) * 5.162 + sin(a) * k * 1.2,
        1.14,
        sin(a) * 5.162 - cos(a) * k * 1.2,
        0.05,
        0.6,
        0.021,
        '#623e38',
        -a,
      )
    }
  }
  box(X, 3.75, 0, 1.89, 1.14, 2.39, copper)
  for (let y of [3.22, 4.17, 4.31]) box(X, y, 0, 2.09, 0.128, 2.65, patina)
  card(
    X + 7.46,
    0.57,
    0,
    2.22,
    0.47,
    sign('百 年 九 鼎', 720, 137, '#403327', '#d9c598', 'KaiTi,serif'),
    PI / 2,
  )
  // Narrow bands of cast stone and small bronze overflow spouts.
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2,
      dx = cos(a),
      dz = sin(a)
    for (let k of [-1, 0, 1]) {
      const x = X + dx * 5.29 - dz * 3.1 * k,
        z = dz * 5.29 + dx * 3.1 * k
      box(x, 1.272, z, 0.22, 0.22, 0.32, patina, -a)
      pole(new V(x, 1.29, z), new V(x + 0.253 * dx, 1.29, z + 0.253 * dz), 0.092, bronze)
    }
    for (let j = -6; j <= 6; j++) {
      box(
        X + dx * 7.628 - dz * 1.17 * j,
        0.432,
        dz * 7.628 + dx * 1.17 * j,
        0.419,
        0.058,
        1.142,
        '#c1aa91',
        -a,
      )
    }
  }
  const droplets = new T.InstancedMesh(
    new T.SphereGeometry(1, 6, 5),
    new T.MeshBasicMaterial({ color: '#d0faff', transparent: true, opacity: 0.82, depthWrite: false }),
    480,
  )
  group.add(droplets)
  droplets.frustumCulled = false
  const tmp = new T.Object3D()
  return (t, p, q) => {
    water.uniforms.clock.value = t
    droplets.visible = Math.hypot(p.x - X, p.z) < 95
    if (!droplets.visible) return
    droplets.count = q ? 480 : 240
    for (let i = 0; i < droplets.count; i++) {
      let a = ((i % 24) * PI) / 12,
        v = (i / droplets.count + t * 1.65) % 1,
        r = 4.36 - 2.31 * v
      tmp.position.set(X + r * cos(a), 1.5 + v * (1 - v) * (3.76 + 0.86 * sin(t * 2 + a * 4)), r * sin(a))
      tmp.scale.set(0.024, 0.045, 0.024)
      tmp.updateMatrix()
      droplets.setMatrixAt(i, tmp.matrix)
    }
    droplets.instanceMatrix.needsUpdate = true
  }
}
