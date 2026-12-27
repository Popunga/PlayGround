import * as THREE from 'three'
import { GATES } from './config.js'
import { makeCanvasTexture, makeGlowTexture } from './utils.js'

const COLORS = ['#ffb347', '#3fe6ff']

function makeLabelTexture(index, name, color) {
  return makeCanvasTexture(640, 176, (ctx, W, H) => {
    ctx.clearRect(0, 0, W, H)
    // Capsule background
    const r = H / 2 - 6
    ctx.beginPath()
    ctx.moveTo(8 + r, 8)
    ctx.arcTo(W - 8, 8, W - 8, H - 8, r)
    ctx.arcTo(W - 8, H - 8, 8, H - 8, r)
    ctx.arcTo(8, H - 8, 8, 8, r)
    ctx.arcTo(8, 8, W - 8, 8, r)
    ctx.closePath()
    ctx.fillStyle = 'rgba(11,17,28,0.86)'
    ctx.fill()
    ctx.lineWidth = 5
    ctx.strokeStyle = color
    ctx.stroke()
    // Number badge
    ctx.beginPath()
    ctx.arc(82, H / 2, 48, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
    ctx.fillStyle = '#0b1420'
    ctx.font = '800 58px "Bebas Neue", "Arial Narrow", Impact, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(index).padStart(2, '0'), 82, H / 2 + 4)
    // Gate name
    ctx.textAlign = 'left'
    ctx.fillStyle = '#fff4e2'
    ctx.font = 'italic 800 76px "Bebas Neue", "Arial Narrow", Impact, sans-serif'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '4px'
    const tw = ctx.measureText(name.toUpperCase()).width
    const maxW = W - 170
    const size = tw > maxW ? 76 * (maxW / tw) : 76
    ctx.font = `italic 800 ${size}px "Bebas Neue", "Arial Narrow", Impact, sans-serif`
    ctx.fillText(name.toUpperCase(), 152, H / 2 - 12)
    ctx.fillStyle = color
    ctx.font = '600 22px "Space Grotesk", Arial, sans-serif'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '5px'
    ctx.fillText('DRIVE THROUGH TO CLEAR', 154, H / 2 + 38)
  })
}

/**
 * Build the ten glowing drive-through gates. Each gate is a neon torus with a
 * ground marker, halo, billboard label and a collect animation.
 */
export function createGates(scene) {
  const glowTex = makeGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 128)
  const gates = GATES.map((def, i) => {
    const color = COLORS[i % COLORS.length]
    const elevated = def.y > 2.8
    const radius = elevated ? 2.35 : 2.05
    const group = new THREE.Group()
    group.position.set(def.x, def.y, def.z)
    group.rotation.y = def.rotY

    // Soft glow card behind the ring
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      color,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
      fog: false,
    })
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(radius * 3.6, radius * 3.6), glowMat)
    glow.renderOrder = 4
    group.add(glow)

    // Neon core + coloured halo torus
    const coreMat = new THREE.MeshBasicMaterial({ color: '#fff3d6', toneMapped: false, fog: false })
    const core = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.105, 10, 64), coreMat)
    core.renderOrder = 6
    group.add(core)
    const haloMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      fog: false,
    })
    const halo = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.26, 10, 64), haloMat)
    halo.renderOrder = 5
    group.add(halo)

    // Rotating dashed ornament ring
    const ornamentMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, toneMapped: false, fog: false })
    const ornament = new THREE.Group()
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2
      const arc = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.36, 0.04, 6, 10, 0.26), ornamentMat)
      arc.rotation.z = a
      ornament.add(arc)
    }
    group.add(ornament)

    // Little beacon nodes around the ring
    const nodeMat = new THREE.MeshBasicMaterial({ color, toneMapped: false, fog: false })
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + (k / 4) * Math.PI * 2
      const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.19, 0), nodeMat)
      node.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0)
      group.add(node)
    }

    scene.add(group)

    // Ground marker ring
    const groundMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      fog: false,
      side: THREE.DoubleSide,
    })
    const groundGeo = new THREE.RingGeometry(radius + 0.75, radius + 1.05, 56)
    groundGeo.rotateX(-Math.PI / 2)
    const groundRing = new THREE.Mesh(groundGeo, groundMat)
    groundRing.position.set(def.x, 0.1, def.z)
    groundRing.renderOrder = 3
    scene.add(groundRing)
    const groundGlowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      color,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
      fog: false,
      side: THREE.DoubleSide,
    })
    const groundGlowGeo = new THREE.PlaneGeometry(radius * 4.4, radius * 4.4)
    groundGlowGeo.rotateX(-Math.PI / 2)
    const groundGlow = new THREE.Mesh(groundGlowGeo, groundGlowMat)
    groundGlow.position.set(def.x, 0.085, def.z)
    groundGlow.renderOrder = 2
    scene.add(groundGlow)

    // Billboard label
    const labelMat = new THREE.SpriteMaterial({
      map: makeLabelTexture(i + 1, def.name, color),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      fog: false,
    })
    const label = new THREE.Sprite(labelMat)
    label.center.set(0.5, 0.5)
    label.scale.set(5.6, 1.54, 1)
    label.position.set(def.x, def.y + radius + 1.72, def.z)
    label.renderOrder = 8
    scene.add(label)

    return {
      def, index: i, color, radius, elevated, group, glow, glowMat, core, halo, haloMat, ornament,
      groundRing, groundMat, groundGlow, groundGlowMat, label, labelMat,
      state: 'active', timer: 0, pulse: i * 1.3, collectScale: 1,
    }
  })

  let collectedCount = 0

  function update(dt, time, player, onCollect) {
    const p = player.body.position
    for (const g of gates) {
      if (g.state === 'collected') continue
      g.pulse += dt
      if (g.state === 'active') {
        const pulse = 0.5 + 0.5 * Math.sin(g.pulse * 2.2)
        g.group.rotation.z = Math.sin(time * 0.5 + g.index) * 0.05
        g.ornament.rotation.z = time * 0.75 + g.index
        g.haloMat.opacity = 0.6 + pulse * 0.35
        g.glowMat.opacity = 0.25 + pulse * 0.18
        g.groundMat.opacity = 0.6 + pulse * 0.35
        g.groundGlowMat.opacity = 0.18 + pulse * 0.16
        const ls = 1 + 0.035 * Math.sin(g.pulse * 2.6)
        g.label.scale.set(5.6 * ls, 1.54 * ls, 1)
        g.label.position.y = g.def.y + g.radius + 1.72 + Math.sin(g.pulse * 1.8) * 0.1

        // Collection test — generous horizontally, strict vertically for the air gate.
        const dx = p.x - g.def.x
        const dz = p.z - g.def.z
        const distXZ = Math.hypot(dx, dz)
        const dy = p.y + 0.6 - g.def.y
        const tolY = g.elevated ? 1.55 : 3.2
        if (distXZ < g.radius + 1.0 && Math.abs(dy) < tolY) {
          g.state = 'collecting'
          g.timer = 0
          collectedCount++
          if (onCollect) onCollect(g)
        }
      } else if (g.state === 'collecting') {
        g.timer += dt
        const t = Math.min(1, g.timer / 0.85)
        const ease = 1 - Math.pow(1 - t, 3)
        g.collectScale = 1 + ease * 1.8
        g.group.scale.setScalar(g.collectScale)
        g.group.rotation.z += dt * 7
        g.haloMat.opacity = (1 - t) * 0.9
        g.core.material.color.setRGB(1, 1 - t * 0.5, 1 - t * 0.8)
        g.glowMat.opacity = (1 - t) * 0.55
        g.groundMat.opacity = (1 - t) * 0.9
        g.groundGlowMat.opacity = (1 - t) * 0.5
        g.groundRing.scale.setScalar(1 + ease * 0.9)
        g.labelMat.opacity = Math.max(0, 1 - t * 2.4)
        if (t >= 1) {
          g.state = 'collected'
          g.group.visible = false
          g.groundRing.visible = false
          g.groundGlow.visible = false
          g.label.visible = false
        }
      }
    }
  }

  function reset() {
    collectedCount = 0
    for (const g of gates) {
      g.state = 'active'
      g.timer = 0
      g.collectScale = 1
      g.group.visible = true
      g.group.scale.setScalar(1)
      g.group.rotation.z = 0
      g.haloMat.opacity = 0.82
      g.glowMat.opacity = 0.36
      g.groundRing.visible = true
      g.groundRing.scale.setScalar(1)
      g.groundMat.opacity = 0.85
      g.groundGlow.visible = true
      g.groundGlowMat.opacity = 0.26
      g.core.material.color.set('#fff3d6')
      g.label.visible = true
      g.labelMat.opacity = 1
    }
  }

  function nearestTo(x, z) {
    let best = null
    let bestD = Infinity
    for (const g of gates) {
      if (g.state !== 'active') continue
      const d = Math.hypot(g.def.x - x, g.def.z - z)
      if (d < bestD) {
        bestD = d
        best = g
      }
    }
    return best ? { gate: best, distance: bestD } : null
  }

  return {
    gates,
    update,
    reset,
    nearestTo,
    get collectedCount() {
      return collectedCount
    },
    get total() {
      return gates.length
    },
  }
}
