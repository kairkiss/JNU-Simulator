import * as T from 'three'
import { V, PI, rand, pick, mesh } from './art.js'

let audio
export function sound(name, volume) {
  if (!volume) return
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') audio.resume()
    const now = audio.currentTime
    function tone(start, end, length, vol, type, delay = 0) {
      const osc = audio.createOscillator(),
        gain = audio.createGain()
      let t = now + delay
      osc.type = type
      osc.frequency.setValueAtTime(start, t)
      osc.frequency.exponentialRampToValueAtTime(end, t + length)
      osc.connect(gain)
      gain.connect(audio.destination)
      gain.gain.setValueAtTime(vol * 0.7, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
      osc.start(t)
      osc.stop(t + length + 0.03)
    }
    if (name === 'jump') tone(275, 750, 0.24, 0.12, 'sine')
    if (name === 'move') {
      tone(527, 525, 0.26, 0.09, 'sine')
      tone(789, 794, 0.38, 0.08, 'sine', 0.1)
    }
    if (name === 'fire') tone(657, 71, 0.36, 0.13, 'triangle')
    if (name === 'burst') {
      tone(117, 25, 0.65, 0.32, 'triangle')
      const length = audio.sampleRate * 0.73,
        buffer = audio.createBuffer(1, length, audio.sampleRate),
        a = buffer.getChannelData(0)
      for (let i = 0; i < length; i++) a[i] = (Math.random() - 0.5) * 0.7 * Math.pow(1 - i / length, 4)
      const noise = audio.createBufferSource(),
        filter = audio.createBiquadFilter()
      filter.frequency.setValueAtTime(1700, now)
      filter.frequency.exponentialRampToValueAtTime(96, now + 0.59)
      noise.buffer = buffer
      noise.connect(filter)
      filter.connect(audio.destination)
      noise.start()
    }
  } catch {}
}
export function effects(scene) {
  const rockets = [],
    particles = [],
    sphere = new T.SphereGeometry(1, 10, 7),
    cube = new T.BoxGeometry()
  const rocketGeo = new T.CylinderGeometry(0.15, 0.14, 0.79, 14),
    tip = new T.ConeGeometry(0.173, 0.32, 14)
  const ff = ['#ff6235', '#ffad34', '#fff596', '#fffbe5'],
    smoke = ['#fff7ea', '#ffe4c8', '#ddd6d9']
  const colors = {},
    pool = []
  let light = new T.PointLight(0xff9417, 0, 16)
  scene.add(light)
  function puff(p, v, c, w, life, fall = 0, chip = false) {
    const geo = chip ? cube : sphere
    if (!colors[c]) colors[c] = new T.MeshBasicMaterial({ color: c })
    let o = pool.pop() || new T.Mesh(geo, colors[c])
    o.geometry = geo
    o.material = colors[c]
    scene.add(o)
    o.position.copy(p)
    o.scale.setScalar(w)
    particles.push({ o, v, w, life, left: life, fall, chip })
  }
  function launch(p, dir) {
    let o = new T.Group()
    scene.add(o)
    o.position.copy(p)
    mesh(o, rocketGeo, '#ffab36', 0, 0, 0)
    mesh(o, tip, '#fa4131', 0, 0.54, 0)
    mesh(o, sphere, '#fff863', 0, -0.48, 0).scale.set(0.14, 0.4, 0.14)
    for (let i of [-1, 1]) mesh(o, cube, '#dd4230', i * 0.16, -0.26, 0).scale.set(0.15, 0.25, 0.07)
    rockets.push({ o, v: dir.clone().multiplyScalar(44), time: 0 })
  }
  function burst(p) {
    light.position.copy(p)
    light.position.y += 1
    light.intensity = 60
    for (let i = 0; i < 84; i++) {
      const v = new V(rand() - 0.5, rand() - 0.24, rand() - 0.5).normalize().multiplyScalar(3 + rand() * 12)
      puff(
        p,
        v,
        pick(i < 51 ? ff : ['#61f9e6', '#ffc83b', '#ff7895', '#fff3b0']),
        0.05 + rand() * 0.22,
        0.47 + rand() * 0.65,
        17,
        i > 50,
      )
    }
    for (let i = 0; i < 25; i++)
      puff(
        p,
        new V(rand() - 0.5, rand() - 0.1, rand() - 0.5).multiplyScalar(6),
        pick(i < 12 ? ff : smoke),
        0.67 + rand() * 0.68,
        i < 12 ? 0.39 : 1.27,
        -0.57,
      )
  }
  function update(dt, hit, detonate) {
    light.intensity *= Math.exp(-12 * dt)
    for (let i = rockets.length - 1; i >= 0; i--) {
      const a = rockets[i],
        p = a.o.position
      a.v.y -= 3 * dt
      a.time += dt
      const dir = a.v.clone().normalize(),
        dist = dt * a.v.length()
      a.o.quaternion.setFromUnitVectors(new V(0, 1, 0), dir)
      const end = hit(p, dir, dist + 0.28)
      if (end || a.time > 2.7) {
        let point = end || p
        burst(point)
        detonate(point)
        scene.remove(a.o)
        rockets.splice(i, 1)
      } else {
        p.addScaledVector(dir, dist)
        puff(p, new V(0, 0.6, 0), pick(smoke), 0.26 + rand() * 0.17, 0.57)
        puff(p, new V(0, 0, 0), pick(ff), 0.18, 0.24)
      }
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      let a = particles[i]
      a.left -= dt
      if (a.left <= 0) {
        scene.remove(a.o)
        pool.push(a.o)
        particles.splice(i, 1)
        continue
      }
      a.v.y -= a.fall * dt
      a.o.position.addScaledVector(a.v, dt)
      if (a.o.position.y < 0.12) {
        a.o.position.y = 0.12
        a.v.y *= -0.39
      }
      a.o.rotation.x += dt * 6
      a.o.rotation.z += dt * 5
      a.o.scale.setScalar(a.w * Math.sin(Math.PI * Math.pow(a.left / a.life, 1.7)))
    }
  }
  function clear() {
    for (let a of [...rockets, ...particles]) scene.remove(a.o)
    rockets.length = particles.length = 0
    light.intensity = 0
  }
  return { launch, update, clear, puff }
}
