import * as THREE from 'three'
import { makeGlowTexture } from './utils.js'

class ParticleSystem {
  constructor({ scene, max, texture, additive = false, gravity = 0, drag = 0.9, renderOrder = 5 }) {
    this.max = max
    this.gravity = gravity
    this.drag = drag
    this.cursor = 0
    this.pos = new Float32Array(max * 3)
    this.vel = new Float32Array(max * 3)
    this.col = new Float32Array(max * 4)
    this.size = new Float32Array(max)
    this.age = new Float32Array(max)
    this.life = new Float32Array(max)
    this.s0 = new Float32Array(max)
    this.s1 = new Float32Array(max)
    this.a0 = new Float32Array(max)
    this.rgb0 = new Float32Array(max * 3)
    this.sizes = new Float32Array(max)
    this.colors = new Float32Array(max * 4)
    this.alive = 0

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage))
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 4).setUsage(THREE.DynamicDrawUsage))
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1).setUsage(THREE.DynamicDrawUsage))
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6)
    this.uniforms = { uMap: { value: texture }, uScale: { value: 620 } }
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute vec4 aColor;
        uniform float uScale;
        varying vec4 vColor;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
          vColor = aColor;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        varying vec4 vColor;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vColor.rgb, vColor.a * tex.a);
          if (gl_FragColor.a < 0.003) discard;
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      toneMapped: true,
    })
    this.points = new THREE.Points(geo, mat)
    this.points.frustumCulled = false
    this.points.renderOrder = renderOrder
    scene.add(this.points)
    this.geometry = geo
  }

  spawn({ x, y, z, vx = 0, vy = 0, vz = 0, size0 = 0.5, size1 = 1.5, life = 1, color = [1, 1, 1], alpha = 0.6 }) {
    const i = this.cursor
    this.cursor = (this.cursor + 1) % this.max
    this.pos[i * 3] = x
    this.pos[i * 3 + 1] = y
    this.pos[i * 3 + 2] = z
    this.vel[i * 3] = vx
    this.vel[i * 3 + 1] = vy
    this.vel[i * 3 + 2] = vz
    this.age[i] = 0
    this.life[i] = life
    this.s0[i] = size0
    this.s1[i] = size1
    this.a0[i] = alpha
    this.rgb0[i * 3] = color[0]
    this.rgb0[i * 3 + 1] = color[1]
    this.rgb0[i * 3 + 2] = color[2]
  }

  update(dt) {
    const { max, pos, vel, age, life, s0, s1, a0, rgb0, sizes, colors } = this
    const dragK = Math.exp(-this.drag * dt)
    let alive = 0
    for (let i = 0; i < max; i++) {
      if (life[i] <= 0) {
        sizes[i] = 0
        colors[i * 4 + 3] = 0
        continue
      }
      age[i] += dt
      const t = age[i] / life[i]
      if (t >= 1) {
        life[i] = 0
        sizes[i] = 0
        colors[i * 4 + 3] = 0
        continue
      }
      alive++
      const i3 = i * 3
      vel[i3] *= dragK
      vel[i3 + 1] = vel[i3 + 1] * dragK + this.gravity * dt
      vel[i3 + 2] *= dragK
      pos[i3] += vel[i3] * dt
      pos[i3 + 1] += vel[i3 + 1] * dt
      pos[i3 + 2] += vel[i3 + 2] * dt
      if (this.gravity !== 0 && pos[i3 + 1] < 0.06) {
        pos[i3 + 1] = 0.06
        vel[i3 + 1] *= -0.35
        vel[i3] *= 0.7
        vel[i3 + 2] *= 0.7
      }
      const fadeIn = Math.min(1, t * 8)
      const fadeOut = Math.pow(1 - t, 1.4)
      sizes[i] = s0[i] + (s1[i] - s0[i]) * (1 - Math.pow(1 - t, 2))
      const i4 = i * 4
      colors[i4] = rgb0[i4]
      colors[i4 + 1] = rgb0[i4 + 1]
      colors[i4 + 2] = rgb0[i4 + 2]
      colors[i4 + 3] = a0[i] * fadeIn * fadeOut
    }
    this.alive = alive
    this.geometry.attributes.position.needsUpdate = true
    this.geometry.attributes.aColor.needsUpdate = true
    this.geometry.attributes.aSize.needsUpdate = true
  }
}

/** Tyre smoke, collect bursts, collision debris and sparkles. */
export function createEffects(scene) {
  const smokeTex = makeGlowTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0)', 64)
  const sparkTex = makeGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 64)
  const smoke = new ParticleSystem({ scene, max: 140, texture: smokeTex, additive: false, gravity: 0.9, drag: 1.35, renderOrder: 5 })
  const sparks = new ParticleSystem({ scene, max: 240, texture: sparkTex, additive: true, gravity: -7.5, drag: 0.55, renderOrder: 7 })
  let lastTint = 0

  function hexToRgb(hex) {
    const c = new THREE.Color(hex)
    return [c.r, c.g, c.b]
  }

  function tyreSmoke(x, y, z, vx, vz, intensity = 1, tint = '#f3e6d8') {
    const rgb = tint === 'auto' ? hexToRgb(['#f3e6d8', '#e8dcd2', '#fff0e0'][Math.floor(lastTint++) % 3]) : hexToRgb(tint)
    smoke.spawn({
      x: x + (Math.random() - 0.5) * 0.3,
      y: y + 0.12,
      z: z + (Math.random() - 0.5) * 0.3,
      vx: vx * 0.25 + (Math.random() - 0.5) * 1.2,
      vy: 0.5 + Math.random() * 0.8,
      vz: vz * 0.25 + (Math.random() - 0.5) * 1.2,
      size0: 0.55 * intensity,
      size1: 2.6 * intensity + Math.random() * 0.8,
      life: 0.75 + Math.random() * 0.55,
      color: rgb,
      alpha: 0.3 + Math.random() * 0.16,
    })
  }

  function sparkBurst(x, y, z, { colors = ['#ffd36b', '#ff8a4d', '#fff3d6', '#4fe8ff'], count = 34, speed = 9, size = 0.55, life = 0.85, up = 1.5 } = {}) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = speed * (0.35 + Math.random() * 0.75)
      const el = Math.random() * 0.9 + 0.15
      sparks.spawn({
        x, y, z,
        vx: Math.cos(a) * sp * (1 - el * 0.4),
        vy: sp * el * 0.75 + up * Math.random(),
        vz: Math.sin(a) * sp * (1 - el * 0.4),
        size0: size * (0.7 + Math.random() * 0.7),
        size1: 0.06,
        life: life * (0.55 + Math.random() * 0.7),
        color: hexToRgb(colors[Math.floor(Math.random() * colors.length)]),
        alpha: 1,
      })
    }
  }

  function collisionSparks(x, y, z, nx, nz, strength = 1) {
    const count = Math.min(26, Math.round(8 + strength * 4))
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = 3 + Math.random() * 6 * strength
      sparks.spawn({
        x, y: y + 0.3 + Math.random() * 0.5, z,
        vx: nx * sp * 0.7 + Math.cos(a) * sp * 0.5,
        vy: 1.4 + Math.random() * 3.2 * strength,
        vz: nz * sp * 0.7 + Math.sin(a) * sp * 0.5,
        size0: 0.34 + Math.random() * 0.32,
        size1: 0.04,
        life: 0.4 + Math.random() * 0.35,
        color: hexToRgb(['#ffd36b', '#ff9f4d', '#fff0cf'][Math.floor(Math.random() * 3)]),
        alpha: 1,
      })
    }
  }

  function dust(x, y, z, count = 8, color = '#f1e2cc') {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const sp = 0.5 + Math.random() * 1.6
      smoke.spawn({
        x, y: y + 0.08, z,
        vx: Math.cos(a) * sp, vy: 0.4 + Math.random() * 0.7, vz: Math.sin(a) * sp,
        size0: 0.6, size1: 2.4 + Math.random(), life: 0.9 + Math.random() * 0.5,
        color: hexToRgb(color), alpha: 0.28,
      })
    }
  }

  function update(dt, pixelHeight, camera) {
    // point scale so sizes are in world units: pixels = worldSize * (height / (2 tan(fov/2))) / dist
    if (camera) {
      const f = pixelHeight / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2))
      smoke.uniforms.uScale.value = f
      sparks.uniforms.uScale.value = f
    }
    smoke.update(dt)
    sparks.update(dt)
  }

  return { tyreSmoke, sparkBurst, collisionSparks, dust, update }
}
