import { crossings, spanAt } from '../src/crossings.js'
import assert from 'node:assert/strict'
import {
  findSite,
  bridgeX,
  arch,
  halls,
  decks,
  axis,
  footprints,
  bounds,
  inside,
  buildings,
  sites,
  floor,
  wet,
  onDeck,
  waterAt,
  roads,
  eastRoads,
  sandboxID,
} from '../src/layout.js'

for (const [name, x, z] of sites.slice(0, sandboxID)) {
  assert(inside(bounds, x, z), name + ' 落点越界')
  assert(!wet(x, z), name + ' 落点在水中')
  for (const [a, b, w, d] of [...buildings, ...footprints]) {
    assert(Math.abs(a - x) > w / 2 + 0.4 || Math.abs(b - z) > d / 2 + 0.4, name + ' 落点在楼内')
  }
}
for (let z = 87; z < 174; z += 0.1) {
  for (const d of [-5.4, 0, 5.4]) {
    assert(!wet(bridgeX(z) + d, z), '桥面与道路不连通')
    assert(Math.abs(floor(bridgeX(z) + d, z) - floor(bridgeX(z + 0.1) + d, z + 0.1)) < 0.05)
  }
}
assert.equal(arch(130.5), 6.7)
assert.equal(sandboxID, 146)
assert.equal(crossings.length, 25)
for (const { name, parts, h, points } of crossings) {
  assert.equal(sites[findSite(name)][0], name)
  let overWater = false
  for (const { x, z, d, dx, dz, start } of parts) {
    assert(d > 0 && Number.isFinite(d))
    const n = Math.ceil(d / 0.2)
    for (let i = 0; i <= n; i++) {
      const u = (d * i) / n,
        a = x + dx * u,
        b = z + dz * u
      assert(!wet(a, b) && inside(bounds, a, b), name + ' 无法通行')
      assert(Math.abs(floor(a, b) - h(start + u)) < 0.001, name + ' 桥面与落脚高度不一致')
      if (waterAt(a, b)) overWater = true
    }
  }
  assert(overWater, name + ' 未跨水')
  for (const [a, b] of [points[0], points.at(-1)])
    assert(Math.abs(floor(a, b) - 0.09) < 0.01, name + ' 桥头高度异常')
}
for (const [, ...points] of [...roads, ...eastRoads]) {
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1],
      [X, Z] = points[i],
      n = Math.ceil(Math.hypot(X - x, Z - z))
    for (let j = 0; j <= n; j++) {
      const a = x + ((X - x) * j) / n,
        b = z + ((Z - z) * j) / n
      assert(!waterAt(a, b) || spanAt(a, b) || onDeck(a, b), '道路无桥跨水 ' + [a, b])
    }
  }
}
assert.equal(sites[findSite('院名石')][5], 58)
assert.equal(sites[findSite('医学院')][5], 84)
assert(sites[findSite('光电学院')][2] < -310)
assert(sites[findSite('信计学院')][2] > -234)
assert.equal(sites[findSite('光电学院')][0], '光电信息与物理科学学院')
assert.equal(sites[findSite('信计学院')][0], '数学与数据科学学院')
assert.equal(sites[findSite('爱晚亭')][0], '爱晓亭')
assert.equal(sites[findSite('物联网学院')][5], 83)
assert(sites[findSite('游泳池')][2] < sites[findSite('体育训练馆')][2])
for (const [text, id] of [
  ['45', 45],
  ['理学院', 45],

  ['01', 1],
  ['１号楼', 51],
  ['73号楼', 5],
  ['90#', 47],
  ['60栋', 27],
  ['一教', 13],
  ['二教', 14],
]) {
  assert.equal(sites[findSite(text)][5], id, text)
}
for (let i = 1; i <= 99; i++) assert.equal(sites[findSite(String(i))][5], i)
const refs = sites
  .map((s) => s[5])
  .filter(Boolean)
  .sort((a, b) => a - b)
assert.deepEqual(
  refs,
  Array.from({ length: 99 }, (_, i) => i + 1),
  '校图编号缺失或重复',
)
for (const [x, z, w, d, , , , id] of buildings) {
  for (const dx of [-w / 2, w / 2])
    for (const dz of [-d / 2, d / 2]) {
      assert(inside(bounds, x + dx, z + dz) && !waterAt(x + dx, z + dz), '楼角越界或临水重叠 ' + id)
    }
  for (const [width, ...points] of [...roads, ...eastRoads])
    for (let k = 1; k < points.length; k++) {
      const [l, u] = points[k - 1],
        [r, v] = points[k]
      const steps = Math.ceil(Math.hypot(r - l, v - u))
      for (let j = 0; j <= steps; j++) {
        const t = j / steps
        assert(
          Math.abs(l + t * (r - l) - x) >= w / 2 + width * 0.25 ||
            Math.abs(u + t * (v - u) - z) >= d / 2 + width * 0.25,
          '道路穿过建筑 ' + id,
        )
      }
    }
}
assert.equal(new Set(sites.map(([n]) => n)).size, sites.length)
const lookup = (id) => buildings.find((b) => b[7] === id)
assert(lookup(45)[0] < lookup(59)[0] && lookup(45)[1] > -335 && lookup(45)[1] < -200)
assert(lookup(70)[0] < -250 && lookup(70)[1] > 200)
assert(sites[11][2] > 780 && sites[22][2] < -1000)
for (const [a, b] of decks)
  for (let z = b - 6; z <= b + 4; z += 0.25) assert(!wet(a, z), '观景台与岸边脱节')
for (const [x, start, end] of [
  [163.5, -119, -50],
  [160, 254, 320],
  [139.5, 202, 255],
]) {
  for (let z = start; z < end; z += 0.25) {
    assert(!wet(x, z), '教学楼通道入水')
    for (const [a, b, w, d, , , bottom = 0] of halls) {
      if (Math.abs(x - a) < w / 2 + 0.39 && Math.abs(z - b) < d / 2 + 0.39)
        assert(bottom >= 3, '教学楼通道净空不足')
    }
  }
}
for (const [x, z, w, d] of halls)
  for (const [a, b, l, h] of buildings)
    assert(Math.abs(x - a) >= (w + l) / 2 || Math.abs(z - b) >= (d + h) / 2, '教学楼与普通建筑重叠')
for (let [i, [x, z, w, d]] of buildings.entries()) {
  for (const [a, b, l, h] of buildings.slice(i + 1)) {
    assert(Math.abs(x - a) >= (w + l) / 2 || Math.abs(z - b) >= (d + h) / 2, '建筑占地重叠')
  }
}
assert.equal(axis.stone - axis.entrance, 368)
const landmarks = [axis.stone, axis.lawn, axis.crossing, axis.ding, axis.entrance, axis.tower]
for (let i = 1; i < landmarks.length; i++) assert(landmarks[i] < landmarks[i - 1], '中轴地标顺序错误')
for (let side of [-1, 1]) {
  for (let x = axis.stone; x >= axis.entrance; x -= 0.25) {
    const z = side * (x > axis.crossing ? 20 : 13)
    assert(!wet(x, z), '中轴道路入水')
  }
}
let rises = 0
for (let x = 79; x > axis.entrance; x -= 0.05) {
  const dy = floor(x - 0.05, 0) - floor(x, 0)
  assert(dy >= 0 && dy <= 0.14001, '入口楼梯高度异常')
  if (dy > 0) rises++
}
assert.equal(rises, 12)
assert(Math.abs(floor(axis.entrance, 0) - 1.77) < 1e-5)
console.log('通过校园落点、楼栋占地、曲水桥及另外 25 处桥面、跨水道路、东门中轴与图书馆入口台阶检查')
