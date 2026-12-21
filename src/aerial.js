import { V, PI, cos, sin, clamp } from './art.js'
import { sites, sandboxID } from './layout.js'

// Orbit a point on the campus plane. The player never moves while surveying.
export function aerial() {
  const panel = document.querySelector('#aerial')
  const readout = panel.querySelector('output')
  const mode = panel.querySelector('#orbit')
  const focus = new V()
  let heading, tilt, range, turn, origin, angle
  function rotate(on) {
    turn = on
    mode.setAttribute('aria-pressed', String(on))
    mode.textContent = on ? '旋转中' : '平移中'
    mode.title = on ? '切换为拖动平移' : '切换为拖动旋转'
  }
  function reset() {
    heading = angle
    tilt = 0.86
    range = 224
    focus.set(origin.x, 0, origin.z)
    rotate(false)
  }
  function zoom(factor) {
    range = clamp(range * factor, 128, 510)
  }
  function pan(x, z) {
    focus.x = clamp(focus.x + sin(heading) * z - cos(heading) * x, -930, 468)
    focus.z = clamp(focus.z + cos(heading) * z + sin(heading) * x, -1010, 806)
  }
  panel.querySelector('#closer').onclick = () => zoom(0.8)
  panel.querySelector('#higher').onclick = () => zoom(1.25)
  panel.querySelector('#recenter').onclick = reset
  mode.onclick = () => rotate(!turn)
  return {
    set(enabled, p, yaw) {
      panel.hidden = !enabled
      if (enabled) {
        origin = p.clone()
        angle = yaw
        reset()
      }
    },
    scroll(d) {
      zoom(Math.exp(clamp(d, -240, 240) * 0.001))
    },
    drag(dx, dy, buttons, fov) {
      if (turn || buttons === 2) {
        heading -= dx * 0.006
        tilt = clamp(tilt + dy * 0.005, 0.69, 1.565)
      } else {
        const unit = (2 * range * Math.tan((fov * PI) / 360)) / innerHeight
        pan(-dx * unit, (dy * unit) / sin(tilt))
      }
    },
    frame(dt, keys, camera) {
      const axis = (a, b) => Number(keys.has('Key' + a)) - Number(keys.has('Key' + b))
      const stride = dt * range * (keys.has('ShiftLeft') ? 0.96 : 0.43)
      pan(stride * axis('D', 'A'), stride * axis('W', 'S'))
      heading += dt * axis('Q', 'E')
      zoom(Math.exp(dt * axis('X', 'Z')))
      // Keep the camera higher than the tower even along the shallowest orbit.
      const height = Math.max(94, range * sin(tilt)),
        back = range * cos(tilt)
      camera.position.set(focus.x - back * sin(heading), height, focus.z - back * cos(heading))
      camera.lookAt(focus)
      let best = Infinity,
        place = ''
      for (let i = 0; i < sandboxID; i++) {
        const [name, x, z] = sites[i],
          d = Math.hypot(focus.x - x, focus.z - z)
        if (d < best) {
          best = d
          place = name
        }
      }
      const compass = ['南', '东南', '东', '东北', '北', '西北', '西', '西南']
      const facing = compass[((Math.round((heading * 4) / PI) % 8) + 8) % 8]
      const text = (best < 130 ? place : '蠡湖校区') + '　·　' + facing + '　' + Math.round(height) + ' m'
      if (readout.textContent !== text) readout.textContent = text
      return focus
    },
  }
}
