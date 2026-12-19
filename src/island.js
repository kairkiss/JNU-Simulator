import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import * as C from 'cannon-es'
import { V, PI, sin, cos, rand, pick, mesh, batch, sign, paving } from './art.js'

export function createIsland(group) {
  const b = batch(group),
    { box, card, add, blob } = b
  const t = paving('tile')
  t.repeat.set(12, 12)
  mesh(
    group,
    new T.CylinderGeometry(38, 40, 1, 96),
    new T.MeshLambertMaterial({ map: t }),
    0,
    -0.49,
    0,
  ).receiveShadow = true
  const sea = mesh(group, new T.PlaneGeometry(900, 900), '#38c3c6', 0, -1, 0, false)
  sea.rotation.x = -PI / 2
  for (let i = 0; i < 70; i++) {
    const a = i * 0.57,
      r = 54 + rand() * 128,
      h = rand() * 18 + 4
    blob(r * cos(a), -4, r * sin(a), 13, h, 13, '#f9d991')
    blob(r * cos(a), -3, r * sin(a), 12.8, h, 12.8, '#85c963')
  }
  // Coastal palms
  for (let i = 0; i < 15; i++) {
    const a = i * 2.399,
      r = 39 + rand() * 3,
      x = r * cos(a),
      z = r * sin(a)
    blob(x, -0.31, z, 3, 1.3, 3, '#ffe3a7')
    b.pole(new V(x, 0.1, z), new V(x + 1, 6, z), 0.235, '#a86737')
    for (let j = 0; j < 8; j++) {
      const a = (j * PI) / 4
      add(
        new T.SphereGeometry(1, 12, 7),
        j % 2 ? '#6ac648' : '#27965a',
        x + 1 + 1.6 * cos(a),
        5.66,
        z + 1.6 * sin(a),
        2.35,
        0.27,
        0.65,
        -a,
        0,
        -0.26,
      )
    }
    for (let k of [-1, 1]) blob(x + 1 + k * 0.4, 5.5, z, 0.4, 0.49, 0.41, '#9a512e')
  }
  for (let i = 0; i < 64; i++) {
    let a = (i * PI) / 32
    box(36 * cos(a), 0.16, 36 * sin(a), 3.37, 0.28, 0.81, i % 2 ? '#ffad37' : '#fff7e6', PI / 2 - a)
  }
  for (let j of [-1, 1]) {
    box(16 * j, 4, -21, 0.22, 8, 0.22, '#506380')
    card(16 * j, 6.31, -20.9, 4, 3, sign('BOOM!', 512, 256, '#fffde8', '#ef7042'))
  }
  for (let r of [6, 15, 23, 31])
    add(new T.RingGeometry(r - 0.17, r, 96), '#f8ac3b', 0, 0.029, 0, 1, 1, 1, 0, -PI / 2)
  b.finish()
  const world = new C.World({ gravity: new C.Vec3(0, -18, 0), allowSleep: true })
  world.broadphase = new C.SAPBroadphase(world)
  world.solver.iterations = 6
  world.defaultContactMaterial.friction = 0.57
  world.defaultContactMaterial.restitution = 0.22
  let ground = new C.Body({ mass: 0, shape: new C.Plane() })
  ground.quaternion.setFromEuler(-PI / 2, 0, 0)
  world.addBody(ground)
  const blocks = [],
    chunks = [],
    houses = [],
    cubes = new RoundedBoxGeometry(1, 1, 1, 2, 0.055),
    palette = ['#ffb337', '#ff7d54', '#4bbabc', '#ffd987', '#ffebe0']
  function piece(x, y, z, w, h, d, c, house) {
    const o = mesh(group, cubes, c, x, y, z)
    o.scale.set(w, h, d)
    const aabb = new T.Box3().setFromCenterAndSize(o.position, o.scale)
    const body = new C.Body({ mass: 0, shape: new C.Box(new C.Vec3(w * 0.5, h * 0.5, d * 0.5)) })
    body.position.copy(o.position)
    world.addBody(body)
    blocks.push({ o, aabb, house, c, body, start: o.position.clone(), broken: false })
  }
  // Structures are static until a supporting row loses its connection to the ground.
  function fort(x, z, w, n, base) {
    const id = houses.length
    houses.push({ x, z, w, n })
    for (let k = 0; k < n; k++)
      for (let s = 0; s < w; s++) {
        if (s > 0 && s < w - 1 && ((k < 2 && Math.abs(s - (w - 1) / 2) < 1) || (k % 3 === 2 && s % 2)))
          continue
        piece(
          x + (s - (w - 1) / 2) * 1.48,
          0.61 + k * 1.22,
          z,
          1.431,
          1.187,
          2.37,
          k % 3 === 0 ? '#fff0cd' : s % 2 ? base : '#ffb146',
          id,
        )
      }
    for (let k = 0; k < 2; k++)
      piece(
        x,
        1.22 * n + 0.24 + k * 0.49,
        z,
        1.48 * w + 0.76 - k,
        0.459,
        3.17 - k * 0.49,
        k ? '#195b7d' : '#30aeaf',
        id,
      )
    for (let s of [-1, 1])
      piece(x + s * 0.72 * (w - 1), 1.22 * n + 1.62, z, 1.14, 1.29, 1.33, '#ff6c49', id)
  }
  fort(0, 0, 7, 6, '#ff8653')
  fort(-12, -6, 5, 8, '#ff7183')
  fort(12, -6, 5, 8, '#54c7db')
  fort(0, -15, 7, 9, '#83d18b')
  for (let s of [-1, 1]) {
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 3 - j; i++)
        piece(s * (7 + i * 1.37 + j * 0.69), 0.66 + j * 1.32, 8, 1.31, 1.3, 1.3, pick(palette), -1)
    for (let j = 0; j < 5; j++) piece(s * 18, 0.85 + 1.7 * j, 8, 2.4, 1.68, 2.4, pick(palette), -1)
  }
  function release(p, at, split) {
    if (p.broken) return
    p.broken = true
    p.o.visible = false
    world.removeBody(p.body)
    const count = split ? 2 : 1
    for (let k = 0; k < count; k++) {
      const size = p.o.scale.clone()
      size.x /= count
      let o = mesh(group, cubes, p.c, 0, 0, 0)
      o.scale.copy(size)
      o.position.copy(p.start)
      o.position.x += (k - (count - 1) / 2) * size.x
      const body = new C.Body({
        mass: Math.max(0.8, size.x * size.y * size.z),
        shape: new C.Box(new C.Vec3(size.x / 2, size.y / 2, size.z / 2)),
        sleepTimeLimit: 0.6,
        sleepSpeedLimit: 0.6,
      })
      body.position.copy(o.position)
      let dir = o.position.clone().sub(at)
      let gain = 17 / (1 + dir.length() * 0.38)
      dir.normalize().multiplyScalar(gain)
      body.velocity.set(
        dir.x + rand() * 5 - 2.5,
        Math.max(0, dir.y) + gain * 0.56,
        dir.z + rand() * 5 - 2.5,
      )
      body.angularVelocity.set(rand() * 6 - 3, rand() * 6 - 3, rand() * 6 - 3)
      world.addBody(body)
      chunks.push({ body, o })
    }
  }
  function explode(at) {
    for (let p of blocks) if (!p.broken && p.aabb.distanceToPoint(at) < 3.75) release(p, at, true)
    for (let id = 0; id < houses.length; id++) {
      let a = blocks.filter((p) => p.house === id)
      let broken = a.filter((p) => p.broken)
      if (
        broken.length >= a.length * 0.23 ||
        broken.filter((p) => p.start.y < 2.45).length >= houses[id].w - 1
      ) {
        for (let p of a) release(p, at, false)
      } else if (broken.length) {
        let rooted = a.filter((p) => !p.broken && p.start.y < 1)
        for (let p of a.filter((p) => !p.broken && p.start.y > 1)) {
          if (
            rooted.some(
              (q) =>
                p.start.y > q.start.y &&
                p.aabb.min.y - q.aabb.max.y < 0.14 &&
                q.aabb.max.x + 0.12 > p.aabb.min.x &&
                q.aabb.min.x - 0.12 < p.aabb.max.x,
            )
          )
            rooted.push(p)
          else release(p, at, false)
        }
      }
    }
    for (let p of blocks)
      if (
        !p.broken &&
        p.house === -1 &&
        p.start.y > 1 &&
        blocks.some(
          (q) => q.broken && q.house === -1 && Math.abs(p.start.x - q.start.x) < 1 && q.start.y < p.start.y,
        )
      )
        release(p, at, false)
    for (let { o, body } of chunks)
      if (o.position.distanceTo(at) < 6) {
        let v = o.position.clone().sub(at).normalize().multiplyScalar(4)
        body.wakeUp()
        body.velocity.x += v.x
        body.velocity.z += v.z
        body.velocity.y += 3
      }
  }
  function clear() {
    for (let { body, o } of chunks) {
      world.removeBody(body)
      group.remove(o)
    }
    chunks.length = 0
  }
  function reset() {
    clear()
    for (let p of blocks) {
      if (p.broken) world.addBody(p.body)
      p.broken = false
      p.o.visible = true
    }
  }
  function update(dt) {
    if (!chunks.length) return
    world.step(1 / 60, dt, 5)
    for (let { body, o } of chunks) {
      o.position.copy(body.position)
      o.quaternion.copy(body.quaternion)
    }
  }
  return {
    explode,
    reset,
    update,
    blocks,
    obstacles: () => blocks.filter((p) => !p.broken).map((p) => p.aabb),
  }
}
