import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

/** Small deterministic PRNG (mulberry32). */
export function makeRng(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const damp = (current, target, lambda, dt) => lerp(current, target, 1 - Math.exp(-lambda * dt))

export function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2
  while (a < -Math.PI) a += Math.PI * 2
  return a
}

function ensureAttributes(geo) {
  if (!geo.attributes.normal) geo.computeVertexNormals()
  if (!geo.attributes.uv) {
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2))
  }
  return geo
}

/** Convert any geometry to non-indexed with position/normal/uv and a flat vertex colour. */
export function colorizeGeometry(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone()
  ensureAttributes(g)
  for (const name of Object.keys(g.attributes)) {
    if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name)
  }
  const c = new THREE.Color(color)
  const count = g.attributes.position.count
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return g
}

/** Merge parts [{ geo, color }] into one vertex-coloured geometry. */
export function mergeColored(parts) {
  const geos = parts.filter(Boolean).map(({ geo, color }) => colorizeGeometry(geo, color))
  const merged = mergeGeometries(geos, false)
  geos.forEach((g) => g.dispose())
  return merged
}

/** Merge plain geometries (position/normal/uv) into one. */
export function mergePlain(geos) {
  const ready = geos.filter(Boolean).map((geo) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone()
    ensureAttributes(g)
    return g
  })
  const merged = mergeGeometries(ready, false)
  ready.forEach((g) => g.dispose())
  return merged
}

/** Transform helpers that bake a matrix into a geometry. */
export function xf(geo, { pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], quat = null, order = 'XYZ' } = {}) {
  const m = new THREE.Matrix4()
  const q = quat || new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2], order))
  m.compose(new THREE.Vector3(...pos), q, new THREE.Vector3(...scale))
  geo.applyMatrix4(m)
  return geo
}

/** A box beam running from point a to point b. */
export function beamBetween(a, b, thickX, thickZ) {
  const start = new THREE.Vector3(...a)
  const end = new THREE.Vector3(...b)
  const dir = end.clone().sub(start)
  const len = dir.length()
  const geo = new THREE.BoxGeometry(thickX, len, thickZ)
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  const m = new THREE.Matrix4().compose(start.clone().add(end).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))
  geo.applyMatrix4(m)
  return geo
}

/** A cylinder / pipe running from point a to point b. */
export function pipeBetween(a, b, radius, radialSegments = 6) {
  const start = new THREE.Vector3(...a)
  const end = new THREE.Vector3(...b)
  const dir = end.clone().sub(start)
  const len = dir.length()
  const geo = new THREE.CylinderGeometry(radius, radius, len, radialSegments, 1)
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  const m = new THREE.Matrix4().compose(start.clone().add(end).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1))
  geo.applyMatrix4(m)
  return geo
}

/** Flat quad lying on the XZ plane (normal +Y), centred at x,z. */
export function groundQuad(x, z, w, d, y = 0, rotY = 0) {
  const geo = new THREE.PlaneGeometry(w, d)
  geo.rotateX(-Math.PI / 2)
  geo.rotateY(rotY)
  geo.translate(x, y, z)
  return geo
}

export function makeCanvasTexture(width, height, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  draw(ctx, width, height)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/** Soft radial glow texture used for particles, collect bursts and sun cards. */
export function makeGlowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', size = 128) {
  return makeCanvasTexture(size, size, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, inner)
    g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.55)'))
    g.addColorStop(1, outer)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

export function disposeTree(object) {
  object.traverse((child) => {
    if (child.geometry) child.geometry.dispose()
  })
}
