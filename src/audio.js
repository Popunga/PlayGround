/** Tiny WebAudio synth: engine hum, tyre squeal, gate chimes and collision thuds. */
export function createAudio() {
  let ctx = null
  let master = null
  let engineGain = null
  let engineFilter = null
  let oscA = null
  let oscB = null
  let oscSub = null
  let skidGain = null
  let windGain = null
  let muted = false
  let ready = false

  function makeNoiseBuffer() {
    const len = ctx.sampleRate * 2
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const data = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1
      last = (last + 0.02 * white) / 1.02
      data[i] = white * 0.6 + last * 2.2
    }
    return buf
  }

  function init() {
    if (ready) {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {})
      return
    }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      ctx = new AC()
      ready = true
      master = ctx.createGain()
      master.gain.value = muted ? 0 : 0.5
      master.connect(ctx.destination)

      // Engine tone stack
      engineFilter = ctx.createBiquadFilter()
      engineFilter.type = 'lowpass'
      engineFilter.frequency.value = 520
      engineFilter.Q.value = 1.1
      engineGain = ctx.createGain()
      engineGain.gain.value = 0.0
      engineFilter.connect(engineGain)
      engineGain.connect(master)

      oscA = ctx.createOscillator()
      oscA.type = 'sawtooth'
      oscA.frequency.value = 46
      oscB = ctx.createOscillator()
      oscB.type = 'square'
      oscB.frequency.value = 92
      oscSub = ctx.createOscillator()
      oscSub.type = 'triangle'
      oscSub.frequency.value = 23
      const gB = ctx.createGain()
      gB.gain.value = 0.35
      const gSub = ctx.createGain()
      gSub.gain.value = 0.5
      oscA.connect(engineFilter)
      oscB.connect(gB)
      gB.connect(engineFilter)
      oscSub.connect(gSub)
      gSub.connect(engineFilter)
      oscA.start()
      oscB.start()
      oscSub.start()

      // Tyre / wind noise
      const noise = ctx.createBufferSource()
      noise.buffer = makeNoiseBuffer()
      noise.loop = true
      const skidFilter = ctx.createBiquadFilter()
      skidFilter.type = 'bandpass'
      skidFilter.frequency.value = 1350
      skidFilter.Q.value = 1.4
      skidGain = ctx.createGain()
      skidGain.gain.value = 0
      noise.connect(skidFilter)
      skidFilter.connect(skidGain)
      skidGain.connect(master)

      const windFilter = ctx.createBiquadFilter()
      windFilter.type = 'lowpass'
      windFilter.frequency.value = 420
      windGain = ctx.createGain()
      windGain.gain.value = 0
      noise.connect(windFilter)
      windFilter.connect(windGain)
      windGain.connect(master)
      noise.start()
    } catch {
      ready = false
    }
  }

  function update({ speedKmh = 0, throttle = 0, drifting = false, active = true, gear = 1 }) {
    if (!ready || !ctx) return
    const now = ctx.currentTime
    const sp = Math.min(1, speedKmh / 185)
    const rev = active ? sp : 0
    const f = 44 + rev * 138 + throttle * 20 + (gear < 0 ? 8 : 0)
    oscA.frequency.setTargetAtTime(f, now, 0.06)
    oscB.frequency.setTargetAtTime(f * 2.01, now, 0.06)
    oscSub.frequency.setTargetAtTime(f * 0.5, now, 0.08)
    engineFilter.frequency.setTargetAtTime(380 + rev * 1350 + throttle * 420, now, 0.08)
    const eg = active ? 0.055 + throttle * 0.085 + rev * 0.045 : 0.02
    engineGain.gain.setTargetAtTime(eg, now, 0.09)
    skidGain.gain.setTargetAtTime(active && drifting ? 0.16 : 0, now, drifting ? 0.04 : 0.14)
    windGain.gain.setTargetAtTime(active ? sp * sp * 0.075 : 0, now, 0.15)
  }

  function tone(freq, start, dur, type = 'sine', peak = 0.2) {
    if (!ready || !ctx) return
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, start)
    g.gain.setValueAtTime(0.0001, start)
    g.gain.exponentialRampToValueAtTime(peak, start + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur)
    o.connect(g)
    g.connect(master)
    o.start(start)
    o.stop(start + dur + 0.05)
  }

  function chime(step = 0) {
    if (!ready || !ctx) return
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    const now = ctx.currentTime
    const root = 660 * Math.pow(2, (step % 5) / 12)
    tone(root, now, 0.45, 'sine', 0.22)
    tone(root * 1.5, now + 0.08, 0.5, 'triangle', 0.16)
    tone(root * 2, now + 0.16, 0.65, 'sine', 0.14)
  }

  function fanfare() {
    if (!ready || !ctx) return
    const now = ctx.currentTime
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]
    notes.forEach((n, i) => {
      tone(n, now + i * 0.11, 0.5, 'triangle', 0.2)
      tone(n * 0.5, now + i * 0.11, 0.6, 'sine', 0.12)
    })
  }

  function thud(strength = 1) {
    if (!ready || !ctx) return
    const now = ctx.currentTime
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(120, now)
    o.frequency.exponentialRampToValueAtTime(42, now + 0.18)
    g.gain.setValueAtTime(Math.min(0.5, 0.16 + strength * 0.1), now)
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24)
    o.connect(g)
    g.connect(master)
    o.start(now)
    o.stop(now + 0.28)
    // Noise crunch
    const len = Math.floor(ctx.sampleRate * 0.12)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2
    const src = ctx.createBufferSource()
    src.buffer = buf
    const ng = ctx.createGain()
    ng.gain.value = Math.min(0.3, 0.08 + strength * 0.07)
    src.connect(ng)
    ng.connect(master)
    src.start(now)
  }

  function click(high = false) {
    if (!ready || !ctx) return
    const now = ctx.currentTime
    tone(high ? 880 : 520, now, 0.08, 'triangle', 0.1)
  }

  function setMuted(v) {
    muted = !!v
    if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : 0.5, ctx.currentTime, 0.03)
    return muted
  }

  function toggleMute() {
    return setMuted(!muted)
  }

  return {
    init,
    update,
    chime,
    fanfare,
    thud,
    click,
    setMuted,
    toggleMute,
    get muted() {
      return muted
    },
    get ready() {
      return ready
    },
  }
}
