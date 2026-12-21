async (page) => {
  await page.goto('http://127.0.0.1:5173/?place=58')
  await page.waitForSelector('#loading', { state: 'detached', timeout: 30000 })
  return page.evaluate(async () => {
    const { crossings } = await import('/src/crossings.js')
    const { roads, bridgeX, sites } = await import('/src/layout.js')
    const trace = (key, p) => {
      for (const path of [p, p.slice().reverse()]) {
        const hit = window.walkTrace(path)
        if (hit) throw new Error(key + ' 行走受阻 ' + hit)
      }
    }
    for (const { name, points } of crossings) trace(name, points)
    trace(
      '曲水桥',
      Array.from({ length: 88 }, (_, i) => [bridgeX(i + 87), i + 87]),
    )
    roads.slice(0, 26).forEach(([, ...points], i) => trace('道路 ' + i, points))
    for (const [name, x, z, z2] of [
      ['一教', 163.5, -49, -121],
      ['二教南', 160, 320, 254],
      ['二教北', 139.5, 254, 194],
      ['南门', 26, 816, 760],
      ['北门', 26, -1026, -968],
      ['钱伟长楼南', 133, -209, -230],
      ['钱伟长楼北', 147, -334, -313],
      ['计算机学院湖畔', -205, -138, -152],
    ])
      trace(name, [
        [x, z],
        [x, z2],
      ])
    const all = document.querySelectorAll('#spots button')
    if (all.length !== sites.length) throw new Error('地点列表不完整')
    for (const [id, btn] of all.entries()) {
      document.querySelector('#radar').click()
      document.querySelector('#districts button:last-child').click()
      btn.click()
      const state = window.campusQA()
      if (state.site !== id || state.blocked || !state.grounded) throw new Error(sites[id][0] + ' 落点异常')
    }
    return { stops: all.length, crossings: crossings.length + 1, roads: 26, approaches: 8 }
  })
}
