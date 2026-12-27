import { clamp, lerp, normalizeAngle, makeRng } from './utils.js'
import { createCarVisual, applyWheelPose } from './car.js'
import { NPC_PAINTS } from './config.js'

/** A rounded rectangular traffic loop with arc-length sampling. */
export class LoopPath {
  constructor({ x0, x1, z0, z1, offset = 2.8, radius = 5.5 }) {
    this.xa = x0 - offset
    this.xb = x1 + offset
    this.za = z0 - offset
    this.zb = z1 + offset
    this.r = radius + offset
    this.points = []
    this.lengths = []
    this._build()
  }

  _addLine(x1, z1, x2, z2) {
    const len = Math.hypot(x2 - x1, z2 - z1)
    const n = Math.max(1, Math.ceil(len / 0.55))
    for (let i = 0; i < n; i++) {
      const t = i / n
      this.points.push([lerp(x1, x2, t), lerp(z1, z2, t)])
    }
  }

  _addArc(cx, cz, r, a0, a1) {
    const len = Math.abs(a1 - a0) * r
    const n = Math.max(2, Math.ceil(len / 0.45))
    for (let i = 0; i < n; i++) {
      const a = lerp(a0, a1, i / n)
      this.points.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r])
    }
  }

  _build() {
    const { xa, xb, za, zb, r } = this
    this._addLine(xa + r, zb, xb - r, zb)
    this._addArc(xb - r, zb - r, r, Math.PI / 2, 0)
    this._addLine(xb, zb - r, xb, za + r)
    this._addArc(xb - r, za + r, r, 0, -Math.PI / 2)
    this._addLine(xb - r, za, xa + r, za)
    this._addArc(xa + r, za + r, r, -Math.PI / 2, -Math.PI)
    this._addLine(xa, za + r, xa, zb - r)
    this._addArc(xa + r, zb - r, r, Math.PI, Math.PI / 2)

    const pts = this.points
    const n = pts.length
    this.headings = new Float32Array(n)
    this.lengths = new Float32Array(n + 1)
    this.lengths[0] = 0
    for (let i = 0; i < n; i++) {
      const a = pts[(i - 1 + n) % n]
      const b = pts[(i + 1) % n]
      this.headings[i] = Math.atan2(b[0] - a[0], b[1] - a[1])
      const p = pts[i]
      const q = pts[(i + 1) % n]
      this.lengths[i + 1] = this.lengths[i] + Math.hypot(q[0] - p[0], q[1] - p[1])
    }
    this.total = this.lengths[n]
  }

  _indexFor(dist) {
    const d = ((dist % this.total) + this.total) % this.total
    let lo = 0
    let hi = this.lengths.length - 1
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1
      if (this.lengths[mid] <= d) lo = mid
      else hi = mid
    }
    return { i: lo, d }
  }

  sample(dist, out = { x: 0, z: 0, yaw: 0 }) {
    const { i, d } = this._indexFor(dist)
    const n = this.points.length
    const a = this.points[i]
    const b = this.points[(i + 1) % n]
    const s0 = this.lengths[i]
    const s1 = this.lengths[i + 1]
    const t = s1 > s0 ? (d - s0) / (s1 - s0) : 0
    out.x = lerp(a[0], b[0], t)
    out.z = lerp(a[1], b[1], t)
    out.yaw = lerpAngle(this.headings[i], this.headings[(i + 1) % n], t)
    return out
  }

  curvatureAt(dist) {
    const a = this.sample(dist - 2.2, _tmpA)
    const b = this.sample(dist + 2.2, _tmpB)
    return Math.abs(normalizeAngle(b.yaw - a.yaw)) / 4.4
  }
}

const _tmpA = { x: 0, z: 0, yaw: 0 }
const _tmpB = { x: 0, z: 0, yaw: 0 }

function lerpAngle(a, b, t) {
  const d = normalizeAngle(b - a)
  return a + d * t
}

/** Smallest positive distance from a to b on a loop. */
function loopGap(a, b, total) {
  let d = (b - a) % total
  if (d < 0) d += total
  return d
}

export const TRAFFIC_LOOPS = [
  { id: 'coast-perimeter', x0: -112, x1: 112, z0: -102, z1: 24, offset: 2.2, radius: 5.5, count: 22, speed: 13.4, start: 20, jitter: 1.1 },
  { id: 'chroma-center', x0: -28, x1: 28, z0: -24, z1: 24, offset: 4.8, radius: 5.0, count: 12, speed: 9.8, start: 8, jitter: 0.7 },
  { id: 'west-loop', x0: -84, x1: -28, z0: -68, z1: -24, offset: 2.9, radius: 5.0, count: 7, speed: 10.2, start: 34, jitter: 1.0 },
  { id: 'east-loop', x0: 28, x1: 84, z0: -68, z1: -24, offset: 2.9, radius: 5.0, count: 7, speed: 10.0, start: 82, jitter: 1.0 },
  { id: 'ridge-center', x0: -28, x1: 28, z0: -102, z1: -68, offset: 4.8, radius: 5.0, count: 4, speed: 10.6, start: 56, jitter: 1.3 },
  { id: 'ridge-west', x0: -84, x1: -28, z0: -102, z1: -68, offset: 4.8, radius: 5.0, count: 4, speed: 10.4, start: 102, jitter: 1.3 },
]

/**
 * Creates all 56 NPC cars, each in a different paint from NPC_PAINTS.
 * Returns helpers to update the traffic flow and test player collisions.
 */
export function createTraffic(scene, { shadows = true } = {}) {
  const loops = []
  const npcs = []
  const rng = makeRng(560056)
  let paintIndex = 0

  for (const def of TRAFFIC_LOOPS) {
    const path = new LoopPath(def)
    const loop = { ...def, path, npcs: [] }
    loops.push(loop)
    const spacing = path.total / def.count
    for (let k = 0; k < def.count; k++) {
      const paint = NPC_PAINTS[paintIndex]
      const styleIndex = (paintIndex + Math.floor(paintIndex / 7)) % 3
      const visual = createCarVisual({ styleIndex, paintHex: paint.hex, hero: false, shadows })
      visual.root.traverse((o) => o.frustumCulled = true)
      scene.add(visual.root)
      const s = def.start + k * spacing + (rng() - 0.5) * def.jitter * 2
      const npc = {
        id: paintIndex,
        paintIndex,
        paint,
        visual,
        loop,
        s,
        speed: def.speed * 0.62,
        baseSpeed: def.speed * (0.88 + rng() * 0.24),
        maxSpeed: def.speed * 1.28,
        yaw: 0,
        x: 0,
        z: 0,
        halfW: visual.dims.halfW,
        halfL: visual.dims.halfL,
        wheelSpin: rng() * Math.PI * 2,
        steer: 0,
        stun: 0,
        bumpX: 0,
        bumpZ: 0,
        bumpVX: 0,
        bumpVZ: 0,
        lane: def.id,
        sample: { x: 0, z: 0, yaw: 0 },
      }
      npcs.push(npc)
      loop.npcs.push(npc)
      paintIndex++
    }
  }

  // Guarantee the exact fleet requirement at runtime.
  if (npcs.length !== 56 || new Set(npcs.map((n) => n.paint.hex)).size !== 56) {
    throw new Error('Traffic fleet must be 56 NPC cars in 56 distinct paints')
  }

  // Initial placement before the first frame.
  for (const npc of npcs) {
    npc.loop.path.sample(npc.s, npc.sample)
    npc.x = npc.sample.x
    npc.z = npc.sample.z
    npc.yaw = npc.sample.yaw
    npc.visual.root.position.set(npc.x, 0.032, npc.z)
    npc.visual.root.rotation.y = npc.yaw
  }

  /**
   * Advance traffic, avoid cars and the player, and resolve collisions against the player.
   * Returns an array of collision events for effects/audio.
   */
  function update(dt, player, playing = true) {
    const events = []
    const pPos = player.body.position
    const pVel = player.body.velocity
    const pYaw = player.getYaw()
    const pFx = Math.sin(pYaw)
    const pFz = Math.cos(pYaw)

    for (const loop of loops) {
      const path = loop.path
      const cars = loop.npcs
      for (const npc of cars) {
        npc.stun = Math.max(0, npc.stun - dt)
        let target = npc.baseSpeed
        // Curve speed control using curvature up to a short look-ahead.
        const look = 5 + npc.speed * 0.85
        for (let j = 0; j < 4; j++) {
          const curv = path.curvatureAt(npc.s + (look * j) / 3)
          if (curv > 0.004) {
            const limit = Math.sqrt(6.6 / curv)
            target = Math.min(target, Math.max(5.4, limit))
          }
        }
        // Follow the car ahead in the same lane.
        let nearestAhead = Infinity
        for (const other of cars) {
          if (other === npc) continue
          const gap = loopGap(npc.s, other.s, path.total)
          if (gap > 0.01 && gap < nearestAhead) {
            nearestAhead = gap
            if (gap < 13) {
              const desired = other.speed * clamp((gap - 5.2) / 7.8, 0, 1)
              target = Math.min(target, desired)
              if (gap < 6.6) target = Math.min(target, 0)
            }
          }
        }
        // Yield to the player when they are directly ahead in the lane.
        if (playing) {
          const dx = pPos.x - npc.x
          const dz = pPos.z - npc.z
          const fx = Math.sin(npc.yaw)
          const fz = Math.cos(npc.yaw)
          const ahead = dx * fx + dz * fz
          const lateral = Math.abs(dx * fz - dz * fx)
          if (ahead > 0.5 && ahead < 12 && lateral < 2.35) {
            const pForward = pVel.x * fx + pVel.z * fz
            const desired = pForward < 0 ? 0 : Math.max(0, pForward - 1)
            target = Math.min(target, desired)
            if (ahead < 6.5) target = 0
          }
        }
        if (npc.stun > 0) target = Math.min(target, 1.2)

        const accel = target > npc.speed ? 2.9 : target < npc.speed - 0.2 ? 8.5 : 2.0
        npc.speed = clamp(npc.speed + clamp(target - npc.speed, -accel * dt, accel * dt), 0, npc.maxSpeed)
        npc.s += npc.speed * dt
        path.sample(npc.s, npc.sample)

        // Small positional shove when hit by the player, springs back to lane.
        const springK = 24
        const damping = 6.5
        npc.bumpVX += (-springK * npc.bumpX - damping * npc.bumpVX) * dt
        npc.bumpVZ += (-springK * npc.bumpZ - damping * npc.bumpVZ) * dt
        npc.bumpX += npc.bumpVX * dt
        npc.bumpZ += npc.bumpVZ * dt
        if (Math.abs(npc.bumpX) < 0.001 && Math.abs(npc.bumpVX) < 0.01) {
          npc.bumpX = 0
          npc.bumpVX = 0
        }
        if (Math.abs(npc.bumpZ) < 0.001 && Math.abs(npc.bumpVZ) < 0.01) {
          npc.bumpZ = 0
          npc.bumpVZ = 0
        }

        npc.x = npc.sample.x + npc.bumpX
        npc.z = npc.sample.z + npc.bumpZ
        npc.yaw = npc.sample.yaw
        npc.visual.root.position.set(npc.x, 0.032, npc.z)
        npc.visual.root.rotation.y = npc.yaw
        // Wheels: spin + a subtle visual steering angle taken from the road ahead.
        const aheadSample = path.sample(npc.s + 2.4, _tmpA)
        npc.steer = clamp(normalizeAngle(aheadSample.yaw - npc.yaw) * 1.7, -0.42, 0.42)
        npc.wheelSpin += (npc.speed / npc.visual.style.wheelR) * dt
        applyWheelPose(npc.visual, { spin: npc.wheelSpin, steer: npc.steer, player: false })
      }
    }

    if (!playing) return events

    // Player vs NPC collision resolution (2D oriented bounding boxes).
    for (const npc of npcs) {
      const dx = pPos.x - npc.x
      const dz = pPos.z - npc.z
      if (dx * dx + dz * dz > 42) continue
      if (pPos.y > 4.2) continue
      const hit = player.collideOBB(npc.x, npc.z, npc.yaw, npc.halfW + 0.04, npc.halfL + 0.04)
      if (hit) {
        // Shove the NPC visually and briefly stun it.
        const push = Math.min(0.55, 0.16 + hit.speed * 0.025)
        npc.bumpVX += hit.nx * push * 4.2
        npc.bumpVZ += hit.nz * push * 4.2
        npc.stun = Math.max(npc.stun, 0.65)
        npc.speed *= 0.72
        if (hit.speed > 0.6) {
          events.push({ type: 'collision', npc, ...hit })
        }
      }
    }
    return events
  }

  /** Get the nearest NPC to a world point (used for the fleet inspector / debug). */
  function findNearest(x, z) {
    let best = null
    let bestD = Infinity
    for (const n of npcs) {
      const d = (n.x - x) ** 2 + (n.z - z) ** 2
      if (d < bestD) {
        bestD = d
        best = n
      }
    }
    return best
  }

  return { loops, npcs, update, findNearest }
}
