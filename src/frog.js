import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { PI, tau, sin, cos, mesh, shadowMat, V } from './art.js'

export function frog(scene) {
  const root = new T.Group(),
    body = new T.Group(),
    gun = new T.Group()
  scene.add(root)
  root.add(body)
  body.add(gun)
  const sphere = new T.SphereGeometry(1, 32, 24)
  function part(group, g, c, x, y, z, w = 1, h = 1, d = 1) {
    const m = mesh(group, g, c, x, y, z)
    m.scale.set(w, h, d)
    return m
  }
  const egg = (g, c, x, y, z, w, h, d) => part(g, sphere, c, x, y, z, w, h, d)
  const soft = (g, c, x, y, z, w, h, d, r) => part(g, new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z)
  const orange = '#ff912e',
    red = '#ff593a',
    teal = '#137481',
    light = '#fff7cf'
  const gold = new T.Color('#ffcc35'),
    brown = new T.Color('#795123')
  const skin = new T.MeshLambertMaterial({ vertexColors: true })
  skin.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      outgoingLight=outgoingLight*vec3(1.,.99,.91)+vec3(.15,.085,.012)*edge;
      #include <opaque_fragment>`,
    )
  }
  // Width, elevation and sagittal depth sampled around the profile.
  const profile = [
    [0.001, 0.665, 0.001, 0],
    [0.23, 0.684, 0.21, 0],
    [0.42, 0.756, 0.396, 0.015],
    [0.57, 0.914, 0.546, 0.028],
    [0.635, 1.118, 0.621, 0.052],
    [0.62, 1.354, 0.592, 0.065],
    [0.556, 1.55, 0.51, 0.048],
    [0.46, 1.767, 0.407, 0.012],
    [0.358, 1.946, 0.315, 0.029],
    [0.308, 2.076, 0.278, 0.104],
    [0.301, 2.181, 0.301, 0.161],
    [0.28, 2.299, 0.268, 0.184],
    [0.219, 2.395, 0.196, 0.189],
    [0.122, 2.445, 0.11, 0.186],
    [0.001, 2.463, 0.001, 0.18],
  ]
  const spline = new T.CatmullRomCurve3(profile.map(([x, y, z]) => new V(x, y, z)))
  const drift = new T.CatmullRomCurve3(profile.map(([x, y, z, d]) => new V(0, y, d)))
  const torso = new T.SphereGeometry(1, 80, 78),
    p = torso.attributes.position
  const bib = new T.BufferAttribute(new Float32Array(p.count), 1)
  torso.setAttribute('patchDist', bib)
  const tint = new T.BufferAttribute(new Float32Array(p.count * 3), 3)
  const smooth = T.MathUtils.smoothstep
  for (let j = 0; j <= 78; j++) {
    const v = 1 - j / 78,
      { x: w, y, z: d } = spline.getPoint(v)
    for (let i = 0; i <= 80; i++) {
      const a = (i * tau) / 80,
        b = -cos(a),
        front = sin(a),
        k = j * 81 + i
      const lip = Math.exp(-(((y - 2.165) / 0.053) ** 2)) * Math.max(0, front) ** 5
      p.setXYZ(k, w * b, y, drift.getPoint(v).z + front * d + 0.047 * lip)
      const mark = ((y - 1.383) / 0.389) ** 2 + (b / 0.86) ** 2
      const col = gold.clone().lerp(new T.Color('#ffed56'), smooth(y, 1.7, 2.43) * 0.69)
      col.lerp(new T.Color('#e99522'), 0.68 * (1 - smooth(y, 0.71, 1.23)))
      bib.setX(k, front > 0 ? mark : 4)
      tint.setXYZ(k, col.r, col.g, col.b)
    }
  }
  torso.setAttribute('color', tint)
  torso.computeVertexNormals()
  // Weld the normals along the UV seam.
  for (let j = 0; j <= 78; j++) {
    const n = torso.attributes.normal,
      k = j * 81
    const v = new V()
      .fromBufferAttribute(n, k)
      .add(new V().fromBufferAttribute(n, k + 80))
      .normalize()
    for (let i of [k, k + 80]) n.setXYZ(i, v.x, v.y, v.z)
  }
  const coat = skin.clone()
  coat.onBeforeCompile = (sh) => {
    skin.onBeforeCompile(sh)
    sh.vertexShader =
      'varying float bib;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', 'bib=patchDist;\n#include <begin_vertex>')
    sh.vertexShader = 'attribute float patchDist;\n' + sh.vertexShader
    sh.fragmentShader =
      'varying float bib;\n' +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      diffuseColor.rgb=mix(vec3(1.,.822,.48),diffuseColor.rgb,smoothstep(.92,1.10,bib));`,
      )
  }
  part(body, torso, coat, 0, 0, 0)
  const eyes = [],
    feet = [],
    arms = [],
    legs = [],
    hands = []
  const mouth = new T.CatmullRomCurve3(
    Array.from({ length: 11 }, (_, i) => {
      const u = (i - 5) / 5
      return new V(0.107 * u, 2.162 + 0.007 * u * u, 0.509 - 0.036 * u * u)
    }),
  )
  part(body, new T.TubeGeometry(mouth, 30, 0.0069, 8), '#512a16', 0, 0, 0)
  // Continuous bent limbs with variable radii; loops follow the moving joints.
  function limb(group, isArm) {
    const sections = 24,
      sides = 16,
      geo = new T.BufferGeometry()
    const coords = new T.BufferAttribute(new Float32Array((sections + 1) * sides * 3), 3)
    const colors = new T.BufferAttribute(new Float32Array(coords.count * 3), 3),
      index = []
    for (let i = 0; i <= sections; i++) {
      const t = i / sections,
        col = gold.clone().lerp(brown, smooth(t, isArm ? 0.82 : 0.51, 1))
      for (let j = 0; j < sides; j++) {
        const k = i * sides + j,
          n = i * sides + ((j + 1) % sides)
        colors.setXYZ(k, col.r, col.g, col.b)
        if (i < sections) index.push(k, n, k + sides, n, n + sides, k + sides)
      }
    }
    coords.setUsage(T.DynamicDrawUsage)
    geo.setIndex(index)
    geo.setAttribute('position', coords)
    geo.setAttribute('color', colors)
    const m = part(group, geo, skin, 0, 0, 0)
    m.frustumCulled = false
    const path = new T.CatmullRomCurve3(),
      center = new V(),
      tangent = new V(),
      normal = new V(),
      binormal = new V(),
      q = new V()
    const radii = isArm
      ? [0.046, 0.141, 0.161, 0.148, 0.13, 0.094, 0.064]
      : [0.104, 0.218, 0.206, 0.184, 0.132, 0.081, 0.048]
    return (points) => {
      path.points = points
      normal.set(0, 0, 1)
      for (let i = 0; i <= sections; i++) {
        const t = i / sections
        path.getPoint(t, center)
        path.getTangent(t, tangent)
        binormal.crossVectors(tangent, normal).normalize()
        normal.crossVectors(binormal, tangent).normalize()
        const k = Math.min(5, Math.floor(t * 6)),
          r = T.MathUtils.lerp(radii[k], radii[k + 1], t * 6 - k)
        for (let j = 0; j < sides; j++) {
          const a = (j * tau) / sides
          q.copy(center)
            .addScaledVector(normal, cos(a) * r)
            .addScaledVector(binormal, sin(a) * r)
          coords.setXYZ(i * sides + j, q.x, q.y, q.z)
        }
      }
      coords.needsUpdate = true
      geo.computeVertexNormals()
    }
  }
  for (let s of [-1, 1]) {
    const eye = new T.Group()
    body.add(eye)
    eyes.push(eye)
    eye.position.set(s * 0.174, 2.297, 0.391)
    eye.rotation.y = 0.48 * s
    egg(eye, '#638437', 0, 0, 0, 0.083, 0.079, 0.051)
    egg(eye, '#96c578', 0, 0, 0.016, 0.074, 0.071, 0.047)
    egg(eye, '#0b1110', -s * 0.009, -0.006, 0.052, 0.044, 0.046, 0.021)
    egg(eye, '#ecffe6', -0.013 - s * 0.01, 0.013, 0.072, 0.007, 0.007, 0.003)
    const hand = new T.Group(),
      foot = new T.Group()
    body.add(hand)
    root.add(foot)
    hands.push(hand)
    feet.push(foot)
    arms.push(limb(body, true))
    legs.push(limb(root, false))
    egg(hand, '#795022', 0, 0.041, 0, 0.091, 0.104, 0.064)
    egg(hand, '#795022', 0, 0.001, 0, 0.069, 0.07, 0.068)
    for (let j = -1; j <= 2; j++) {
      const x = (j - 0.5) * 0.039
      egg(
        hand,
        '#704b21',
        x,
        0.139 - Math.abs(x) * 0.35,
        0,
        0.024,
        0.065 - Math.abs(x) * 0.17,
        0.032,
      ).rotation.z = -x * 1.42
    }
    egg(hand, '#835528', s * 0.079, 0.06, 0.01, 0.033, 0.058, 0.037).rotation.z = -s * 0.54
    egg(foot, '#805123', 0, 0.064, 0.052, 0.132, 0.072, 0.187)
    for (let i = -1; i <= 1; i++)
      egg(foot, '#62401d', i * 0.074, 0.043, 0.191 - 0.024 * Math.abs(i), 0.052, 0.047, 0.106)
  }
  gun.position.set(-0.936, 1.04, 0.083)
  function ring(z, r, d, c) {
    let m = part(gun, new T.CylinderGeometry(r, r, d, 28), c, 0, 0, z, 1, 1, 1, 0.018)
    m.rotation.x = PI / 2
  }
  ring(0, 0.18, 1.26, deep())
  ring(-0.26, 0.195, 0.57, teal)
  ring(-0.55, 0.219, 0.14, orange)
  ring(-0.65, 0.251, 0.14, deep())
  ring(-0.73, 0.154, 0.031, '#112338')
  ring(-0.756, 0.09, 0.023, orange)
  ring(0.248, 0.217, 0.52, '#2caaac')
  ring(0.425, 0.223, 0.068, light)
  ring(0.55, 0.28, 0.22, red)
  ring(0.672, 0.238, 0.054, orange)
  ring(0.71, 0.18, 0.052, deep())
  ring(0.74, 0.134, 0.04, '#172335')
  for (let s of [-1, 1]) soft(gun, orange, s * 0.181, 0, -0.43, 0.13, 0.34, 0.31, 0.04)
  soft(gun, deep(), 0, 0.235, 0.04, 0.087, 0.124, 0.23, 0.03)
  function deep() {
    return '#253954'
  }
  const shadow = mesh(scene, new T.PlaneGeometry(2.1, 1.53), shadowMat, 0, 0, 0, false)
  shadow.rotation.x = -PI / 2
  let phase = 0,
    amount = 0,
    kick = 0,
    wave = 0,
    raised = 0,
    hold = 0,
    stance = 0
  gun.visible = false
  return {
    root,
    shadow,
    gun,
    wave() {
      wave = 3.35
      hold = 0
    },
    reset(island) {
      wave = kick = hold = raised = amount = 0
      stance = 0
      gun.visible = island
    },
    fire() {
      kick = 1
      wave = 0
      hold = 1.62
    },
    update(t, dt, speed, air, ground, aim, island) {
      if (air || speed > 0.1) wave = 0
      wave = Math.max(0, wave - dt)
      hold = Math.max(0, hold - dt)
      amount = T.MathUtils.damp(amount, speed, 14, dt)
      stance = T.MathUtils.damp(stance, wave > 0 ? 1 : 0, 10, dt)
      phase += dt * (8 + amount * 6.8)
      kick = Math.max(0, kick - dt * 4.5)
      raised = T.MathUtils.damp(raised, (island && wave <= 0) || hold > 0 ? 1 : 0, 24, dt)
      gun.visible = raised > 0.09
      gun.scale.setScalar(raised)
      gun.rotation.x = aim - 0.055 - kick * 0.42
      gun.position.z = 0.083 - kick * 0.24
      const lean = air ? -0.087 : amount * 0.121
      const drop = 0.235 * stance
      body.position.y = -drop + 0.071 * amount * sin(phase) ** 2
      body.rotation.set(
        lean - kick * 0.065,
        0.047 * sin(t * 1.53) + amount * 0.106 * sin(phase) + 0.365 * stance,
        -0.031 * amount * sin(phase) - 0.043 * stance,
      )
      body.scale.y = 1 + 0.006 * sin(t * 2.83)
      const blink = (t + 1.13) % 4.33
      for (const eye of eyes) eye.scale.y = 0.08 + 0.92 * smooth(Math.abs(blink - 0.094), 0.009, 0.094)

      for (let i = 0; i < 2; i++) {
        const s = i ? 1 : -1,
          stride = sin(phase + i * PI) * amount
        const lift = air ? 0.18 + (i ? 0.15 : 0) : 0.24 * Math.max(0, cos(phase + i * PI)) * amount
        const foot = feet[i],
          hand = hands[i]
        foot.position.set(
          s * (0.255 + 0.349 * stance + 0.087 * amount),
          lift,
          air ? 0.16 * s : 0.406 * stride,
        )
        foot.rotation.set(-0.42 * lift, s * (0.22 + 0.35 * stance), 0)
        const ankle = foot.position.clone().add(new V(0, 0.105, 0))
        legs[i]([
          new V(s * 0.245, 0.933 - drop, 0),
          new V(s * (0.291 + 0.134 * stance), 0.748 - drop, 0.018),
          new V(
            s * (0.302 + 0.363 * stance),
            0.493 + 0.61 * lift + 0.031 * stance,
            0.065 + 0.306 * stride + 0.148 * stance,
          ),
          ankle.clone().lerp(new V(s * (0.31 + 0.43 * stance), 0.5 + lift, 0.14 + 0.31 * stride), 0.44),
          ankle,
        ])
        const salute = i ? stance : 0,
          armed = i ? 0 : raised
        const elbow = new V(
          s * (0.59 + 0.116 * salute + 0.079 * armed + 0.063 * amount),
          1.31 + 0.353 * salute - 0.091 * armed,
          0.284 - 0.192 * stride - 0.154 * armed,
        )
        const wrist = new V(
          s * (0.274 + 0.396 * amount + 0.09 * stance),
          1.307 + 0.129 * stance - 0.212 * amount,
          0.661 - 0.27 * amount - 0.352 * stride,
        )
        wrist.lerp(new V(-0.802, 1.11, 0.165), armed)
        wrist.lerp(new V(0.996, 1.945 + 0.029 * cos(t * 10), 0.239), salute)
        hand.position.copy(wrist)
        hand.rotation.set(
          0.15 + 0.074 * stride,
          0,
          s * (1.446 + 1.363 * amount - 0.44 * stance - 1.29 * armed) -
            salute * (1.58 + 0.27 * sin(t * 11)),
        )
        const mid = elbow.clone().lerp(wrist, 0.45)
        mid.z += 0.05 * (1 - salute)
        arms[i]([
          new V(s * 0.282, 1.78, 0.032),
          new V(s * 0.49, 1.642 + 0.085 * salute, 0.088),
          elbow,
          mid,
          wrist,
        ])
      }
      shadow.position.set(root.position.x, ground + 0.017, root.position.z)
      shadow.scale.setScalar((1 + 0.22 * stance) / (1 + Math.max(0, root.position.y - ground) * 0.21))
    },
  }
}
