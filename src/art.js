import * as T from 'three'
export const V = T.Vector3,
  PI = Math.PI,
  tau = PI * 2,
  sin = Math.sin,
  cos = Math.cos,
  clamp = T.MathUtils.clamp
let seed = 120608
export function rand() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
export const pick = (a) => a[Math.floor(rand() * a.length)]
export function canvas(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d'), w, h)
  const m = new T.CanvasTexture(c)
  m.colorSpace = T.SRGBColorSpace
  m.anisotropy = 4
  return m
}
export function oval(c, x, y, w, h, col, a = 0) {
  c.fillStyle = col
  c.beginPath()
  c.ellipse(x, y, w, h, a, 0, tau)
  c.fill()
}
export function paving(type) {
  const rock = type === 'rock',
    grass = type === 'grass',
    brick = type === 'brick'
  let t = canvas(512, 512, (c) => {
    c.fillStyle = grass ? '#90cf64' : rock ? '#e6bb88' : brick ? '#8e9da5' : '#e5e0d8'
    c.fillRect(0, 0, 512, 512)
    if (!rock && !grass) {
      let w = brick ? 128 : 128,
        h = brick ? 52 : 86
      for (let i = 0; i < Math.round(512 / h); i++)
        for (let j = -1; j < 5; j++) {
          let x = (j + (i % 2) * 0.5) * w,
            y = (i * 512) / Math.round(512 / h)
          c.fillStyle = 'rgba(95,95,130,' + rand() * 0.085 + ')'
          c.fillRect(x, y, w, h)
          c.strokeStyle = brick ? '#5f6b7b' : '#bebec1'
          c.lineWidth = brick ? 3 : 1.6
          c.strokeRect(x, y, w, 512 / Math.round(512 / h))
          c.strokeStyle = '#ffffef99'
          c.strokeRect(x + 2, y + 2, w - 4, 512 / Math.round(512 / h) - 4)
        }
    }
    for (let i = 0; i < (rock ? 74000 : 18000); i++) {
      const x = rand() * 512,
        y = rand() * 512,
        r = rand()
      if (grass) oval(c, x, y, r * 4, r * 1.3, pick(['#d6ee794f', '#34964932', '#fff9763a']), rand() * PI)
      else {
        c.globalAlpha = rand() * (rock ? 0.28 : 0.09)
        c.fillStyle = pick(['#933f1c', '#fffcdd', '#554448', '#ffffee'])
        c.fillRect(x, y, 1 + r * 2, 1 + r * 2)
      }
    }
    if (rock)
      for (let i = 0; i < 450; i++)
        oval(
          c,
          rand() * 512,
          rand() * 512,
          rand() * 13,
          rand() * 2,
          pick(['#925b30', '#ffeecc']),
          rand() * 1.3 - 0.65,
        )
  })
  t.wrapS = t.wrapT = T.RepeatWrapping
  return t
}
// A hand-painted canopy atlas. Patches are ordered from shaded underside to sunlit tip.
function canopy(colors, flowers) {
  return canvas(512, 512, (c) => {
    let dots = []
    for (let i = 0; i < 130; i++) {
      let a = rand() * tau,
        r = Math.sqrt(rand()),
        x = 251 + cos(a) * r * 200,
        y = 265 + sin(a) * r * 174
      dots.push({
        x,
        y,
        s: (0.35 + rand() * 0.65) * 65,
        l: clamp((470 - y - 0.24 * (x - 256)) / 410 + rand() * 0.28 - 0.14, 0, 1),
      })
    }
    dots.sort((a, b) => a.l - b.l)
    for (let { x, y, s, l } of dots) {
      let k = Math.min(4, Math.floor(l * 5))
      oval(c, x, y, s * 0.81, s * 0.66, colors[k])
      for (let j = 0; j < 140; j++) {
        let a = rand() * tau,
          r = Math.sqrt(rand()),
          dx = cos(a) * r,
          dy = sin(a) * r
        let n = clamp(k + Math.floor(-dy * 0.86 + rand() * 1.3), 0, 5)
        oval(c, x + s * dx, y + s * 0.83 * dy, 2 + rand() * 6, 2 + rand() * 2.8, colors[n], a + rand())
      }
      if (flowers)
        for (let j = 0; j < 35; j++)
          oval(
            c,
            x + (rand() - 0.5) * s * 1.4,
            y - rand() * 0.73 * s,
            2,
            2,
            pick(['#fffcee', '#fff1ff', '#feb9db']),
          )
    }
  })
}
export function makeFoliage() {
  return [
    ['#194e43', '#33774b', '#539c48', '#80bd4a', '#a1d755', '#d2ec72'],
    ['#1d574d', '#287758', '#40995a', '#63b955', '#88cf57', '#b9e968'],
    ['#954c71', '#ce6a8d', '#ef8eac', '#ffb3cb', '#ffcee0', '#ffedea'],
    ['#3f7638', '#599638', '#7fbb38', '#a1d644', '#c6e853', '#f6f98d'],
  ].map((v, i) => new T.MeshBasicMaterial({ map: canopy(v, i === 2), alphaTest: 0.46, side: T.DoubleSide }))
}
export function flowerPatch() {
  return [
    ['#f52f6f', '#ff91a8', '#ffc1de'],
    ['#ffac19', '#ffe546', '#fffde0'],
    ['#8061de', '#bab0ff', '#fcf4ff'],
  ].map(
    (a) =>
      new T.MeshBasicMaterial({
        map: canvas(256, 128, (c) => {
          for (let i = 0; i < 140; i++) {
            let x = rand() * 256,
              y = 18 + rand() * 115
            oval(c, x, y + 22, 5, 24, pick(['#297634', '#68a72c', '#96d33d']), rand() * 1.7 - 0.85)
            if (rand() < 0.56) {
              let k = pick(a),
                r = 3 + rand() * 4
              for (let j = 0; j < 5; j++)
                oval(c, x + cos(j * 1.257) * r, y + sin(j * 1.257) * r, r * 0.84, r * 0.85, k)
              oval(c, x, y, r * 0.55, r * 0.5, '#fff57f')
            }
          }
        }),
        alphaTest: 0.4,
        side: T.DoubleSide,
      }),
  )
}
export function sky(scene) {
  const t = canvas(4096, 1024, (c, w, h) => {
    let g = c.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#227bdf')
    g.addColorStop(0.48, '#4abaff')
    g.addColorStop(0.8, '#92e1ff')
    g.addColorStop(1, '#fffade')
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    for (let j = 0; j < 67; j++) {
      const x = rand() * w,
        y = 875 - rand() ** 2 * 565,
        R = (920 - y) * (0.08 + rand() * 0.24) + 27
      let p = []
      for (let i = 0; i < 34; i++) {
        let f = rand() * 2 - 1,
          r = (1 - f * f * 0.85) * (0.35 + rand() * 0.7) * R
        p.push([x + f * R * 2.5, y - r * (0.5 + rand()), r])
      }
      for (let shift of [-w, 0, w]) {
        if (x + shift < -R * 4 || x + shift > w + R * 4) continue
        c.globalAlpha = 0.91
        for (let [a, b, r] of p) {
          oval(c, a + shift, b, r, r * 0.92, '#d1edff')
          oval(c, a + shift, y, r * 1.9, r * 0.15, '#d1edff')
        }
        for (let [a, b, r] of p) oval(c, a + shift - r * 0.09, b - r * 0.23, r * 0.92, r * 0.81, '#fffefa')
        for (let i = 0; i < 21; i++)
          oval(
            c,
            x + shift + (rand() - 0.5) * R * 8,
            y + rand() * R * 0.4,
            rand() * R * 0.54,
            rand() * 2.3,
            '#ffffffad',
          )
      }
    }
  })
  t.wrapS = T.RepeatWrapping
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { pic: { value: t }, time: { value: 0 }, dusk: { value: 0 } },
    vertexShader: `
 varying vec3 d;
 void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
 varying vec3 d;uniform sampler2D pic;uniform float time,dusk;
 void main(){vec3 n=normalize(d);vec2 uv=vec2(atan(n.x,n.z)/6.283185+time,.07+asin(n.y)*.79);vec3 color=textureLod(pic,uv,0.0).rgb;
 float up=smoothstep(.0,.62,n.y);
 float cloud=smoothstep(.47,.98,color.r);
 vec3 rose=mix(vec3(1.,.47,.23),vec3(.135,.177,.48),pow(up,.49));
 rose=mix(rose,mix(vec3(1.,.77,.51),vec3(.89,.4,.41),up),cloud);
 color=mix(color,rose,dusk);
 vec3 sun=normalize(mix(vec3(63.,96.,50.),vec3(-124.,48.,-46.),dusk));
 float facing=max(0.,dot(n,sun));
 color+=vec3(1.,.67,.32)*(pow(facing,15.)*.35+pow(facing,168.)*.68);
 color=mix(color,vec3(1.9,1.71,1.29),smoothstep(.99948,.99959,facing));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`,
  })
  let dome = new T.Mesh(new T.SphereGeometry(680, 48, 32), m)
  scene.add(dome)
  dome.renderOrder = -5
  return (cam, time, dusk) => {
    m.uniforms.dusk.value = dusk
    dome.position.copy(cam.position)
    m.uniforms.time.value = time * 0.0006
  }
}
const block = new T.BoxGeometry(),
  sheet = new T.PlaneGeometry(),
  tube = new T.CylinderGeometry(1, 1, 1, 9),
  bush = new T.SphereGeometry(1, 10, 7)
const mats = new Map()
export function mat(col) {
  if (col.isMaterial) return col
  if (!mats.has(col)) mats.set(col, new T.MeshLambertMaterial({ color: col }))
  return mats.get(col)
}
export function mesh(group, geo, m, x, y, z, shadow = true) {
  const o = new T.Mesh(geo, mat(m))
  o.position.set(x, y, z)
  o.castShadow = shadow
  o.receiveShadow = true
  group.add(o)
  return o
}
export const shadowMat = new T.MeshBasicMaterial({
  transparent: true,
  depthWrite: false,
  map: canvas(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#1a254a89')
    g.addColorStop(0.55, '#1a244946')
    g.addColorStop(1, '#1a244900')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  }),
})
export function batch(group) {
  const items = new Map(),
    tmp = new T.Object3D(),
    dir = new V(0, 1, 0)
  function add(g, m, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0, shadow = true) {
    let material = mat(m),
      mixed = typeof m === 'string',
      key = [g.id, mixed ? 'mix' : material.id, Math.round(x / 86), Math.round(z / 86), shadow].join('|')
    if (!items.has(key)) items.set(key, { g, m: mixed ? mat('#ffffff') : material, shadow, list: [] })
    tmp.position.set(x, y, z)
    tmp.scale.set(w, h, d)
    if (ry.isQuaternion) tmp.quaternion.copy(ry)
    else tmp.rotation.set(rx, ry, rz, 'YXZ')
    tmp.updateMatrix()
    items.get(key).list.push([tmp.matrix.clone(), mixed ? m : null])
  }
  const box = (x, y, z, w, h, d, m, ...a) => add(block, m, x, y, z, w, h, d, ...a)
  const card = (x, y, z, w, h, m, ry = 0, rx = 0, rz = 0, shade = false) =>
    add(sheet, m, x, y, z, w, h, 1, ry, rx, rz, shade)
  const blob = (x, y, z, w, h, d, m, ry = 0) => add(bush, m, x, y, z, w, h, d, ry)
  const shade = (x, z, w, d, y = 0.056) => card(x, y, z, w, d, shadowMat, 0, -PI / 2)
  function pole(a, b, r, m) {
    let v = b.clone().sub(a),
      p = a.clone().lerp(b, 0.5)
    add(tube, m, p.x, p.y, p.z, r, v.length(), r, new T.Quaternion().setFromUnitVectors(dir, v.normalize()))
  }
  function finish() {
    for (let { g, m, shadow, list } of items.values()) {
      let inst = new T.InstancedMesh(g, m, list.length)
      list.forEach(([matrix, col], i) => {
        inst.setMatrixAt(i, matrix)
        if (col) inst.setColorAt(i, new T.Color(col))
      })
      inst.castShadow = shadow
      inst.receiveShadow = true
      inst.computeBoundingSphere()
      inst.userData.static = true
      inst.userData.detail =
        (g === tube || g === bush || g.type === 'DodecahedronGeometry') &&
        Math.abs(inst.boundingSphere.center.x - 100) < 480
      group.add(inst)
    }
    items.clear()
  }
  return { add, box, card, blob, shade, pole, finish }
}
export function sign(
  text,
  w = 1024,
  h = 192,
  ink = '#203345',
  bg = '',
  font = 'Microsoft YaHei, sans-serif',
  weight = 700,
) {
  const map = canvas(w, h, (c) => {
    if (bg) {
      c.fillStyle = bg
      c.fillRect(0, 0, w, h)
    }
    c.fillStyle = ink
    c.font = weight + ' ' + h * 0.75 + 'px ' + font
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(text, w / 2, h * 0.53, w * 0.96)
  })
  return new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
}
