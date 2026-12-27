import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeColored, mergePlain, colorizeGeometry, xf, beamBetween, pipeBetween } from './utils.js'

/**
 * Every car is assembled from a handful of shared geometries and four draw calls
 * (paint, glass, details, lights) plus one draw call per wheel. All bodywork is
 * metallic clearcoat; the greenhouse is tinted, reflective glass.
 */

const CAR_CENTER_Y = 0.53

const STYLES = [
  {
    id: 'coupe',
    width: 1.86,
    glassWidth: 1.56,
    roofWidth: 1.24,
    wheelR: 0.36,
    wheelW: 0.265,
    frontZ: 1.33,
    rearZ: -1.33,
    body: [[-2.08, 0.34], [-2.17, 0.52], [-2.15, 0.82], [-1.96, 0.92], [-1.48, 0.94], [-0.72, 0.91], [0.42, 0.88], [1.28, 0.82], [1.95, 0.76], [2.18, 0.66], [2.21, 0.5], [2.08, 0.35], [1.78, 0.26], [-1.72, 0.26], [-2.0, 0.29]],
    glass: [[-1.68, 0.86], [-1.36, 0.99], [-0.82, 1.32], [-0.2, 1.39], [0.2, 1.38], [0.58, 1.12], [1.0, 0.86], [0.25, 0.82], [-0.95, 0.82]],
    roof: [[-0.8, 1.31], [-0.66, 1.39], [-0.25, 1.425], [0.12, 1.41], [0.3, 1.33], [0.15, 1.3], [-0.55, 1.3]],
    beltY: 0.87,
    roofY: 1.37,
    windshieldBase: 1.0,
    windshieldTop: [0.2, 1.37],
    rearBase: -1.68,
    rearTop: [-0.82, 1.31],
    frontY: 0.68,
    rearY: 0.82,
    rim: '#cbd3db',
    hub: '#aeb7c1',
    interior: '#1c1d25',
    wing: null,
  },
  {
    id: 'gt',
    width: 1.94,
    glassWidth: 1.6,
    roofWidth: 1.27,
    wheelR: 0.372,
    wheelW: 0.28,
    frontZ: 1.42,
    rearZ: -1.42,
    body: [[-2.18, 0.34], [-2.28, 0.55], [-2.22, 0.88], [-2.02, 0.96], [-1.55, 0.97], [-0.65, 0.93], [0.55, 0.9], [1.42, 0.85], [2.12, 0.8], [2.29, 0.66], [2.31, 0.5], [2.16, 0.35], [1.86, 0.26], [-1.84, 0.26], [-2.1, 0.29]],
    glass: [[-1.85, 0.88], [-1.48, 1.0], [-0.86, 1.32], [-0.22, 1.38], [0.18, 1.37], [0.6, 1.12], [1.06, 0.88], [0.3, 0.84], [-1.0, 0.84]],
    roof: [[-0.84, 1.3], [-0.7, 1.38], [-0.26, 1.415], [0.08, 1.4], [0.26, 1.32], [0.1, 1.29], [-0.58, 1.29]],
    beltY: 0.88,
    roofY: 1.36,
    windshieldBase: 1.06,
    windshieldTop: [0.18, 1.36],
    rearBase: -1.85,
    rearTop: [-0.86, 1.3],
    frontY: 0.7,
    rearY: 0.85,
    rim: '#d9c28d',
    hub: '#f1e4c2',
    interior: '#2a1c19',
    wing: { y: 1.15, z: -2.02, width: 1.6, chord: 0.38, strutZ: -2.03, deckY: 0.95 },
  },
  {
    id: 'sedan',
    width: 1.88,
    glassWidth: 1.59,
    roofWidth: 1.28,
    wheelR: 0.37,
    wheelW: 0.275,
    frontZ: 1.4,
    rearZ: -1.4,
    body: [[-2.22, 0.35], [-2.34, 0.55], [-2.28, 0.88], [-2.08, 0.96], [-1.62, 0.96], [-0.7, 0.92], [0.45, 0.89], [1.34, 0.84], [2.06, 0.78], [2.26, 0.66], [2.28, 0.5], [2.14, 0.35], [1.84, 0.26], [-1.9, 0.26], [-2.16, 0.29]],
    glass: [[-1.95, 0.88], [-1.72, 1.05], [-1.25, 1.42], [-0.55, 1.48], [0.15, 1.46], [0.55, 1.15], [1.04, 0.88], [0.32, 0.84], [-1.2, 0.84]],
    roof: [[-1.33, 1.4], [-1.22, 1.475], [-0.55, 1.51], [0.04, 1.49], [0.24, 1.39], [0.05, 1.36], [-1.16, 1.36]],
    beltY: 0.88,
    roofY: 1.47,
    windshieldBase: 1.04,
    windshieldTop: [0.15, 1.45],
    rearBase: -1.95,
    rearTop: [-1.25, 1.4],
    frontY: 0.69,
    rearY: 0.84,
    rim: '#b9c3ce',
    hub: '#d7dee6',
    interior: '#22232b',
    wing: null,
  },
  {
    id: 'hero',
    width: 1.98,
    glassWidth: 1.63,
    roofWidth: 1.2,
    wheelR: 0.385,
    wheelW: 0.3,
    frontZ: 1.43,
    rearZ: -1.42,
    body: [[-2.18, 0.3], [-2.29, 0.48], [-2.26, 0.8], [-2.05, 0.9], [-1.5, 0.91], [-0.6, 0.88], [0.45, 0.84], [1.3, 0.79], [2.02, 0.72], [2.27, 0.6], [2.29, 0.46], [2.14, 0.31], [1.84, 0.23], [-1.86, 0.23], [-2.1, 0.26]],
    glass: [[-1.76, 0.82], [-1.36, 0.94], [-0.62, 1.24], [0.02, 1.3], [0.36, 1.24], [0.72, 1.02], [1.12, 0.82], [0.35, 0.79], [-1.0, 0.79]],
    roof: [[-0.7, 1.22], [-0.55, 1.295], [-0.08, 1.325], [0.22, 1.27], [0.3, 1.2], [0.12, 1.18], [-0.5, 1.18]],
    beltY: 0.82,
    roofY: 1.29,
    windshieldBase: 1.12,
    windshieldTop: [0.02, 1.29],
    rearBase: -1.76,
    rearTop: [-0.62, 1.23],
    frontY: 0.62,
    rearY: 0.79,
    rim: '#e8edf2',
    hub: '#ffc95e',
    interior: '#1b171b',
    wing: { y: 1.13, z: -2.05, width: 1.82, chord: 0.44, strutZ: -2.03, deckY: 0.89 },
  },
]

const styleCache = new Map()

function extrudeProfile(points, width, bevel = 0.06, bevelSize = bevel, segments = 3) {
  const shape = new THREE.Shape()
  points.forEach(([z, y], i) => (i === 0 ? shape.moveTo(z, y) : shape.lineTo(z, y)))
  shape.closePath()
  const depth = Math.max(0.02, width - bevel * 2)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: Math.min(bevelSize, depth * 0.3),
    bevelSegments: segments,
    curveSegments: 4,
    steps: 1,
  })
  geo.rotateY(-Math.PI / 2)
  geo.translate(depth / 2, 0, 0)
  return geo
}

function buildWheelGeometry(style) {
  const r = style.wheelR
  const w = style.wheelW
  const styleId = style.id
  const rotZ = (geo, a) => geo.rotateZ(a)
  const parts = []
  const tire = rotZ(new THREE.CylinderGeometry(r, r, w, 26, 1), Math.PI / 2)
  parts.push({ geo: tire, color: '#0d0f13' })
  // sidewall shoulders
  for (const side of [-1, 1]) {
    const shoulder = rotZ(new THREE.TorusGeometry(r * 0.93, w * 0.12, 6, 24), Math.PI / 2)
    shoulder.translate(side * w * 0.38, 0, 0)
    parts.push({ geo: shoulder, color: '#14171c' })
  }
  // brake disc behind spokes
  parts.push({ geo: rotZ(new THREE.CylinderGeometry(r * 0.52, r * 0.52, w * 0.55, 18, 1), Math.PI / 2), color: '#2c3037' })
  // rim barrel
  parts.push({ geo: rotZ(new THREE.CylinderGeometry(r * 0.69, r * 0.69, w * 0.9, 22, 1), Math.PI / 2), color: '#191c22' })
  // polished lips
  for (const side of [-1, 1]) {
    const lip = rotZ(new THREE.TorusGeometry(r * 0.69, r * 0.05, 6, 26), Math.PI / 2)
    lip.translate(side * (w * 0.45), 0, 0)
    parts.push({ geo: lip, color: style.rim })
  }
  // spokes
  const spokeCount = styleId === 'hero' ? 7 : styleId === 'gt' ? 6 : 5
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2
    const spoke = new THREE.BoxGeometry(w * 0.92, r * 0.1, r * 0.64)
    spoke.translate(0, 0, r * 0.3)
    spoke.rotateX(a)
    parts.push({ geo: spoke, color: style.rim })
    const twin = new THREE.BoxGeometry(w * 0.86, r * 0.045, r * 0.42)
    twin.translate(0, 0, r * 0.43)
    twin.rotateX(a + 0.16)
    parts.push({ geo: twin, color: style.rim })
  }
  // hub cap
  parts.push({ geo: rotZ(new THREE.CylinderGeometry(r * 0.2, r * 0.2, w * 1.03, 14, 1), Math.PI / 2), color: style.hub })
  parts.push({ geo: rotZ(new THREE.CylinderGeometry(r * 0.09, r * 0.09, w * 1.1, 10, 1), Math.PI / 2), color: '#23262c' })
  return mergeColored(parts)
}

function buildStyle(style) {
  if (styleCache.has(style.id)) return styleCache.get(style.id)
  const W = style.width
  const halfW = W / 2
  const frontMax = Math.max(...style.body.map((p) => p[0]))
  const rearMin = Math.min(...style.body.map((p) => p[0]))
  const isHero = style.id === 'hero'

  // ----- Paint: shell, roof panel, mirrors, rear wing -----
  const paintParts = []
  paintParts.push(extrudeProfile(style.body, W, 0.075, 0.055, 3))
  paintParts.push(extrudeProfile(style.roof, style.roofWidth, 0.038, 0.028, 2))
  for (const side of [-1, 1]) {
    const mirror = new RoundedBoxGeometry(0.2, 0.11, 0.25, 3, 0.04)
    xf(mirror, { pos: [side * (halfW + 0.09), style.beltY + 0.08, style.windshieldBase - 0.22], rot: [0, side * -0.12, 0] })
    paintParts.push(mirror)
  }
  if (style.wing) {
    const wing = style.wing
    const blade = new RoundedBoxGeometry(wing.width, 0.055, wing.chord, 3, 0.022)
    xf(blade, { pos: [0, wing.y, wing.z], rot: [-0.1, 0, 0] })
    paintParts.push(blade)
    for (const side of [-1, 1]) {
      const plate = new RoundedBoxGeometry(0.045, 0.17, wing.chord + 0.08, 2, 0.016)
      xf(plate, { pos: [side * wing.width * 0.485, wing.y + 0.025, wing.z + 0.015], rot: [-0.08, 0, 0] })
      paintParts.push(plate)
    }
  }
  const paint = mergePlain(paintParts)
  paintParts.forEach((g) => g.dispose())

  // ----- Glass canopy -----
  const glass = extrudeProfile(style.glass, style.glassWidth, 0.045, 0.026, 2)

  // ----- Metallic / dark details (vertex-coloured, one material) -----
  const details = []
  const dark = '#111318'
  const softDark = '#1b1d24'
  const chrome = '#c8d0d9'
  // side skirts
  for (const side of [-1, 1]) {
    details.push({ geo: xf(new RoundedBoxGeometry(0.085, 0.09, 2.5, 2, 0.025), { pos: [side * (halfW - 0.005), 0.285, 0] }), color: dark })
  }
  // splitter, diffuser, grille, front intakes
  details.push({ geo: xf(new RoundedBoxGeometry(W * 0.96, 0.07, 0.42, 2, 0.025), { pos: [0, 0.235, frontMax - 0.22] }), color: dark })
  details.push({ geo: xf(new RoundedBoxGeometry(W * 0.86, 0.12, 0.26, 2, 0.03), { pos: [0, 0.3, rearMin + 0.15] }), color: dark })
  details.push({ geo: xf(new RoundedBoxGeometry(W * 0.48, 0.16, 0.06, 2, 0.025), { pos: [0, 0.5, frontMax + 0.03] }), color: dark })
  for (const side of [-1, 1]) {
    details.push({ geo: xf(new RoundedBoxGeometry(0.34, 0.11, 0.07, 2, 0.022), { pos: [side * W * 0.34, 0.43, frontMax + 0.015] }), color: dark })
    details.push({ geo: xf(new RoundedBoxGeometry(0.055, 0.22, 0.46, 2, 0.02), { pos: [side * (halfW + 0.002), 0.6, style.windshieldBase - 0.75] }), color: dark })
  }
  // interior: dash, seats, headrests, steering wheel
  const belt = style.beltY
  details.push({ geo: xf(new RoundedBoxGeometry(style.glassWidth * 0.84, 0.13, 0.38, 2, 0.04), { pos: [0, belt + 0.03, style.windshieldBase - 0.42] }), color: softDark })
  for (const side of [-1, 1]) {
    details.push({ geo: xf(new RoundedBoxGeometry(0.44, 0.46, 0.46, 3, 0.09), { pos: [side * 0.37, belt + 0.1, -0.35], rot: [-0.14, 0, 0] }), color: style.interior })
    details.push({ geo: xf(new RoundedBoxGeometry(0.25, 0.19, 0.13, 3, 0.05), { pos: [side * 0.37, belt + 0.39, -0.56], rot: [-0.1, 0, 0] }), color: style.interior })
  }
  const steering = new THREE.TorusGeometry(0.145, 0.03, 6, 16)
  xf(steering, { pos: [0.37, belt + 0.2, 0.22], rot: [-1.0, 0, 0] })
  details.push({ geo: steering, color: '#0a0b0f' })

  // window pillars + roof rails
  for (const side of [-1, 1]) {
    const px = side * (style.glassWidth / 2 - 0.015)
    details.push({ geo: beamBetween([px, belt + 0.045, style.windshieldBase], [px, style.windshieldTop[1] - 0.04, style.windshieldTop[0]], 0.075, 0.075), color: dark })
    details.push({ geo: beamBetween([side * (style.roofWidth / 2 - 0.03), style.roofY + 0.015, style.roof[2][0] + 0.08], [px, belt + 0.04, style.rearBase + 0.02], 0.07, 0.085), color: dark })
    details.push({ geo: beamBetween([side * (style.roofWidth / 2 - 0.035), style.roofY + 0.02, style.roof[1][0] - 0.02], [side * (style.roofWidth / 2 - 0.035), style.roofY + 0.02, style.roof[3][0] + 0.03], 0.065, 0.085), color: dark })
    // door handles
    if (style.id !== 'sedan') {
      details.push({ geo: xf(new RoundedBoxGeometry(0.025, 0.032, 0.24, 2, 0.012), { pos: [side * (halfW + 0.03), belt - 0.13, -0.08] }), color: chrome })
    } else {
      details.push({ geo: xf(new RoundedBoxGeometry(0.025, 0.032, 0.22, 2, 0.012), { pos: [side * (halfW + 0.03), belt - 0.13, 0.2] }), color: chrome })
      details.push({ geo: xf(new RoundedBoxGeometry(0.025, 0.032, 0.22, 2, 0.012), { pos: [side * (halfW + 0.03), belt - 0.13, -0.72] }), color: chrome })
      // B pillar
      details.push({ geo: beamBetween([side * (style.glassWidth / 2 - 0.012), belt + 0.04, -0.58], [side * (style.roofWidth / 2 - 0.035), style.roofY + 0.01, -0.58], 0.065, 0.075), color: dark })
    }
  }
  // exhausts + rear plate
  for (const side of [-1, 1]) {
    const exhaust = new THREE.CylinderGeometry(0.067, 0.072, 0.2, 12, 1)
    xf(exhaust, { pos: [side * W * 0.25, 0.34, rearMin - 0.01], rot: [Math.PI / 2, 0, 0] })
    details.push({ geo: exhaust, color: chrome })
  }
  details.push({ geo: xf(new RoundedBoxGeometry(0.46, 0.12, 0.03, 2, 0.012), { pos: [0, 0.55, rearMin - 0.015] }), color: '#efe6d2' })
  // wing struts
  if (style.wing) {
    const wing = style.wing
    for (const side of [-1, 1]) {
      const x = side * wing.width * 0.24
      details.push({ geo: beamBetween([x, wing.deckY, wing.strutZ], [x, wing.y - 0.02, wing.z], 0.055, 0.16), color: dark })
    }
  }
  // hero: black carbon splitter lip + side intakes
  if (isHero) {
    for (const side of [-1, 1]) {
      details.push({ geo: xf(new RoundedBoxGeometry(0.08, 0.16, 0.34, 2, 0.025), { pos: [side * (halfW + 0.015), 0.48, frontMax - 0.42], rot: [0.15, 0, side * 0.1] }), color: '#0b0c10' })
    }
  }
  const detailsGeo = mergeColored(details)

  // ----- Lights: unlit vertex colours so they pop at golden hour -----
  const lights = []
  const headZ = frontMax - 0.01
  for (const side of [-1, 1]) {
    const head = new RoundedBoxGeometry(style.width * 0.245, 0.068, 0.09, 2, 0.028)
    xf(head, { pos: [side * style.width * 0.315, style.frontY, headZ], rot: [0, side * 0.1, side * -0.05] })
    lights.push({ geo: head, color: '#e8f8ff' })
    lights.push({ geo: xf(new RoundedBoxGeometry(0.3, 0.036, 0.06, 2, 0.015), { pos: [side * style.width * 0.34, 0.42, frontMax + 0.02] }), color: '#ffd9a6' })
  }
  const tailZ = rearMin - 0.022
  lights.push({ geo: xf(new RoundedBoxGeometry(style.width * 0.66, 0.058, 0.06, 2, 0.02), { pos: [0, style.rearY, tailZ] }), color: '#ff2638' })
  for (const side of [-1, 1]) {
    const slash = new RoundedBoxGeometry(0.075, 0.19, 0.065, 2, 0.022)
    xf(slash, { pos: [side * style.width * 0.355, style.rearY - 0.06, tailZ + 0.012], rot: [0, 0, side * -0.12] })
    lights.push({ geo: slash, color: '#ff1b2f' })
  }
  const lightsGeo = mergeColored(lights)

  // ----- Hero racing pinstripes (separate accent mesh) -----
  let accent = null
  if (isHero) {
    const stripes = []
    for (const side of [-1, 1]) {
      stripes.push({ geo: xf(new RoundedBoxGeometry(0.022, 0.046, 3.04, 2, 0.008), { pos: [side * (halfW + 0.025), 0.57, -0.02] }), color: '#ffd36b' })
      stripes.push({ geo: xf(new RoundedBoxGeometry(0.03, 0.14, 0.28, 2, 0.01), { pos: [side * (halfW + 0.085), 0.5, frontMax - 0.56] }), color: '#ffd36b' })
    }
    stripes.push({ geo: xf(new RoundedBoxGeometry(0.17, 0.025, 1.26, 2, 0.01), { pos: [0, style.roofY + 0.075, style.roof[2][0] - 0.2] }), color: '#ffd36b' })
    accent = mergeColored(stripes)
  }

  const wheelGeo = buildWheelGeometry(style)
  const length = frontMax - rearMin
  const result = {
    style,
    paint,
    glass,
    details: detailsGeo,
    lights: lightsGeo,
    accent,
    wheelGeo,
    dims: {
      width: style.width,
      length,
      frontZ: style.frontZ,
      rearZ: style.rearZ,
      wheelR: style.wheelR,
      wheelW: style.wheelW,
      halfW,
      halfL: length / 2,
    },
  }
  styleCache.set(style.id, result)
  return result
}

// Shared materials. scene.environment supplies the reflections for all of them.
const shared = {
  glass: new THREE.MeshPhysicalMaterial({
    color: 0x0b1a25,
    metalness: 0.62,
    roughness: 0.035,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    transparent: true,
    opacity: 0.66,
    envMapIntensity: 2.3,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
  details: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.34, envMapIntensity: 1.25 }),
  lights: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, fog: false }),
  wheels: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.62, roughness: 0.3, envMapIntensity: 1.3 }),
  accent: new THREE.MeshPhysicalMaterial({ color: 0xffd36b, metalness: 0.95, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.8 }),
}

export const CAR_SHARED = shared

/** Metallic clearcoat paint. The player's hero paint is iridescent "Liquid Sunset". */
export function makePaintMaterial(hex, { hero = false } = {}) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(hex),
    metalness: hero ? 0.86 : 0.82,
    roughness: hero ? 0.2 : 0.23,
    clearcoat: 1.0,
    clearcoatRoughness: 0.055,
    envMapIntensity: hero ? 1.8 : 1.55,
    reflectivity: 1.0,
  })
  if (hero) {
    mat.iridescence = 0.9
    mat.iridescenceIOR = 1.35
    mat.iridescenceThicknessMinimum = 140
    mat.iridescenceThicknessMaximum = 420
    mat.sheen = 0.25
    mat.sheenColor = new THREE.Color('#ffd36b')
    mat.sheenRoughness = 0.4
  }
  return mat
}

/**
 * Build a complete visual car.
 * The returned root is in "ground space" (wheel centres at y = wheelR) for NPCs.
 * The player logic repositions roots/wheels relative to its physics chassis.
 */
export function createCarVisual({ styleIndex = 0, paintHex, hero = false, shadows = true }) {
  const style = hero ? STYLES[3] : STYLES[styleIndex % 3]
  const geo = buildStyle(style)
  const root = new THREE.Group()
  root.name = hero ? 'hero-car' : `npc-car-${style.id}`
  const bodyGroup = new THREE.Group()
  root.add(bodyGroup)

  const paintMat = makePaintMaterial(paintHex, { hero })
  const paint = new THREE.Mesh(geo.paint, paintMat)
  paint.castShadow = shadows
  paint.receiveShadow = false
  bodyGroup.add(paint)

  const glass = new THREE.Mesh(geo.glass, shared.glass)
  glass.renderOrder = 2
  bodyGroup.add(glass)

  const details = new THREE.Mesh(geo.details, shared.details)
  bodyGroup.add(details)

  const lights = new THREE.Mesh(geo.lights, shared.lights)
  bodyGroup.add(lights)

  if (geo.accent) {
    const accent = new THREE.Mesh(geo.accent, shared.accent)
    bodyGroup.add(accent)
  }

  const wheels = []
  const wheelPositions = [
    [geo.dims.halfW - 0.105, style.wheelR, style.frontZ],
    [-(geo.dims.halfW - 0.105), style.wheelR, style.frontZ],
    [geo.dims.halfW - 0.105, style.wheelR, style.rearZ],
    [-(geo.dims.halfW - 0.105), style.wheelR, style.rearZ],
  ]
  for (let i = 0; i < 4; i++) {
    const wheel = new THREE.Mesh(geo.wheelGeo, shared.wheels)
    wheel.rotation.order = 'YXZ'
    wheel.position.set(...wheelPositions[i])
    wheel.castShadow = shadows && hero
    root.add(wheel)
    wheels.push(wheel)
  }

  return {
    root,
    bodyGroup,
    wheels,
    paintMat,
    dims: geo.dims,
    style,
    wheelPositions,
    isHero: hero,
  }
}

/** Spin/steer the four wheels for an NPC or for the player. */
export function applyWheelPose(visual, { spin = 0, steer = 0, player = false, suspension = null, centerY = CAR_CENTER_Y } = {}) {
  for (let i = 0; i < 4; i++) {
    const w = visual.wheels[i]
    if (player) {
      const base = visual.wheelPositions[i]
      const susp = suspension ? suspension[i] : visual.style.wheelR + 0.3
      const wheelRelY = 0.07 - susp
      w.position.set(base[0], wheelRelY, base[2])
      w.rotation.set(spin, i < 2 ? steer : 0, 0, 'YXZ')
    } else {
      w.rotation.set(spin, i < 2 ? steer : 0, 0, 'YXZ')
    }
  }
}

export { STYLES, CAR_CENTER_Y }
