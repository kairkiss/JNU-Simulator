import {
  footprints,
  bridgePaths,
  matchesPlace,
  normalizePlace,
  residenceRange,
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
import { courts } from './districts.js'
import { oval, PI, cos, sin } from './art.js'

export function cartography(travel) {
  const atlas = document.querySelector('#atlas'),
    full = atlas.querySelector('canvas')
  const radar = document.querySelector('#radar canvas'),
    ctx = radar.getContext('2d')
  const base = document.createElement('canvas')
  base.width = 3520
  base.height = 4160
  const c = base.getContext('2d')
  c.scale(2, 2)
  c.translate(1120, 1170)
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
  c.fillRect(-1120, -1170, 1760, 2080)
  poly(bounds, '#a5d98f')
  for (let p of lakes) poly(p, '#62cad6')
  for (let [x, z, w, d] of islands) oval(c, x, z, w, d, '#8dce75')
  c.lineCap = 'round'
  c.lineJoin = 'round'
  for (let [w, ...p] of [...roads, ...eastRoads, ...bridgePaths]) poly(p, '#fffce4', w)
  c.fillStyle = '#fffce4'
  c.fillRect(62, -19, 28, 38)
  c.fillRect(226, -12, 27, 24)
  c.fillRect(413, -22, 46, 44)
  c.fillRect(462, -265, 12, 531)
  oval(c, 266, -331, 17.7, 17.7, '#fffce4')
  oval(c, 266, -331, 7, 7, '#6cbb71')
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
  for (let [x, z, w, d, , name, , id] of [...buildings, ...footprints]) {
    if (id === 95) {
      c.fillStyle = '#45bde0'
      c.fillRect(x - w / 2, z - d / 2, w, d)
      for (let j = -4; j <= 4; j++)
        poly(
          [
            [x + j * 2.6, z - d / 2],
            [x + j * 2.6, z + d / 2],
          ],
          '#d7fcfc',
          0.62,
        )
      continue
    }
    c.fillStyle = name ? '#91aba0' : '#8bb0a0'
    c.fillRect(x - w / 2, z - d / 2 + 2, w, d)
    c.fillStyle = name ? '#ffddad' : '#fff1ce'
    c.fillRect(x - w / 2, z - d / 2, w, d)
  }
  oval(c, -206, -249, 31, 21, '#fffce4')
  oval(c, -206, -249, 20.6, 12.3, '#71b368')
  oval(c, -206, -255.6, 5.8, 1.68, '#b96948')
  c.fillStyle = '#fff1ce'
  c.beginPath()
  c.arc(-263, -235, 17.3, -PI / 2, PI / 2)
  c.fill()
  c.save()
  c.translate(-153, -224)
  c.rotate(-PI / 4)
  c.fillRect(-18.6, -5.65, 37.2, 11.3)
  c.restore()
  c.fillStyle = '#ffc280'
  c.fillRect(0, -18, 36, 36)
  oval(c, 53, 45, 30, 30, '#ffdfb4')
  oval(c, 149, -413, 50, 50, '#fff6d8')
  for (let [x, z, w, d] of courts) {
    c.fillStyle = '#e9946c'
    c.fillRect(x - w / 2, z - d / 2, w, d)
    c.fillStyle = '#59a28f'
    c.fillRect(x - w / 2 + 4, z - d / 2 + 4, w - 8, d - 8)
  }
  c.fillStyle = '#3a8574'
  c.textAlign = 'center'
  c.font = 'bold 30px sans-serif'
  for (const [name, x, z] of [
    ['北区', -491, -996],
    ['南区', -215, 765],
    ['小蠡湖', -119, 71],
    ['东门', 516, 8],
    ['长广溪', -842, 212],
    ['体育中心', 277, -412],
  ])
    c.fillText(name, x, z)
  oval(c, 436, 0, 15, 16, '#bfd1cc')
  oval(c, 436, 0, 5, 10, '#ff9693')
  c.fillStyle = '#48bdd2'
  c.fillRect(231, -8, 16, 16)
  c.fillStyle = '#8d583c'
  c.fillRect(236, -3, 6, 6)
  for (let [x, z, w, d] of tracks) {
    for (let r of [0, 9]) {
      c.fillStyle = r ? '#61bc84' : '#ef9883'
      c.beginPath()
      c.roundRect(x - w + r, z - d + r, 2 * (w - r), 2 * (d - r), w - r)
      c.fill()
    }
  }
  const lookup = document.querySelector('#lookup'),
    list = document.querySelector('#spots'),
    filters = document.querySelector('#districts')
  const items = [],
    groups = ['常用', '院楼', '北区', '南区', '生活', '桥梁', '全校']
  let selected = 0
  const buttons = groups.map((g, j) => {
    const btn = document.createElement('button')
    btn.textContent = g
    btn.onclick = () => {
      selected = j
      lookup.value = ''
      refresh()
    }
    filters.append(btn)
    return btn
  })

  const exits = [11, 22, 24, 25, 26]

  sites.forEach(([name, x, z, dir, desc, id], i) => {
    const n = id ? String(id).padStart(2, '0') : i === sandboxID ? '岛' : '·'
    function button(parent, content) {
      const o = document.createElement('button')
      parent.append(o)
      o.innerHTML = content
      o.title = [name, residenceRange(id), desc].filter(Boolean).join(' · ')
      o.setAttribute('aria-label', name)
      o.onclick = () => travel(i)
      return o
    }
    const marker = i === sandboxID ? null : button(atlas, n)
    const entry = button(list, '<i>' + n + '</i><span>' + name + '</span>')
    if (marker) {
      const highlight = () => marker.classList.add('hot'),
        normal = () => marker.classList.remove('hot')
      entry.onmouseenter = entry.onfocus = highlight
      entry.onmouseleave = entry.onblur = normal
    }
    const tags = [
      i < 20 || i === 21 || i === 22 || id === 58 || id === 84 || i === sandboxID,
      /院|系$|中心$|馆$|楼$|工程|科学|体育部/.test(name),
      z < -325,
      z > 190,
      /苑$|园$|食堂|超市|球场|公寓|宾馆|医院/.test(name) || i === 7 || i === 21 || exits.includes(i),
      name.includes('桥') && !name.endsWith('南岸'),
      true,
    ]
    items.push({ marker, entry, x, z, tags })
  })
  function refresh() {
    const q = normalizePlace(lookup.value),
      placed = []
    buttons.forEach((item, j) => item.classList.toggle('active', j === selected && !q))
    let count = 0,
      matchID = 0
    for (const [i, { marker, entry, x, z, tags }] of items.entries()) {
      entry.hidden = q ? !matchesPlace(sites[i], q) : !tags[selected]
      if (!entry.hidden) {
        count++
        matchID = sites[i][5]
      }
      if (!marker) continue
      marker.classList.remove('hot')
      const u = (x + 1120) / 1760,
        v = (z + 1170) / 2080
      marker.style.left = 100 * u + '%'
      marker.style.top = 100 * v + '%'
      marker.hidden = entry.hidden
      if (marker.hidden) continue
      const spaced = placed.every(
        ([a, b]) => Math.hypot(u - a, (v - b) * 1.18) > (atlas.clientWidth < 335 ? 0.071 : 0.054),
      )
      marker.classList.toggle('dot', !spaced || !sites[i][5])
      if (spaced && sites[i][5]) placed.push([u, v])
    }
    list.scrollTop = 0
    const info = matchID === 45 ? '原理学院 · 北侧光电、南侧数科' : residenceRange(matchID)
    document.querySelector('#matches').textContent = !count
      ? '未找到地点，试试简称'
      : count === 1 && info
        ? info
        : count + ' 个地点 · 数字查校图，楼号加“号楼”'
  }
  lookup.oninput = refresh
  lookup.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) items.find((k) => !k.entry.hidden)?.entry.click()
  }
  refresh()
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
    lookup.value = ''
    selected = 0
    refresh()
    g.drawImage(base, 0, 0, 1320, 1560)
    g.fillStyle = '#206c66'
    g.font = 'bold 30px Arial'
    g.fillText('↑ N', 46, 66)
    if (!island) arrow(g, (p.x + 1120) * 0.75, (p.z + 1170) * 0.75, yaw, 2.68)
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
      ctx.drawImage(base, (p.x + 1120) * 2 - 108, (p.z + 1170) * 2 - 108, 216, 216, 0, 0, 320, 320)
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
