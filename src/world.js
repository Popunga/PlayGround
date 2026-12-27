import * as THREE from 'three'
import { ROAD_LINES, BLOCKS, GATES, WORLD } from './config.js'
import { createKit } from './kit.js'
import { addOffice, addGlassTower, addDecoTower, addArch, addCylinder } from './buildings.js'
import { addBackdrop } from './backdrop.js'
import { makeCanvasTexture } from './utils.js'

// ------------------------------------------------------------------ roads ----
function buildRoads(kit) {
  const { quad } = kit
  const V = ROAD_LINES.vertical
  const H = ROAD_LINES.horizontal
  const asphaltV = '#2b2e35'
  const asphaltH = '#2e3139'

  for (const v of V) {
    quad(v.x, (v.z0 + v.z1) / 2, v.width, v.z1 - v.z0, 0.02, asphaltV)
    // Subtle darker wheel tracks
    for (const sx of [-1, 1]) quad(v.x + sx * v.width * 0.24, (v.z0 + v.z1) / 2, 1.0, v.z1 - v.z0 - 14, 0.022, '#282b31')
  }
  for (const h of H) {
    quad((h.x0 + h.x1) / 2, h.z, h.x1 - h.x0, h.width, 0.026, asphaltH)
    for (const sz of [-1, 1]) quad((h.x0 + h.x1) / 2, h.z + sz * h.width * 0.24, h.x1 - h.x0 - 14, 1.0, 0.028, '#2a2d34')
  }

  // Dashed centre lines (skipping intersections)
  const dash = (x, z, w, d, c = '#efe5cf') => quad(x, z, w, d, 0.036, c)
  for (const v of V) {
    for (let z = v.z0 + 2.5; z < v.z1 - 1; z += 5.4) {
      const nearCross = H.some((h) => Math.abs(z - h.z) < h.width / 2 + 3.2)
      if (nearCross) continue
      dash(v.x, z, 0.18, 2.4)
    }
    // Edge lines
    for (const sx of [-1, 1]) {
      const x = v.x + sx * (v.width / 2 - 0.42)
      for (const [zA, zB] of segmentIntervals(v.z0, v.z1, H.map((h) => [h.z - h.width / 2 - 4.0, h.z + h.width / 2 + 4.0]))) {
        quad(x, (zA + zB) / 2, 0.13, zB - zA, 0.034, '#d9d2c2')
      }
    }
  }
  for (const h of H) {
    for (let x = h.x0 + 2.5; x < h.x1 - 1; x += 5.4) {
      const nearCross = V.some((v) => Math.abs(x - v.x) < v.width / 2 + 3.2)
      if (nearCross) continue
      dash(x, h.z, 2.4, 0.18)
    }
    for (const sz of [-1, 1]) {
      const z = h.z + sz * (h.width / 2 - 0.42)
      for (const [xA, xB] of segmentIntervals(h.x0, h.x1, V.map((v) => [v.x - v.width / 2 - 4.0, v.x + v.width / 2 + 4.0]))) {
        quad((xA + xB) / 2, z, xB - xA, 0.13, 0.034, '#d9d2c2')
      }
    }
  }

  // Zebra crossings on all four approaches of every intersection.
  for (const v of V) {
    for (const h of H) {
      const roadHalf = h.width / 2
      const vHalf = v.width / 2
      // Crossing the vertical road, north and south of the junction
      for (const sz of [-1, 1]) {
        const z = h.z + sz * (roadHalf + 1.9)
        const n = Math.floor((v.width - 2.0) / 1.05)
        const start = -((n - 1) * 1.05) / 2
        for (let i = 0; i < n; i++) quad(v.x + start + i * 1.05, z, 0.56, 2.7, 0.045, '#f4eddd')
      }
      // Crossing the horizontal road, east and west of the junction
      for (const sx of [-1, 1]) {
        const x = v.x + sx * (vHalf + 1.9)
        const n = Math.floor((h.width - 2.0) / 1.05)
        const start = -((n - 1) * 1.05) / 2
        for (let i = 0; i < n; i++) quad(x, h.z + start + i * 1.05, 2.7, 0.56, 0.045, '#f4eddd')
      }
      // Stop line for traffic arriving from the south, east, west and north
      quad(v.x + v.width * 0.25, h.z + roadHalf + 3.5, v.width * 0.42, 0.32, 0.044, '#efe6d4')
      quad(v.x - v.width * 0.25, h.z - roadHalf - 3.5, v.width * 0.42, 0.32, 0.044, '#efe6d4')
      quad(v.x - vHalf - 3.5, h.z - h.width * 0.25, 0.32, h.width * 0.42, 0.044, '#efe6d4')
      quad(v.x + vHalf + 3.5, h.z + h.width * 0.25, 0.32, h.width * 0.42, 0.044, '#efe6d4')
    }
  }
}

/** Intervals of [a,b] excluding sorted holes. */
function segmentIntervals(a, b, holes) {
  const out = []
  let cur = a
  const sorted = holes.slice().sort((p, q) => p[0] - q[0])
  for (const [h0, h1] of sorted) {
    if (h1 <= cur || h0 >= b) continue
    if (h0 > cur) out.push([cur, Math.min(h0, b)])
    cur = Math.max(cur, h1)
  }
  if (cur < b) out.push([cur, b])
  return out
}

// ------------------------------------------------------------------ blocks ---
function buildBlockBases(kit) {
  const { quad } = kit
  const inner = {
    hotel: '#d9c7b1', tower: '#ddd2c4', stunt: '#3a3d44', city: '#c1b9aa', park: '#7ca95d', skyline: '#cbc3b5',
  }
  for (const b of BLOCKS) {
    const w = b.x1 - b.x0
    const d = b.z1 - b.z0
    const cx = (b.x0 + b.x1) / 2
    const cz = (b.z0 + b.z1) / 2
    quad(cx, cz, w, d, 0.05, '#c8c0b2')
    // Paver joints around the perimeter
    quad(cx, b.z0 + 1.5, w, 2.3, 0.056, '#b4ab9d')
    quad(cx, b.z1 - 1.5, w, 2.3, 0.056, '#b4ab9d')
    quad(b.x0 + 1.5, cz, 2.3, d, 0.056, '#b4ab9d')
    quad(b.x1 - 1.5, cz, 2.3, d, 0.056, '#b4ab9d')
    quad(cx, cz, w - 4.6, d - 4.6, 0.06, inner[b.kind] || '#bdb7ab')
  }
  // Outer promenades beyond the side avenues and behind Skyline Ridge
  quad(-120.5, -40, 5.5, 142, 0.05, '#bfb7a9')
  quad(120.5, -40, 5.5, 142, 0.05, '#bfb7a9')
  quad(0, -109.5, 256, 7, 0.05, '#bfb7a9')
}

// ------------------------------------------------------------- hotel block ---
function buildHotelBlock(kit) {
  const { palm, box, quad, collider, umbrella, lounger, beachSet } = kit
  const hotel = addDecoTower(kit, {
    x: -56, z: -9.0, w: 28, d: 14, h: 27,
    wall: '#f8e3cd', trim: '#fff7ed', accent: '#ef7d62',
    baseH: 4.9, balconies: ['S'], neon: '#ff7b93', neon2: '#ffd36e',
    litProb: 0.34, crownH: 7.5,
  })
  // Rooftop sign frame + sign
  const signY = hotel.top + 2.6
  const signZ = -9.0 + 6.2
  box('matte', -56, signY, signZ - 0.42, 12.6, 3.0, 0.3, '#1a1c22')
  for (const sx of [-1, 1]) box('matte', -56 + sx * 4.6, signY - 1.4, signZ - 0.5, 0.26, 3.6, 0.26, '#3a3f48')
  kit.sign('HOTEL SOLARIS', {
    x: -56, y: signY, z: signZ - 0.22, w: 11.8, h: 2.5,
    sub: 'BEACH CLUB · POOL · SUNSET BAR', accent: '#ff8f6d', color: '#fff2dc',
    bg: 'rgba(20,13,20,0.9)', italic: true,
  })

  // Pool courtyard
  quad(-56, 7.5, 25, 14.4, 0.066, '#ecdcc5')
  // Pool basin + coping
  collider(-57, 7.5, 16.0, 8.0, 0.62)
  box('matte', -57, 0.13, 7.5, 16.8, 0.1, 8.8, '#f8f1e4')
  const water = new THREE.PlaneGeometry(15.2, 7.2)
  water.rotateX(-Math.PI / 2)
  water.translate(-57, 0.12, 7.5)
  kit.add('gloss', water, '#22b7d6')
  // Lane lines & floating ring
  for (const dz of [-2.0, 0, 2.0]) quad(-57, 7.5 + dz, 14.4, 0.1, 0.13, '#bff2fa')
  const floatRing = new THREE.TorusGeometry(0.62, 0.2, 6, 14)
  floatRing.rotateX(Math.PI / 2)
  floatRing.translate(-52.2, 0.2, 9.2)
  kit.add('matte', floatRing, '#ff7d6b')
  // Pool umbrellas / loungers
  for (const [ux, uz, col] of [[-68.6, 3.4, '#ffcf5a'], [-68.6, 11.6, '#ff7d6b'], [-45.4, 3.6, '#1fc3b8'], [-45.4, 11.4, '#ffcf5a']]) {
    umbrella(ux, uz, col, 0.07, 0.92)
  }
  for (const [lx, lz, rot] of [[-66.2, 8.2, 0], [-66.2, 6.4, 0], [-47.8, 9.8, Math.PI], [-47.8, 8.0, Math.PI]]) lounger(lx, lz, rot, '#f6f1e7')

  // West poolside pavilion
  box('matte', -73.8, 2.75, 5.6, 5.0, 5.5, 10.0, '#f8e3cd')
  box('matte', -73.8, 5.68, 5.6, 6.0, 0.38, 11.0, '#ef7d62')
  box('matte', -71.2, 3.7, 5.6, 0.35, 0.25, 8.8, '#fff7ed')
  for (const dz of [-2.6, 2.6]) {
    kit.plane('emissive', -71.26, 1.9, 5.6 + dz, 3.0, 2.3, '#ffd28c', -Math.PI / 2)
    box('matte', -71.2, 1.96, 5.6 + dz, 0.12, 2.5, 0.16, '#2a2e35')
  }
  box('matte', -71.1, 2.9, 5.6, 0.9, 0.16, 8.8, '#1fc3b8')
  collider(-73.8, 5.6, 5.2, 10.2, 5.9)

  palm(-75.2, 0.2, { height: 6.9, leanX: 0.8, leanZ: 0.4 })
  palm(-75.4, 12.2, { height: 7.6, leanX: 0.7, leanZ: -0.5 })
  palm(-37.2, 12.4, { height: 7.2, leanX: -0.6, leanZ: -0.3 })
  palm(-36.6, -0.8, { height: 6.4, leanX: -0.5, leanZ: 0.4 })
  palm(-62.5, 14.2, { height: 6.2, leanX: 0.3, leanZ: -0.5 })
  palm(-49.5, 14.4, { height: 6.6, leanX: 0.2, leanZ: -0.7 })
  kit.bush(-71.6, 12.4, 1.2, 0.8, 1.2, '#4d8c49')
  kit.bush(-70.4, 12.8, 0.9, 0.65, 0.9, '#5b9a52')
  kit.bench(-43.6, 13.2, Math.PI, '#c9774f')
  kit.bench(-38.4, 8.6, -Math.PI / 2, '#c9774f')
}

// -------------------------------------------------------------- tower block --
function buildTowerBlock(kit) {
  const { box, quad, palm, collider, umbrella, lounge } = kit
  addGlassTower(kit, {
    x: -8.5, z: -7.8, w: 14.5, d: 14.0, h: 44,
    podium: 6.2, tint: '#1b7fa1', trim: '#f2e9da', fin: '#fcf5ea', accent: '#ffc45a',
    crown: 7.5, spire: 10, litProb: 0.16,
  })
  // Fountain
  const base = new THREE.CylinderGeometry(3.15, 3.3, 0.56, 28)
  base.translate(7.6, 0.35, -6.2)
  kit.add('matte', base, '#f1e6d6')
  const water = new THREE.CylinderGeometry(2.75, 2.75, 0.08, 28)
  water.translate(7.6, 0.65, -6.2)
  kit.add('gloss', water, '#2cc3dc')
  addCylinder(kit, 'matte', 7.6, 1.15, -6.2, 0.28, 0.45, 1.1, '#f8efe0', 10)
  const bowl = new THREE.CylinderGeometry(1.05, 0.35, 0.28, 18)
  bowl.translate(7.6, 1.78, -6.2)
  kit.add('matte', bowl, '#fff8ec')
  const jet = new THREE.CylinderGeometry(0.09, 0.16, 1.3, 8)
  jet.translate(7.6, 2.5, -6.2)
  kit.add('gloss', jet, '#9cecff')
  collider(7.6, -6.2, 6.7, 6.7, 1.4)

  // Chroma colour-pillar installation
  const pillarCols = ['#ff5d5d', '#ff9f43', '#ffd93d', '#2ecc71', '#2ea8ff', '#a55eea']
  pillarCols.forEach((c, i) => {
    const px = 8.4 + i * 1.85
    const h = [4.4, 5.2, 6.0, 6.6, 5.6, 4.7][i]
    box('gloss', px, h / 2 + 0.05, -8.8, 0.95, h, 0.95, c)
    box('matte', px, 0.3, -8.8, 1.35, 0.55, 1.35, '#f5ecdd')
    box('emissive', px, h + 0.14, -8.8, 1.0, 0.12, 1.0, '#fff3d4')
  })
  collider(13.0, -8.8, 11.6, 1.3, 6.6)
  // Plinth under the installation
  box('matte', 13.0, 0.09, -8.8, 12.2, 0.12, 2.0, '#f1e6d6')

  // Cafe kiosk on the west side of the plaza
  box('matte', -10.8, 1.75, 10.0, 6.2, 3.5, 4.2, '#f7eddc')
  box('matte', -10.8, 3.62, 10.0, 7.2, 0.3, 5.2, '#1fc3b8')
  box('emissive', -10.8, 3.86, 10.0, 6.0, 0.14, 4.0, '#ffd899')
  kit.plane('emissive', -7.66, 1.9, 10.0, 3.2, 2.3, '#ffd28c', Math.PI / 2)
  box('matte', -7.64, 1.95, 10.0, 0.12, 2.5, 0.16, '#2a2e35')
  box('matte', -7.35, 3.0, 10.0, 0.95, 0.15, 4.4, '#ff8a5c')
  collider(-10.8, 10.0, 6.4, 4.4, 3.9)
  // Cafe tables
  for (const [tx, tz, col] of [[-3.2, 10.6, '#ff7d6b'], [-1.2, 12.9, '#ffd24b']]) {
    umbrella(tx, tz, col, 0.06, 0.72)
  }

  // Plaza entrance arch (south)
  addArch(kit, {
    x: 13.0, z: 14.4, rotY: 0, width: 10.6, height: 5.2,
    post: '#f8efe2', accent: '#1fc3b8',
    signText: 'CHROMA PLAZA',
    signOpts: { w: 9.2, h: 1.75, sub: 'COLOR IN MOTION', accent: '#27d5cf', color: '#fff6e6', bg: 'rgba(9,21,31,0.92)' },
  })
  // Light poles and benches
  kit.lamp(-1.2, 5.2, Math.PI / 2, 5.4)
  kit.lamp(18.4, -2.2, -Math.PI / 2, 5.4)
  kit.bench(2.6, 11.0, Math.PI, '#c9774f')
  kit.bench(17.3, 4.6, -Math.PI / 2, '#c9774f')
  kit.bench(3.4, -1.4, Math.PI / 2, '#1fb7b0')

  // Palms & planters in generous pots
  const planterPalm = (px, pz, h, lx, lz) => {
    box('matte', px, 0.38, pz, 2.0, 0.72, 2.0, '#f1e6d6')
    box('foliage', px, 0.82, pz, 1.5, 0.25, 1.5, '#4d8c49')
    palm(px, pz, { height: h, leanX: lx, leanZ: lz, baseY: 0.8 })
  }
  planterPalm(18.6, 13.0, 6.4, -0.4, -0.5)
  planterPalm(-18.9, 13.2, 6.8, 0.5, -0.4)
  planterPalm(19.0, -12.6, 6.0, -0.4, 0.3)
  planterPalm(-19.2, -12.2, 6.6, 0.5, 0.3)
  planterPalm(2.2, -13.0, 5.8, 0.4, 0.4)
  kit.bush(-16.2, 8.2, 1.2, 0.8, 1.2, '#4d8c49')
  kit.bush(-15.0, 8.6, 0.9, 0.7, 0.9, '#dd5c7c')
  kit.bush(16.0, -14.0, 1.2, 0.7, 1.2, '#4d8c49')
  kit.bush(-3.6, -13.6, 1.3, 0.8, 1.3, '#e8c04a')

  // Mural-style colour stripes on the plaza floor in front of the arch
  const stripeCols = ['#ff6b6b', '#ffb84d', '#ffe066', '#59d98c', '#4db8ff', '#b07bff']
  stripeCols.forEach((c, i) => quad(13.0 + (i - 2.5) * 1.25, 11.9, 0.72, 2.2, 0.07, c))
  void lounge
  void palm
  void umbrella
}

// -------------------------------------------------------------- stunt block --
function buildStuntBlock(kit) {
  const { box, quad, palm, collider, ramp, lamp } = kit
  // Clean asphalt pad
  quad(56, -0.8, 41.6, 32.2, 0.064, '#343841')
  quad(56, -0.8, 39.8, 30.4, 0.066, '#30343c')

  // Landing zone ring at the elevated gate
  const ring = new THREE.RingGeometry(4.0, 4.45, 40)
  ring.rotateX(-Math.PI / 2)
  ring.translate(52, 0.074, -8.5)
  kit.add('emissive', ring, '#ffc94d')
  const ring2 = new THREE.RingGeometry(2.0, 2.2, 32)
  ring2.rotateX(-Math.PI / 2)
  ring2.translate(52, 0.074, -8.5)
  kit.add('emissive', ring2, '#ff8a5c')

  // Checkered start strip + lane arrows
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 2; j++) {
      quad(49.6 + i * 0.86, 11.8 + j * 0.86, 0.84, 0.84, 0.072, (i + j) % 2 === 0 ? '#f5efe1' : '#1d2026')
    }
  }
  for (const z of [9.6, 7.9]) {
    quad(51.45, z, 1.35, 0.34, 0.072, '#ffd24a', 0.58)
    quad(53.55, z, 1.35, 0.34, 0.072, '#ffd24a', -0.58)
  }
  // Numbered lane markers
  const laneMarks = [
    [52, 6.2, 4.6, 0.5, '#ffd24a'],
    [64, -4.4, 4.2, 0.5, '#ff8a6b'],
    [70.5, -6.2, 3.6, 0.44, '#3fd9cb'],
  ]
  for (const [mx, mz, mw, md, mc] of laneMarks) quad(mx, mz, mw, md, 0.072, mc)

  // Ramps (physics + visual)
  ramp({ x: 52, z: 1.5, w: 6.2, l: 7.0, h: 2.0, rotY: 0, color: '#ffb23e' })
  ramp({ x: 64, z: 0.2, w: 5.6, l: 6.4, h: 1.7, rotY: Math.PI, color: '#ff6b5a' })
  ramp({ x: 70.5, z: -10.5, w: 4.6, l: 5.2, h: 1.15, rotY: 0, color: '#26c6b8' })

  // Shipping containers
  const container = (cx, cz, w, h, d, color, baseY, stripe) => {
    box('matte', cx, baseY + h / 2, cz, w, h, d, color)
    const long = w > d ? w : d
    const n = Math.floor(long / 1.1)
    for (let i = 0; i < n; i++) {
      const t = -long / 2 + 0.5 + i * (long / n)
      if (w > d) box('matte', cx + t, baseY + h / 2, cz, 0.18, h - 0.3, d + 0.12, stripe)
      else box('matte', cx, baseY + h / 2, cz + t, w + 0.12, h - 0.3, 0.18, stripe)
    }
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz2 of [-1, 1]) {
          box('matte', cx + sx * (w / 2 - 0.2), baseY + h / 2 + sy * (h / 2 - 0.2), cz + sz2 * (d / 2 - 0.2), 0.42, 0.42, 0.42, '#2a2e35')
        }
      }
    }
  }
  container(38.9, 7.0, 3.0, 2.8, 8.2, '#ff6b57', 0.06, '#ff8a78')
  collider(38.9, 7.0, 3.0, 8.2, 2.9)
  container(73.2, 7.0, 3.0, 2.8, 8.6, '#17b6b0', 0.06, '#3fd9cb')
  collider(73.2, 7.0, 3.0, 8.6, 2.9)
  container(41.8, -14.6, 8.0, 2.7, 2.9, '#ffd24a', 0.06, '#ffe27a')
  container(41.8, -14.6, 8.0, 2.7, 2.9, '#7a5cf0', 2.76, '#987ffb')
  collider(41.8, -14.6, 8.0, 2.9, 5.5)

  // Tyre stacks
  const tyre = (tx, tz, n = 3) => {
    for (let i = 0; i < n; i++) {
      const g = new THREE.CylinderGeometry(0.52, 0.52, 0.32, 12)
      g.translate(tx, 0.26 + i * 0.34, tz)
      kit.add('matte', g, i % 2 ? '#1b1e23' : '#24272d')
    }
  }
  for (const [tx, tz, n] of [
    [36.2, 13.9, 3], [37.6, 14.2, 2], [35.8, 12.2, 2],
    [76.4, 14.2, 3], [76.2, 12.8, 2], [47.4, 13.9, 2], [56.8, 14.1, 2],
    [36.1, -11.8, 2], [76.3, -14.8, 3], [76.1, -13.2, 2], [46.4, -13.0, 2],
  ]) tyre(tx, tz, n)

  // Floodlight poles
  lamp(37.4, -16.6, 0.5, 8.6)
  lamp(75.0, -16.6, 2.5, 8.6)
  lamp(76.0, 15.0, 3.4, 8.6)
  lamp(48.2, 15.6, 1.2, 7.8)

  // Entrance arch on the south side aligned with ramp B
  addArch(kit, {
    x: 64.0, z: 15.0, rotY: 0, width: 12.0, height: 5.6,
    post: '#fff3e2', accent: '#ff7a4d',
    signText: 'STUNT LOT',
    signOpts: { w: 9.6, h: 1.85, sub: 'CATCH SOME AIR', accent: '#ff8a4d', color: '#fff5e2', bg: 'rgba(17,14,22,0.92)' },
  })

  palm(36.0, -17.0, { height: 6.2, leanX: 0.4, leanZ: 0.5 })
  palm(76.6, 14.9, { height: 6.6, leanX: -0.3, leanZ: -0.6 })
  palm(76.5, -17.1, { height: 6.0, leanX: -0.4, leanZ: 0.5 })
  kit.bush(35.8, 15.2, 1.0, 0.7, 1.0, '#4d8c49')
  void palm
}

// ---------------------------------------------------------------- city west --
function buildCityWest(kit) {
  const { box, quad, palm, collider, palm: p } = kit
  addOffice(kit, {
    x: -65, z: -49, w: 18, d: 20, h: 23,
    wall: '#f5e4cd', trim: '#fff7ec', accent: '#ef7d62', baseH: 4.8, litProb: 0.3,
  })
  addDecoTower(kit, {
    x: -45.5, z: -50.5, w: 13, d: 16, h: 18,
    wall: '#bfe7de', trim: '#f8fcfa', accent: '#19b3ad', neon: '#27d6cf', neon2: '#ffd86b',
    crownH: 5.5, baseH: 4.4, litProb: 0.3,
  })
  // Billboard on the roof of the office, facing Chroma Street
  const roofY = 23.7
  box('matte', -65, roofY + 2.6, -38.2, 14.8, 3.3, 0.32, '#161a22')
  for (const sx of [-1, 0, 1]) box('matte', -65 + sx * 5.2, roofY + 0.8, -38.55, 0.3, 1.8, 0.3, '#363c47')
  for (const sx of [-1, 1]) {
    const bar = new THREE.BoxGeometry(0.3, 2.6, 0.3)
    bar.rotateX(-0.32)
    bar.translate(-65 + sx * 5.2, roofY + 1.25, -38.05)
    kit.add('matte', bar, '#363c47')
  }
  kit.sign('CHROMA COAST', {
    x: -65, y: roofY + 2.6, z: -38.0, w: 14.0, h: 2.9,
    sub: '56 COATS · ONE COAST', accent: '#ff8a5c', color: '#fff3df',
    bg: 'rgba(14,18,28,0.96)', italic: true,
  })

  // South parking court
  quad(-46.5, -35.2, 15.0, 6.0, 0.068, '#3b3e45')
  for (let i = 0; i < 5; i++) quad(-52.8 + i * 3.0, -35.2, 0.12, 5.2, 0.072, '#eee4d0')
  // Colourful café umbrellas in the courtyard
  kit.umbrella(-38.8, -35.2, '#ff7d6b', 0.07, 0.85)
  kit.lounger(-37.2, -36.6, 0.2, '#f6f1e7')
  kit.bench(-52.2, -33.2, 0, '#c9774f')
  palm(-76.1, -33.2, { height: 7.0, leanX: 0.6, leanZ: -0.5 })
  palm(-36.2, -32.4, { height: 6.6, leanX: -0.4, leanZ: -0.5 })
  palm(-54.6, -59.9, { height: 6.2, leanX: 0.3, leanZ: 0.5 })
  palm(-76.0, -60.2, { height: 6.8, leanX: 0.5, leanZ: 0.4 })
  kit.bush(-57.4, -33.4, 1.15, 0.75, 1.15, '#4d8c49')
  kit.bush(-58.6, -33.8, 0.85, 0.6, 0.85, '#e86a84')
}

// ------------------------------------------------------------------- park ----
function buildPark(kit) {
  const { quad, box, palm, collider, bench, bush, lamp } = kit
  const pathCol = '#e4d6b8'
  const pathEdge = '#cdbb98'

  // Main paths (drawn slightly above the lawn pad)
  quad(8, -40.5, 5.2, 21, 0.07, pathCol) // north entrance down to the junction
  quad(8, -50.5, 5.2, 5.5, 0.07, pathCol)
  quad(-0.0, -44.9, 44, 5.6, 0.071, pathCol) // east-west promenade
  // Curved-ish southern exit from (8,-52) to (3.6,-62)
  const dx = 3.6 - 8
  const dz = -62 + 52
  const len = Math.hypot(dx, dz)
  const ang = Math.atan2(dx, dz)
  quad(8 + dx / 2, -52 + dz / 2, 5.2, len + 0.4, 0.07, pathCol, ang)
  quad(3.6, -61.4, 5.2, 1.6, 0.071, pathCol)
  // Path edging lines
  for (const sx of [-1, 1]) {
    quad(8 + sx * 2.75, -41, 0.18, 20, 0.073, pathEdge)
    quad(0.0, -44.9 + sx * 2.95, 43.6, 0.18, 0.074, pathEdge)
  }

  // Pond
  const pondRim = new THREE.RingGeometry(4.1, 5.25, 36)
  pondRim.rotateX(-Math.PI / 2)
  pondRim.scale(1.14, 1, 0.82)
  pondRim.translate(-11, 0.074, -36.2)
  kit.add('matte', pondRim, '#d8c7a6')
  const pond = new THREE.CircleGeometry(4.15, 36)
  pond.rotateX(-Math.PI / 2)
  pond.scale(1.14, 1, 0.82)
  pond.translate(-11, 0.08, -36.2)
  kit.add('gloss', pond, '#2bb7d2')
  // Lily pads
  for (const [lx, lz, r] of [[-13.2, -35.2, 0.45], [-9.3, -37.4, 0.36], [-11.6, -38.2, 0.3]]) {
    const pad = new THREE.CircleGeometry(r, 8)
    pad.rotateX(-Math.PI / 2)
    pad.translate(lx, 0.095, lz)
    kit.add('foliage', pad, '#4f9a4b')
  }
  collider(-11, -36.2, 11.2, 8.0, 0.55)

  // Fountain on the lawn
  const fx = -2.4
  const fz = -52.2
  const basin = new THREE.CylinderGeometry(2.05, 2.2, 0.55, 24)
  basin.translate(fx, 0.34, fz)
  kit.add('matte', basin, '#f0e5d3')
  const fwater = new THREE.CylinderGeometry(1.78, 1.78, 0.08, 24)
  fwater.translate(fx, 0.635, fz)
  kit.add('gloss', fwater, '#2ec5dd')
  addCylinder(kit, 'matte', fx, 1.05, fz, 0.2, 0.32, 0.9, '#f8efe0', 10)
  const fbowl = new THREE.CylinderGeometry(0.78, 0.26, 0.22, 16)
  fbowl.translate(fx, 1.56, fz)
  kit.add('matte', fbowl, '#fbf4e8')
  const fjet = new THREE.CylinderGeometry(0.06, 0.12, 1.0, 8)
  fjet.translate(fx, 2.15, fz)
  kit.add('gloss', fjet, '#a8edff')
  collider(fx, fz, 4.5, 4.5, 1.3)

  // Palms — positioned clear of the walking/driving paths, pond and fountain
  const palms = [
    [17.2, -33.4, 7.4, -0.5, -0.5], [-17.0, -33.2, 7.0, 0.5, -0.4], [17.4, -54.0, 7.8, -0.6, 0.4],
    [-17.4, -55.2, 7.2, 0.6, 0.4], [-16.4, -49.2, 6.4, 0.5, -0.2], [14.6, -58.4, 6.6, -0.4, 0.5],
    [-8.4, -58.6, 7.0, 0.5, 0.3], [0.0, -34.4, 6.4, 0.3, -0.5], [-6.0, -59.0, 6.0, 0.4, 0.4],
    [15.6, -38.6, 6.2, -0.4, 0.4], [-19.4, -41.2, 6.8, 0.6, 0.4], [19.2, -47.2, 6.0, -0.5, 0.3],
  ]
  for (const [px, pz, h, lx, lz] of palms) palm(px, pz, { height: h, leanX: lx, leanZ: lz, scale: 1.04 })

  // North entrance arch
  addArch(kit, {
    x: 8.0, z: -30.4, rotY: Math.PI, width: 12.6, height: 5.4,
    post: '#f7efdf', accent: '#2f9e63',
    signText: 'PALMETTO PARK',
    signOpts: { w: 10.2, h: 1.8, sub: 'GARDENS · FOUNTAINS · SHADE', accent: '#39c27a', color: '#fff6e2', bg: 'rgba(11,25,19,0.92)' },
  })

  // Flower beds
  const flowers = [
    [-2.2, -38.2, 1.5, 0.55, 1.3, '#e6607a'], [12.8, -52.4, 1.4, 0.55, 1.3, '#f2c84b'],
    [-15.8, -43.0, 1.3, 0.5, 1.2, '#b07bff'], [5.8, -32.8, 1.3, 0.5, 1.1, '#ff8a5c'],
    [19.0, -43.2, 1.2, 0.5, 1.3, '#e6607a'], [-18.8, -58.8, 1.2, 0.5, 1.1, '#f2c84b'],
    [11.2, -56.8, 1.1, 0.45, 1.0, '#b07bff'],
  ]
  for (const [bx, bz, sx, sy, sz, col] of flowers) bush(bx, bz, sx, sy, sz, col, 0.08)
  for (const [bx, bz, sx, sy, sz, col] of [
    [-6.4, -32.8, 1.2, 0.65, 1.1, '#4d8c49'], [16.6, -49.2, 1.1, 0.7, 1.1, '#4f9350'],
    [-19.2, -46.8, 1.0, 0.6, 1.0, '#4d8c49'], [3.2, -39.2, 0.95, 0.55, 0.95, '#5b9a52'],
    [19.4, -50.0, 1.0, 0.65, 1.0, '#4d8c49'], [10.8, -34.0, 0.9, 0.6, 0.9, '#4d8c49'],
  ]) bush(bx, bz, sx, sy, sz, col, 0.08)

  // Benches facing the paths
  bench(3.6, -39.6, Math.PI / 2, '#c9774f')
  bench(12.4, -40.8, -Math.PI / 2, '#c9774f')
  bench(-6.2, -49.6, 0, '#c9774f')
  bench(-15.4, -49.6, 0, '#c9774f')
  bench(11.4, -48.4, -Math.PI / 2, '#c9774f')
  bench(12.0, -42.8, Math.PI / 2, '#c9774f')

  // Park lanterns
  lamp(4.6, -36.2, 0, 5.2)
  lamp(11.3, -38.8, Math.PI, 5.2)
  lamp(4.6, -48.0, 0, 5.2)
  lamp(-6.0, -41.4, Math.PI / 2, 5.2)
  lamp(-15.8, -47.8, -Math.PI / 2, 5.2)
  lamp(14.2, -46.6, Math.PI, 5.2)
  lamp(11.2, -55.6, Math.PI, 5.2)

  // Low hedge accents along the north-west and south-east corners
  for (const [hx, hz, hw, hd] of [[-16.6, -30.9, 9.0, 0.7], [17.2, -59.0, 7.0, 0.7]]) {
    box('foliage', hx, 0.5, hz, hw, 0.85, hd, '#3e7e44')
  }
  void palm
}

// ---------------------------------------------------------------- city east --
function buildCityEast(kit) {
  const { box, quad, palm, collider } = kit
  addDecoTower(kit, {
    x: 47.5, z: -50.2, w: 18, d: 17, h: 25,
    wall: '#f9d9c7', trim: '#fff4e8', accent: '#1fb7b0', balconies: ['S'],
    neon: '#ffce5c', neon2: '#3fe0d8', crownH: 6.2, baseH: 4.8, litProb: 0.32,
  })
  addOffice(kit, {
    x: 67.5, z: -48.5, w: 14, d: 20, h: 32,
    wall: '#cfe3ee', trim: '#f8f5ee', accent: '#ff8a5c', baseH: 5.0, litProb: 0.3, antenna: true,
  })

  // Courtyard lawn/pavers + pop-art mural wall
  quad(46.5, -36.2, 19.4, 8.2, 0.068, '#e7d8c1')
  quad(46.5, -36.2, 17.6, 6.4, 0.072, '#dccbb0')
  box('matte', 44.5, 2.36, -33.5, 15.2, 4.72, 0.6, '#181c24')
  box('matte', 44.5, 4.84, -33.5, 15.7, 0.26, 0.86, '#f6efe2')
  for (const sx of [-1, 1]) box('matte', 44.5 + sx * 6.9, 2.3, -33.2, 0.5, 4.6, 0.5, '#ff8a5c')
  // Pop-art mural canvas
  const muralTex = makeCanvasTexture(1024, 320, (ctx, W, H) => {
    const cols = ['#ff5d73', '#ff9f43', '#ffd93d', '#4bd486', '#3fb8ff', '#a77bf3', '#ff6bcb']
    ctx.fillStyle = '#131b2b'
    ctx.fillRect(0, 0, W, H)
    for (let i = 0; i < 22; i++) {
      ctx.fillStyle = cols[i % cols.length]
      ctx.beginPath()
      ctx.moveTo(-60 + i * 52, H)
      ctx.lineTo(-20 + i * 52, 0)
      ctx.lineTo(14 + i * 52, 0)
      ctx.lineTo(-26 + i * 52, H)
      ctx.closePath()
      ctx.fill()
    }
    // Transparent dark caption band for legibility
    ctx.fillStyle = 'rgba(10,15,26,0.78)'
    ctx.beginPath()
    ctx.roundRect(110, 86, 804, 152, 26)
    ctx.fill()
    ctx.strokeStyle = '#ffd36b'
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#fff4e0'
    ctx.font = 'italic 800 112px "Bebas Neue", "Arial Narrow", Impact, sans-serif'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '8px'
    ctx.shadowColor = '#ff7a4d'
    ctx.shadowBlur = 24
    ctx.fillText('CHROMA COAST', W / 2, 156)
    ctx.shadowBlur = 0
    ctx.fillStyle = '#ffd36b'
    ctx.font = '600 26px "Space Grotesk", Arial, sans-serif'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '10px'
    ctx.fillText('56 COATS OF COLOR · ONE ENDLESS COAST', W / 2, 274)
  })
  const muralMat = new THREE.MeshBasicMaterial({ map: muralTex, toneMapped: false })
  const mural = new THREE.Mesh(new THREE.PlaneGeometry(14.2, 4.3), muralMat)
  mural.position.set(44.5, 2.4, -33.18)
  mural.rotation.y = Math.PI
  mural.renderOrder = 2
  kit.scene.add(mural)
  collider(44.5, -33.5, 15.4, 0.8, 4.9)

  // Courtyard furniture
  kit.umbrella(54.0, -35.2, '#19c0b7', 0.07, 0.88)
  kit.lounger(55.8, -36.8, 0.2, '#f6f1e7')
  kit.bench(38.4, -38.0, 0, '#c9774f')
  kit.bush(37.2, -34.8, 1.2, 0.8, 1.2, '#4d8c49')
  kit.bush(36.1, -35.4, 0.9, 0.62, 0.9, '#e86a84')
  kit.bush(58.6, -33.8, 1.15, 0.75, 1.15, '#4d8c49')

  palm(36.2, -60.0, { height: 6.8, leanX: 0.5, leanZ: 0.4 })
  palm(58.0, -60.6, { height: 6.6, leanX: -0.3, leanZ: 0.5 })
  palm(58.15, -35.2, { height: 6.2, leanX: 0.2, leanZ: -0.4 })
  palm(58.0, -40.8, { height: 6.8, leanX: 0.4, leanZ: 0.3 })
  palm(76.4, -60.4, { height: 6.4, leanX: -0.4, leanZ: 0.4 })
  palm(36.3, -32.4, { height: 6.0, leanX: 0.4, leanZ: -0.4 })
  void palm
  void box
}

// ---------------------------------------------------------------- skyline ----
function buildSkyline(kit) {
  const { palm, quad, collider } = kit
  // West block
  addGlassTower(kit, {
    x: -64.5, z: -86.5, w: 14.5, d: 13.5, h: 60,
    podium: 7.0, tint: '#1b6f92', trim: '#f3e9db', fin: '#fcf5ea', accent: '#ffc65a',
    crown: 8.5, spire: 12, litProb: 0.15,
  })
  addDecoTower(kit, {
    x: -43.5, z: -86.5, w: 12, d: 13.5, h: 40,
    wall: '#f2d3d8', trim: '#fff6f1', accent: '#e9657b', neon: '#ff7d9b', neon2: '#ffe27a',
    crownH: 8, baseH: 5.0, litProb: 0.32,
  })
  // Center block
  addGlassTower(kit, {
    x: -8.0, z: -86.5, w: 13.5, d: 10.5, h: 66,
    podium: 7.5, tint: '#17618a', trim: '#f4ebdd', fin: '#f1d59b', accent: '#ffcb63',
    crown: 9.5, spire: 13, litProb: 0.15,
  })
  addOffice(kit, {
    x: 11.5, z: -86.5, w: 10.5, d: 11.5, h: 48,
    wall: '#e9e0f1', trim: '#fbf8ff', accent: '#8a6cf0', baseH: 5.0, litProb: 0.32, antenna: true,
  })
  // East block
  addDecoTower(kit, {
    x: 44.5, z: -86.5, w: 13, d: 12, h: 44,
    wall: '#bfe1ef', trim: '#f8fbfd', accent: '#ff8a5c', balconies: ['S'],
    neon: '#3fe0ff', neon2: '#ffce5c', crownH: 8.5, baseH: 5.0, litProb: 0.32,
  })
  addGlassTower(kit, {
    x: 66.5, z: -86.0, w: 13.5, d: 11.5, h: 58,
    podium: 7.0, tint: '#1f7a8c', trim: '#f3eadb', fin: '#f7f0e4', accent: '#ffc65a',
    crown: 8, spire: 11.5, litProb: 0.15,
  })

  // Small rooftop light strips / plazas
  quad(-56, -78.2, 34, 4.6, 0.066, '#d7cabb')
  quad(0, -77.8, 38, 3.8, 0.066, '#d7cabb')
  quad(56, -78.2, 36, 4.2, 0.066, '#d7cabb')

  const palms = [
    [-76.2, -75.4, 6.8, 0.5, -0.4], [-36.2, -75.2, 6.4, -0.4, -0.4],
    [-76.3, -94.6, 6.2, 0.4, 0.5], [-36.3, -94.8, 6.6, -0.4, 0.3],
    [-52.2, -78.4, 5.8, 0.3, -0.4],
    [-20.2, -75.2, 6.6, 0.5, -0.4], [20.0, -75.4, 6.4, -0.4, -0.4],
    [-20.2, -94.6, 6.0, 0.4, 0.5], [20.1, -94.4, 6.4, -0.4, 0.4],
    [2.4, -79.0, 6.0, 0.2, 0.4],
    [36.2, -75.4, 6.6, 0.4, -0.4], [76.4, -75.6, 6.2, -0.4, -0.4],
    [36.2, -94.2, 6.4, 0.4, 0.4], [53.4, -94.8, 6.0, -0.4, 0.4],
    [54.8, -75.4, 5.8, -0.3, -0.4],
  ]
  for (const [px, pz, h, lx, lz] of palms) palm(px, pz, { height: h, leanX: lx, leanZ: lz, scale: 1.05 })
  void collider
  void palm
}

// -------------------------------------------------------- coast & beach ------
function buildCoast(kit) {
  const { palm, lamp, box, quad, collider, umbrella, surfboard, bench } = kit

  // Promenade palms along the beach edge
  for (const px of [-118, -100, -82, -66, -50, -32, -14, 2, 18, 30, 64, 80, 98, 116]) {
    palm(px, 34.3, { height: 6.4 + ((px * 7) % 5) * 0.28, leanX: (px % 3) * 0.18 - 0.15, leanZ: -0.45, scale: 1.03 })
  }

  // Street lamps along the boulevard's beach-side edge
  for (const lx of [-110, -86, -68, -38, -14, 10, 58, 82, 106]) {
    lamp(lx, 33.55, Math.PI / 2, 6.6)
  }

  // Beach sets
  const sets = [
    [-104, 43.4, '#ff6b57'], [-88, 39.6, '#1fc3b8'], [-74, 46.6, '#ffd24b'], [-62, 40.0, '#8e7bff'],
    [-35, 42.4, '#ff7d94'], [-22, 46.6, '#1fc3b8'], [-3, 39.4, '#ffd24b'], [6, 47.2, '#ff6b57'],
    [19, 38.8, '#8e7bff'], [29, 45.4, '#1fc3b8'], [58, 41.0, '#ff6b57'], [70, 46.6, '#ffd24b'],
    [84, 40.2, '#ff7d94'], [98, 46.0, '#1fc3b8'], [112, 41.2, '#8e7bff'], [121, 47.6, '#ffd24b'],
  ]
  for (const [sx, sz, col] of sets) kit.beachSet(sx, sz, col)

  // Lifeguard tower
  const hx = -12.0
  const hz = 43.6
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.CylinderGeometry(0.11, 0.14, 1.7, 6)
      leg.translate(hx + sx * 1.4, 0.85, hz + sz * 1.35)
      kit.add('matte', leg, '#f4ecdd')
    }
  }
  box('matte', hx, 1.78, hz, 3.7, 0.24, 3.6, '#f8f1e4')
  box('matte', hx, 2.76, hz - 0.2, 2.7, 1.8, 2.5, '#ff8a6b')
  box('matte', hx, 2.95, hz + 1.08, 1.6, 0.85, 0.1, '#143347')
  box('matte', hx, 2.95, hz + 1.12, 0.1, 0.9, 0.08, '#f8f1e4')
  const roof = new THREE.ConeGeometry(2.6, 1.15, 4, 1)
  roof.rotateY(Math.PI / 4)
  roof.translate(hx, 4.2, hz - 0.2)
  kit.add('matte', roof, '#fff3e2')
  // Ramp/stairs at the back (seaward)
  const stair = new THREE.BoxGeometry(1.5, 0.14, 4.2)
  stair.rotateX(0.42)
  stair.translate(hx, 0.98, hz - 3.0)
  kit.add('matte', stair, '#e9dcc4')
  box('emissive', hx, 3.05, hz + 1.15, 0.5, 0.22, 0.06, '#ffe6b0')
  // Flag on the back corner
  const pole = new THREE.CylinderGeometry(0.04, 0.05, 3.0, 6)
  pole.translate(hx - 1.5, 3.2, hz - 1.4)
  kit.add('matte', pole, '#f6efe2')
  box('matte', hx - 1.0, 4.35, hz - 1.4, 0.95, 0.55, 0.05, '#ffcf4a')
  collider(hx, hz, 3.9, 4.2, 2.2)
  surfboard(-9.25, 42.0, 0.25, 0.18, '#1fc3b8')
  surfboard(-9.05, 41.4, 0.2, 0.12, '#ff7d6b')

  // Volleyball court
  const vx = 12.5
  const vz = 48.2
  for (const sx of [-1, 1]) {
    const post = new THREE.CylinderGeometry(0.07, 0.08, 2.7, 6)
    post.translate(vx + sx * 4.0, 1.3, vz)
    kit.add('matte', post, '#f6efe2')
  }
  box('matte', vx, 2.35, vz, 8.0, 0.08, 0.08, '#fff3e2')
  const net = new THREE.BoxGeometry(8.0, 0.82, 0.03)
  net.translate(vx, 1.92, vz)
  kit.add('matte', net, '#efe7d9')
  quad(vx, vz, 8.0, 0.5, 0.032, '#dcc7a0')
  surfboard(24.2, 46.8, -0.3, 0.1, '#ffd24b')

  // Low boardwalk retaining edge between promenade and sand
  box('matte', 0, 0.1, 32.75, 260, 0.2, 0.5, '#b59a77')

  void bench
  void umbrella
  void lamp
}

// ------------------------------------------------------------------ pier -----
function buildPier(kit) {
  const { box, quad, palm, collider, bench, lamp, sign } = kit
  const P = WORLD.pier
  const x = P.x
  const deckW = P.width
  const z0 = 35.6
  const z1 = P.deckEndZ + 0.6 // 100.6
  const len = z1 - z0
  const midZ = (z0 + z1) / 2
  const wood = '#b88a5d'
  const woodDark = '#8b6543'
  const white = '#f6eee0'

  // Deck slab
  box('matte', x, -0.125, midZ, deckW, 0.3, len, wood)
  // Plank seams
  for (let z = z0 + 0.7; z < z1; z += 1.35) {
    quad(x, z, deckW - 0.06, 0.085, 0.036, woodDark)
  }
  // Two long accent inlays
  for (const sx of [-1, 1]) quad(x + sx * 1.9, midZ, 0.16, len - 1.4, 0.038, '#d8b185')

  // End platform
  const platZ0 = 97.6
  const platZ1 = 104.6
  const platW = 13.2
  const platMid = (platZ0 + platZ1) / 2
  box('matte', x, -0.125, platMid, platW, 0.3, platZ1 - platZ0, wood)
  for (let z = platZ0 + 0.6; z < platZ1; z += 1.35) quad(x, z, platW - 0.06, 0.085, 0.036, woodDark)
  // Platform border trim
  quad(x, platZ0 + 0.4, platW - 0.2, 0.35, 0.039, '#e0bd92')
  quad(x, platZ1 - 0.5, platW - 0.2, 0.35, 0.039, '#e0bd92')

  // Railings — posts + top rail + mid rail
  const railRun = (ax, az, bx, bz, { collide = true, posts = true } = {}) => {
    const dx = bx - ax
    const dz = bz - az
    const L = Math.hypot(dx, dz)
    const cx = (ax + bx) / 2
    const cz = (az + bz) / 2
    const rotY = Math.atan2(dx, dz) // local Z runs along the run
    if (posts) {
      const n = Math.max(1, Math.round(L / 4.0))
      for (let i = 0; i <= n; i++) {
        const t = i / n
        box('matte', ax + dx * t, 0.68, az + dz * t, 0.14, 1.3, 0.14, white)
        const cap = new THREE.SphereGeometry(0.115, 7, 5)
        cap.translate(ax + dx * t, 1.38, az + dz * t)
        kit.add('matte', cap, white)
      }
    }
    box('matte', cx, 1.28, cz, 0.16, 0.11, L, white, rotY)
    box('matte', cx, 0.72, cz, 0.07, 0.08, L, white, rotY)
    if (collide) collider(cx, cz, Math.abs(dx) + 0.34, Math.abs(dz) + 0.34, 2.2, { rotY })
  }
  // Deck rails (from arch line to platform start)
  const railZ0 = 37.4
  const railZ1 = platZ0 + 0.3
  railRun(x - deckW / 2 + 0.16, railZ0, x - deckW / 2 + 0.16, railZ1)
  railRun(x + deckW / 2 - 0.16, railZ0, x + deckW / 2 - 0.16, railZ1)
  // Platform perimeter rails: west, east, north
  railRun(x - platW / 2 + 0.16, platZ0, x - platW / 2 + 0.16, platZ1 - 0.2)
  railRun(x + platW / 2 - 0.16, platZ0, x + platW / 2 - 0.16, platZ1 - 0.2)
  railRun(x - platW / 2 + 0.16, platZ1 - 0.2, x + platW / 2 - 0.16, platZ1 - 0.2)
  // Short corner returns that join the wide platform to the narrow deck south face
  railRun(x - platW / 2 + 0.16, platZ0, x - deckW / 2 - 0.15, platZ0)
  railRun(x + platW / 2 - 0.16, platZ0, x + deckW / 2 + 0.15, platZ0)

  // Pilings
  for (let z = 38.5; z < 100; z += 6.2) {
    for (const sx of [-1, 1]) {
      const g = new THREE.CylinderGeometry(0.34, 0.38, 6.4, 8)
      g.translate(x + sx * 2.9, -2.9, z)
      kit.add('matte', g, '#6d5744')
      box('matte', x + sx * 2.9, 0.98, z, 0.52, 0.28, 0.52, woodDark)
    }
  }
  for (const [px, pz] of [[-5.6, 98.4], [5.6, 98.4], [-5.6, 103.6], [5.6, 103.6], [0, 103.8]]) {
    const g = new THREE.CylinderGeometry(0.4, 0.46, 6.8, 8)
    g.translate(x + px, -3.0, pz)
    kit.add('matte', g, '#6d5744')
  }

  // Pier entrance arch
  addArch(kit, {
    x, z: 37.0, rotY: 0, width: 9.8, height: 5.7,
    post: '#fbf3e4', accent: '#ff8a5a',
    signText: 'SUNSET PIER',
    signOpts: { w: 8.4, h: 1.8, sub: 'EST. 1962 · LIVE MUSIC NIGHTLY', accent: '#ff9a62', color: '#fff4e0', bg: 'rgba(12,22,34,0.93)' },
  })

  // Bait & boards kiosk on the left edge of the deck (leaves >5m of lane)
  const kx = 39.4
  const kz = 48.6
  box('matte', kx, 1.42, kz, 1.75, 2.84, 5.2, '#1fb7b0')
  box('matte', kx, 2.94, kz, 2.3, 0.22, 5.8, '#ff8a6b')
  // Striped awning lip
  for (let i = 0; i < 6; i++) box('matte', kx + 1.08, 2.86, kz - 2.2 + i * 0.88, 0.5, 0.1, 0.44, i % 2 ? '#fff4e2' : '#ff8a6b')
  kit.plane('emissive', kx + 0.89, 1.85, kz, 3.6, 1.15, '#ffe0a0', Math.PI / 2)
  box('matte', kx + 0.88, 1.35, kz, 0.36, 0.11, 4.2, '#fff4e2')
  for (const dz of [-1.6, 0, 1.6]) box('matte', kx + 0.9, 1.85, kz + dz, 0.08, 1.2, 0.1, '#1a2a33')
  sign('BAIT & BOARDS', {
    x: kx, y: 3.34, z: kz + 2.3, w: 2.6, h: 0.6, rotY: 0,
    accent: '#ffd36b', color: '#fff3df', bg: 'rgba(13,25,33,0.92)', italic: false, glow: false, letterSpacing: 6,
  })
  collider(kx, kz, 1.9, 5.4, 3.1)

  // Surfboards propped against the kiosk
  kit.surfboard(kx + 0.98, kz + 2.35, 0.05, 0.12, '#ffd24b')
  kit.surfboard(kx + 1.02, kz - 2.3, -0.05, -0.1, '#ff7d6b')

  // Lamps along the pier
  for (const [lx, lz, ry] of [[39.0, 43.5, 0], [45.0, 50.0, Math.PI], [39.0, 59.0, 0], [45.0, 66.0, Math.PI], [39.0, 74.0, 0], [45.0, 82.0, Math.PI], [39.0, 91.0, 0], [45.0, 96.5, Math.PI]]) {
    lamp(lx, lz, ry, 5.6)
  }

  // End platform: benches, planters, telescope, signs
  bench(38.0, 102.3, Math.PI, '#c9774f')
  bench(46.0, 102.3, Math.PI, '#c9774f')
  collider(38.0, 102.3, 2.1, 0.8, 1.2)
  collider(46.0, 102.3, 2.1, 0.8, 1.2)
  // Planters with palms at the back corners
  for (const [px, pz] of [[36.6, 103.2], [47.4, 103.2]]) {
    box('matte', px, 0.42, pz, 2.1, 0.8, 2.1, '#f3ead9')
    box('foliage', px, 0.86, pz, 1.6, 0.24, 1.6, '#4d8c49')
    palm(px, pz, { height: 6.2, leanX: px < 42 ? 0.5 : -0.5, leanZ: -0.5, baseY: 0.84, collide: true })
  }
  // Telescope on the north rail
  const tele = new THREE.CylinderGeometry(0.07, 0.11, 1.4, 8)
  tele.rotateX(1.25)
  tele.translate(42, 1.62, 103.9)
  kit.add('gloss', tele, '#d9dde3')
  addCylinder(kit, 'matte', 42, 0.85, 103.75, 0.07, 0.09, 1.6, '#3a404a', 8)
  // Floor compass star near the pier end
  const star = new THREE.RingGeometry(1.3, 1.55, 8)
  star.rotateX(-Math.PI / 2)
  star.translate(42, 0.075, 99.7)
  kit.add('emissive', star, '#ffd36b')
  // Small sign facing the city on the arch's inner side already handled; add pier-end plate
  sign('PIER END · 0.9 MI', {
    x: 42, y: 3.15, z: 103.95, w: 4.2, h: 0.72, rotY: Math.PI,
    accent: '#ffd36b', color: '#fff4e2', bg: 'rgba(14,24,36,0.92)', italic: true, glow: false, letterSpacing: 4,
  })
  box('matte', 42, 3.15, 104.05, 4.5, 0.95, 0.16, '#f6eee0')

  // Distant boats bobbing in the swell
  kit.boat(-96, 76, { hull: '#f6efe2', accent: '#ff6b57', sail: '#fff3dd', yaw: 0.7, len: 8 })
  kit.boat(-48, 94, { hull: '#f3e8d6', accent: '#1fc3b8', sail: '#ffe8c4', yaw: -0.5, len: 6.5 })
  kit.boat(8, 124, { hull: '#fbf4e8', accent: '#ffb84d', sail: '#fff3dd', yaw: 0.4, len: 9 })
  kit.boat(82, 82, { hull: '#f6efe2', accent: '#3b82f6', sail: '#ffe4c4', yaw: 2.4, len: 7.5 })
  kit.boat(112, 122, { hull: '#f5ecdc', accent: '#a55eea', sail: '#fff3dd', yaw: -1.1, len: 8.5 })
  kit.boat(-150, 116, { hull: '#f6efe2', accent: '#ff7d94', sail: '#fff3dd', yaw: 0.9, len: 9 })
  kit.boat(170, 90, { hull: '#f6efe2', accent: '#19b3ad', sail: '#ffe8c4', yaw: -2.0, len: 7 })
}

// ------------------------------------------------------------- road lamps ----
function buildRoadLamps(kit) {
  const { lamp } = kit
  // West Avenue
  lamp(-77.4, -44, Math.PI, 6.6)
  lamp(-77.4, -86, Math.PI, 6.6)
  lamp(-90.6, -44, 0, 6.6)
  lamp(-90.6, -86, 0, 6.6)
  // Palmetto Drive
  lamp(-34.6, -86, 0, 6.6)
  lamp(-34.6, -46, 0, 6.6)
  lamp(-21.4, -56, Math.PI, 6.6)
  lamp(-21.4, -90, Math.PI, 6.6)
  // Harbor Lane
  lamp(34.6, -45, Math.PI, 6.6)
  lamp(34.6, -85, Math.PI, 6.6)
  lamp(21.4, -56, 0, 6.6)
  lamp(21.4, -36, 0, 6.6)
  // East Avenue
  lamp(77.4, -42, 0, 6.6)
  lamp(77.4, -86, 0, 6.6)
  lamp(90.6, -44, Math.PI, 6.6)
  lamp(90.6, -86, Math.PI, 6.6)
  // Outer avenues (single side)
  lamp(-106.4, -48, Math.PI, 6.6)
  lamp(-106.4, -86, Math.PI, 6.6)
  lamp(106.4, -48, 0, 6.6)
  lamp(106.4, -86, 0, 6.6)
  // Chroma Street
  for (const [lx, ry] of [[-66, -Math.PI / 2], [14, -Math.PI / 2], [70, -Math.PI / 2]]) lamp(lx, -17.4, ry, 6.6)
  for (const [lx, ry] of [[-64, Math.PI / 2], [-6, Math.PI / 2], [66, Math.PI / 2], [74, Math.PI / 2]]) lamp(lx, -29.4, ry, 6.6)
  // Palmetto Street
  for (const [lx, ry] of [[-64, -Math.PI / 2], [-8, -Math.PI / 2], [16, -Math.PI / 2], [59, -Math.PI / 2], [70, -Math.PI / 2]]) lamp(lx, -61.4, ry, 6.6)
  for (const [lx, ry] of [[-64, Math.PI / 2], [-6, Math.PI / 2], [12, Math.PI / 2], [52, Math.PI / 2], [70, Math.PI / 2]]) lamp(lx, -74.5, ry, 6.6)
  // Skyline Ridge (north side)
  for (const lx of [-64, -44, -8, 12, 46, 68]) lamp(lx, -107.4, -Math.PI / 2, 6.6)
}

// ------------------------------------------------------- boundary colliders --
function buildBarriers(kit) {
  const c = kit.collider
  // World edges (invisible tall walls)
  c(-1, -115.2, 262, 2, 16) // north
  c(-126.2, -30, 2, 180, 16) // west
  c(128.2, -30, 2, 180, 16) // east
  c(0, -116.4, 262, 2, 16)
  // Shoreline — the sea is off limits except where the pier leaves the sand.
  // Safe corridor: x 38.45 … 45.55 (pier deck + rail colliders).
  c(-44.9, 52.9, 166.7, 1.4, 14) // x -128.25 … 38.45
  c(87.4, 52.9, 83.7, 1.4, 14) // x 45.55 … 129.25
  // Hard stop at the very back of the pier platform.
  c(42, 105.9, 16, 1.4, 14)
}

// ------------------------------------------------------------- world main ----
export function createWorld(scene, { quality = 'high' } = {}) {
  const kit = createKit(scene, { quality })
  kit.scene = scene
  buildRoads(kit)
  buildBlockBases(kit)
  buildHotelBlock(kit)
  buildTowerBlock(kit)
  buildStuntBlock(kit)
  buildCityWest(kit)
  buildPark(kit)
  buildCityEast(kit)
  buildSkyline(kit)
  buildCoast(kit)
  buildPier(kit)
  buildRoadLamps(kit)
  addBackdrop(kit)
  buildBarriers(kit)
  const visuals = kit.finalize()

  return {
    kit,
    visuals,
    colliders: kit.colliders,
    gates: GATES,
    update(time) {
      kit.update(time)
    },
  }
}
