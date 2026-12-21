// Measured centrelines in the same local frame as layout.js. Descriptive names
// locate crossings for which no reliable nameplate was found.
function crossing(name, style, width, rise, points, desc, entry = 0, actual = false) {
  let length = 0
  const parts = points.slice(1).map(([X, Z], i) => {
    const [x, z] = points[i],
      d = Math.hypot(X - x, Z - z)
    const part = { x, z, dx: (X - x) / d, dz: (Z - z) / d, d, start: length }
    length += d
    return part
  })
  const xs = points.map((p) => p[0]),
    zs = points.map((p) => p[1])
  const h = (t) => 0.09 + rise * Math.sin(Math.PI * Math.max(0, Math.min(1, t / length))) ** 2
  const [x, z] = points[entry],
    { dx, dz } = parts[entry]
  return {
    name,
    style,
    width,
    rise,
    points,
    parts,
    length,
    h,
    actual,
    site: [name, x, z, Math.atan2(dx, dz), desc],
    x1: Math.min(...xs) - width,
    z1: Math.min(...zs) - width,
    x2: Math.max(...xs) + width,
    z2: Math.max(...zs) + width,
  }
}
export const crossings = [
  crossing(
    '七曲桥',
    'marble',
    3.25,
    0.32,
    [
      [-75, -101],
      [-64, -101],
      [-64, -92],
      [-52, -92],
      [-52, -84],
      [-44, -84],
      [-44, -74],
      [-29, -74],
    ],
    '图书馆西北 · 物联网学院方向的折桥',
    0,
    true,
  ),
  crossing(
    '正心桥',
    'avenue',
    21,
    1.08,
    [
      [267, 133],
      [267, 185],
    ],
    '两江路 · 行政楼和二教之间',
    0,
    true,
  ),
  crossing(
    '即心桥',
    'avenue',
    18.6,
    1.33,
    [
      [-373, -99],
      [-383, -53],
    ],
    '三江路 · 医学院北侧 · 小蠡湖西桥',
    0,
    true,
  ),
  crossing(
    '东岸步桥',
    'garden',
    6,
    0.83,
    [
      [407, 113],
      [405, 140],
      [403, 173],
    ],
    '行政楼东侧 · 河东端',
  ),
  crossing(
    '湖心岛小桥',
    'garden',
    3.45,
    0.96,
    [
      [-166, -88],
      [-181, -69],
    ],
    '爱晓亭 · 物联网学院南侧',
  ),
  crossing(
    '湿地木栈桥',
    'timber',
    2.8,
    0.25,
    [
      [-524.2, -114.6],
      [-499, -102],
      [-504, -94],
      [-490, -86],
      [-486, -89],
      [-481, -86],
      [-480.35, -80.8],
    ],
    '即心桥西侧 · 湿地折桥',
  ),
  crossing(
    '拓展中心步桥',
    'garden',
    4.3,
    0.86,
    [
      [-504, -151],
      [-525.2, -118.74],
    ],
    '素质拓展中心 · 湿地公园',
  ),
  crossing(
    '物联北桥',
    'stone',
    10,
    0.43,
    [
      [-53, -260],
      [-22, -260],
    ],
    '物联网学院北侧 · 黄山路',
  ),
  crossing(
    '文昌桥',
    'stone',
    10,
    0.6,
    [
      [-58, -554],
      [-10, -549],
    ],
    '中央大道西侧 · 体育中心西桥',
    0,
    true,
  ),
  crossing(
    '东林桥',
    'stone',
    14,
    0.51,
    [
      [-45, -694],
      [1, -694],
    ],
    '泰山路 · 江南苑东侧 · 一食堂东桥',
    0,
    true,
  ),
  crossing(
    '北区水街桥',
    'stone',
    9,
    0.47,
    [
      [-34, -812],
      [6, -812],
    ],
    '一食堂东北 · 北区公寓',
  ),
  crossing(
    '百草园西桥',
    'garden',
    7,
    0.6,
    [
      [-194, 162],
      [-163, 199],
    ],
    '百草园西 · 小蠡湖南岸',
  ),
  crossing(
    '食品学院东桥',
    'stone',
    13,
    0.87,
    [
      [-181, 317],
      [-140, 319],
    ],
    '食品学院东侧 · 二教南路',
  ),
  crossing(
    '三食堂西桥',
    'stone',
    14,
    0.76,
    [
      [-146, 467],
      [-103, 467],
    ],
    '峨眉山路 · 蠡溪苑西侧',
  ),
  crossing(
    '南区水庭桥',
    'garden',
    4,
    0.54,
    [
      [-45, 586.5],
      [-45, 613],
    ],
    '教工活动中心南侧',
  ),
  crossing(
    '南门西步桥',
    'timber',
    4,
    0.48,
    [
      [-21, 663],
      [-21, 696],
    ],
    '南门西侧 · 留学生公寓',
  ),
  crossing(
    '广溪苑东桥',
    'stone',
    9,
    0.38,
    [
      [267, 695],
      [267, 728],
    ],
    '广溪苑东南 · 南侧试验田',
  ),
  crossing(
    '南门大道桥',
    'stone',
    16,
    0.34,
    [
      [26.37, 657],
      [26.3, 691],
    ],
    '南门北侧 · 鸿苑以南',
  ),
  crossing(
    '淳苑西桥',
    'stone',
    8,
    0.46,
    [
      [-79, 796],
      [-42, 796],
    ],
    '淳苑西南 · 南门内',
  ),
  crossing(
    '浩苑南桥',
    'stone',
    10,
    0.43,
    [
      [355, 708],
      [350, 733],
    ],
    '东南角 · 试验田东侧',
  ),
  crossing(
    '鸿苑南步桥',
    'garden',
    4,
    0.54,
    [
      [113, 666],
      [109, 703],
    ],
    '四食堂西南 · 水边小径',
  ),
  crossing(
    '北门西桥',
    'stone',
    13,
    0.37,
    [
      [-47, -935],
      [6, -935],
    ],
    '北门西南 · 桔园东北',
  ),
  crossing(
    '桃园西桥',
    'garden',
    9,
    0.53,
    [
      [-378, -822],
      [-378, -790],
    ],
    '桃园西 · 梅园西北',
  ),
  crossing(
    '李园南桥',
    'stone',
    9,
    0.38,
    [
      [-558, -822],
      [-555, -778],
    ],
    '李园南侧 · 桂园西',
  ),
  crossing(
    '杏园南桥',
    'garden',
    4,
    0.3,
    [
      [-131, -804],
      [-131, -789],
    ],
    '杏园南侧 · 一食堂西',
  ),
]
// The same distance along a span drives rendered height and player contact.
export function spanAt(x, z, extra = 0) {
  for (const b of crossings) {
    if (x < b.x1 - extra || x > b.x2 + extra || z < b.z1 - extra || z > b.z2 + extra) continue
    let best = (b.width * 0.5 + extra) ** 2,
      t = -1
    for (const p of b.parts) {
      const u = x - p.x,
        v = z - p.z,
        j = Math.max(0, Math.min(p.d, u * p.dx + v * p.dz))
      const d = (u - p.dx * j) ** 2 + (v - p.dz * j) ** 2
      if (d < best) {
        best = d
        t = p.start + j
      }
    }
    if (t >= 0) return b.h(t)
  }
  return 0
}
export function curated(x, z) {
  return (
    (x > 337 && x < 426 && z > -507 && z < -335) ||
    (Math.abs(x - 26) < 30 && (z < -984 || z > 778)) ||
    (x > -482 && x < -441 && z > 551 && z < 583) ||
    (x > 118 && x < 151 && z > -235 && z < -203) ||
    (x > -334 && x < -53 && z > -281 && z < -99) ||
    (x > -623 && x < -410 && z > -28 && z < 127) ||
    spanAt(x, z, 2.7) > 0
  )
}
