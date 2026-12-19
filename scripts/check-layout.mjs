import assert from 'node:assert/strict'
import {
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
assert.equal(sandboxID, 19)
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
console.log('通过校园落点、楼栋占地、曲水桥、东门中轴与图书馆入口台阶检查')
