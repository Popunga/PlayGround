import * as THREE from 'three'

const GLASS = ['#16324a', '#1d3d55', '#122a40', '#224a63', '#193549']
const LIT = ['#ffd28c', '#ffc370', '#ffe0b0', '#ffb65c', '#ffd9a0', '#ffc98a']
const WARM = '#ffcf8a'

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

// Deterministic local picker supplied by caller rng.
function choose(arr, rng) {
  return arr[Math.floor(rng() * arr.length) % arr.length]
}

/** Position + yaw of a point on a building face. along runs left→right as seen from outside. */
function facePoint(side, x, z, w, d, along, off = 0.04) {
  switch (side) {
    case 'S':
      return { px: x + along, pz: z + d / 2 + off, rotY: 0 }
    case 'N':
      return { px: x - along, pz: z - d / 2 - off, rotY: Math.PI }
    case 'E':
      return { px: x + w / 2 + off, pz: z - along, rotY: Math.PI / 2 }
    default:
      return { px: x - w / 2 - off, pz: z + along, rotY: -Math.PI / 2 }
  }
}

export function addCylinder(kit, bucket, x, y, z, rTop, rBot, h, color, seg = 10) {
  const g = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1)
  g.translate(x, y, z)
  kit.add(bucket, g, color)
}

/**
 * Ground-floor shop glazing with awnings on every side.
 * w/d are the podium dimensions.
 */
export function addStorefronts(kit, { x, z, w, d, accent, sides = ['S', 'N', 'E', 'W'], baseH = 4.8, rng = kit.rng }) {
  for (const side of sides) {
    const span = side === 'S' || side === 'N' ? w : d
    const panels = Math.max(2, Math.floor(span / 4.4))
    const gap = 0.4
    const panelW = (span - 1.6 - gap * (panels - 1)) / panels
    const panelH = 2.45
    for (let i = 0; i < panels; i++) {
      const along = -((panels - 1) * (panelW + gap)) / 2 + i * (panelW + gap)
      const fp = facePoint(side, x, z, w, d, along, 0.035)
      const lit = rng() < 0.55
      const bucket = lit ? 'emissive' : 'gloss'
      const col = lit ? choose(LIT, rng) : choose(GLASS, rng)
      kit.plane(bucket, fp.px, 0.85 + panelH / 2, fp.pz, panelW, panelH, col, fp.rotY)
      // Mullion posts framing each shop window
      kit.box('matte', fp.px, 0.85 + panelH / 2, fp.pz, 0.12, panelH + 0.1, 0.12, '#2a2e35', fp.rotY)
    }
    // Projecting awning
    const awnW = span - 1.0
    const awnY = baseH - 0.95
    if (side === 'S') kit.box('matte', x, awnY, z + d / 2 + 0.52, awnW, 0.2, 1.1, accent)
    else if (side === 'N') kit.box('matte', x, awnY, z - d / 2 - 0.52, awnW, 0.2, 1.1, accent)
    else if (side === 'E') kit.box('matte', x + w / 2 + 0.52, awnY, z, 1.1, 0.2, awnW, accent)
    else kit.box('matte', x - w / 2 - 0.52, awnY, z, 1.1, 0.2, awnW, accent)
  }
}

/** Grid of windows across chosen faces. */
export function addWindowGrid(kit, opts) {
  const {
    x, z, w, d,
    yStart, yEnd,
    floorH = 3.1,
    winW = 1.5,
    winH = 1.85,
    colGap = 1.1,
    margin = 1.3,
    litProb = 0.26,
    sides = ['S', 'N', 'E', 'W'],
    skipCenterW = 0,
    rng = kit.rng,
    litCols = LIT,
    glassCols = GLASS,
  } = opts
  const rows = Math.floor((yEnd - yStart) / floorH)
  if (rows <= 0) return rows
  for (const side of sides) {
    const span = side === 'S' || side === 'N' ? w : d
    const cols = Math.floor((span - margin * 2 + colGap) / (winW + colGap))
    if (cols <= 0) continue
    const step = winW + colGap
    for (let c = 0; c < cols; c++) {
      const along = -((cols - 1) * step) / 2 + c * step
      if (skipCenterW > 0 && (side === 'S' || side === 'N') && Math.abs(along) < skipCenterW) continue
      for (let r = 0; r < rows; r++) {
        const y = yStart + (r + 0.5) * floorH
        const fp = facePoint(side, x, z, w, d, along, 0.04)
        if (rng() < litProb) {
          kit.plane('emissive', fp.px, y, fp.pz, winW, winH, choose(litCols, rng), fp.rotY)
        } else {
          kit.plane('gloss', fp.px, y, fp.pz, winW, winH, choose(glassCols, rng), fp.rotY)
        }
      }
    }
  }
  return rows
}

/** Mid-rise pastel office / apartment block. */
export function addOffice(kit, cfg) {
  const {
    x, z, w, d, h,
    wall, trim, accent,
    baseH = 4.8,
    litProb = 0.26,
    rng = kit.rng,
    band = true,
    roofUnit = true,
    antenna = h > 26,
  } = cfg
  const pw = w + 1.2
  const pd = d + 1.2
  // Podium
  kit.box('matte', x, baseH / 2, z, pw, baseH, pd, trim)
  addStorefronts(kit, { x, z, w: pw, d: pd, accent, baseH, rng })
  // Shaft
  const shaftH = h - baseH
  kit.box('matte', x, baseH + shaftH / 2, z, w, shaftH, d, wall)
  // Central vertical accent band on south / north
  if (band) kit.box('matte', x, baseH + shaftH / 2, z, w * 0.13, shaftH + 0.1, d + 0.26, accent)
  // Corner pilasters
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      kit.box('matte', x + sx * (w / 2 - 0.2), baseH + shaftH / 2, z + sz * (d / 2 - 0.2), 0.78, shaftH + 0.2, 0.78, trim)
    }
  }
  // Windows
  addWindowGrid(kit, {
    x, z, w, d,
    yStart: baseH + 1.1,
    yEnd: h - 1.0,
    margin: 1.5,
    litProb,
    rng,
    skipCenterW: band ? w * 0.065 + 0.95 : 0,
  })
  // Cornice
  kit.box('matte', x, baseH + 0.32, z, w + 0.5, 0.36, d + 0.5, trim)
  kit.box('matte', x, h + 0.35, z, w + 0.9, 0.7, d + 0.9, trim)
  kit.box('matte', x, h + 0.05, z, w + 0.28, 0.3, d + 0.28, accent)
  if (roofUnit) {
    kit.box('matte', x + w * 0.15, h + 1.55, z - d * 0.12, w * 0.36, 1.7, d * 0.34, '#95928c')
    kit.box('matte', x - w * 0.24, h + 1.1, z + d * 0.2, w * 0.16, 0.8, d * 0.14, '#b0aba2')
    addCylinder(kit, 'matte', x - w * 0.22, h + 1.85, z - d * 0.22, 0.16, 0.18, 1.0, '#7f7c76', 8)
  }
  if (antenna) {
    const ax = x + w * 0.15
    const az = z - d * 0.12
    addCylinder(kit, 'matte', ax, h + 4.0, az, 0.05, 0.09, 4.4, '#c9c3b8', 6)
    const bead = new THREE.SphereGeometry(0.18, 8, 6)
    bead.translate(ax, h + 6.3, az)
    kit.add('emissive', bead, '#ff4b45')
  }
  kit.collider(x, z, pw, pd, h + 0.7)
  return { top: h + 0.7 }
}

/** Sleek glass curtain-wall tower with a podium, fins, crown and spire. */
export function addGlassTower(kit, cfg) {
  const {
    x, z, w, d, h,
    podium = 5.8,
    tint = '#1f6f93',
    trim = '#efe5d6',
    fin = '#f6eee2',
    accent = '#ffc65a',
    litProb = 0.13,
    crown = 6.5,
    spire = 9,
    rng = kit.rng,
  } = cfg
  const pw = w + 4.4
  const pd = d + 4.4
  // Podium
  kit.box('matte', x, podium / 2, z, pw, podium, pd, trim)
  kit.box('matte', x, podium + 0.18, z, pw + 0.5, 0.36, pd + 0.5, trim)
  addStorefronts(kit, { x, z, w: pw, d: pd, accent, baseH: podium, rng })
  // Entrance canopy
  kit.box('matte', x, podium - 1.15, z + pd / 2 + 1.45, Math.min(9, pw * 0.4), 0.26, 3.0, accent)
  // Glass shaft
  const shaftH = h - podium
  kit.box('gloss', x, podium + shaftH / 2, z, w, shaftH, d, tint)
  // Floor plate bands
  const floorH = 3.5
  const floors = Math.floor(shaftH / floorH)
  for (let i = 1; i <= floors; i++) {
    const y = podium + i * floorH
    if (y > h - 0.6) break
    kit.box('matte', x, y, z, w + 0.5, 0.22, d + 0.5, trim)
  }
  // Vertical fins
  const finH = shaftH + 0.3
  const finY = podium + finH / 2
  const xs = []
  const nF = Math.max(2, Math.round(w / 3.2))
  for (let i = 0; i <= nF; i++) xs.push(-w / 2 + (w * i) / nF)
  for (const px of xs) {
    kit.box('matte', x + px, finY, z + d / 2 + 0.16, 0.34, finH, 0.44, fin)
    kit.box('matte', x + px, finY, z - d / 2 - 0.16, 0.34, finH, 0.44, fin)
  }
  const nS = Math.max(2, Math.round(d / 3.2))
  for (let i = 1; i < nS; i++) {
    const pz = -d / 2 + (d * i) / nS
    kit.box('matte', x + w / 2 + 0.16, finY, z + pz, 0.44, finH, 0.34, fin)
    kit.box('matte', x - w / 2 - 0.16, finY, z + pz, 0.44, finH, 0.34, fin)
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      kit.box('matte', x + sx * (w / 2 + 0.12), finY, z + sz * (d / 2 + 0.12), 0.62, finH, 0.62, trim)
    }
  }
  // Scattered lit offices
  const rows = Math.max(0, Math.floor((shaftH - 2.2) / floorH))
  for (const side of ['S', 'N', 'E', 'W']) {
    const span = side === 'S' || side === 'N' ? w : d
    const cols = Math.floor((span - 2.0) / 2.7)
    for (let c = 0; c < cols; c++) {
      const along = -((cols - 1) * 2.7) / 2 + c * 2.7
      for (let r = 0; r < rows; r++) {
        if (rng() > litProb) continue
        const y = podium + 1.3 + (r + 0.5) * floorH
        const fp = facePoint(side, x, z, w, d, along, 0.075)
        kit.plane('emissive', fp.px, y, fp.pz, 1.75, 1.55, choose(LIT, rng), fp.rotY)
      }
    }
  }
  // Crown
  let top = h + 0.9
  kit.box('matte', x, h + 0.5, z, w + 1.5, 1.0, d + 1.5, trim)
  kit.box('gloss', x, h + 1.15, z, w + 0.9, 0.32, d + 0.9, accent)
  if (crown > 0) {
    const cw = w * 0.64
    const cd = d * 0.64
    kit.box('gloss', x, h + 1.3 + crown / 2, z, cw, crown, cd, tint)
    for (const px of [-cw / 2, 0, cw / 2]) {
      kit.box('matte', x + px, h + 1.3 + crown / 2, z + cd / 2 + 0.12, 0.3, crown, 0.34, fin)
      kit.box('matte', x + px, h + 1.3 + crown / 2, z - cd / 2 - 0.12, 0.3, crown, 0.34, fin)
    }
    kit.box('matte', x, h + 1.3 + crown + 0.35, z, cw + 0.8, 0.7, cd + 0.8, trim)
    kit.box('gloss', x, h + 1.3 + crown + 0.9, z, cw * 0.55, 0.4, cd * 0.55, accent)
    top = h + 1.3 + crown + 1.1
  }
  if (spire > 0) {
    addCylinder(kit, 'matte', x, top + spire / 2, z, 0.08, 0.26, spire, trim, 8)
    const bead = new THREE.SphereGeometry(0.26, 8, 6)
    bead.translate(x, top + spire + 0.1, z)
    kit.add('emissive', bead, '#ff4b45')
    top += spire + 0.3
  }
  kit.collider(x, z, pw, pd, h + 1.0)
  return { top }
}

/** Pastel art-deco tower with stepped crown, eyebrow ledges, neon strips and optional balconies. */
export function addDecoTower(kit, cfg) {
  const {
    x, z, w, d, h,
    wall, trim, accent,
    baseH = 4.6,
    litProb = 0.3,
    balconies = null,
    neon = '#ff6f91',
    neon2 = '#5fe6ff',
    crownH = 6.5,
    rng = kit.rng,
    finial = true,
  } = cfg
  const lowerH = h - crownH
  // Main body
  kit.box('matte', x, lowerH / 2, z, w, lowerH, d, wall)
  kit.box('matte', x, 0.45, z, w + 0.5, 0.9, d + 0.5, trim)
  kit.box('matte', x, baseH + 0.2, z, w + 0.4, 0.4, d + 0.4, trim)
  addStorefronts(kit, { x, z, w, d, accent, baseH, rng })

  const floorH = 3.05
  const winH = 1.8
  const yStart = baseH + 1.35
  const rows = Math.floor((lowerH - 0.8 - yStart) / floorH)
  if (rows > 0) {
    addWindowGrid(kit, {
      x, z, w, d,
      yStart, yEnd: lowerH - 0.8,
      floorH, winW: 1.4, winH, margin: 1.35, colGap: 1.05,
      litProb, rng,
    })
    // Eyebrow ledges above every window row.
    for (let r = 0; r < rows; r++) {
      const y = yStart + r * floorH + 2.32
      kit.box('matte', x, y, z + d / 2 + 0.12, w - 1.9, 0.14, 0.52, trim)
      kit.box('matte', x, y, z - d / 2 - 0.12, w - 1.9, 0.14, 0.52, trim)
      kit.box('matte', x + w / 2 + 0.12, y, z, 0.52, 0.14, d - 1.9, trim)
      kit.box('matte', x - w / 2 - 0.12, y, z, 0.52, 0.14, d - 1.9, trim)
    }
  }
  // Balconies (e.g. 'S' for a beach-facing hotel).
  if (balconies && balconies.length) {
    for (let r = 0; r < rows; r++) {
      const ySlab = baseH + 0.72 + r * floorH
      for (const side of balconies) {
        const span = side === 'S' || side === 'N' ? w : d
        const railCol = accent
        if (side === 'S' || side === 'N') {
          const sz = side === 'S' ? 1 : -1
          kit.box('matte', x, ySlab, z + sz * (d / 2 + 0.58), span - 0.7, 0.16, 1.16, trim)
          kit.box('matte', x, ySlab + 0.5, z + sz * (d / 2 + 1.1), span - 0.7, 0.58, 0.09, railCol)
          for (const sx of [-1, 1]) {
            kit.box('matte', x + sx * (span / 2 - 0.4), ySlab + 0.5, z + sz * (d / 2 + 0.58), 0.09, 0.58, 1.1, railCol)
          }
        } else {
          const sx = side === 'E' ? 1 : -1
          kit.box('matte', x + sx * (w / 2 + 0.58), ySlab, z, 1.16, 0.16, span - 0.7, trim)
          kit.box('matte', x + sx * (w / 2 + 1.1), ySlab + 0.5, z, 0.09, 0.58, span - 0.7, railCol)
          for (const sz of [-1, 1]) {
            kit.box('matte', x + sx * (w / 2 + 0.58), ySlab + 0.5, z + sz * (span / 2 - 0.4), 1.1, 0.58, 0.09, railCol)
          }
        }
      }
    }
  }
  // Neon strips running up the corners of the facade.
  if (neon) {
    const y0 = baseH + 0.55
    const y1 = lowerH - 0.3
    const n = 2
    for (const px of [-w * 0.34, w * 0.34]) {
      kit.box('emissive', x + px, (y0 + y1) / 2, z + d / 2 + 0.07, 0.13, y1 - y0, 0.14, neon)
      kit.box('emissive', x + px, (y0 + y1) / 2, z - d / 2 - 0.07, 0.13, y1 - y0, 0.14, neon)
    }
    for (const pz of [-d * 0.34, d * 0.34]) {
      kit.box('emissive', x + w / 2 + 0.07, (y0 + y1) / 2, z + pz, 0.14, y1 - y0, 0.13, neon2)
      kit.box('emissive', x - w / 2 - 0.07, (y0 + y1) / 2, z + pz, 0.14, y1 - y0, 0.13, neon2)
    }
    // Neon crown line
    kit.box('emissive', x, lowerH - 0.2, z + d / 2 + 0.24, w * 0.74, 0.12, 0.12, neon)
    kit.box('emissive', x + w / 2 + 0.24, lowerH - 0.2, z, 0.12, 0.12, d * 0.74, neon2)
    void n
  }
  // Setback tiers
  const w2 = w * 0.72
  const d2 = d * 0.72
  const h2 = crownH * 0.56
  kit.box('matte', x, lowerH + h2 / 2, z, w2, h2, d2, wall)
  kit.box('matte', x, lowerH + 0.16, z, w2 + 1.2, 0.34, d2 + 1.2, trim)
  const tier2Cols = Math.max(1, Math.floor((w2 - 2.4) / 2.2))
  const t2rows = Math.max(1, Math.floor((h2 - 1.4) / 2.5))
  for (const side of ['S', 'N', 'E', 'W']) {
    const span = side === 'S' || side === 'N' ? w2 : d2
    for (let c = 0; c < tier2Cols; c++) {
      const along = -((tier2Cols - 1) * 2.2) / 2 + c * 2.2
      for (let r = 0; r < t2rows; r++) {
        const y = lowerH + 1.0 + (r + 0.5) * 2.5
        const fp = facePoint(side, x, z, w2, d2, along * (w2 / (tier2Cols * 2.2)), 0.04)
        if (rng() < litProb) kit.plane('emissive', fp.px, y, fp.pz, 1.25, 1.55, WARM, fp.rotY)
        else kit.plane('gloss', fp.px, y, fp.pz, 1.25, 1.55, choose(GLASS, rng), fp.rotY)
      }
    }
    void span
  }
  const w3 = w * 0.44
  const d3 = d * 0.44
  const h3 = crownH * 0.44
  const y3 = lowerH + h2
  kit.box('matte', x, y3 + h3 / 2, z, w3, h3, d3, wall)
  kit.box('matte', x, y3 + 0.15, z, w3 + 0.9, 0.3, d3 + 0.9, trim)
  // Accent center fin on the top tier
  kit.box('matte', x, y3 + h3 / 2, z, Math.min(1.4, w3 * 0.3), h3, d3 + 0.3, accent)
  kit.box('matte', x, h + 0.28, z, w3 + 0.7, 0.56, d3 + 0.7, trim)
  kit.box('emissive', x, y3 + h3 - 0.32, z + d3 / 2 + 0.17, w3 * 0.8, 0.1, 0.1, neon || accent)
  if (finial) {
    addCylinder(kit, 'matte', x, h + 2.0, z, 0.06, 0.16, 3.4, trim, 8)
    const bead = new THREE.SphereGeometry(0.2, 8, 6)
    bead.translate(x, h + 3.75, z)
    kit.add('emissive', bead, accent)
  }
  kit.collider(x, z, w, d, h + 0.6)
  return { top: h, lowerH, tier2Top: y3, w2, d2 }
}

/** Colorful entrance arch with a sign board. Opening runs along the local X axis. */
export function addArch(kit, { x, z, rotY = 0, width = 12, height = 5.8, post = '#f8eee0', accent = '#ff6b57', signText, signOpts = {} }) {
  const half = width / 2
  const c = Math.cos(rotY)
  const s = Math.sin(rotY)
  const at = (lx, lz) => ({ x: x + lx * c + lz * s, z: z - lx * s + lz * c })
  for (const sx of [-1, 1]) {
    const p = at(sx * half, 0)
    kit.box('matte', p.x, height / 2, p.z, 0.62, height, 0.62, post, rotY)
    const base = at(sx * half, 0)
    kit.box('matte', base.x, 0.45, base.z, 0.95, 0.9, 0.95, accent, rotY)
    kit.collider(p.x, p.z, 0.7, 0.7, height, { rotY })
  }
  const top = at(0, 0)
  kit.box('matte', top.x, height + 0.08, top.z, width + 1.3, 0.5, 0.72, post, rotY)
  // Sign board faces +Z in local space (both sides via two planes).
  const faceS = at(0, 0.42)
  const faceN = at(0, -0.42)
  kit.sign(signText, { ...signOpts, x: faceS.x, y: height + 0.85, z: faceS.z, rotY })
  if (signOpts.back !== false) {
    kit.sign(signText, { ...signOpts, x: faceN.x, y: height + 0.85, z: faceN.z, rotY: rotY + Math.PI })
  }
}

export { GLASS, LIT, WARM, pick }
