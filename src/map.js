import {
  footprints,
  bridgeX,
  decks,
  eastRoads,
  roads,
  buildings,
  lakes,
  islands,
  tracks,
  sites,
  sandboxID,
  bounds,
} from './layout.js'
import { oval, PI, cos, sin } from './art.js'

export function cartography(travel) {
  const atlas = document.querySelector('#atlas'),
    full = atlas.querySelector('canvas')
  const radar = document.querySelector('#radar canvas'),
    ctx = radar.getContext('2d')
  const base = document.createElement('canvas')
  base.width = 2400
  base.height = 2100
  const c = base.getContext('2d')
  c.scale(2.5, 2.5)
  c.translate(378, 364)
  function poly(points, stroke, width) {
    c.beginPath()
    points.forEach(([x, z], i) => (i ? c.lineTo(x, z) : c.moveTo(x, z)))
    if (width) {
      c.strokeStyle = stroke
      c.lineWidth = width
      c.stroke()
    } else {
      c.closePath()
      c.fillStyle = stroke
      c.fill()
    }
  }
  c.fillStyle = '#cfe8b7'
  c.fillRect(-378, -364, 960, 840)
  poly(bounds, '#a5d98f')
  for (let p of lakes) poly(p, '#62cad6')
  for (let [x, z, w, d] of islands) oval(c, x, z, w, d, '#8dce75')
  c.lineCap = 'round'
  c.lineJoin = 'round'
  for (let [w, ...p] of [...roads, ...eastRoads]) poly(p, '#fffce4', w)
  c.fillStyle = '#fffce4'
  c.fillRect(62, -19, 28, 38)
  c.fillRect(226, -12, 27, 24)
  c.fillRect(413, -22, 46, 44)
  c.fillRect(462, -265, 12, 531)
  for (let x of [116, 155, 195])
    for (let s of [-1, 1]) {
      c.fillStyle = '#77ba62'
      c.fillRect(x - 16, 5.39 * s - 3.5, 32, 7)
    }
  for (let x of [304, 370]) {
    c.fillStyle = '#88cc6b'
    c.fillRect(x - 27, -15, 54, 30)
  }
  c.fillStyle = '#ffaf75'
  c.fillRect(337, -4, 4, 8)
  poly(
    Array.from({ length: 88 }, (_, i) => [bridgeX(i + 87), i + 87]),
    '#fff4da',
    13,
  )
  for (const [x, z] of decks) oval(c, x, z, 5.5, 5.5, '#f2dfb8')
  c.fillStyle = '#f2dfb8'
  c.fillRect(-184, 153.5, 31, 9)
  c.fillRect(-54, -21, 37, 42)
  for (let [x, z, w, d, , name] of [...buildings, ...footprints]) {
    c.fillStyle = name ? '#91aba0' : '#8bb0a0'
    c.fillRect(x - w / 2, z - d / 2 + 2, w, d)
    c.fillStyle = name ? '#ffddad' : '#fff1ce'
    c.fillRect(x - w / 2, z - d / 2, w, d)
  }
  c.fillStyle = '#ffc280'
  c.fillRect(0, -18, 36, 36)
  oval(c, 53, 45, 30, 30, '#ffdfb4')
  oval(c, 35, -254, 16, 16, '#fff6d8')
  oval(c, 436, 0, 15, 16, '#bfd1cc')
  oval(c, 436, 0, 5, 10, '#ff9693')
  c.fillStyle = '#48bdd2'
  c.fillRect(231, -8, 16, 16)
  c.fillStyle = '#8d583c'
  c.fillRect(236, -3, 6, 6)
  for (let [x, z, w, d] of tracks) {
    oval(c, x, z, w, d, '#ef9883')
    oval(c, x, z, w - 7, d - 7, '#61bc84')
  }
  sites.forEach(([name, x, z, , desc], i) => {
    function button(parent, content) {
      let o = document.createElement('button')
      parent.append(o)
      o.innerHTML = content
      o.title = name + ' · ' + desc
      o.onclick = () => travel(i)
      return o
    }
    let n = String(i + 1).padStart(2, '0')
    if (i !== sandboxID) {
      let o = button(atlas, n)
      const [dx, dz] = {
        0: [13, 0],
        2: [17, -7],
        6: [3, -14],
        16: [-7, -12],
        3: [4, -6],
        4: [0, -13],
        17: [12, -7],
        18: [-6, 25],
        13: [-7, -24],
        14: [0, 8],
      }[i] || [0, 0]
      o.style.left = ((x + dx + 378) / 960) * 100 + '%'
      o.style.top = ((z + dz + 364) / 840) * 100 + '%'
    }
    button(document.querySelector('#spots'), '<i>' + n + '</i>' + name)
  })
  function arrow(c, x, y, yaw, size) {
    c.save()
    c.translate(x, y)
    c.rotate(-yaw)
    c.scale(size, size)
    c.lineWidth = 2
    c.lineJoin = 'round'
    c.beginPath()
    c.moveTo(0, 13)
    c.lineTo(-9, -10)
    c.lineTo(0, -6)
    c.lineTo(9, -10)
    c.closePath()
    c.fillStyle = '#f26a31'
    c.strokeStyle = '#fff'
    c.stroke()
    c.fill()
    c.restore()
  }
  function large(p, yaw, island) {
    const g = full.getContext('2d')
    g.drawImage(base, 0, 0, 1200, 1050)
    g.fillStyle = '#206c66'
    g.font = 'bold 26px Arial'
    g.fillText('↑ N', 38, 51)
    if (!island) arrow(g, ((p.x + 378) / 960) * 1200, ((p.z + 364) / 840) * 1050, yaw, 2.36)
  }
  function small(p, yaw, island) {
    ctx.fillStyle = '#65cddf'
    ctx.fillRect(0, 0, 320, 320)
    if (island) {
      oval(ctx, 160 - p.x * 3, 160 - p.z * 3, 114, 114, '#fff3ce')
      for (let [x, z] of [
        [0, 0],
        [-12, -6],
        [12, -6],
        [0, -15],
      ]) {
        ctx.fillStyle = '#ef936b'
        ctx.fillRect(147 + (x - p.x) * 3, 155 + (z - p.z) * 3, 26, 10)
      }
    } else {
      ctx.drawImage(base, (p.x + 378) * 2.5 - 135, (p.z + 364) * 2.5 - 135, 270, 270, 0, 0, 320, 320)
      for (let [, x, z] of sites.slice(0, -1)) {
        let u = 160 + ((x - p.x) * 320) / 108,
          v = 160 + ((z - p.z) * 320) / 108
        if (Math.hypot(u - 160, v - 160) > 25) {
          oval(ctx, u, v, 10, 10, '#fff')
          oval(ctx, u, v, 7, 7, '#158880')
        }
      }
    }
    ctx.beginPath()
    ctx.moveTo(160, 160)
    ctx.arc(160, 160, 85, PI * 0.5 - yaw - 0.6, PI * 0.5 - yaw + 0.6)
    ctx.fillStyle = '#067a9844'
    ctx.fill()
    arrow(ctx, 160, 160, yaw, 2)
  }
  return { large, small }
}
