import './style.css'
import { aerial } from './aerial.js'
import * as T from 'three'
import { V, PI, cos, sin, clamp, sky, rand } from './art.js'
import { findSite, bridgeX, bounds, inside, sites, sandboxID, floor, wet } from './layout.js'
import { campus } from './world.js'
import { frog } from './frog.js'
import { createIsland } from './island.js'
import { effects, sound } from './effects.js'
import { cartography } from './map.js'

const $ = (s) => document.querySelector(s)
const paths = {
  switch: 'M3 8l9-5 9 5v9l-9 5-9-5z M3 8l9 5 9-5M12 13v9M7.5 5.5l9 5',
  reset: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  photo: 'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  cog: 'M4 6h9m4 0h3M4 12h3m4 0h9M4 18h10m4 0h2 M17 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  jump: 'M4 12l8-8 8 8M12 4v15M5 21h14',
}
const icon = (k) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[k] +
  '"/></svg>'
for (const k in paths) $('#' + k).innerHTML = icon(k)
let settings = {
  quality: innerWidth < 800 ? 0 : 1,
  sound: true,
  dusk: 0,
  shake: true,
  sensitivity: 100,
  touch: matchMedia('(pointer: coarse)').matches,
}
try {
  Object.assign(settings, JSON.parse(localStorage.jnuSpring || '{}'))
} catch {}
const save = () => {
  try {
    localStorage.jnuSpring = JSON.stringify(settings)
  } catch {}
}
let scene = new T.Scene(),
  camera = new T.PerspectiveCamera(54, 1, 0.264, 820),
  renderer
try {
  renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
} catch (e) {
  $('#loading p').textContent = '请使用支持 WebGL 2 的浏览器并开启硬件加速'
  throw e
}
const screen = renderer.domElement
$('#game').append(screen)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
scene.background = new T.Color('#9ad9ff')
scene.fog = new T.FogExp2(0xb1e3f9, 0.0046)
const sun = new T.DirectionalLight(0xfff0cf, 2.25),
  ambient = new T.HemisphereLight(0xfff9ff, 0xffdfeb, 1.97)
scene.add(sun, sun.target, ambient)
sun.castShadow = true
sun.shadow.normalBias = 0.038
sun.shadow.bias = -0.00025
Object.assign(sun.shadow.camera, { left: -68, right: 68, top: 68, bottom: -68, near: 0.5, far: 290 })
sun.shadow.camera.updateProjectionMatrix()
const school = new T.Group(),
  isle = new T.Group()
scene.add(school, isle)
const drawSky = sky(scene),
  world = campus(school),
  island = createIsland(isle),
  hero = frog(scene),
  fx = effects(scene)
if (
  !renderer.extensions.has('EXT_color_buffer_float') &&
  !renderer.extensions.has('EXT_color_buffer_half_float')
) {
  world.mirror.getRenderTarget().texture.type = T.UnsignedByteType
}
const map = cartography(travel),
  p = hero.root.position,
  v = new V(),
  keys = new Set(),
  stick = new T.Vector2()
const ray = new T.Ray(),
  point = new V(),
  up = new V(0, 1, 0)
let inIsland = false,
  obstacles = world.blocks,
  yaw = 0,
  pitch = -0.06,
  dist = 7,
  vy = 0,
  grounded = true,
  cool = 0,
  shake = 0,
  time = 0,
  aimTime = 0,
  menu = '',
  photo = false,
  site = 0,
  lastSite = 0,
  nearest = 0,
  lastWater = -1,
  joyID = null,
  drag = null,
  toastTimer,
  charge = 1,
  exhaust = false,
  shooting = false
const snd = (name) => sound(name, settings.sound)
function toast(s) {
  $('#toast').textContent = s
  $('#toast').classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2000)
}
const views = [
  ['自由取景'],
  ['东门题名石', [477, 3.18, 0], [436, 3.65, 0], 33],
  ['鼎前望塔', [261, 2.05, 0], [239, 4.45, 0], 28],
  ['小蠡湖西岸', [-164, 4.9, 154], [2, 27, 37], 31],
  ['中轴鸟瞰', [350, 330, 292], [233, 1, 0], 38],
  ['馆前花径', [136, 2.73, 0], [68, 20.88, 0], 48],
]
views.push(
  ['曲水桥侧影', [-103, 4.25, 163], [0, 10, 124], 36],
  ['桥上望塔', [bridgeX(133), 9.7, 133], [19, 29, 4], 49],
  ['一教南庭', [146, 3.55, -34], [162, 11, -94], 44],
  ['二教正门', [179, 3.1, 341], [158, 10.8, 285], 48],
  ['教学区鸟瞰', [-200, 292, 152], [80, 0, 68], 49],
)
views.push(
  ['钱伟长楼西门', [48, 4.01, -268], [110, 9, -267], 43],
  ['钱伟长楼内庭', [178, 3.46, -253], [124, 7.54, -270], 44],
  ['黄山路上空', [21, 176, -138], [170, 1, -314], 46],
  ['体育中心全景', [35, 257, -253], [202, 0, -514], 44],
  ['北区公寓', [-435, 245, -544], [-373, 1, -841], 47],
  ['南区水岸', [154, 228, 710], [-150, 0, 529], 48],
  ['湖西学区', [-62, 223, 55], [-371, 0, 232], 47],
)
views.push(
  ['计算机学院与院名石', [-219, 4.48, -276], [-204, 8.42, -226], 43],
  ['计算机学院院名石', [-204, 2.17, -270], [-206, 1.81, -255], 31],
  ['无锡医学院东门', [-446, 3.2, 99], [-486, 10.71, 65], 40],
  ['医学大楼鸟瞰', [-345, 117, 169], [-526, 0, 52], 39],
  ['七曲桥', [-7, 24, -49], [-54, 0.5, -90], 41],
  ['正心桥', [203, 7, 179], [267, 3, 151], 37],
  ['即心桥', [-338, 14, -58], [-379, 2, -76], 45],
  ['湖心岛', [-115, 57, -42], [-224, 0, -67], 41],
  ['湿地折桥', [-470, 12, -67], [-507, 1, -101], 39],
  ['北岸学院群', [-88, 154, -11], [-216, 0, -201], 48],
)
views.push(
  ['北门牌坊', [15, 4.18, -1042], [26, 7.9, -1005], 32],
  ['南门石柱', [31.8, 3.16, 841], [26, 6.34, 793], 36],
  ['爱晓亭', [-214, 2.6, -66], [-233, 4.6, -66], 36],
  ['计算机学院南翼', [-212, 3.1, -120], [-205, 9.16, -158], 41],
  ['钱伟长楼南门', [125, 2.84, -191], [133, 6.92, -234], 34],
  ['东区体育场馆', [523, 154, -331], [368, 0, -469], 44],
  ['游泳池', [415, 5.6, -437], [401, 1, -472], 49],
  ['体育训练馆', [396, 3.52, -302], [375, 8, -354], 35],
  ['文法楼与商学院', [449, 115, 401], [329, 0, 296], 45],
  ['北区教学组团', [-57, 165, -280], [-226, 0, -424], 48],
  ['体育中心西看台', [296, 4, -506], [199, 7, -550], 33],
  ['食品学院东侧', [-241, 3, 293], [-287, 10, 279], 42],
)
const portrait = views.length
views.push(['奶蛙合影'])
const survey = views.length,
  drone = aerial()
views.push(['自由航拍'])
let viewIndex = 0,
  beforePose = 0
function chooseView(index) {
  clearInputs()
  if (viewIndex === portrait) hero.root.rotation.y = beforePose
  if (index === portrait) {
    beforePose = hero.root.rotation.y
    hero.root.rotation.y = yaw + PI
    v.set(0, 0, 0)
  }
  viewIndex = index
  drone.set(index === survey, p, yaw)
  hero.root.visible = hero.shadow.visible = index === 0 || index === portrait
  $('#pose').hidden = !!index && index !== portrait
  $('#views').value = String(index)
  resize()
}
views.forEach(([name], i) => $('#views').add(new Option(name, i)))
$('#views').onchange = (e) => chooseView(Number(e.target.value))
function resize() {
  camera.aspect = innerWidth / innerHeight
  camera.fov = camera.aspect < 0.85 ? 68 : 54
  if (viewIndex === survey) camera.fov = camera.aspect < 0.85 ? 68 : 51
  else if (viewIndex === portrait)
    camera.fov = camera.aspect < 0.75 ? Math.max(59, (Math.atan(0.26 / camera.aspect) * 360) / PI) : 47
  else if (viewIndex)
    camera.fov = Math.min(91, views[viewIndex][3] * Math.max(1, Math.sqrt(1.42 / camera.aspect)))
  if (viewIndex === 4 && camera.aspect < 1.42)
    camera.fov = Math.min(88, (Math.atan(0.57 / camera.aspect) * 360) / PI)
  // Give the depth buffer enough precision for raised track lines and the
  // waterline in the high-altitude cameras.
  const aerial =
    viewIndex === survey || (viewIndex && viewIndex !== portrait && views[viewIndex][1][1] > 80)
  camera.near = aerial ? 24 : 0.264
  camera.far = aerial ? 1200 : 820
  const reach = aerial ? 318 : 68
  Object.assign(sun.shadow.camera, {
    left: -reach,
    right: reach,
    top: reach,
    bottom: -reach,
    far: aerial ? 1210 : 290,
  })
  sun.shadow.normalBias = aerial ? 0.16 : 0.038
  sun.shadow.camera.updateProjectionMatrix()
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(
    Math.min(
      devicePixelRatio,
      [0.83, 1.25, 2][settings.quality],
      Math.sqrt([1100000, 2100000, 4200000][settings.quality] / (innerWidth * innerHeight)),
    ),
  )
  renderer.setSize(innerWidth, innerHeight, false)
}
function quality(i) {
  settings.quality = i
  resize()
  sun.castShadow = i > 0
  scene.fog.density = [0.00222, 0.00144, 0.00123][i]
  sun.shadow.mapSize.setScalar(i === 2 ? 3072 : 1536)
  if (sun.shadow.map) {
    sun.shadow.map.dispose()
    sun.shadow.map = null
  }
  $('.choices')
    .querySelectorAll('button')
    .forEach((o, j) => o.classList.toggle('selected', i === j))
  $('#detail').textContent = [
    '降低分辨率，保留接触阴影与水面波纹',
    '柔和动态阴影，开启湖面实时倒影',
    '高分辨率渲染，精细阴影与实时倒影',
  ][i]
  save()
}
window.addEventListener('resize', resize)
$('.choices')
  .querySelectorAll('button')
  .forEach((o, i) => (o.onclick = () => quality(i)))
quality(settings.quality)
const sunOffset = new V()
function sunlight(dusk) {
  settings.dusk = dusk
  $('#sunlight').value = String(dusk)
  sunOffset.set(...(dusk ? [-124, 48, -46] : [63, 96, 50]))
  sun.color.set(dusk ? 0xffb269 : 0xfff2d5)
  sun.intensity = dusk ? 2.72 : 2.52
  ambient.color.set(dusk ? 0xbccaff : 0xe1f2ff)
  ambient.groundColor.set(dusk ? 0xffb391 : 0xffe5cd)
  ambient.intensity = dusk ? 1.49 : 1.82
  scene.fog.color.set(dusk ? 0xe7a49b : 0xb1e3f9)
  save()
}
$('#sunlight').onchange = (e) => sunlight(+e.target.value)
sunlight(settings.dusk)
for (let k of ['sensitivity', 'shake', 'sound', 'touch']) {
  const o = $('#' + k),
    slider = k === 'sensitivity'
  if (slider) o.value = settings[k]
  else o.checked = settings[k]
  o.oninput = () => {
    settings[k] = slider ? +o.value : o.checked
    save()
    document.body.classList.toggle('touch', settings.touch)
  }
}
document.body.classList.toggle('touch', settings.touch)
for (let [a, b] of [
  ['移动 / 奔跑', 'WASD / Shift'],
  ['跳跃 / 挥手', '空格 / G'],
  ['旋转 / 缩放', '拖动 / 滚轮'],
  ['瞄准发射', '单击 / F'],
  ['地图 / 海岛', 'M / B'],
  ['拍照 / 重置', 'P / R'],
  ['说明 / 返回', 'H / Esc'],
])
  $('#keys').insertAdjacentHTML('beforeend', '<div>' + a + '<kbd>' + b + '</kbd></div>')
function clearInputs() {
  keys.clear()
  stick.set(0, 0)
  $('#joystick i').style.transform = ''
  joyID = null
  drag = null
  shooting = false
}
function panel(k = '') {
  if (k === menu) k = ''
  menu = k
  clearInputs()
  $('#overlay').hidden = !k
  for (let name of ['options', 'map', 'guide']) $('#' + name).hidden = name !== k
  $('h1').textContent = { options: '游戏设置', map: '校园地图 · 点击传送', guide: '操作说明' }[k] || ''
  if (k === 'map') map.large(p, yaw, inIsland)
}
function togglePhoto() {
  photo = !photo
  $('#views').hidden = inIsland
  chooseView(0)
  $('#toast').classList.remove('show')
  $('#hud').hidden = photo
  $('#cameraBar').classList.toggle('active', photo)
  clearInputs()
}
$('#photo').onclick = $('#back').onclick = togglePhoto
$('#save').onclick = () => {
  renderer.render(scene, camera)
  screen.toBlob((b) => {
    if (!b) return
    let a = document.createElement('a')
    a.href = URL.createObjectURL(b)
    a.download = '江南大学-' + (viewIndex ? views[viewIndex][0] : sites[nearest][0]) + '.png'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2500)
  })
}
$('#help').onclick = () => panel('guide')
$('#cog').onclick = () => panel('options')
$('#radar').onclick = () => panel('map')
$('#close').onclick = () => panel()
$('#overlay').onclick = (e) => {
  if (e.target === $('#overlay')) panel()
}
function travel(id, initial = false) {
  panel()
  if (!inIsland) lastSite = site
  site = id
  nearest = id
  inIsland = id === sandboxID
  hero.reset(inIsland)
  school.visible = !inIsland
  isle.visible = inIsland
  const [name, x, z, dir] = sites[id]
  yaw = dir
  const angles = {
    0: -0.009,
    1: -0.219,
    2: -0.065,
    3: -0.132,
    4: -0.105,
    5: -0.21,
    6: -0.173,
    16: -0.109,
    17: -0.25,
    18: -0.122,
    7: -0.049,
    19: -0.144,
    20: -0.114,
    21: -0.211,
    22: -0.177,
    11: -0.162,
    9: 0.05,
    10: 0.026,
    74: -0.206,
    67: -0.16,
    29: -0.123,
    38: 0.07,
    39: -0.18,
    12: -0.07,
    13: -0.21,
    14: -0.07,
    15: -0.27,
    [sandboxID]: -0.056,
  }
  if (name.includes('桥') && id !== 3) angles[id] = 0.19
  if (name === '无锡医学院') angles[id] = -0.143
  if (name === '人工智能与计算机学院') angles[id] = -0.091
  pitch = angles[id] ?? (id >= 36 ? -0.168 : id >= 19 ? -0.144 : -0.09)
  dist = id === 0 ? 10.35 : id === 19 ? 11.5 : id === 4 ? 8.7 : 8.35
  hero.root.rotation.y = yaw + (id === 0 ? PI : 0)
  p.set(x, inIsland ? 0.09 : floor(x, z), z)
  v.set(0, 0, 0)
  grounded = true
  vy = cool = shake = aimTime = 0
  fx.clear()
  charge = 1
  exhaust = false
  obstacles = inIsland ? island.obstacles() : world.blocks
  $('#switch').innerHTML = icon('switch') + (inIsland ? '返回校园' : '积木海岛')
  $('#region').textContent = inIsland ? '虚构 · 破坏沙盒' : '无锡 · 蠡湖校区'
  $('#weapon').textContent = inIsland ? '积木火箭' : '烟花火箭'
  $('#near').textContent = name
  if (!initial) {
    snd('move')
    toast(inIsland ? '积木海岛　·　发射拆塔，R 恢复' : name)
  }
}
function reset() {
  if (inIsland) island.reset()
  travel(site)
  toast(inIsland ? '积木与场景已恢复' : '已返回传送点')
}
function swap() {
  travel(inIsland ? lastSite : sandboxID)
}
$('#switch').onclick = swap
$('#reset').onclick = $('#restore').onclick = reset
const destination = new URLSearchParams(location.search).get('place')
const initialSite = findSite(destination)
travel(initialSite, true)
function wave() {
  if (menu || !grounded || (viewIndex && viewIndex !== portrait)) return
  hero.root.rotation.y = yaw + PI
  hero.wave()
}
$('#avatar').onclick = wave
$('#pose').onclick = wave
function jump() {
  if (!menu && grounded) {
    vy = 8.45
    grounded = false
    snd('jump')
  }
}
const ground = (x, z) => (inIsland ? 0.09 : floor(x, z))
function collision(start, dir, len, terrain = true) {
  ray.set(start, dir)
  let best = len,
    found = false
  for (let a of obstacles) {
    if (ray.intersectBox(a, point)) {
      let t = point.distanceTo(start)
      if (t < best) {
        best = t
        found = true
      }
    }
  }
  if (terrain)
    for (let d = 0.05; d <= best; d += 0.23) {
      ray.at(d, point)
      if (point.y <= ground(point.x, point.z)) {
        best = d
        found = true
        break
      }
    }
  return found ? ray.at(best, new V()) : null
}
function fire() {
  if (cool > 0 || menu || photo) return
  cool = 0.67
  aimTime = 0.45
  hero.root.rotation.y = yaw
  hero.fire()
  snd('fire')
  follow(0)
  const forward = camera.getWorldDirection(new V()),
    start = camera.position
  const end = collision(start, forward, 105) || start.clone().addScaledVector(forward, 100)
  let muzzle = p
    .clone()
    .add(new V(-cos(yaw) * 0.936 + 0.8 * sin(yaw), 1.04, sin(yaw) * 0.936 + 0.8 * cos(yaw)))
  const hip = p.clone().add(new V(0, 1.04, 0))
  const path = muzzle.clone().sub(hip)
  if (collision(hip, path.clone().normalize(), path.length(), false)) muzzle = hip
  const dir = end.clone().sub(muzzle)
  dir.y += 0.00077 * dir.lengthSq()
  fx.launch(muzzle, dir.normalize())
  shake = 0.054
}
$('#jump').onpointerdown = jump
$('#fire').onpointerdown = (e) => {
  e.currentTarget.setPointerCapture(e.pointerId)
  shooting = true
  fire()
}
$('#fire').onlostpointercapture = () => (shooting = false)
window.addEventListener('keydown', (e) => {
  if (e.target.id === 'lookup' && e.code !== 'Escape') return
  if (e.code === 'Space') e.preventDefault()
  if (!menu && (!viewIndex || viewIndex === survey)) keys.add(e.code)
  if (e.repeat) return
  if (e.code === 'Escape') {
    if (photo) togglePhoto()
    else panel(menu ? '' : 'options')
    return
  }
  if (e.code === 'KeyP' && !menu) togglePhoto()
  if (e.code === 'KeyG') wave()
  if (photo) return
  if (e.code === 'KeyH') panel('guide')
  if (e.code === 'KeyM') panel('map')
  if (menu) return
  if (e.code === 'KeyB') swap()
  if (e.code === 'KeyR') reset()
  if (e.code === 'Space') jump()
  if (e.code === 'KeyF') fire()
})
window.addEventListener('keyup', (e) => keys.delete(e.code))
window.addEventListener('blur', clearInputs)
screen.oncontextmenu = (e) => e.preventDefault()
screen.onpointerdown = (e) => {
  if (menu || drag || (viewIndex && viewIndex !== portrait && viewIndex !== survey)) return
  screen.setPointerCapture(e.pointerId)
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, len: 0 }
}
screen.onpointermove = (e) => {
  if (!drag || e.pointerId !== drag.id) return
  let dx = e.clientX - drag.x,
    dy = e.clientY - drag.y
  drag.len += Math.abs(dx) + Math.abs(dy)
  drag.x = e.clientX
  drag.y = e.clientY
  if (viewIndex === survey) return drone.drag(dx, dy, e.buttons, camera.fov)
  yaw -= dx * 0.000045 * settings.sensitivity
  if (viewIndex === portrait) return
  pitch = clamp(pitch + dy * 0.000038 * settings.sensitivity, -0.94, 1.07)
}
screen.onpointerup = (e) => {
  if (drag && e.pointerId === drag.id) {
    if (drag.len < 5 && e.button === 0 && e.pointerType === 'mouse') fire()
    drag = null
  }
}
screen.onpointercancel = () => (drag = null)
screen.onwheel = (e) =>
  viewIndex === survey
    ? drone.scroll(e.deltaY)
    : !viewIndex && (dist = clamp(dist + e.deltaY * 0.005, 4.4, 13))
const joy = $('#joystick')
function joystick(e) {
  if (joyID !== e.pointerId) return
  let r = joy.getBoundingClientRect()
  stick
    .set((e.clientX - r.left - r.width / 2) / 42, (e.clientY - r.top - r.height / 2) / 42)
    .clampLength(0, 1)
  $('#joystick i').style.transform = 'translate(' + stick.x * 35 + 'px,' + stick.y * 35 + 'px)'
}
joy.onpointerdown = (e) => {
  joyID = e.pointerId
  joy.setPointerCapture(joyID)
  joystick(e)
}
joy.onpointermove = joystick
joy.onlostpointercapture = () => {
  stick.set(0, 0)
  joyID = null
  $('#joystick i').style.transform = ''
}
function walk(axis, delta) {
  if (Math.abs(delta) < 0.00001) return
  let x = axis === 'x' ? p.x + delta : p.x,
    z = axis === 'z' ? p.z + delta : p.z
  if (!inIsland && Math.abs(z) < 19.4 && p.y < 1.5 && floor(x, z) - p.y > 0.24 && x > 57 && x < 78) return
  if (inIsland ? Math.hypot(x, z) > 35 : !inside(bounds, x, z)) return
  if (!inIsland && wet(x, z)) {
    if (time - lastWater > 4) {
      toast('沿岸行走，或从桥上过湖')
      lastWater = time
    }
    return
  }
  for (let a of inIsland ? obstacles : world.around(x, z)) {
    if (a.min.y > p.y + 2.45) continue
    if (a.max.y < p.y - 0.01 && a.max.y < 1.76) continue
    const xx = clamp(x, a.min.x, a.max.x),
      zz = clamp(z, a.min.z, a.max.z)
    if (
      (x - xx) ** 2 + (z - zz) ** 2 < 0.39 ** 2 &&
      (x - xx) ** 2 + (z - zz) ** 2 < (p.x - xx) ** 2 + (p.z - zz) ** 2
    )
      return
  }
  p[axis] += delta
}
function move(dt) {
  let x = +keys.has('KeyD') - keys.has('KeyA') + stick.x,
    z = +keys.has('KeyW') - keys.has('KeyS') - stick.y
  let accel = new V(sin(yaw) * z - cos(yaw) * x, 0, cos(yaw) * z + sin(yaw) * x).clampLength(0, 1)
  let run =
    (keys.has('ShiftLeft') || keys.has('ShiftRight') || stick.length() > 0.93) &&
    accel.lengthSq() > 0.1 &&
    !exhaust
  charge = clamp(charge + (run ? -0.039 : 0.19) * dt, 0, 1)
  if (charge === 0) exhaust = true
  if (charge > 0.29) exhaust = false
  v.lerp(accel.multiplyScalar(run ? 12 : 5.3), 1 - Math.exp(-14 * dt))
  let target = aimTime > 0 ? yaw : v.length() > 0.25 ? Math.atan2(v.x, v.z) : hero.root.rotation.y
  let angle = target - hero.root.rotation.y
  hero.root.rotation.y += Math.atan2(sin(angle), cos(angle)) * (1 - Math.exp(-17 * dt))
  let sub = Math.ceil(dt / 0.016)
  for (let j = 0; j < sub; j++) {
    walk('x', (v.x * dt) / sub)
    walk('z', (v.z * dt) / sub)
    let h = ground(p.x, p.z)
    for (let a of inIsland ? obstacles : world.around(p.x, p.z))
      if (
        a.max.y < 1.76 &&
        p.y >= a.max.y - 0.02 &&
        p.x >= a.min.x - 0.26 &&
        p.x <= a.max.x + 0.26 &&
        p.z >= a.min.z - 0.26 &&
        p.z <= a.max.z + 0.26
      )
        h = Math.max(h, a.max.y)
    vy -= (21 * dt) / sub
    p.y += (vy * dt) / sub
    if (grounded && p.y - h > 0.24) grounded = false
    if (p.y <= h || grounded) {
      p.y = h
      vy = 0
      grounded = true
    }
  }
  hero.update(
    time,
    dt,
    Math.min(v.length() / 9, 1),
    !grounded,
    ground(p.x, p.z),
    aimTime > 0 ? pitch : 0,
    inIsland,
  )
  $('.bar span').style.width = charge * 100 + '%'
  $('#status').textContent = run ? '奔跑中' : inIsland ? '破坏沙盒' : '自由探索'
}
function follow(dt) {
  let direction = new V(sin(yaw) * cos(pitch), -sin(pitch), cos(yaw) * cos(pitch))
  let focus = p.clone().addScaledVector(up, Math.min(3.71, dist * 0.378))
  let back = direction.clone().negate()
  let contact = collision(focus, back, dist, false)
  const actual = contact ? Math.max(0.4, contact.distanceTo(focus) - 0.26) : dist
  focus.y -= Math.max(0, focus.y - p.y - 1.32) * (1 - actual / dist)
  camera.position.copy(focus).addScaledVector(back, actual)
  camera.position.y = Math.max(camera.position.y, ground(camera.position.x, camera.position.z) + 0.34)
  if (settings.shake)
    camera.position.add(new V(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(shake))
  if (
    ((site >= 36 && !sites[site][0].includes('桥')) || site === 19 || site === 20) &&
    !inIsland &&
    Math.hypot(p.x - sites[site][1], p.z - sites[site][2]) < 9
  ) {
    const fade = 1 - Math.hypot(p.x - sites[site][1], p.z - sites[site][2]) / 9
    const side = new V(direction.z, 0, -direction.x).normalize()
    const amount = 2.89 * fade
    if (!collision(camera.position, side, amount + 0.22, false)) {
      camera.position.addScaledVector(side, amount)
      focus.addScaledVector(side, amount * 0.54)
    }
  }
  camera.lookAt(focus)
  shake *= Math.exp(-10 * dt)
  sun.target.position.set(Math.round(p.x), 0, Math.round(p.z))
  sun.position.copy(sun.target.position).add(sunOffset)
  drawSky(camera, time, settings.dusk)
}
function detonate(at) {
  if (inIsland) {
    island.explode(at)
    obstacles = island.obstacles()
  }
  snd('burst')
  shake = 0.52
}
let previous = performance.now(),
  frames = 0
// Follow the real movement constraints without advancing the render loop.
// This is compiled out of the public build along with campusQA.
if (import.meta.env.DEV)
  window.walkTrace = (points) => {
    const start = p.clone()
    try {
      for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
          [X, Z] = points[i],
          n = Math.ceil(Math.hypot(X - x, Z - z) / 0.12)
        if (i === 1) p.set(x, floor(x, z), z)
        for (let j = 1; j <= n; j++) {
          walk('x', (X - x) / n)
          walk('z', (Z - z) / n)
          p.y = floor(p.x, p.z)
          if (Math.hypot(p.x - x - ((X - x) * j) / n, p.z - z - ((Z - z) * j) / n) > 0.05) return [p.x, p.z]
        }
      }
      return null
    } finally {
      p.copy(start)
    }
  }
// Local QA can inspect motion and physics without shipping any remote telemetry.
if (import.meta.env.DEV)
  window.campusQA = () => ({
    x: p.x,
    y: p.y,
    z: p.z,
    grounded,
    charge,
    yaw,
    menu,
    site,
    equipped: hero.gun.visible,
    visible: hero.root.visible,
    viewIndex,
    broken: island.blocks.filter((a) => a.broken).length,
    blocked: obstacles.filter(
      (a) =>
        a.min.y < p.y + 2.4 &&
        a.max.y > p.y + 0.09 &&
        p.x >= a.min.x - 0.39 &&
        p.x <= a.max.x + 0.39 &&
        p.z >= a.min.z - 0.39 &&
        p.z <= a.max.z + 0.39,
    ).length,
    render: { ...renderer.info.render },
  })
function frame(now) {
  let dt = clamp((now - previous) / 1000, 0.0001, 0.08)
  previous = now
  if (!menu) {
    time += dt
    cool = Math.max(0, cool - dt)
    aimTime = Math.max(0, aimTime - dt)
    if (!viewIndex || viewIndex === portrait) move(dt)
    if (shooting || keys.has('KeyF')) fire()
    fx.update(dt, collision, detonate)
    if (inIsland) island.update(dt)
    if (viewIndex === portrait) {
      const center = p.clone().addScaledVector(up, 1.18)
      const toward = new V(-sin(yaw), 0.063, -cos(yaw)).normalize()
      // In landscape keep the inscription free by placing the player on the right.
      const side = new V(cos(yaw), 0, -sin(yaw))
      const shift = Math.min(2.4, Math.max(0, camera.aspect - 0.84) * 2.98)
      const wall = collision(center, side, shift + 0.27, false)
      let distance = wall ? Math.max(0, wall.distanceTo(center) - 0.27) : shift
      let offset = 4.86
      center.addScaledVector(side, distance)
      if (collision(center, toward, offset + 0.21, false)) {
        distance = 0
        center.copy(p).addScaledVector(up, 1.18)
        const hit = collision(center, toward, offset + 0.21, false)
        if (hit) offset = Math.max(0.55, hit.distanceTo(center) - 0.21)
      }
      camera.position.copy(center).addScaledVector(toward, offset)
      camera.lookAt(center.addScaledVector(side, -distance * 0.255))
      sun.target.position.copy(p)
      sun.position.copy(p).add(sunOffset)
      drawSky(camera, time, settings.dusk)
    } else if (viewIndex === survey) {
      const focus = drone.frame(dt, keys, camera)
      sun.target.position.copy(focus)
      sun.position.copy(focus).addScaledVector(sunOffset, 4.8)
      drawSky(camera, time, settings.dusk)
    } else if (viewIndex) {
      let [, location, look] = views[viewIndex]
      camera.position.set(...location)
      camera.lookAt(...look)
      if (location[1] > 80) {
        sun.target.position.set(...look)
        sun.position.copy(sun.target.position).addScaledVector(sunOffset, 4.8)
      } else {
        sun.target.position.set((location[0] + look[0]) * 0.5, 0, (location[2] + look[2]) * 0.5)
        sun.position.copy(sun.target.position).add(sunOffset)
      }
      drawSky(camera, time, settings.dusk)
    } else follow(dt)
    if (!inIsland) world.tick(time, viewIndex ? camera.position : p, settings.quality, settings.dusk)
    if (!viewIndex && frames % 4 === 0) {
      if (!inIsland) {
        let best = Infinity
        sites.slice(0, -1).forEach(([, x, z], i) => {
          let d = Math.hypot(p.x - x, p.z - z)
          if (d < best) {
            best = d
            nearest = i
          }
        })
        $('#near').textContent = sites[nearest][0]
      }
      map.small(p, yaw, inIsland)
      $('#hud').classList.toggle('aiming', inIsland || aimTime > 0 || !!drag)
      $('#fire').classList.toggle('cool', cool > 0)
    }
    renderer.render(scene, camera)
    frames++
    if (frames === 2) $('#loading').remove()
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
