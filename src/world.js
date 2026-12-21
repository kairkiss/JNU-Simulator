import { campusDetails } from './campusDetails.js'
import { heritage } from './heritage.js'
import { west } from './west.js'
import { riverwalk } from './riverwalk.js'
import { curated } from './crossings.js'
import { frontageDetails } from './frontages.js'
import { approach } from './layout.js'
import { grounds } from './grounds.js'
import { science } from './science.js'
import { facilities } from './facilities.js'
import { courts, gates } from './districts.js'
import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  V,
  PI,
  tau,
  sin,
  cos,
  pick,
  rand,
  mesh,
  paving,
  batch,
  flowerPatch,
  makeFoliage,
  sign,
  canvas,
  oval,
} from './art.js'
import { banks, breeze } from './banks.js'
import { qushui } from './qushui.js'
import { academics } from './academics.js'
import {
  onDeck,
  onBridge,
  roads,
  lakes,
  islands,
  inside,
  bounds,
  onRoad,
  waterAt,
  tracks,
  sites,
} from './layout.js'
import { buildEast } from './east.js'
import { landmarks } from './landmarks.js'

function water(group) {
  const geom = mergeGeometries(
    lakes.map((p) => new T.ShapeGeometry(new T.Shape(p.map(([x, z]) => new T.Vector2(x, -z))))),
  )
  const banks = canvas(1024, 1024, (c) => {
    c.fillStyle = 'black'
    c.fillRect(0, 0, 1024, 1024)
    c.scale(0.5, 0.5)
    c.translate(1130, 1150)
    c.beginPath()
    for (const poly of lakes) {
      c.moveTo(...poly[0])
      for (const xy of poly) c.lineTo(...xy)
      c.closePath()
    }
    c.lineJoin = 'round'
    for (let i = 16; i > 0; i--) {
      c.lineWidth = i * 1.3
      c.strokeStyle =
        'rgb(' +
        Array(3)
          .fill(Math.round(255 * (1 - i / 17) ** 2))
          .join(',') +
        ')'
      c.stroke()
    }
  })
  banks.flipY = false
  banks.colorSpace = T.NoColorSpace
  let template = Reflector.ReflectorShader
  const mirror = new Reflector(geom, {
    textureWidth: 768,
    textureHeight: 512,
    multisample: 0,
    clipBias: 0.0001,
    shader: {
      ...template,
      uniforms: {
        ...template.uniforms,
        t: { value: 0 },
        reflect: { value: 0 },
        dusk: { value: 0 },
        banks: { value: null },
        wakes: { value: Array.from({ length: 8 }, () => new T.Vector2()) },
      },
      vertexShader:
        'varying vec2 coords;\n' + template.vertexShader.replace('vUv =', 'coords=position.xy; vUv ='),
      fragmentShader: `
 varying vec4 vUv;varying vec2 coords;uniform float t;uniform float reflect; uniform sampler2D tDiffuse,banks;uniform float dusk;uniform vec2 wakes[8];
 float hash(vec2 p){return fract(sin(dot(p,vec2(66.31,87.67)))*4231.81);}
 float noise(vec2 p){vec2 i=floor(p);vec2 f=smoothstep(0.,1.,fract(p));
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 pos=vec2(coords.x,-coords.y);
 vec3 v=cameraPosition-vec3(pos.x,.038,pos.y);
 float dist=length(v);
 float horizon=pow(1.-abs(normalize(v).y),3.);
 float nearWave=1.-smoothstep(22.,145.,dist);
 float shelf=texture2D(banks,(pos+vec2(1130.,1150.))/2048.).r;
 vec2 p=coords*vec2(.55,2.46);
 float low=noise(pos*.115+vec2(.13,-.05)*t);
 float r=noise(p+vec2(t*.25,t*.56))-.5;
 float wave=r*.69+(.67*nearWave+.13)*(noise(p*2.1-vec2(.38,.84)*t)-.5);
 float rings=0.;
 if(nearWave>.01){
   for(int i=0;i<8;i++){
     float d=length(pos-wakes[i]);
     rings+=pow(max(0.,sin(13.*d-4.*t)),5.)*(1.-smoothstep(.47,2.8,d))*smoothstep(.34,.64,d);
   }
 }
 vec2 offset=vec2(wave*.63,sin(4.*wave+low)*.76+r+rings)*(.0029+.006*nearWave);
 vec3 base=mix(vec3(.34,.72,.95),vec3(1.,.53,.31),dusk);
 if(reflect>.5)base=texture2D(tDiffuse,clamp(vUv.xy/vUv.w+offset,.002,.998)).rgb;
 vec3 aqua=mix(vec3(.009,.214,.296),vec3(.045,.53,.552),low*.56+.22+wave*.19);
 aqua=mix(aqua,vec3(.16,.68,.51),shelf*.76);
 aqua*=mix(vec3(1.),vec3(1.,.54,.72),dusk);
 float b=(pos.y-87.)/87.;
 float under=(1.-smoothstep(5.,10.,abs(pos.x+19.-3.*b-33.*b*b)))*smoothstep(.0,.07,b)*(1.-smoothstep(.93,1.,b));
 vec3 lake=mix(aqua,base,(.22+horizon*.43)*(.48+.52*min(1.,reflect)))*(1.-.54*under);
 float glint=smoothstep(.389,.498,wave)*nearWave;
 float edge=smoothstep(.59,.82,shelf+wave*.2)*(.53+.47*sin(1.65*t+low*16.));
 lake+=mix(vec3(.65,.96,1.),vec3(1.,.69,.33),dusk)*(glint*.26+rings*.51+edge*.29);
 gl_FragColor=vec4(lake,1.);
 #include <colorspace_fragment>
 }`,
    },
  })
  mirror.material.uniforms.banks.value = banks
  mirror.rotation.x = -PI / 2
  mirror.position.y = 0.038
  group.add(mirror)
  let previous = new T.Matrix4(),
    render = mirror.onBeforeRender,
    count = 0
  mirror.onBeforeRender = function (...args) {
    const mode = this.material.uniforms.reflect.value,
      cam = args[2]
    if (mode && (mode === 2 || count++ % 2 === 0 || !previous.equals(cam.matrixWorld))) {
      previous.copy(cam.matrixWorld)
      render.apply(this, args)
    }
  }
  return mirror
}
export function campus(group) {
  const b = batch(group),
    { card, box, blob, pole, add, shade } = b
  const blocks = []
  function solid(x, z, w, d, h, minY = 0) {
    blocks.push(new T.Box3(new V(x - w / 2, minY, z - d / 2), new V(x + w / 2, h, z + d / 2)))
  }
  const leaves = makeFoliage(),
    petals = flowerPatch()
  function flowers(x, y, z, w, h, i) {
    if (x > 20 && x < 461 && Math.abs(z) < 25) {
      shade(x, z, w * 1.54, w * 0.93, 0.1)
      blob(x, 0.26, z, w * 0.57, 0.283, w * 0.42, '#599d39')
    }
    for (let a of [0, 1.57, 2.48]) card(x, y, z, w, h, petals[i], a)
  }
  function tree(x, z, kind = 0, s = 1) {
    if (curated(x, z) || approach(x, z)) return
    if (
      (x > 145 && x < 185 && z < -34 && z > -82) ||
      (x > 143 && x < 179 && z > 289 && z < 345) ||
      (x > 119 && x < 154 && z > 181 && z < 213) ||
      (x > -45 && x < 4 && z > 186 && z < 223)
    )
      return
    plantTree(x, z, kind, s)
  }
  function plantTree(x, z, kind, s) {
    const h = s * (5 + rand() * 2),
      r = s * (2.25 + rand() * 1.23),
      bark = pick(['#805139', '#684239', '#8d6241'])
    pole(new V(x, 0, z), new V(x, h * 0.8, z), s * 0.203, bark)
    for (let i = 0; i < 4; i++) {
      let a = i * 1.57 + rand(),
        u = cos(a) * r * 0.52,
        v = sin(a) * r * 0.52
      pole(new V(x, h * 0.38, z), new V(x + u, h * 0.79, z + v), s * 0.104, bark)
      for (let k = 0; k < 2; k++)
        card(
          x + u,
          h * 0.83 + rand() * 0.6,
          z + v,
          r * 1.62,
          r * 1.49,
          leaves[kind],
          a + (k * PI) / 2,
          0.07,
          0,
          true,
        )
    }
    for (let i = 0; i < 3; i++) card(x, h * 1.06, z, r * 2, r * 1.6, leaves[kind], i * 1.047, 0.1, 0, true)
    // Sloped upper clusters fill the crown when the camera looks down.
    for (let k = 0; k < 3; k++) {
      const a = (k * 2 * PI) / 3 + x * 0.1
      card(
        x + 0.47 * r * sin(a),
        h * 1.17,
        z + 0.47 * r * cos(a),
        1.85 * r,
        1.98 * r,
        leaves[kind],
        a,
        -1.14,
        0,
        true,
      )
    }
    shade(x, z, r * 2.25, r * 2.21, 0.1)
    solid(x, z, s * 0.4, s * 0.4, h * 0.67)
  }
  const grass = paving('grass')
  grass.repeat.set(320, 320)
  const land = mesh(
    group,
    new T.PlaneGeometry(3360, 3360),
    new T.MeshLambertMaterial({ map: grass }),
    0,
    0,
    0,
    false,
  )
  land.rotation.x = -PI / 2
  const mirror = water(group)
  const tile = paving('tile')
  const pathmat = new T.MeshLambertMaterial({ map: tile })
  const plains = []
  function plinth(x, z, w, d, a, y = 0.062) {
    let g = new T.PlaneGeometry(w, d)
    g.rotateX(-PI / 2)
    g.rotateY(a)
    g.translate(x, y, z)
    let uv = g.attributes.uv,
      p = g.attributes.position
    for (let j = 0; j < 4; j++) uv.setXY(j, p.getX(j) / 5.8, p.getZ(j) / 5.8)
    plains.push(g)
  }
  plinth(-31, 0, 46, 42, 0, 0.079)
  plinth(-30, -31, 33, 21, 0, 0.079)
  plinth(-30, 31, 33, 21, 0, 0.079)
  plinth(-17, 60, 14, 40, 0)
  plinth(-169, 158, 31, 9, 0, 0.045)
  plinth(-25, 197, 61, 10, 0)
  plinth(18, 177, 13, 9, 0)
  for (let [w, ...points] of roads) {
    for (let i = 1; i < points.length; i++) {
      let [x, z] = points[i - 1],
        [X, Z] = points[i],
        r = Math.atan2(X - x, Z - z),
        d = Math.hypot(x - X, z - Z)
      plinth(
        (x + X) / 2,
        (z + Z) / 2,
        w,
        d + w * 0.32,
        r,
        z < 0 && x <= -180 && x > -245 && z > -90 ? 0.086 : 0.062,
      )
      if (w >= 9 && (z < -306 || x < -342 || z > 401 || Z > 445)) {
        const Xmid = (x + X) * 0.5,
          Zmid = (z + Z) * 0.5
        box(Xmid, 0.041, Zmid, w - 0.61, 0.062, d + 0.21, '#83919a', r)
        for (let j = 1.5; j < d - 1; j += 5.8)
          box(x + sin(r) * j, 0.078, z + cos(r) * j, 0.123, 0.009, 2.65, '#f7e5b1', r)
      }
      if (w >= 6) {
        for (let side of [-1, 1])
          box(
            (x + X) / 2 + side * (w * 0.5 - 0.16) * cos(r),
            0.07,
            (z + Z) / 2 - side * (w * 0.5 - 0.16) * sin(r),
            0.22,
            0.025,
            d,
            '#b0a292',
            r,
          )
      }
    }
  }

  for (let [x, z, w, d] of islands) {
    // Flat lawn keeps the avatar above the island surface.
    add(new T.CylinderGeometry(1, 1.018, 1, 54), '#7fbc53', x, -0.017, z, w, 0.16, d)
    if (z < 0) continue
    for (let j = 0; j < 5; j++) tree(x + (rand() - 0.5) * w, z + (rand() - 0.5) * d, pick([0, 1, 2]), 0.8)
  }
  landmarks(group, b, solid, flowers, tree, tile, plinth)
  frontageDetails(b, solid)
  science(b, solid, plinth, plantTree, flowers, leaves)
  facilities(b, solid, plinth, flowers, plantTree)
  qushui(group, b, solid)
  academics(b, solid, plinth, tree, flowers, leaves)
  // Lamps with flared collars, globe lights and printed flags
  let flag = sign('江南', 310, 190, '#fffbe1', '#11857b', 'STXingkai,KaiTi,serif', 500)
  function lamp(x, z, s = 1) {
    let col = '#354b5b'
    solid(x, z, 0.26, 0.26, 4.95)
    shade(x, z, 1.7, 1.23, 0.104)
    pole(new V(x, 0, z), new V(x, 4.86, z), 0.075, col)
    pole(new V(x, 0, z), new V(x, 0.8, z), 0.17, col)
    for (let k of [-1, 1]) {
      pole(new V(x, 4, z), new V(x, 4.42, z + k * 0.63), 0.065, col)
      blob(x, 4.62, z + k * 0.63, 0.18, 0.29, 0.18, '#fffad5')
      blob(x, 4.91, z + k * 0.63, 0.24, 0.07, 0.24, col)
    }
    blob(x, 5.07, z, 0.17, 0.29, 0.17, '#fff4c1')
    if (s) {
      box(x, 3.53, z + s * 0.57, 0.1, 0.065, 1.27, col)
      card(x, 3.1, z + s * 0.66, 1.08, 0.77, flag, PI / 2)
    }
  }
  for (let s of [-1, 1]) {
    for (let z of [-197, -174, -151, -131, -103, -81, -54, -28, 28, 51, 74]) lamp(-20 + s * 6.8, z, 0)
    for (let z of [199, 222, 245, 268, 291, 309, 331, 355, 380]) lamp(27 + s * 6.8, z, 0)
    for (let x = 46; x < 246; x += 24) lamp(x, 319 + s * 6, 0)
  }
  const willow = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    alphaTest: 0.42,
    map: canvas(256, 512, (c) => {
      for (let i = 0; i < 24; i++) {
        let x = rand() * 256,
          h = 235 + rand() * 277,
          col = pick(['#639b2d', '#95c73d', '#b5e15c', '#779f3a'])
        for (let y = 0; y < h; y += 6)
          oval(c, x + sin(y * 0.018 + i) * 11, y, 3, 9, col, y % 12 === 0 ? 0.3 : -0.3)
      }
    }),
  })
  for (let [x, z] of [
    [-32, -41],
    [-44, -57],
    [-76, -78],
    [-43, 34],
    [-34, 51],
    [-32, 65],
    [-11, 80],
    [26, 87],
    [86, 94],
    [102, 106],
    [189, 137],
    [311, 123],
    [-197, 163],
    [-154, 198],
    [-124, 194],
    [-76, 197],
    [-51, 197],
    [1, 192],
    [51, 182],
    [99, 183],
    [185, 198],
  ]) {
    if (waterAt(x, z) || curated(x, z) || approach(x, z)) continue
    plantTree(x, z, 1, 1.2)
    for (let i = 0; i < 14; i++)
      card(
        x + cos(i * 0.45) * 3.45,
        4.1,
        z + sin(i * 0.45) * 3.45,
        2.17,
        4.8 + rand() * 2,
        willow,
        PI * 0.5 - i * 0.45,
      )
  }
  for (let j = 0; j < 12100; j++) {
    let x = rand() * 1420 - 944,
      z = rand() * 1860 - 1041
    if (
      !inside(bounds, x, z) ||
      curated(x, z) ||
      approach(x, z) ||
      (x > 38 && x < 264 && z > -338 && z < -202) ||
      (x > 282 && x < 395 && z < -118 && z > -199) ||
      (x > 148 && x < 241 && z > 500 && z < 609) ||
      (x < -200 && x > -250 && z > -62 && z < -13) ||
      Math.hypot(x - 149, z + 413) < 54 ||
      courts.some(([a, b, w, d]) => Math.abs(x - a) < w / 2 + 2 && Math.abs(z - b) < d / 2 + 2) ||
      gates.some(([a, b]) => Math.hypot(x - a, z - b) < 26) ||
      (x > 100 && x < 195 && z > -388 && z < -334) ||
      (x > 189 && x < 349 && z > -686 && z < -447) ||
      (x > -73 && x < 37 && z > -590 && z < -542) ||
      (x > -219 && x < -41 && z > -303 && z < -257) ||
      (x < -250 && z > 186 && z < 303 && x > -380) ||
      (x > -380 && x < -211 && z > -325 && z < -268) ||
      onRoad(x, z, 1.35) ||
      waterAt(x, z) ||
      (x > -25 && z > -120 && z < 121) ||
      onBridge(x, z, 4) ||
      (x > -57 && x < 0 && Math.abs(z) < 89) ||
      (x > 25 && x < 268 && z > 178 && z < 323) ||
      (x > 85 && x < 258 && z < -69 && z > -191) ||
      tracks.some(([a, b, w, d]) => Math.hypot(x - a, Math.max(0, Math.abs(z - b) - d + w)) < w + 13) ||
      blocks.some(
        (a) => x > a.min.x - 1.7 && x < a.max.x + 1.7 && z > a.min.z - 1.7 && z < a.max.z + 1.7,
      ) ||
      sites.some(
        ([, a, b, yaw]) =>
          Math.hypot(x - a, z - b) < 7 || Math.hypot(x - a + sin(yaw) * 6, z - b + cos(yaw) * 6) < 5,
      )
    )
      continue
    if (rand() < 0.49) tree(x, z, pick([0, 1, 0, 3, 1, 2]), 0.72 + rand() * 0.66)
    else {
      for (let k = 0; k < 3; k++) card(x, 0.72, z, 3.8, 2.15, leaves[pick([0, 1, 3])], (k * PI) / 3)
      if (rand() < 0.6) flowers(x + 1, 0.52, z, 2, 1.29, Math.floor(rand() * 3))
    }
  }
  // Planted walks and campus courtyards
  for (let [ax, az, bx, bz, count] of [
    [-66, -203, -66, -293, 10],
    [-80, -217, -80, -296, 9],
    [20, 192, 20, 315, 13],
    [35, 210, 35, 312, 11],
    [-32, 222, -32, 312, 9],
    [49, 309, 242, 309, 16],
    [55, 325, 240, 325, 18],
    [123, 190, 222, 190, 9],
    [-122, -110, -66, -110, 7],
    [39, -669, 39, -354, 27],
    [12, -669, 12, -360, 26],
    [83, -337, 83, -284, 6],
    [82, -246, 82, -222, 4],
    [-360, -531, -360, -292, 21],
    [-386, -514, -386, -288, 20],
    [-436, 50, -436, 414, 30],
    [38, 487, 38, 769, 24],
    [-420, 453, 247, 453, 55],
    [-420, 478, 253, 478, 56],
    [-539, -782, 10, -782, 43],
    [40, -708, 400, -708, 28],
    [-200, -279, 10, -279, 17],

    [120, -188, 249, -188, 13],
    [18, 335, 18, 388, 5],
  ]) {
    for (let i = 0; i < count; i++) {
      let t = i / (count - 1),
        x = ax + (bx - ax) * t,
        z = az + (bz - az) * t
      if (
        blocks.some((a) => x > a.min.x - 1 && x < a.max.x + 1 && z > a.min.z - 1 && z < a.max.z + 1) ||
        waterAt(x, z) ||
        curated(x, z) ||
        approach(x, z) ||
        onRoad(x, z, 0.64) ||
        sites.some(([, a, b]) => Math.hypot(x - a, z - b) < 8)
      )
        continue
      if ((x > 143 && x < 179 && z > 289 && z < 345) || (x > 119 && x < 154 && z > 181 && z < 213)) continue
      tree(x, z, i % 3 === 0 ? 2 : i % 2, 0.92)
      for (let k = 0; k < 3; k++) card(x, 0.55, z, 3.75, 1.82, leaves[1], (k * PI) / 3)
      flowers(x, 0.54, z + 1.1, 2.4, 1.29, i % 3)
    }
  }
  for (let signZ of [-26, 26]) {
    let x = -12
    for (let s of [-1, 1]) box(x + 1.24 * s, 1.03, signZ, 0.13, 2.16, 0.13, '#674632')
    box(x, 1.79, signZ, 2.9, 1, 0.13, '#197364')
    card(x, 1.79, signZ + 0.08, 2.6, 0.69, sign('小蠡湖  ←', 512, 142, '#fffee2'))
  }
  // Reeds, stones and floating lotus leaves along the shoreline
  for (let poly of lakes.slice(0, 1))
    for (let j = 0; j < poly.length; j++) {
      let [x, z] = poly[j],
        [X, Z] = poly[(j + 1) % poly.length]
      for (let i = 0; i < Math.hypot(x - X, z - Z); i++) {
        let a = rand(),
          u = x + (X - x) * a,
          v = z + (Z - z) * a
        if (
          onDeck(u, v) ||
          onRoad(u, v, 1.5) ||
          onBridge(u, v, 3) ||
          (u > -57 && u < 0 && v < 85) ||
          (v > 82 && v < 106 && u < 90 && u > 0)
        )
          continue
        blob(
          u,
          0.04,
          v,
          0.52 + rand() * 0.6,
          0.19 + rand() * 0.38,
          0.58,
          pick(['#96a383', '#bdb691', '#838e83']),
        )
        if (rand() < 0.36) flowers(u, 0.55, v, 1.89, 1, 1)
        for (let k = 0; k < 4; k++) {
          let p = u + rand() * 6 - 3,
            q = v + rand() * 6 - 3,
            r = 0.11 + rand() * 0.31
          if (waterAt(p, q) && !onDeck(p, q)) {
            blob(p, 0.054, q, r, 0.025, r, pick(['#5cbd66', '#8cc644', '#4ca063']))
            if (rand() < 0.095) {
              for (let j = 0; j < 6; j++)
                blob(
                  p + 0.106 * sin((j * PI) / 3),
                  0.169,
                  q + 0.106 * cos((j * PI) / 3),
                  0.076,
                  0.098,
                  0.122,
                  j % 2 ? '#ffb3c7' : '#ffe4ec',
                  (j * PI) / 3,
                )
              blob(p, 0.251, q, 0.083, 0.071, 0.083, '#ffd456')
            }
          }
        }
      }
    }
  // Distant ridge line
  for (let i = 0; i < 80; i++) {
    let a = (i * tau) / 80,
      r = 1430 + rand() * 157
    blob(-210 + cos(a) * r, -18, -120 + sin(a) * r, 80 + rand() * 40, 44 + rand() * 56, 79, '#559998')
  }
  const animateEast = buildEast(group, b, solid, tree, flowers, plinth, tile, leaves, petals)
  // Continue the line of trees beyond the playable edge for elevated views.
  for (let i = 0; i < 65; i++) {
    const x = -275 + i * 12
    for (let j = 0; j < 3; j++) {
      const z = -1109 - j * 18 + rand() * 8
      for (let k = 0; k < 2; k++) card(x, 7, z, 28, 23, leaves[(i + j) % 2], (k * PI) / 2)
    }
  }
  grounds(b, solid, plinth, plantTree, flowers, leaves)
  west(group, b, solid, plinth, plantTree, flowers)
  riverwalk(b, solid, plantTree, flowers)
  campusDetails(b, solid, plinth, flowers)
  heritage(b, solid, plinth, flowers, plantTree)
  const sedge = banks(b, solid, flowers, leaves)
  // Leave the central sight lines free, frame paths with flowering trees.
  for (const [x, z, k] of [
    [138, -64, 2],
    [136, -51, 1],
    [181, -64, 2],
    [189, -56, 1],
    [145, 308, 2],
    [175, 308, 2],
    [124, 203, 0],
    [156, 206, 2],
    [144, -115, 2],
    [170, -125, 0],
    [177, -115, 1],
    [132, 247, 2],
    [120, 247, 0],
    [169, 265, 2],
    [202, 247, 0],
    [100, 265, 2],
  ]) {
    if (onRoad(x, z, 1.1)) continue
    plantTree(x, z, k, 1.22)
    shade(x, z, 6.2, 4.3, 0.113)
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2
      flowers(x + cos(a) * 1.54, 0.724, z + sin(a) * 1.54, 2.62, 1.38, i % 3)
    }
  }
  for (const [x, z] of [
    [-9, 68],
    [11, 194],
    [123, 183],
    [179, -62],
    [142, 313],
  ]) {
    const label =
      z > 150 ? '曲水桥  ·  第二教学楼' : z < 0 ? '第一教学楼  ·  公益图书馆' : '曲水桥  ·  公益图书馆'
    box(x, 1.32, z, 0.142, 2.64, 0.14, '#3e5055')
    box(x, 2.58, z, 3.89, 0.836, 0.186, '#245e60')
    box(x, 3.04, z, 3.98, 0.103, 0.27, '#d6ac6e')
    for (const d of [-1, 1])
      card(x, 2.58, z + d * 0.106, 3.49, 0.411, sign(label, 875, 99, '#ffffe8'), d > 0 ? 0 : PI)
    solid(x, z, 0.2, 0.2, 3.1)
  }
  const wind = breeze([...leaves, ...petals, willow, sedge], willow)
  b.finish()
  mesh(group, mergeGeometries(plains), pathmat, 0, 0, 0, false)
  // Local collision buckets avoid testing every tree in a full-campus walk.
  const buckets = new Map()
  const cell = (i, j) => i * 2048 + j
  for (const o of blocks) {
    for (let i = Math.floor((o.min.x - 1) / 25); i <= Math.floor((o.max.x + 1) / 25); i++)
      for (let j = Math.floor((o.min.z - 1) / 25); j <= Math.floor((o.max.z + 1) / 25); j++) {
        const key = cell(i, j)
        if (!buckets.has(key)) buckets.set(key, [])
        buckets.get(key).push(o)
      }
  }
  const batches = group.children.filter((o) => o.userData.static)
  const petalMesh = new T.InstancedMesh(
    new T.SphereGeometry(1, 6, 4),
    new T.MeshBasicMaterial({ color: '#ffc4d9' }),
    145,
  )
  petalMesh.frustumCulled = false
  group.add(petalMesh)
  const falling = Array.from({ length: 145 }, () => [
    rand() * 56 - 28,
    rand() * 12,
    rand() * 56 - 28,
    0.022 + rand() * 0.034,
  ])
  const petal = new T.Object3D()
  let swans = []
  for (let [x, z] of [
    [-59, 25],
    [-61, 23],
    [-155, 143],
    [-158, 146],
    [-31, 137],
    [-36, 139],
    [49, 116],
    [46, 119],
  ]) {
    let bird = new T.Group()
    group.add(bird)
    swans.push([bird, x, z])
    let body = new T.SphereGeometry(1, 16, 10)
    mesh(bird, body, '#fffcf2', 0, 0.26, 0).scale.set(0.31, 0.26, 0.61)
    mesh(
      bird,
      new T.TubeGeometry(
        new T.CatmullRomCurve3([
          new V(0, 0.25, 0.31),
          new V(0, 0.58, 0.5),
          new V(0, 0.93, 0.41),
          new V(0, 1, 0.6),
        ]),
        13,
        0.086,
        8,
      ),
      '#fffdf2',
      0,
      0,
      0,
    )
    mesh(bird, body, '#fffdf6', 0, 1, 0.59).scale.set(0.14, 0.13, 0.18)
    mesh(bird, body, '#ed8225', 0, 0.96, 0.76).scale.set(0.079, 0.054, 0.13)
  }
  return {
    blocks,
    around: (x, z) => buckets.get(cell(Math.floor(x / 25), Math.floor(z / 25))) || [],
    mirror,
    tick(t, p, quality, dusk) {
      animateEast(t, p, quality)
      wind(t, dusk)
      for (let o of batches) {
        let bound = o.boundingSphere
        const distance = bound.center.distanceTo(p) - bound.radius
        const east = bound.center.x > -10 && Math.abs(bound.center.z) < 112
        const onAxis = Math.abs(bound.center.x - 25) < 60 && Math.abs(bound.center.z) < 112
        const range = east || onAxis ? 550 : [184, 292, 405][quality]
        // Cull distant cylinders and shrubs before landmark silhouettes.
        const detail = o.userData.detail && bound.radius < 110
        o.visible =
          (p.y > 80 && distance < Math.min(970, p.y + 632) && (!detail || distance < 310)) ||
          distance < (detail ? Math.min(range, [105, 166, 260][quality]) : range)
      }
      petalMesh.count = quality ? 145 : 50
      for (let i = 0; i < petalMesh.count; i++) {
        let [a, b, c, r] = falling[i]
        let x = p.x + ((((a + t * 0.83 + 28 - p.x) % 56) + 56) % 56) - 28 + 0.55 * sin(t + b)
        let z = p.z + ((((c + t * 0.31 + 28 - p.z) % 56) + 56) % 56) - 28 + 0.37 * sin(t + a)
        petal.position.set(x, 12 - ((b + t * 0.72) % 12), z)
        petal.scale.set(r, r * 0.49, r * 0.16)
        petal.rotation.set(a + t * 2.3, b + t, c + t * 0.65)
        petal.updateMatrix()
        petalMesh.setMatrixAt(i, petal.matrix)
      }
      petalMesh.instanceMatrix.needsUpdate = true
      for (let [o, x, z] of swans) {
        o.position.set(x + 2 * sin(t * 0.23 + x), 0.04 + sin(t * 2 + x) * 0.03, z + 2 * cos(t * 0.23 + x))
        o.rotation.y = PI / 2 + t * 0.23 + x
      }
      let u = mirror.material.uniforms
      u.t.value = t
      u.dusk.value = dusk
      swans.forEach(([o], i) => u.wakes.value[i].set(o.position.x, o.position.z))
      u.reflect.value =
        ((p.x < 145 || p.z > 80) && p.z > -139 && p.z < 256) ||
        (p.y < 20 &&
          (Math.abs(p.x + 30) < 102 || p.x < -556 || (p.z > 439 && p.x < 100) || Math.abs(p.z + 798) < 60))
          ? quality
          : 0
    },
  }
}
