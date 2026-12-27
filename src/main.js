import '@fontsource/bebas-neue/400.css'
import '@fontsource/space-grotesk/400.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import './style.css'

import * as THREE from 'three'
import { NPC_PAINTS, PLAYER_PAINT, WORLD, ROAD_LINES } from './config.js'
import { createEnvironment } from './environment.js'
import { createWorld } from './world.js'
import { createPhysicsWorld, PlayerVehicle, FIXED_STEP } from './physics.js'
import { createCarVisual, applyWheelPose } from './car.js'
import { createTraffic } from './traffic.js'
import { createGates } from './gates.js'
import { createEffects } from './effects.js'
import { createAudio } from './audio.js'
import { createControls } from './controls.js'
import { clamp, damp, normalizeAngle } from './utils.js'

const $ = (id) => document.getElementById(id)
const TAU = Math.PI * 2

const CAMERA_MODES = [
  { name: 'CHASE', dist: 7.9, height: 3.05, lookAhead: 2.4, lookHeight: 1.15, fov: 60, yawLag: 4.4 },
  { name: 'WIDE', dist: 12.6, height: 5.6, lookAhead: 1.8, lookHeight: 1.05, fov: 56, yawLag: 3.6 },
  { name: 'LOW', dist: 4.25, height: 1.55, lookAhead: 4.6, lookHeight: 0.92, fov: 67, yawLag: 5.2 },
]

const NEUTRAL_INPUT = {
  steer: 0,
  throttle: 0,
  brake: 0,
  handbrake: false,
  joyActive: false,
  gasPressed: false,
  brakePressed: false,
  lastInputAt: 0,
}

const state = {
  loaded: false,
  started: false,
  elapsed: 0,
  topSpeed: 0,
  completed: false,
  helpOpen: false,
  fleetOpen: false,
  winOpen: false,
  manualPause: false,
  hidden: document.hidden,
  cameraMode: 0,
  muted: false,
  winTimer: 0,
  introTimer: 0,
}

const winSnapshot = { time: 0, speed: 0 }

try {
  state.muted = window.localStorage.getItem('chroma-coast-muted') === '1'
} catch {
  state.muted = false
}

// ------------------------------------------------------------------ helpers --
const pad2 = (n) => String(n).padStart(2, '0')

function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds))
  return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`
}

function shadeHex(hex, factor) {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.round(((n >> 16) & 255) * factor)
  const g = Math.round(((n >> 8) & 255) * factor)
  const b = Math.round((n & 255) * factor)
  return `rgb(${r}, ${g}, ${b})`
}

function isCoarsePointer() {
  return window.matchMedia && window.matchMedia('(pointer: coarse)').matches
}

function loadFonts() {
  if (!document.fonts || !document.fonts.load) return Promise.resolve()
  const waits = [
    document.fonts.load('400 76px "Bebas Neue"'),
    document.fonts.load('600 22px "Space Grotesk"'),
    document.fonts.load('700 22px "Space Grotesk"'),
  ].map((p) => p.catch(() => null))
  return Promise.race([Promise.all(waits), new Promise((resolve) => setTimeout(resolve, 1800))])
}

function nextPaint() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()))
}

// --------------------------------------------------------------- fleet list --
function sectorCss(hex) {
  return [
    'radial-gradient(circle at 32% 26%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.3) 17%, transparent 42%)',
    `linear-gradient(140deg, ${hex} 0%, ${shadeHex(hex, 0.72)} 55%, ${shadeHex(hex, 0.38)} 100%)`,
  ].join(', ')
}

function populateFleet() {
  const grid = $('fleet-grid')
  if (!grid) return
  const frag = document.createDocumentFragment()
  NPC_PAINTS.forEach((paint, i) => {
    const item = document.createElement('div')
    item.className = 'fleet-item'
    item.title = `${paint.name} · ${paint.hex.toUpperCase()} metallic clearcoat`
    const swatch = document.createElement('span')
    swatch.className = 'swatch'
    swatch.style.background = sectorCss(paint.hex)
    const name = document.createElement('span')
    name.className = 'fleet-name'
    name.textContent = paint.name
    const hex = document.createElement('small')
    hex.textContent = paint.hex.toUpperCase()
    name.appendChild(hex)
    const idx = document.createElement('span')
    idx.className = 'fleet-idx'
    idx.textContent = pad2(i + 1)
    item.append(swatch, name, idx)
    frag.appendChild(item)
  })
  grid.replaceChildren(frag)
}

// ------------------------------------------------------------------- launch --
async function boot() {
  const dom = {
    canvas: $('scene'),
    loading: $('loading'),
    loadingSub: $('loading-sub'),
    toast: $('toast'),
    gateCount: $('gate-count'),
    timer: $('timer'),
    topSpeed: $('top-speed'),
    nearest: $('nearest'),
    nearestName: $('nearest-name'),
    nearestDist: $('nearest-dist'),
    soundBtn: $('sound-btn'),
    helpBtn: $('help-btn'),
    fleetBtn: $('fleet-btn'),
    resetBtn: $('reset-btn'),
    minimap: $('minimap'),
    speedValue: $('speed-value'),
    speedFill: $('speed-fill'),
    gear: $('gear'),
    surface: $('surface'),
    joyEl: $('joystick'),
    knobEl: $('joystick-knob'),
    gasEl: $('gas'),
    brakeEl: $('brake'),
    fleetPanel: $('fleet-panel'),
    fleetClose: $('fleet-close'),
    fleetGrid: $('fleet-grid'),
    scrim: $('drawer-scrim'),
    helpModal: $('help-modal'),
    helpClose: $('help-close'),
    winModal: $('win-modal'),
    winTime: $('win-time'),
    winSpeed: $('win-speed'),
    winCruise: $('win-cruise'),
    winAgain: $('win-again'),
  }

  populateFleet()
  if (state.muted) {
    dom.soundBtn.classList.add('muted')
    dom.soundBtn.setAttribute('aria-label', 'Unmute sound')
    dom.soundBtn.title = 'Unmute (M)'
  }

  // Let the loading card paint before synchronous world construction.
  await nextPaint()
  await nextPaint()
  await loadFonts()
  if (dom.loadingSub) dom.loadingSub.textContent = 'BUILDING THE COASTLINE…'
  await nextPaint()

  // ------------------------------------------------------------- renderer ---
  const renderer = new THREE.WebGLRenderer({
    canvas: dom.canvas,
    antialias: true,
    alpha: false,
    stencil: false,
    powerPreference: 'high-performance',
  })
  let gpuName = ''
  try {
    const gl = renderer.getContext()
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    if (ext) gpuName = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '')
  } catch {
    gpuName = ''
  }
  const softwareRenderer = /swiftshader|llvmpipe|software|softpipe/i.test(gpuName)
  const lowPower = softwareRenderer || (isCoarsePointer() && (navigator.deviceMemory ?? 4) <= 4)
  const quality = lowPower ? 'low' : 'high'
  const dprCap = softwareRenderer ? 1 : lowPower ? 1.5 : 2
  const pixelRatio = () => Math.min(window.devicePixelRatio || 1, dprCap)

  renderer.setPixelRatio(pixelRatio())
  renderer.setSize(window.innerWidth, window.innerHeight, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.04
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap

  if (dom.loadingSub) dom.loadingSub.textContent = 'PAINTING 56 METALLIC CLEARCOATS…'
  await nextPaint()

  // ---------------------------------------------------------------- scene ---
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1800)

  const environment = createEnvironment(scene, renderer, { quality })
  const world = createWorld(scene, { quality })
  const physics = createPhysicsWorld(world.colliders)

  const player = new PlayerVehicle(physics, { paintHex: PLAYER_PAINT.hex, style: 'hero' })
  player.resetTo(WORLD.start.x, WORLD.start.z, WORLD.start.yaw)

  const hero = createCarVisual({ paintHex: PLAYER_PAINT.hex, hero: true, shadows: true })
  hero.root.name = 'player-hero'
  scene.add(hero.root)
  // Hero geometry is authored with the ground at y = 0. The physics chassis
  // frame sits 0.61 m above the rest ground plane, so lift the body group there.
  const wheelRest = player.vehicle.wheelInfos[0]
  const GROUND_OFFSET = wheelRest.chassisConnectionPointLocal.y - wheelRest.suspensionRestLength - wheelRest.radius
  hero.bodyGroup.position.y = GROUND_OFFSET

  const traffic = createTraffic(scene, { shadows: quality === 'high' && !softwareRenderer })
  const gates = createGates(scene)
  const effects = createEffects(scene)
  const audio = createAudio()

  // ---------------------------------------------------------------- camera ---
  const camPos = new THREE.Vector3()
  const camLook = new THREE.Vector3()
  const desiredPos = new THREE.Vector3()
  const desiredLook = new THREE.Vector3()
  const camFwd = new THREE.Vector3()
  const camRight = new THREE.Vector3()
  let camYaw = WORLD.start.yaw
  let camShake = 0

  const bodyPos = new THREE.Vector3()
  const bodyQuat = new THREE.Quaternion()
  const prevQuat = new THREE.Quaternion()
  const curQuat = new THREE.Quaternion()
  const tempVec = new THREE.Vector3()
  const wheelSusp = [0, 0, 0, 0]

  function readForwardYaw(q) {
    camFwd.set(0, 0, 1).applyQuaternion(q)
    if (Math.abs(camFwd.x) + Math.abs(camFwd.z) > 0.0001) return Math.atan2(camFwd.x, camFwd.z)
    return camYaw
  }

  function snapCamera() {
    const mode = CAMERA_MODES[state.cameraMode]
    camYaw = readForwardYaw(hero.root.quaternion)
    const fx = Math.sin(camYaw)
    const fz = Math.cos(camYaw)
    const p = hero.root.position
    camPos.set(p.x - fx * mode.dist, Math.max(0.8, p.y + mode.height), p.z - fz * mode.dist)
    camLook.set(p.x + camFwd.x * mode.lookAhead, p.y + mode.lookHeight, p.z + camFwd.z * mode.lookAhead)
    camera.position.copy(camPos)
    camera.lookAt(camLook)
    camera.fov = mode.fov
    camera.updateProjectionMatrix()
  }

  function updateCamera(dt, time) {
    const mode = CAMERA_MODES[state.cameraMode]
    const p = hero.root.position
    const q = hero.root.quaternion
    const targetYaw = readForwardYaw(q)
    const fwd = camFwd
    camYaw += normalizeAngle(targetYaw - camYaw) * (1 - Math.exp(-mode.yawLag * Math.max(dt, 0.0001)))
    const fx = Math.sin(camYaw)
    const fz = Math.cos(camYaw)

    desiredPos.set(p.x - fx * mode.dist, Math.max(0.78, p.y + mode.height), p.z - fz * mode.dist)
    desiredLook.set(
      p.x + fwd.x * mode.lookAhead,
      p.y + mode.lookHeight + clamp(fwd.y * mode.lookAhead, -1.1, 1.7),
      p.z + fwd.z * mode.lookAhead
    )

    if (dt > 0) {
      camPos.lerp(desiredPos, 1 - Math.exp(-7.5 * dt))
      camLook.lerp(desiredLook, 1 - Math.exp(-10 * dt))
      camShake *= Math.exp(-6.2 * dt)
      const targetFov = mode.fov + clamp(player.speedKmh / 170, 0, 1) * 10
      camera.fov = damp(camera.fov, targetFov, 4.2, dt)
      camera.updateProjectionMatrix()
    } else {
      camPos.copy(desiredPos)
      camLook.copy(desiredLook)
      camShake = 0
    }

    if (camShake > 0.001) {
      tempVec.set(
        Math.sin(time * 61.3 + 1.3) * camShake * 0.34,
        Math.sin(time * 74.7 + 0.4) * camShake * 0.26,
        Math.sin(time * 53.1 + 2.1) * camShake * 0.34
      )
      camera.position.copy(camPos).add(tempVec)
    } else {
      camera.position.copy(camPos)
    }
    camera.lookAt(camLook)
  }

  function cycleCamera() {
    state.cameraMode = (state.cameraMode + 1) % CAMERA_MODES.length
    audio.click(true)
    showToast(`<b>${CAMERA_MODES[state.cameraMode].name} CAM</b><small>PRESS C TO CYCLE VIEWS</small>`, { duration: 1200 })
  }

  // ------------------------------------------------------------------- toast --
  let toastTimer = 0
  function showToast(html, { gold = false, duration = 1800 } = {}) {
    if (!dom.toast) return
    dom.toast.innerHTML = html
    dom.toast.classList.toggle('gold', gold)
    dom.toast.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => dom.toast.classList.remove('show'), duration)
  }

  // ------------------------------------------------------------------- audio --
  let audioUnlocked = false
  function unlockAudio() {
    if (audioUnlocked) return
    audioUnlocked = true
    audio.init()
    audio.setMuted(state.muted)
  }

  function updateSoundUi() {
    dom.soundBtn.classList.toggle('muted', state.muted)
    dom.soundBtn.setAttribute('aria-label', state.muted ? 'Unmute sound' : 'Mute sound')
    dom.soundBtn.title = state.muted ? 'Unmute (M)' : 'Mute (M)'
  }

  function toggleSound() {
    unlockAudio()
    state.muted = !state.muted
    audio.setMuted(state.muted)
    updateSoundUi()
    try {
      window.localStorage.setItem('chroma-coast-muted', state.muted ? '1' : '0')
    } catch {
      /* storage can be unavailable in private mode */
    }
    showToast(state.muted ? '<b>SOUND OFF</b>' : '<b>SOUND ON</b>', { duration: 1000 })
  }

  // ----------------------------------------------------------- modal helpers --
  function anyOverlayOpen() {
    return state.helpOpen || state.fleetOpen || state.winOpen
  }

  function openHelp() {
    if (anyOverlayOpen()) return
    state.helpOpen = true
    dom.helpModal.classList.remove('hidden')
    controls.clearAll()
    audio.click(true)
  }

  function closeHelp() {
    if (!state.helpOpen) return
    state.helpOpen = false
    dom.helpModal.classList.add('hidden')
    controls.clearAll()
    audio.click()
  }

  function openFleet() {
    if (anyOverlayOpen()) return
    state.fleetOpen = true
    dom.fleetPanel.classList.add('open')
    dom.fleetPanel.setAttribute('aria-hidden', 'false')
    dom.scrim.classList.remove('hidden')
    controls.clearAll()
    audio.click(true)
  }

  function closeFleet() {
    if (!state.fleetOpen) return
    state.fleetOpen = false
    dom.fleetPanel.classList.remove('open')
    dom.fleetPanel.setAttribute('aria-hidden', 'true')
    dom.scrim.classList.add('hidden')
    controls.clearAll()
    audio.click()
  }

  function togglePause() {
    if (anyOverlayOpen()) return
    state.manualPause = !state.manualPause
    controls.clearAll()
    showToast(state.manualPause ? '<b>PAUSED</b><small>PRESS P OR ESC TO RESUME</small>' : '<b>CRUISING</b>', {
      duration: 1300,
    })
  }

  function openWin() {
    if (!state.completed) return
    state.winOpen = true
    dom.winTime.textContent = formatTime(winSnapshot.time)
    dom.winSpeed.textContent = String(Math.round(winSnapshot.speed))
    dom.winModal.classList.remove('hidden')
    controls.clearAll()
  }

  function closeWin() {
    if (!state.winOpen) return
    state.winOpen = false
    dom.winModal.classList.add('hidden')
    controls.clearAll()
    audio.click()
  }

  // ------------------------------------------------------------------- reset --
  function resetCar({ announce = true } = {}) {
    if (state.winTimer) {
      clearTimeout(state.winTimer)
      state.winTimer = 0
    }
    state.winOpen = false
    dom.winModal.classList.add('hidden')
    state.completed = false
    state.started = false
    state.elapsed = 0
    state.topSpeed = 0
    state.manualPause = false
    winSnapshot.time = 0
    winSnapshot.speed = 0
    accumulator = 0
    smokeAcc = 0
    camShake = 0

    player.resetTo(WORLD.start.x, WORLD.start.z, WORLD.start.yaw)
    player.collisionCooldown = 0
    gates.reset()
    hero.root.position.copy(player.body.position)
    hero.root.quaternion.set(
      player.body.quaternion.x,
      player.body.quaternion.y,
      player.body.quaternion.z,
      player.body.quaternion.w
    )
    snapCamera()
    updateHud(0, true)
    if (announce) {
      audio.click(true)
      showToast('<b>BACK ON COASTAL BOULEVARD</b><small>HOLD GAS TO DRIVE · 10 GATES AHEAD</small>', {
        duration: 2000,
      })
    }
  }

  // ------------------------------------------------------------------ gates --
  function handleGateCollected(gate) {
    const count = gates.collectedCount
    const total = gates.total
    audio.chime(count - 1)
    effects.sparkBurst(gate.def.x, gate.def.y, gate.def.z, {
      colors: [gate.color, '#fff3d6', '#ffd36b', '#ffffff'],
      count: 48,
      speed: 11.5,
      size: 0.62,
      life: 1.0,
      up: 2.3,
    })
    camShake = Math.min(0.45, camShake + 0.09)
    updateNearest()
    if (dom.gateCount) dom.gateCount.textContent = String(count)

    if (count >= total) {
      completeRun()
    } else {
      showToast(`<b>GATE ${pad2(count)} / ${total}</b><small>${gate.def.name.toUpperCase()} CLEARED</small>`, {
        duration: 1900,
      })
    }
  }

  function completeRun() {
    if (state.completed) return
    state.completed = true
    winSnapshot.time = state.elapsed
    winSnapshot.speed = state.topSpeed
    audio.fanfare()
    const p = player.body.position
    const colors = ['#ffd36b', '#ff8a4d', '#fff3d6', '#4fe8ff', '#ff6b57']
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU
      effects.sparkBurst(p.x + Math.cos(a) * 3.0, Math.max(1.0, p.y + 1.1), p.z + Math.sin(a) * 3.0, {
        colors: [colors[i % colors.length], '#ffffff'],
        count: 32,
        speed: 12,
        size: 0.58,
        life: 1.15,
        up: 2.6,
      })
    }
    showToast(`<b>ALL ${gates.total} GATES CLEARED</b><small>COAST MASTERED · KEEP CRUISING OR DRIVE AGAIN</small>`, {
      gold: true,
      duration: 1500,
    })
    state.winTimer = window.setTimeout(() => {
      state.winTimer = 0
      if (state.completed) openWin()
    }, 1150)
  }

  // ------------------------------------------------------------------ input ---
  function handleAction(action) {
    if (action === 'mute') {
      toggleSound()
      return
    }
    if (action === 'pause') {
      togglePause()
      return
    }
    if (anyOverlayOpen()) return
    if (action === 'reset') resetCar()
    else if (action === 'camera') cycleCamera()
  }

  const controls = createControls({
    joyEl: dom.joyEl,
    knobEl: dom.knobEl,
    gasEl: dom.gasEl,
    brakeEl: dom.brakeEl,
    onAction: handleAction,
    onInput: () => unlockAudio(),
  })

  // --------------------------------------------------------------- UI wiring --
  window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true })
  window.addEventListener('keydown', unlockAudio, { capture: true })
  window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true })
  dom.canvas.addEventListener('contextmenu', (e) => e.preventDefault())

  dom.soundBtn.addEventListener('click', toggleSound)
  dom.helpBtn.addEventListener('click', openHelp)
  dom.helpClose.addEventListener('click', closeHelp)
  dom.helpModal.addEventListener('click', (e) => {
    if (e.target === dom.helpModal) closeHelp()
  })
  dom.fleetBtn.addEventListener('click', openFleet)
  dom.fleetClose.addEventListener('click', closeFleet)
  dom.scrim.addEventListener('click', closeFleet)
  dom.resetBtn.addEventListener('click', () => resetCar())
  dom.winCruise.addEventListener('click', closeWin)
  dom.winAgain.addEventListener('click', () => {
    if (state.winOpen) {
      state.winOpen = false
      dom.winModal.classList.add('hidden')
    }
    resetCar()
  })
  // Stop Space/Enter on a previously clicked button from re-triggering it.
  document.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => btn.blur())
  })

  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Escape') return
    if (state.fleetOpen) closeFleet()
    else if (state.helpOpen) closeHelp()
    else if (state.winOpen) closeWin()
    else if (state.manualPause) togglePause()
  })

  document.addEventListener('visibilitychange', () => {
    state.hidden = document.hidden
    if (document.hidden) controls.clearAll()
  })

  window.addEventListener('resize', resize)
  window.addEventListener('orientationchange', () => setTimeout(resize, 80))
  if (window.visualViewport) window.visualViewport.addEventListener('resize', resize)

  function resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setPixelRatio(pixelRatio())
    renderer.setSize(w, h, false)
    camera.aspect = Math.max(0.1, w / Math.max(1, h))
    camera.updateProjectionMatrix()
  }

  // ---------------------------------------------------------------- HUD update --
  const nearestGate = { gate: null, distance: Infinity }
  const SURFACE_CACHE_VERTICAL = ROAD_LINES.vertical
  const SURFACE_CACHE_HORIZONTAL = ROAD_LINES.horizontal
  let lastNearestKey = ''
  let nearestAcc = 0

  function surfaceAt(x, z) {
    const P = WORLD.pier
    if (z > 35.4 && z < 105.4) {
      const halfDeck = z > 97.6 ? 6.6 : 3.6
      if (Math.abs(x - P.x) < halfDeck) return 'PIER DECK'
    }
    if (z > 52.4 && Math.abs(x - P.x) > 4) return 'SURF'
    if (x >= 34 && x <= 78 && z >= -18 && z <= 16) return 'STUNT PAD'
    if (z > 32.6) return 'BEACH SAND'
    for (const v of SURFACE_CACHE_VERTICAL) {
      if (z >= v.z0 && z <= v.z1 && Math.abs(x - v.x) <= v.width / 2 + 0.2) return 'ASPHALT'
    }
    for (const h of SURFACE_CACHE_HORIZONTAL) {
      if (x >= h.x0 && x <= h.x1 && Math.abs(z - h.z) <= h.width / 2 + 0.2) return 'ASPHALT'
    }
    if (x > -22 && x < 22 && z > -62 && z < -30) return 'PARK PATH'
    return 'PAVEMENT'
  }

  function updateNearest() {
    const res = gates.nearestTo(player.body.position.x, player.body.position.z)
    if (!res) {
      if (lastNearestKey !== 'done') {
        lastNearestKey = 'done'
        dom.nearest.classList.add('is-done')
        dom.nearest.classList.remove('is-air')
        dom.nearestName.textContent = 'All Gates Cleared'
        dom.nearestDist.textContent = '★'
      }
      return
    }
    const gate = res.gate
    const dist = Math.round(res.distance)
    const key = `${gate.def.id}:${dist}`
    dom.nearest.classList.remove('is-done')
    dom.nearest.classList.toggle('is-air', gate.elevated)
    if (key === lastNearestKey) return
    lastNearestKey = key
    dom.nearestName.textContent = gate.def.name
    dom.nearestDist.textContent = `${dist} m`
  }

  let lastGear = ''
  let lastSurface = ''
  let lastGates = -1
  let lastTimer = ''

  function updateHud(dt, force = false) {
    if (force) {
      lastGear = ''
      lastSurface = ''
      lastGates = -1
      lastTimer = ''
    }
    const count = gates.collectedCount
    if (count !== lastGates) {
      lastGates = count
      dom.gateCount.textContent = String(count)
    }
    const timeText = formatTime(state.elapsed)
    if (timeText !== lastTimer) {
      lastTimer = timeText
      dom.timer.textContent = timeText
    }
    dom.topSpeed.textContent = String(Math.round(state.topSpeed))

    const kmh = Math.round(player.speedKmh)
    dom.speedValue.textContent = String(kmh)
    dom.speedFill.style.width = `${clamp((player.speedKmh / 175) * 100, 0, 100).toFixed(1)}%`

    let gear = 'N'
    let reverse = false
    if (player.reverseMode || player.forwardSpeed < -0.45) {
      gear = 'R'
      reverse = true
    } else if (player.forwardSpeed > 0.45) {
      gear = String(clamp(Math.ceil(player.speedKmh / 30), 1, 6))
    }
    if (gear !== lastGear) {
      lastGear = gear
      dom.gear.textContent = gear
    }
    dom.gear.classList.toggle('reverse', reverse)

    const p = player.body.position
    const surface = surfaceAt(p.x, p.z)
    if (surface !== lastSurface) {
      lastSurface = surface
      dom.surface.textContent = surface
    }

    nearestAcc += dt
    if (nearestAcc >= 0.12 || force || dt === 0) {
      nearestAcc = 0
      updateNearest()
    }
  }

  // ----------------------------------------------------------------- minimap --
  const MAP = {
    minX: -126,
    maxX: 128,
    minZ: -112,
    maxZ: 108,
  }
  const MAP_W = 360
  const MAP_H = 360
  const mapPad = 14
  const mapScale = Math.min((MAP_W - mapPad * 2) / (MAP.maxX - MAP.minX), (MAP_H - mapPad * 2) / (MAP.maxZ - MAP.minZ))
  const mapOriginX = (MAP_W - (MAP.maxX - MAP.minX) * mapScale) / 2
  const mapOriginY = (MAP_H - (MAP.maxZ - MAP.minZ) * mapScale) / 2
  const mapX = (x) => mapOriginX + (x - MAP.minX) * mapScale
  const mapY = (z) => mapOriginY + (z - MAP.minZ) * mapScale

  function roundedPath(ctx, x, y, w, h, r) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.arcTo(x + w, y, x + w, y + h, r)
    ctx.arcTo(x + w, y + h, x, y + h, r)
    ctx.arcTo(x, y + h, x, y, r)
    ctx.arcTo(x, y, x + w, y, r)
    ctx.closePath()
  }

  function createMapBase() {
    const c = document.createElement('canvas')
    c.width = MAP_W
    c.height = MAP_H
    const ctx = c.getContext('2d')
    if (!ctx) return c
    ctx.save()
    roundedPath(ctx, 0, 0, MAP_W, MAP_H, 26)
    ctx.clip()

    // Deep base
    ctx.fillStyle = '#162033'
    ctx.fillRect(0, 0, MAP_W, MAP_H)

    // City land mass with subtle light from the top
    const landGrad = ctx.createLinearGradient(0, 0, 0, MAP_H)
    landGrad.addColorStop(0, '#1c2c47')
    landGrad.addColorStop(0.55, '#1b2a43')
    landGrad.addColorStop(1, '#243149')
    ctx.fillStyle = landGrad
    ctx.fillRect(0, 0, MAP_W, MAP_H)

    // Blocks
    const blockCols = {
      hotel: '#4d3f57',
      tower: '#314d6b',
      stunt: '#3d4658',
      city: '#3b4a63',
      park: '#245447',
      skyline: '#3f4d6b',
    }
    const blocks = [
      [-78, -34, -18, 16, 'hotel'],
      [-22, 22, -18, 16, 'tower'],
      [34, 78, -18, 16, 'stunt'],
      [-78, -34, -62, -30, 'city'],
      [-22, 22, -62, -30, 'park'],
      [34, 78, -62, -30, 'city'],
      [-78, -34, -96, -74, 'skyline'],
      [-22, 22, -96, -74, 'skyline'],
      [34, 78, -96, -74, 'skyline'],
    ]
    for (const [x0, x1, z0, z1, kind] of blocks) {
      const rx = mapX(x0)
      const ry = mapY(z0)
      const rw = (x1 - x0) * mapScale
      const rh = (z1 - z0) * mapScale
      ctx.fillStyle = blockCols[kind] || '#3b4a63'
      roundedPath(ctx, rx, ry, rw, rh, 5)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.10)'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // Lawn inside Palmetto Park
    ctx.fillStyle = 'rgba(80, 160, 111, 0.34)'
    roundedPath(ctx, mapX(-16), mapY(-56), 32 * mapScale, 22 * mapScale, 5)
    ctx.fill()
    ctx.fillStyle = 'rgba(32, 156, 190, 0.85)'
    ctx.beginPath()
    ctx.ellipse(mapX(-11), mapY(-36.2), 4.5 * mapScale, 3.1 * mapScale, 0, 0, TAU)
    ctx.fill()

    // Beach sand band + promenade
    ctx.fillStyle = '#c7ab82'
    ctx.fillRect(0, mapY(32.6), MAP_W, (52.2 - 32.6) * mapScale)
    ctx.fillStyle = 'rgba(255,255,255,0.13)'
    ctx.fillRect(0, mapY(33.2), MAP_W, 2)

    // Ocean
    const seaTop = mapY(51.8)
    const seaGrad = ctx.createLinearGradient(0, seaTop, 0, MAP_H)
    seaGrad.addColorStop(0, '#1c7b96')
    seaGrad.addColorStop(0.32, '#105878')
    seaGrad.addColorStop(1, '#082c4c')
    ctx.fillStyle = seaGrad
    ctx.fillRect(0, seaTop, MAP_W, MAP_H - seaTop)
    // Shore foam
    ctx.strokeStyle = 'rgba(255, 244, 224, 0.55)'
    ctx.lineWidth = 1.6
    ctx.beginPath()
    for (let x = 0; x <= MAP_W; x += 8) {
      const y = seaTop + Math.sin(x * 0.09 + 1.3) * 1.9
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
    // Wave glints
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'
    ctx.lineWidth = 1
    for (let i = 0; i < 7; i++) {
      const wy = seaTop + 14 + i * 8.2
      const wx = 26 + ((i * 53) % 250)
      ctx.beginPath()
      ctx.moveTo(wx, wy)
      ctx.quadraticCurveTo(wx + 12, wy - 2.4, wx + 25, wy)
      ctx.stroke()
    }

    // Roads (warm arterial lines)
    ctx.fillStyle = 'rgba(238, 219, 188, 0.86)'
    for (const v of ROAD_LINES.vertical) {
      const rw = v.width * mapScale
      ctx.fillRect(mapX(v.x) - rw / 2, mapY(v.z0), rw, (v.z1 - v.z0) * mapScale)
    }
    for (const h of ROAD_LINES.horizontal) {
      const rh = h.width * mapScale
      ctx.fillRect(mapX(h.x0), mapY(h.z) - rh / 2, (h.x1 - h.x0) * mapScale, rh)
    }
    // Boulevard comes down to the beach edge
    const blvdRh = 16 * mapScale
    ctx.fillRect(mapX(-118), mapY(24) - blvdRh / 2, 236 * mapScale, blvdRh)

    // Centre-line ticks
    ctx.strokeStyle = 'rgba(20, 31, 50, 0.38)'
    ctx.lineWidth = 1
    ctx.setLineDash([2.5, 3.5])
    for (const v of ROAD_LINES.vertical) {
      ctx.beginPath()
      ctx.moveTo(mapX(v.x), mapY(v.z0 + 3))
      ctx.lineTo(mapX(v.x), mapY(v.z1 - 3))
      ctx.stroke()
    }
    for (const h of ROAD_LINES.horizontal) {
      ctx.beginPath()
      ctx.moveTo(mapX(h.x0 + 3), mapY(h.z))
      ctx.lineTo(mapX(h.x1 - 3), mapY(h.z))
      ctx.stroke()
    }
    ctx.setLineDash([])

    // Sunset Pier
    const pierDeckW = 7 * mapScale
    ctx.fillStyle = '#c7955f'
    ctx.fillRect(mapX(WORLD.pier.x) - pierDeckW / 2, mapY(35.8), pierDeckW, (97.6 - 35.8) * mapScale)
    ctx.fillRect(
      mapX(WORLD.pier.x) - (13.2 * mapScale) / 2,
      mapY(97.6),
      13.2 * mapScale,
      (104.6 - 97.6) * mapScale
    )
    ctx.strokeStyle = 'rgba(43, 25, 12, 0.38)'
    ctx.lineWidth = 1
    ctx.strokeRect(
      mapX(WORLD.pier.x) - pierDeckW / 2,
      mapY(35.8),
      pierDeckW,
      (97.6 - 35.8) * mapScale
    )

    // Subtle inner rim
    roundedPath(ctx, 0.75, 0.75, MAP_W - 1.5, MAP_H - 1.5, 26)
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'
    ctx.lineWidth = 1.5
    ctx.stroke()
    ctx.restore()
    return c
  }

  const mapBase = createMapBase()
  const mapCtx = dom.minimap ? dom.minimap.getContext('2d') : null

  function drawMinimap(time) {
    if (!mapCtx) return
    mapCtx.clearRect(0, 0, MAP_W, MAP_H)
    mapCtx.drawImage(mapBase, 0, 0)

    // NPC fleet: every dot wears that car's real paint.
    for (const npc of traffic.npcs) {
      const x = mapX(npc.x)
      const y = mapY(npc.z)
      if (x < 2 || y < 2 || x > MAP_W - 2 || y > MAP_H - 2) continue
      mapCtx.beginPath()
      mapCtx.arc(x, y, npc.stun > 0 ? 2.3 : 1.55, 0, TAU)
      mapCtx.fillStyle = npc.paint.hex
      mapCtx.fill()
      if (npc.stun > 0) {
        mapCtx.strokeStyle = 'rgba(255,255,255,0.85)'
        mapCtx.lineWidth = 1
        mapCtx.stroke()
      }
    }

    // Gates
    for (const g of gates.gates) {
      const x = mapX(g.def.x)
      const y = mapY(g.def.z)
      if (g.state === 'collected') {
        mapCtx.beginPath()
        mapCtx.arc(x, y, 3.1, 0, TAU)
        mapCtx.fillStyle = 'rgba(16, 24, 40, 0.7)'
        mapCtx.fill()
        mapCtx.strokeStyle = 'rgba(190, 205, 225, 0.45)'
        mapCtx.lineWidth = 1
        mapCtx.stroke()
        continue
      }
      const pulse = 0.5 + 0.5 * Math.sin(time * 3.2 + g.index * 0.7)
      mapCtx.beginPath()
      mapCtx.arc(x, y, 4.4 + pulse * 1.5, 0, TAU)
      mapCtx.strokeStyle = g.color
      mapCtx.globalAlpha = 0.4 + pulse * 0.5
      mapCtx.lineWidth = 1.7
      mapCtx.stroke()
      mapCtx.globalAlpha = 1
      mapCtx.beginPath()
      mapCtx.arc(x, y, 1.9, 0, TAU)
      mapCtx.fillStyle = g.color
      mapCtx.fill()
      if (g.elevated) {
        mapCtx.beginPath()
        mapCtx.arc(x, y, 4.1, 0, TAU)
        mapCtx.strokeStyle = 'rgba(255,255,255,0.85)'
        mapCtx.lineWidth = 1
        mapCtx.stroke()
      }
    }

    // Hero arrow
    const p = player.body.position
    const yaw = player.getYaw()
    const fx = Math.sin(yaw)
    const fz = Math.cos(yaw)
    const rx = -fz
    const rz = fx
    const px = mapX(p.x)
    const py = mapY(p.z)
    const nose = 9.5
    const tail = 5.0
    const half = 5.4
    mapCtx.save()
    mapCtx.shadowColor = 'rgba(255, 170, 80, 0.95)'
    mapCtx.shadowBlur = 10
    mapCtx.beginPath()
    mapCtx.moveTo(px + fx * nose, py + fz * nose)
    mapCtx.lineTo(px - fx * tail + rx * half, py - fz * tail + rz * half)
    mapCtx.lineTo(px - fx * 2.4, py - fz * 2.4)
    mapCtx.lineTo(px - fx * tail - rx * half, py - fz * tail - rz * half)
    mapCtx.closePath()
    mapCtx.fillStyle = '#fff7e8'
    mapCtx.fill()
    mapCtx.shadowBlur = 0
    mapCtx.lineWidth = 1.6
    mapCtx.strokeStyle = '#172033'
    mapCtx.stroke()
    mapCtx.restore()
  }

  // --------------------------------------------------------------- simulation --
  let accumulator = 0
  let smokeAcc = 0
  let wasAirborne = false
  let airTimeBefore = 0
  let lastInput = NEUTRAL_INPUT
  let lastPlaying = false

  function isPlaying() {
    return (
      state.loaded &&
      !state.helpOpen &&
      !state.fleetOpen &&
      !state.winOpen &&
      !state.manualPause &&
      !document.hidden
    )
  }

  function syncHero(alpha, currentOnly) {
    const b = player.body
    if (currentOnly) {
      bodyPos.set(b.position.x, b.position.y, b.position.z)
      bodyQuat.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w)
    } else {
      const bp = b.previousPosition
      const cp = b.position
      bodyPos.set(bp.x + (cp.x - bp.x) * alpha, bp.y + (cp.y - bp.y) * alpha, bp.z + (cp.z - bp.z) * alpha)
      prevQuat.set(b.previousQuaternion.x, b.previousQuaternion.y, b.previousQuaternion.z, b.previousQuaternion.w)
      curQuat.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w)
      bodyQuat.copy(prevQuat).slerp(curQuat, alpha)
    }
    hero.root.position.copy(bodyPos)
    hero.root.quaternion.copy(bodyQuat)

    const wi = player.vehicle.wheelInfos
    wheelSusp[0] = wi[1].suspensionLength
    wheelSusp[1] = wi[0].suspensionLength
    wheelSusp[2] = wi[3].suspensionLength
    wheelSusp[3] = wi[2].suspensionLength
    applyWheelPose(hero, {
      player: true,
      spin: player.spin,
      steer: -player.steer,
      suspension: wheelSusp,
    })
  }

  function handleCollisions(events) {
    for (const ev of events) {
      if (ev.speed <= 0.6 || player.collisionCooldown > 0.001) continue
      const p = player.body.position
      const cx = p.x - ev.nx * 0.95
      const cz = p.z - ev.nz * 0.95
      const strength = clamp(ev.speed / 10, 0.3, 1.5)
      effects.collisionSparks(cx, 0.55, cz, ev.nx, ev.nz, strength)
      effects.dust(cx, 0.18, cz, 4, '#eadbc6')
      audio.thud(clamp(ev.speed / 12, 0.25, 1))
      camShake = Math.min(0.6, camShake + 0.08 + ev.speed * 0.022)
      player.collisionCooldown = 0.35
    }
  }

  function handleLanding() {
    if (airTimeBefore > 0.12) {
      const p = player.body.position
      effects.dust(p.x, 0.14, p.z, 10 + Math.round(airTimeBefore * 6), '#eadbc6')
      audio.thud(clamp(airTimeBefore * 0.6, 0.2, 0.8))
      camShake = Math.min(0.5, camShake + 0.1 + airTimeBefore * 0.12)
    }
  }

  function stepFixed(input, playing) {
    if (state.started && !state.completed) state.elapsed += FIXED_STEP

    wasAirborne = player.airborne
    airTimeBefore = player.airTime
    player.applyControls(FIXED_STEP, playing ? input : NEUTRAL_INPUT, playing)
    physics.step(FIXED_STEP)
    player.postStep(FIXED_STEP)

    if (player.forwardSpeed > 0.25) {
      const kmh = player.forwardSpeed * 3.6
      if (kmh > state.topSpeed) state.topSpeed = kmh
    }
    if (wasAirborne && !player.airborne) handleLanding()

    const events = traffic.update(FIXED_STEP, player, playing)
    if (events.length) handleCollisions(events)
  }

  function emitDriftSmoke() {
    const vel = player.body.velocity
    for (const sx of [-0.78, 0.78]) {
      tempVec.set(sx, GROUND_OFFSET + 0.18, -1.5).applyQuaternion(hero.root.quaternion).add(hero.root.position)
      effects.tyreSmoke(tempVec.x, tempVec.y, tempVec.z, vel.x, vel.z, 1, 'auto')
    }
  }

  function recoverFromFlip() {
    const p = player.body.position
    const yaw = player.getYaw()
    player.resetTo(p.x, p.z, Number.isFinite(yaw) ? yaw : 0)
    player.collisionCooldown = 0
    syncHero(0, true)
    snapCamera()
    showToast('<b>BACK ON YOUR WHEELS</b><small>EASY ON THE THROTTLE</small>', { duration: 1300 })
  }

  // Intro / loading
  syncHero(0, true)
  snapCamera()
  lastPlaying = false
  updateHud(0, true)
  drawMinimap(0)
  renderer.render(scene, camera)

  let lastTime = performance.now()
  let timeSec = 0
  let flipToastCooldown = 0

  function frame(now) {
    requestAnimationFrame(frame)
    let dt = (now - lastTime) / 1000
    lastTime = now
    if (!Number.isFinite(dt) || dt < 0) dt = 0
    dt = Math.min(dt, 0.05)
    timeSec += dt

    const playing = isPlaying()
    let alpha = 0

    if (playing) {
      const input = controls.read()
      lastInput = input
      if (
        !state.started &&
        (input.throttle > 0.05 || input.brake > 0.05 || Math.abs(input.steer) > 0.12)
      ) {
        state.started = true
      }
      accumulator += dt
      let steps = 0
      while (accumulator >= FIXED_STEP && steps < 5) {
        stepFixed(input, true)
        accumulator -= FIXED_STEP
        steps++
      }
      if (steps === 5) accumulator = 0
      alpha = clamp(accumulator / FIXED_STEP, 0, 1)

      flipToastCooldown = Math.max(0, flipToastCooldown - dt)
      if (player.flipTimer > 1.35 && flipToastCooldown === 0) {
        recoverFromFlip()
        flipToastCooldown = 1.5
      }
    } else {
      lastInput = NEUTRAL_INPUT
      accumulator = 0
      alpha = 0
    }

    syncHero(alpha, !playing)
    lastPlaying = playing

    // Tyre smoke while drifting / handbraking.
    if (playing && player.drifting && player.onGroundWheels >= 2) {
      smokeAcc += dt
      let guard = 0
      while (smokeAcc >= 0.032 && guard < 4) {
        smokeAcc -= 0.032
        emitDriftSmoke()
        guard++
      }
    } else {
      smokeAcc = Math.min(smokeAcc, 0.032)
    }

    // Gates + effects animate even while an overlay pauses the drive.
    const gateFocus = playing ? player : { body: { position: { x: 1e6, y: 0, z: 1e6 } } }
    gates.update(dt, timeSec, gateFocus, handleGateCollected)
    if (playing) effects.update(dt, dom.canvas.height, camera)
    else effects.update(0, dom.canvas.height, camera)

    world.update(timeSec)
    environment.update(dt, timeSec, camera, hero.root.position)
    updateCamera(dt, timeSec)
    updateHud(dt)
    drawMinimap(timeSec)

    audio.update({
      speedKmh: player.speedKmh,
      throttle: playing ? lastInput.throttle : 0,
      drifting: player.drifting,
      active: playing,
      gear: player.reverseMode ? -1 : player.speed > 0.5 ? 1 : 0,
    })

    renderer.render(scene, camera)
  }

  // Expose a small debug/verification surface for tooling and automated checks.
  window.__CHROMA__ = {
    state,
    player,
    gates,
    traffic,
    physics,
    renderer,
    scene,
    camera,
    hero,
    audio,
    effects,
    controls,
    world,
    environment,
    gpuName,
    softwareRenderer,
    quality,
    teleport(x, z, yaw = 0) {
      player.resetTo(x, z, yaw)
      accumulator = 0
      smokeAcc = 0
      syncHero(0, true)
      snapCamera()
    },
  }

  // Start the loop while the loading card fades out.
  requestAnimationFrame((t) => {
    lastTime = t
    requestAnimationFrame(frame)
  })

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      state.loaded = true
      lastTime = performance.now()
      if (dom.loading) dom.loading.classList.add('done')
      showToast('<b>HOLD GAS TO DRIVE</b><small>DRAG THE JOYSTICK TO STEER · CLEAR ALL 10 GATES</small>', {
        duration: 3600,
      })
    })
  })
}

boot().catch((err) => {
  console.error('Chroma Coast failed to start:', err)
  const sub = document.getElementById('loading-sub')
  if (sub) {
    sub.textContent = 'WEBGL 2 IS REQUIRED TO DRIVE — TRY A CURRENT BROWSER'
    sub.style.color = '#ffb0a0'
  }
  const ring = document.querySelector('.loading-ring')
  if (ring) ring.style.display = 'none'
})
