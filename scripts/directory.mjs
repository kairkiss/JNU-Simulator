import { mkdirSync, writeFileSync } from 'node:fs'
import { sites, residenceRange } from '../src/layout.js'
const dir = new URL('../docs/', import.meta.url)
mkdirSync(dir, { recursive: true })
const out = [
  '# 蠡湖校区地点对照表',
  '',
  '按[学校 2024 版地图](https://hg.jiangnan.edu.cn/info/1042/2866.htm)的编号排列。点击名称可在网页游戏中直达。编号指校图中的地点，可能包含多栋楼。游戏名称有简写，补充的别名和楼号便于搜索。宿舍楼号只定位到园区。实际通行请以校方最新指引为准。',
  '',
  '| 校图编号 | 游戏地点 | 可搜索的别名、说明或宿舍范围 |',
  '|---:|---|---|',
]
for (const [name, , , , desc, id] of sites.filter((a) => a[5]).sort((a, b) => a[5] - b[5])) {
  const ref = String(id).padStart(2, '0')
  const description = [residenceRange(id), desc === name ? '' : desc].filter(Boolean).join(' · ')
  out.push(
    '| ' + ref + ' | [' + name + '](https://jndx.biankai314.uk/?place=' + ref + ') | ' + description + ' |',
  )
}
out.push('', '## 其他取景和游玩地点', '')
for (const [name, , , , desc] of sites.filter((a) => !a[5])) {
  out.push('- [' + name + '](https://jndx.biankai314.uk/?place=' + encodeURIComponent(name) + ') ' + desc)
}
writeFileSync(new URL('校园对照表.md', dir), out.join('\n') + '\n')
