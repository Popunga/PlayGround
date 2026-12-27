import * as THREE from 'three'
import { mergeColored, makeRng, makeCanvasTexture, groundQuad, clamp } from './utils.js'
import { OCEAN_LEVEL } from './environment.js'

// Deterministic RNG shared by all set dressing.
export const worldRng = makeRng(20260704)

export function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

const SIGN_DEFAULTS = {
  color: '#fff4e2',
  accent: '#ff7a4d',
  bg: 'rgba(11,17,29,0.9)',
  border: null,
  sub: null,
  subColor: '#ffd9a8',
  italic: true,
  weight: 800,
  glow: true,
  letterSpacing: 4,
}

/** Build a canvas-text plane sign. Returns a THREE.Mesh with transparent material. */
export function createSignMesh(text, opts = {}) {
  const o = { ...SIGN_DEFAULTS, ...opts }
  const w = o.w ?? 8
  const h = o.h ?? 2
  const W = 1024
  const H = clamp(Math.round((W * h) / w), 96, 1024)
  const tex = makeCanvasTexture(W, H, (ctx) => {
    ctx.clearRect(0, 0, W, H)
    if (o.bg) {
      roundedRect(ctx, 8, 8, W - 16, H - 16, Math.min(30, H * 0.14))
      ctx.fillStyle = o.bg
      ctx.fill()
      ctx.lineWidth = Math.max(4, H * 0.028)
      ctx.strokeStyle = o.border || o.accent
      ctx.stroke()
    }
    let textTop = H * 0.16
    let textBottom = H * 0.86
    if (o.sub) {
      const subSize = Math.max(18, H * 0.125)
      ctx.font = `600 ${subSize}px "Space Grotesk", "Helvetica Neue", Arial, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = o.subColor
      if ('letterSpacing' in ctx) ctx.letterSpacing = `${Math.max(2, H * 0.025)}px`
      ctx.fillText(o.sub, W / 2, H * 0.2)
      textTop = H * 0.34
      textBottom = H * 0.84
    }
    const availH = textBottom - textTop
    const availW = W * 0.86
    const family = `"Bebas Neue", "Arial Narrow", Impact, "Helvetica Neue", sans-serif`
    let size = availH * 0.95
    const style = `${o.italic ? 'italic ' : ''}${o.weight} ${size}px ${family}`
    ctx.font = style
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${o.letterSpacing * (H / 256)}px`
    const measured = ctx.measureText(text).width
    if (measured > availW) {
      size *= availW / measured
      ctx.font = `${o.italic ? 'italic ' : ''}${o.weight} ${size}px ${family}`
    }
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const cy = (textTop + textBottom) / 2
    if (o.glow) {
      ctx.shadowColor = o.accent
      ctx.shadowBlur = H * 0.11
      ctx.fillStyle = o.color
      ctx.fillText(text, W / 2, cy)
      ctx.fillText(text, W / 2, cy)
    }
    ctx.shadowBlur = 0
    ctx.fillStyle = o.color
    ctx.fillText(text, W / 2, cy)
    // Accent underline
    const barW = W * 0.22
    ctx.fillStyle = o.accent
    roundedRect(ctx, W / 2 - barW / 2, H * 0.89, barW, Math.max(4, H * 0.024), 4)
    ctx.fill()
  })
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    alphaTest: 0.01,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
  mesh.renderOrder = 3
  return mesh
}

function taperedSegment(a, b, r0, r1, color, radial = 6) {
  const start = new THREE.Vector3(...a)
  const end = new THREE.Vector3(...b)
  const dir = end.clone().sub(start)
  const len = dir.length()
  const geo = new THREE.CylinderGeometry(r1, r0, len, radial, 1)
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  const m = new THREE.Matrix4().compose(start.clone().add(end).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))
  geo.applyMatrix4(m)
  return { geo, color }
}

function rampGeometry(w, l, h) {
  const x = w / 2
  const z0 = l / 2
  const z1 = -l / 2
  const A = [-x, 0, z0]
  const B = [x, 0, z0]
  const C = [x, 0, z1]
  const D = [-x, 0, z1]
  const E = [x, h, z1]
  const F = [-x, h, z1]
  const tris = [
    A, B, E, A, E, F, // top slope
    D, F, E, D, E, C, // back
    A, D, C, A, C, B, // bottom
    A, F, D, // left
    B, C, E, // right
  ]
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(), 3))
  geo.computeVertexNormals()
  return geo
}

/**
 * Scene kit: accumulates static geometry into a few merged, vertex-coloured buckets
 * and exposes helpers for signs, palms, props and ramps.
 */
export function createKit(scene, { quality = 'high' } = {}) {
  const buckets = { matte: [], gloss: [], emissive: [], foliage: [] }
  const colliders = []
  const boats = []
  const signs = []
  const rng = worldRng

  function add(bucket, geo, color) {
    buckets[bucket].push({ geo, color })
  }

  function box(bucket, x, y, z, w, h, d, color, rotY = 0) {
    const g = new THREE.BoxGeometry(w, h, d)
    if (rotY) g.rotateY(rotY)
    g.translate(x, y, z)
    add(bucket, g, color)
  }

  function plane(bucket, x, y, z, w, h, color, rotY = 0, rotX = 0) {
    const g = new THREE.PlaneGeometry(w, h)
    if (rotX) g.rotateX(rotX)
    if (rotY) g.rotateY(rotY)
    g.translate(x, y, z)
    add(bucket, g, color)
  }

  function quad(x, z, w, d, y, color, rotY = 0) {
    add('matte', groundQuad(x, z, w, d, y, rotY), color)
  }

  function collider(x, z, w, d, h, { rotY = 0, baseY = 0, type = 'box', l = 0 } = {}) {
    colliders.push({ type, x, z, w, d, l, h, rotY, baseY })
  }

  /** Physics-aligned wedge ramp: high edge faces local -Z, rotated by rotY. */
  function ramp({ x, z, w, l, h, rotY = 0, color = '#ffb23e' }) {
    const topThick = 0.16
    const side = rampGeometry(w, l, h - topThick * 0.3)
    if (rotY) side.rotateY(rotY)
    side.translate(x, 0.055, z)
    add('matte', side, color)

    // Dark grip surface on the slope, lifted slightly along the normal.
    const slope = Math.hypot(l, h)
    const gr = new THREE.PlaneGeometry(w - 0.36, slope - 0.26)
    const Y = new THREE.Vector3(0, h, -l).normalize()
    const Z = new THREE.Vector3(0, l, h).normalize()
    const X = new THREE.Vector3(1, 0, 0)
    const basis = new THREE.Matrix4().makeBasis(X, Y, Z)
    gr.applyMatrix4(basis)
    gr.translate(0, h / 2 + 0.045, 0)
    if (rotY) gr.rotateY(rotY)
    gr.translate(x, 0.055, z)
    add('gloss', gr, '#3a3f48')

    // Side chevrons for a bright, readable stunt look.
    const slopeAngle = Math.atan2(h, l)
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const t = (i + 0.5) / 3
        const g = new THREE.BoxGeometry(0.075, 0.15, l / 6)
        g.rotateX(slopeAngle)
        g.translate(sx * (w / 2 + 0.01), 0.075 + t * h * 0.9, (0.5 - t) * l * 0.88)
        if (rotY) g.rotateY(rotY)
        g.translate(x, 0, z)
        add('matte', g, '#fff0c9')
      }
    }
    collider(x, z, w, 0, h, { rotY, type: 'ramp', l })
  }

  // ------------------------------------------------------------------ signs --
  function sign(text, { x, y, z, w = 8, h = 2, rotY = 0, tiltX = 0, ...opts }) {
    const mesh = createSignMesh(text, { ...opts, w, h })
    mesh.position.set(x, y, z)
    mesh.rotation.set(tiltX, rotY, 0)
    scene.add(mesh)
    signs.push(mesh)
    return mesh
  }

  // ------------------------------------------------------------------ palms --
  function palm(x, z, { height = 6.4, leanX = 0.4, leanZ = -0.3, scale = 1, collide = true, baseY = 0.06 } = {}) {
    const segs = 5
    const tops = []
    for (let i = 0; i <= segs; i++) {
      const t = i / segs
      tops.push([x + leanX * Math.pow(t, 1.7), baseY + height * t, z + leanZ * Math.pow(t, 1.7)])
    }
    const trunkCols = ['#7c5c3c', '#8a6845', '#735438', '#84623f']
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs
      const r0 = (0.3 - 0.14 * t0) * scale
      const r1 = (0.3 - 0.14 * ((i + 1) / segs)) * scale
      const seg = taperedSegment(tops[i], tops[i + 1], r0 * 1.06, r1, trunkCols[i % trunkCols.length])
      add('matte', seg.geo, seg.color)
    }
    const top = tops[segs]
    const crownCols = ['#2f6d3c', '#3b8042', '#4a9046', '#5da049', '#357440']
    const fronds = 9
    for (let k = 0; k < fronds; k++) {
      const az = (k / fronds) * Math.PI * 2 + rng() * 0.35
      const len = (3.1 + rng() * 1.0) * scale
      const droop = (0.9 + rng() * 0.5) * scale
      const lift = 0.55 + rng() * 0.4
      const dir = new THREE.Vector3(Math.cos(az), 0, Math.sin(az))
      const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az))
      const pos = []
      const N = 6
      let prevL = null
      let prevR = null
      for (let j = 0; j <= N; j++) {
        const t = j / N
        const ext = t * len
        const cy = top[1] + lift * Math.sin(t * Math.PI * 0.82) - droop * t * t * len * 0.28
        const cx = top[0] + dir.x * ext * 0.94
        const cz = top[2] + dir.z * ext * 0.94
        const halfW = (0.07 + 0.42 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.04)), 0.75)) * scale * (1 - 0.18 * t)
        const L = [cx - side.x * halfW, cy - halfW * 0.2, cz - side.z * halfW]
        const R = [cx + side.x * halfW, cy - halfW * 0.2, cz + side.z * halfW]
        if (j > 0) {
          pos.push(...prevL, ...prevR, ...L, ...prevR, ...R, ...L)
        }
        prevL = L
        prevR = R
      }
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      g.computeVertexNormals()
      add('foliage', g, crownCols[Math.floor(rng() * crownCols.length)])
    }
    // Husk + coconuts
    const husk = new THREE.SphereGeometry(0.34 * scale, 7, 5)
    husk.translate(top[0], top[1] - 0.05, top[2])
    add('matte', husk, '#6c5a36')
    for (let i = 0; i < 3; i++) {
      const a = i * 2.1 + 0.4
      const nut = new THREE.SphereGeometry(0.17 * scale, 6, 5)
      nut.translate(top[0] + Math.cos(a) * 0.35 * scale, top[1] - 0.28 * scale, top[2] + Math.sin(a) * 0.35 * scale)
      add('matte', nut, '#5a3f26')
    }
    if (collide) collider(x, z, 0.56, 0.56, Math.min(height, 5), { baseY: 0 })
  }

  // ----------------------------------------------------------- beach props --
  function umbrella(x, z, color = '#ff6b57', baseY = 0.03, scale = 1) {
    const pole = new THREE.CylinderGeometry(0.045 * scale, 0.055 * scale, 2.6 * scale, 6)
    pole.translate(x, baseY + 1.3 * scale, z)
    add('matte', pole, '#f3ead9')
    const canopy = new THREE.ConeGeometry(1.85 * scale, 0.72 * scale, 10, 1, false)
    canopy.translate(x, baseY + 2.72 * scale, z)
    add('matte', canopy, color)
    const trim = new THREE.ConeGeometry(1.9 * scale, 0.2 * scale, 10, 1, true)
    trim.translate(x, baseY + 2.43 * scale, z)
    add('matte', trim, '#fff5e8')
    const tip = new THREE.SphereGeometry(0.09 * scale, 6, 5)
    tip.translate(x, baseY + 3.1 * scale, z)
    add('emissive', tip, '#ffe3b3')
  }

  function lounger(x, z, rotY = 0, color = '#f5f0e6') {
    const g = new THREE.BoxGeometry(0.72, 0.14, 1.95)
    g.rotateX(-0.08)
    g.rotateY(rotY)
    g.translate(x, 0.36, z)
    add('matte', g, color)
    const back = new THREE.BoxGeometry(0.72, 0.5, 0.14)
    back.rotateX(-0.55)
    back.rotateY(rotY)
    const off = new THREE.Vector3(0, 0.62, -1.0).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY)
    back.translate(x + off.x, off.y, z + off.z)
    add('matte', back, color)
    const towel = new THREE.BoxGeometry(0.68, 0.035, 0.95)
    towel.rotateX(-0.08)
    towel.rotateY(rotY)
    towel.translate(x, 0.45, z + 0.35)
    add('matte', towel, '#ff7e6b')
  }

  function beachSet(x, z, color) {
    umbrella(x, z, color, 0.035, 1)
    const offs = [
      [1.25, 0.5, 0.2],
      [-1.25, -0.4, -0.15],
    ]
    offs.forEach(([dx, dz, extra], i) => {
      if (i === 1) return
      const a = rng() * 0.7 - 0.35
      const px = x + dx * Math.cos(a) - dz * Math.sin(a)
      const pz = z + dx * Math.sin(a) + dz * Math.cos(a)
      lounger(px, pz, a + Math.PI / 2, '#f6f1e7')
      const towel = groundQuad(px - 0.1, pz + 1.9, 0.95, 1.8, 0.034, a)
      add('matte', towel, ['#19b3ad', '#ffd24b', '#ff7d94', '#8e7bff'][Math.floor(rng() * 4)])
    })
  }

  function surfboard(x, z, rotY, rotZ, color) {
    const g = new THREE.SphereGeometry(0.36, 8, 5)
    g.scale(0.34, 2.3, 0.08)
    g.rotateZ(rotZ)
    g.rotateY(rotY)
    g.translate(x, 1.15, z)
    add('gloss', g, color)
  }

  function bush(x, z, sx = 1.1, sy = 0.8, sz = 1.1, color = '#4d8c49', baseY = 0.05) {
    const g = new THREE.IcosahedronGeometry(1, 1)
    g.scale(sx, sy, sz)
    g.rotateY(rng() * 3)
    g.translate(x, baseY + sy * 0.72, z)
    add('foliage', g, color)
  }

  function bench(x, z, rotY = 0, color = '#c9774f') {
    box('matte', x, 0.5, z, 1.9, 0.12, 0.55, color, rotY)
    const back = new THREE.BoxGeometry(1.9, 0.5, 0.1)
    back.translate(0, 0.86, -0.26)
    back.rotateY(rotY)
    const off = new THREE.Vector3(0, 0, -0.26).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY)
    back.translate(x - off.x, 0, z - off.z)
    add('matte', back, color)
    for (const sx of [-0.8, 0.8]) {
      const leg = new THREE.BoxGeometry(0.1, 0.48, 0.5)
      leg.rotateY(rotY)
      const o = new THREE.Vector3(sx, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY)
      leg.translate(x + o.x, 0.26, z + o.z)
      add('matte', leg, '#2c3038')
    }
  }

  /** Street lamp; arm faces +X before rotation (rotY = 0 lights toward +X). */
  function lamp(x, z, rotY = 0, height = 6.6) {
    const base = new THREE.CylinderGeometry(0.16, 0.22, 0.5, 8)
    base.translate(x, 0.3, z)
    add('matte', base, '#2c313a')
    const pole = new THREE.CylinderGeometry(0.075, 0.115, height, 8)
    pole.translate(x, 0.5 + height / 2, z)
    add('matte', pole, '#343a45')
    const dir = new THREE.Vector3(Math.cos(rotY), 0, -Math.sin(rotY))
    const top = new THREE.Vector3(x, 0.5 + height, z)
    const armEnd = top.clone().addScaledVector(dir, 2.0).add(new THREE.Vector3(0, 0.28, 0))
    const a = [top.x, top.y, top.z]
    const b = [armEnd.x, armEnd.y, armEnd.z]
    const arm = taperedSegment(a, b, 0.065, 0.05, '#343a45', 6)
    add('matte', arm.geo, arm.color)
    const head = new THREE.BoxGeometry(1.15, 0.16, 0.42)
    head.rotateY(rotY)
    head.translate(armEnd.x + dir.x * 0.35, armEnd.y, armEnd.z + dir.z * 0.35)
    add('matte', head, '#252a32')
    const lens = new THREE.BoxGeometry(0.86, 0.07, 0.3)
    lens.rotateY(rotY)
    lens.translate(armEnd.x + dir.x * 0.35, armEnd.y - 0.1, armEnd.z + dir.z * 0.35)
    add('emissive', lens, '#ffe1a6')
  }

  // --------------------------------------------------------------- sailboats --
  function boat(x, z, { hull = '#f6efe2', accent = '#ff6b57', sail = '#fff3dd', yaw = 0.6, len = 7.5 } = {}) {
    const group = new THREE.Group()
    const parts = []
    const b = (bx, by, bz, w, h, d, col) => {
      const g = new THREE.BoxGeometry(w, h, d)
      g.translate(bx, by, bz)
      parts.push({ geo: g, color: col })
    }
    // Hull: stacked slabs give a simple sleek shape.
    b(0, 0.55, 0, len, 0.85, 2.3, hull)
    b(0, 0.28, 0, len * 0.72, 0.5, 1.8, hull)
    b(len * 0.5, 0.65, 0, 1.3, 0.3, 1.5, hull)
    b(0, 1.0, 0, len * 0.94, 0.14, 2.36, accent)
    b(-len * 0.12, 1.75, 0, len * 0.3, 0.9, 1.5, '#fbf6ee')
    const hullMesh = new THREE.Mesh(
      mergeColored(parts),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.15, envMapIntensity: 1.1 })
    )
    parts.forEach((p) => p.geo.dispose())
    hullMesh.castShadow = false
    group.add(hullMesh)

    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.09, 10, 6),
      new THREE.MeshStandardMaterial({ color: '#d8c9ae', roughness: 0.4, metalness: 0.4 })
    )
    mast.position.set(0.4, 6, 0)
    group.add(mast)

    // Triangular mainsail (double sided).
    const tri = new THREE.BufferGeometry()
    tri.setAttribute('position', new THREE.Float32BufferAttribute([0.4, 10.2, 0, 0.4, 1.6, 0, -3.9, 1.8, 0.2], 3))
    tri.computeVertexNormals()
    const sailMesh = new THREE.Mesh(
      tri,
      new THREE.MeshStandardMaterial({ color: sail, roughness: 0.8, side: THREE.DoubleSide, emissive: '#5a2f18', emissiveIntensity: 0.22 })
    )
    group.add(sailMesh)
    const jib = new THREE.BufferGeometry()
    jib.setAttribute('position', new THREE.Float32BufferAttribute([0.4, 8.8, 0, 0.4, 1.5, 0, 3.9, 1.6, 0.1], 3))
    jib.computeVertexNormals()
    group.add(new THREE.Mesh(jib, new THREE.MeshStandardMaterial({ color: '#ffe7c9', roughness: 0.8, side: THREE.DoubleSide })))

    group.position.set(x, OCEAN_LEVEL, z)
    group.rotation.y = yaw
    scene.add(group)
    boats.push({ group, baseY: OCEAN_LEVEL, phase: rng() * 6.28, yaw })
  }

  function update(time) {
    for (const b of boats) {
      b.group.position.y = b.baseY + Math.sin(time * 0.8 + b.phase) * 0.09 - 0.1
      b.group.rotation.z = Math.sin(time * 0.62 + b.phase) * 0.035
      b.group.rotation.x = Math.cos(time * 0.5 + b.phase * 1.3) * 0.025
      b.group.rotation.y = b.yaw + Math.sin(time * 0.13 + b.phase) * 0.05
    }
  }

  // ---------------------------------------------------------------- finalize --
  function finalize() {
    const matteMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.02, envMapIntensity: 0.55 })
    const glossMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16, metalness: 0.8, envMapIntensity: 1.45 })
    const emissiveMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: true })
    const foliageMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.74,
      metalness: 0.0,
      side: THREE.DoubleSide,
      envMapIntensity: 0.45,
    })
    const mats = { matte: matteMat, gloss: glossMat, emissive: emissiveMat, foliage: foliageMat }
    const meshes = {}
    for (const key of Object.keys(buckets)) {
      if (!buckets[key].length) continue
      const geo = mergeColored(buckets[key])
      buckets[key].forEach((p) => p.geo.dispose())
      const mesh = new THREE.Mesh(geo, mats[key])
      mesh.name = `world-${key}`
      mesh.castShadow = key === 'matte' || key === 'gloss' || key === 'foliage'
      mesh.receiveShadow = key === 'matte' || key === 'gloss' || key === 'foliage'
      mesh.frustumCulled = false
      scene.add(mesh)
      meshes[key] = mesh
    }
    return { meshes, mats }
  }

  return {
    buckets,
    colliders,
    boats,
    signs,
    rng,
    add,
    box,
    plane,
    quad,
    collider,
    ramp,
    sign,
    palm,
    umbrella,
    lounger,
    beachSet,
    surfboard,
    bush,
    bench,
    lamp,
    boat,
    update,
    finalize,
  }
}
