import { clamp } from './utils.js'

/**
 * Unified touch + keyboard controls.
 *  - Left virtual joystick: steering (dx) and optional throttle/brake nudge? (dx only)
 *  - Right pedals: GAS and BRAKE (BRAKE also reverses at a standstill)
 *  - Keyboard: WASD / arrows, Space = handbrake, R = reset, M = mute, C = camera
 */
export function createControls({ joyEl, knobEl, gasEl, brakeEl, onAction, onInput }) {
  const keys = new Set()
  const pointers = new Map()
  let joyPointer = null
  let joyX = 0
  let joyY = 0
  let gasPointers = 0
  let brakePointers = 0
  let lastInputAt = 0

  function notify(action) {
    if (onInput) onInput(action)
  }

  function updateJoyVisual() {
    if (!joyEl || !knobEl) return
    const rect = joyEl.getBoundingClientRect()
    const max = rect.width * 0.31
    knobEl.style.transform = `translate(${joyX * max}px, ${joyY * max}px)`
  }

  function setJoyFromEvent(e) {
    const rect = joyEl.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const max = rect.width * 0.31
    let dx = (e.clientX - cx) / max
    let dy = (e.clientY - cy) / max
    const len = Math.hypot(dx, dy)
    if (len > 1) {
      dx /= len
      dy /= len
    }
    joyX = dx
    joyY = dy
    updateJoyVisual()
  }

  if (joyEl) {
    joyEl.addEventListener('pointerdown', (e) => {
      if (joyPointer !== null) return
      e.preventDefault()
      joyPointer = e.pointerId
      joyEl.setPointerCapture(e.pointerId)
      joyEl.classList.add('is-active')
      setJoyFromEvent(e)
      notify('pointer')
    })
    joyEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyPointer) return
      setJoyFromEvent(e)
    })
    const endJoy = (e) => {
      if (e.pointerId !== joyPointer) return
      joyPointer = null
      joyX = 0
      joyY = 0
      joyEl.classList.remove('is-active')
      updateJoyVisual()
    }
    joyEl.addEventListener('pointerup', endJoy)
    joyEl.addEventListener('pointercancel', endJoy)
    joyEl.addEventListener('lostpointercapture', (e) => {
      if (e.pointerId === joyPointer) {
        joyPointer = null
        joyX = 0
        joyY = 0
        joyEl.classList.remove('is-active')
        updateJoyVisual()
      }
    })
  }

  function bindPedal(el, kind) {
    if (!el) return
    const down = (e) => {
      e.preventDefault()
      pointers.set(e.pointerId, kind)
      try {
        el.setPointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
      el.classList.add('is-pressed')
      if (kind === 'gas') gasPointers++
      else brakePointers++
      notify(kind)
    }
    const up = (e) => {
      if (pointers.get(e.pointerId) !== kind) return
      pointers.delete(e.pointerId)
      if (kind === 'gas') gasPointers = Math.max(0, gasPointers - 1)
      else brakePointers = Math.max(0, brakePointers - 1)
      if (![...pointers.values()].includes(kind)) el.classList.remove('is-pressed')
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('lostpointercapture', up)
    el.addEventListener('contextmenu', (e) => e.preventDefault())
  }
  bindPedal(gasEl, 'gas')
  bindPedal(brakeEl, 'brake')

  const KEY_ACTIONS = {
    KeyR: 'reset',
    KeyM: 'mute',
    KeyC: 'camera',
    KeyP: 'pause',
  }

  function onKeyDown(e) {
    if (e.repeat) {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault()
      return
    }
    const code = e.code
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) e.preventDefault()
    keys.add(code)
    lastInputAt = performance.now()
    if (KEY_ACTIONS[code] && onAction) onAction(KEY_ACTIONS[code])
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) notify('key')
  }
  function onKeyUp(e) {
    keys.delete(e.code)
  }
  function clearAll() {
    keys.clear()
    pointers.clear()
    joyPointer = null
    joyX = 0
    joyY = 0
    gasPointers = 0
    brakePointers = 0
    if (joyEl) joyEl.classList.remove('is-active')
    if (gasEl) gasEl.classList.remove('is-pressed')
    if (brakeEl) brakeEl.classList.remove('is-pressed')
    updateJoyVisual()
  }
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', clearAll)

  function read() {
    const left = keys.has('KeyA') || keys.has('ArrowLeft')
    const right = keys.has('KeyD') || keys.has('ArrowRight')
    let steer = 0
    // Joystick takes priority when deflected; otherwise fall back to keys.
    if (joyPointer !== null && Math.abs(joyX) > 0.08) {
      steer = clamp(joyX * 1.08, -1, 1)
      // small dead-zone smoothing so the centre is easy to hold in a straight line
      if (Math.abs(steer) < 0.14) steer = 0
    } else if (left !== right) {
      steer = right ? 1 : -1
    }
    const gasKey = keys.has('KeyW') || keys.has('ArrowUp')
    const brakeKey = keys.has('KeyS') || keys.has('ArrowDown')
    return {
      steer,
      throttle: gasPointers > 0 || gasKey ? 1 : 0,
      brake: brakePointers > 0 || brakeKey ? 1 : 0,
      handbrake: keys.has('Space'),
      joyActive: joyPointer !== null,
      gasPressed: gasPointers > 0 || gasKey,
      brakePressed: brakePointers > 0 || brakeKey,
      lastInputAt,
    }
  }

  return { read, clearAll, get lastInputAt() { return lastInputAt } }
}
