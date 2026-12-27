import * as CANNON from 'cannon-es'
import { clamp, lerp } from './utils.js'

export const FIXED_STEP = 1 / 60
const CHASSIS_START_Y = 0.6
const WHEEL_CONNECTION_Y = 0.07
const ENGINE_FORCE = 900
const REVERSE_FORCE = 620
const MAX_FORWARD_SPEED = 47
const MAX_REVERSE_SPEED = 14
const BRAKE_FORCE = 11.5
const HANDBRAKE_FORCE = 28

/** Create the cannon-es world and all static colliders from the world description. */
export function createPhysicsWorld(colliders) {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -11, 0) })
  world.broadphase = new CANNON.SAPBroadphase(world)
  world.allowSleep = false
  world.solver.iterations = 12
  world.solver.tolerance = 0.001
  world.defaultContactMaterial.friction = 0.12
  world.defaultContactMaterial.restitution = 0.05

  const staticMat = new CANNON.Material('static')
  const chassisMat = new CANNON.Material('chassis')
  world.addContactMaterial(new CANNON.ContactMaterial(staticMat, chassisMat, { friction: 0.08, restitution: 0.06 }))

  // A huge box rather than CANNON.Plane: rays (suspension) only hit box shapes reliably here.
  const ground = new CANNON.Body({ mass: 0, material: staticMat, shape: new CANNON.Box(new CANNON.Vec3(400, 1, 400)) })
  ground.position.set(0, -1, -25)
  world.addBody(ground)

  for (const c of colliders) {
    if (c.type === 'box') {
      const body = new CANNON.Body({ mass: 0, material: staticMat })
      body.addShape(new CANNON.Box(new CANNON.Vec3(c.w / 2, c.h / 2, c.d / 2)))
      body.position.set(c.x, (c.baseY || 0) + c.h / 2, c.z)
      if (c.rotY) body.quaternion.setFromEuler(0, c.rotY, 0)
      world.addBody(body)
    } else if (c.type === 'ramp') {
      // A tilted slab whose top face matches the visual wedge. The high edge
      // points along local -Z, then the whole ramp is yawed by c.rotY.
      const angle = Math.atan2(c.h, c.l)
      const thickness = 0.56
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const rotY = c.rotY || 0
      const body = new CANNON.Body({ mass: 0, material: staticMat })
      body.addShape(new CANNON.Box(new CANNON.Vec3(c.w / 2, thickness / 2, c.l / cos / 2)))
      const qYaw = new CANNON.Quaternion().setFromAxisAngle(new CANNON.Vec3(0, 1, 0), rotY)
      const qPitch = new CANNON.Quaternion().setFromAxisAngle(new CANNON.Vec3(1, 0, 0), angle)
      const offset = qYaw.vmult(new CANNON.Vec3(0, c.h / 2 - (cos * thickness) / 2, -(sin * thickness) / 2))
      body.position.set(c.x + offset.x, (c.baseY || 0) + offset.y, c.z + offset.z)
      body.quaternion.copy(qYaw.mult(qPitch))
      world.addBody(body)
    }
  }
  return world
}

export class PlayerVehicle {
  constructor(world, { paintHex, style = 'hero' } = {}) {
    this.world = world
    this.speedKmh = 0
    this.speed = 0
    this.forwardSpeed = 0
    this.lateralSpeed = 0
    this.steer = 0
    this.drifting = false
    this.airborne = false
    this.airTime = 0
    this.brakeHold = 0
    this.reverseMode = false
    this.spin = 0
    this.wheelSlip = 0
    this.gForce = 0
    this.flipTimer = 0
    this.collisionCooldown = 0
    this.onGroundWheels = 4

    const chassisMaterial = new CANNON.Material('chassis')
    const body = new CANNON.Body({ mass: 190, material: chassisMaterial, linearDamping: 0.02, angularDamping: 0.36 })
    body.addShape(new CANNON.Box(new CANNON.Vec3(0.96, 0.3, 2.1)), new CANNON.Vec3(0, 0.04, 0))
    body.position.set(0, CHASSIS_START_Y, 0)
    body.updateMassProperties()
    this.body = body

    const vehicle = new CANNON.RaycastVehicle({
      chassisBody: body,
      indexRightAxis: 0,
      indexUpAxis: 1,
      indexForwardAxis: 2,
    })
    const halfW = 0.87
    const conns = [
      [-halfW, WHEEL_CONNECTION_Y, 1.41],
      [halfW, WHEEL_CONNECTION_Y, 1.41],
      [-halfW, WHEEL_CONNECTION_Y, -1.4],
      [halfW, WHEEL_CONNECTION_Y, -1.4],
    ]
    for (const p of conns) {
      vehicle.addWheel({
        radius: 0.38,
        directionLocal: new CANNON.Vec3(0, -1, 0),
        suspensionStiffness: 38,
        suspensionRestLength: 0.3,
        frictionSlip: 2.4,
        dampingRelaxation: 2.35,
        dampingCompression: 4.2,
        maxSuspensionForce: 100000,
        rollInfluence: 0.035,
        axleLocal: new CANNON.Vec3(1, 0, 0),
        chassisConnectionPointLocal: new CANNON.Vec3(...p),
        maxSuspensionTravel: 0.22,
        customSlidingRotationalSpeed: -30,
        useCustomSlidingRotationalSpeed: true,
      })
    }
    vehicle.addToWorld(world)
    this.vehicle = vehicle
    this.paintHex = paintHex
    this._fwd = new CANNON.Vec3()
    this._vel = new CANNON.Vec3()
    this._force = new CANNON.Vec3()
    this._zAxis = new CANNON.Vec3(0, 0, 1)
    this._upAxis = new CANNON.Vec3(0, 1, 0)
  }

  resetTo(x, z, yaw = 0) {
    const b = this.body
    b.position.set(x, CHASSIS_START_Y, z)
    b.quaternion.setFromEuler(0, yaw, 0)
    b.velocity.setZero()
    b.angularVelocity.setZero()
    b.force.setZero()
    b.torque.setZero()
    b.previousPosition.copy(b.position)
    b.interpolatedPosition.copy(b.position)
    b.wakeUp()
    this.steer = 0
    this.brakeHold = 0
    this.reverseMode = false
    this.forwardSpeed = 0
    this.speed = 0
    this.lateralSpeed = 0
    this.speedKmh = 0
    this.airborne = false
    this.airTime = 0
    this.flipTimer = 0
    for (const w of this.vehicle.wheelInfos) {
      w.suspensionLength = w.suspensionRestLength
      w.frictionSlip = 2.4
    }
  }

  getForward(target = { x: 0, y: 0, z: 1 }) {
    const q = this.body.quaternion
    // rotate (0,0,1) by q
    const x = q.x, y = q.y, z = q.z, w = q.w
    target.x = 2 * (x * z + w * y)
    target.y = 2 * (y * z - w * x)
    target.z = 1 - 2 * (x * x + y * y)
    return target
  }

  getYaw() {
    const f = this.getForward()
    return Math.atan2(f.x, f.z)
  }

  getPosition() {
    return this.body.position
  }

  getUpY() {
    const q = this.body.quaternion
    const x = q.x, y = q.y, z = q.z, w = q.w
    return 1 - 2 * (x * x + z * z)
  }

  /** Apply driving inputs before the physics step. */
  applyControls(dt, controls, playing) {
    const vehicle = this.vehicle
    const body = this.body
    const fwd = this._fwd
    this.getForward(fwd)
    const vel = body.velocity
    const fSpeed = vel.x * fwd.x + vel.y * fwd.y + vel.z * fwd.z
    this.forwardSpeed = fSpeed
    this.speed = Math.hypot(vel.x, vel.z)
    this.speedKmh = Math.abs(fSpeed) * 3.6
    const latX = vel.x - fwd.x * fSpeed
    const latZ = vel.z - fwd.z * fSpeed
    this.lateralSpeed = Math.hypot(latX, latZ)

    const steerIn = playing ? clamp(controls.steer || 0, -1, 1) : 0
    const throttle = playing ? clamp(controls.throttle || 0, 0, 1) : 0
    const brakeIn = playing ? clamp(controls.brake || 0, 0, 1) : 0
    const handbrake = playing && !!controls.handbrake

    const maxSteer = 0.56 - 0.36 * clamp(Math.abs(fSpeed) / 40, 0, 1)
    // Physics car faces +Z in its local frame; positive steering turns left, so negate.
    const targetSteer = -steerIn * maxSteer
    const steerRate = steerIn === 0 ? 8.5 : 7.2
    this.steer = lerp(this.steer, targetSteer, 1 - Math.exp(-steerRate * dt))

    // Reverse engages after holding brake at a standstill.
    if (brakeIn > 0.1 && fSpeed < 0.7 && throttle < 0.05) {
      this.brakeHold += dt
      if (this.brakeHold > 0.16) this.reverseMode = true
    } else if (throttle > 0.05 || fSpeed > 1.2) {
      this.brakeHold = 0
      this.reverseMode = false
    } else if (brakeIn < 0.05) {
      this.brakeHold = 0
      if (fSpeed > -0.3) this.reverseMode = false
    }

    let rearForce = 0
    let brake = 0
    if (this.reverseMode && brakeIn > 0 && throttle < 0.05) {
      const rev = Math.max(0, -fSpeed)
      if (rev < MAX_REVERSE_SPEED) {
        rearForce = REVERSE_FORCE * brakeIn * Math.max(0.08, 1 - Math.pow(rev / MAX_REVERSE_SPEED, 1.6))
      }
    } else if (throttle > 0) {
      const sp = Math.max(0, fSpeed)
      if (sp < MAX_FORWARD_SPEED) {
        const curve = Math.max(0.06, 1 - 0.9 * Math.pow(sp / MAX_FORWARD_SPEED, 1.7))
        rearForce = -ENGINE_FORCE * throttle * curve // negative engine force pushes toward local +Z
      }
    }
    if (brakeIn > 0 && !this.reverseMode) {
      brake = BRAKE_FORCE * brakeIn
    }
    if (this.reverseMode && throttle > 0.05) {
      brake = BRAKE_FORCE
    }

    // Rear-wheel drive with gentle front braking bias.
    vehicle.applyEngineForce(0, 0)
    vehicle.applyEngineForce(0, 1)
    vehicle.applyEngineForce(rearForce, 2)
    vehicle.applyEngineForce(rearForce, 3)
    vehicle.setBrake(brake * 0.85, 0)
    vehicle.setBrake(brake * 0.85, 1)
    vehicle.setBrake(brake, 2)
    vehicle.setBrake(brake, 3)
    if (handbrake) {
      vehicle.setBrake(HANDBRAKE_FORCE, 2)
      vehicle.setBrake(HANDBRAKE_FORCE, 3)
    }
    vehicle.setSteeringValue(this.steer, 0)
    vehicle.setSteeringValue(this.steer, 1)

    // Tyre grip: a little looser at the rear; handbrake breaks rear traction for drifts.
    const rearGrip = handbrake ? 1.02 : 2.3
    for (let i = 0; i < 4; i++) {
      vehicle.wheelInfos[i].frictionSlip = i < 2 ? 2.55 : rearGrip
    }

    // Aerodynamic downforce keeps the car planted at speed.
    if (this.speed > 2) {
      this._force.set(0, -Math.min(1800, this.speed * this.speed * 0.9), 0)
      body.applyForce(this._force)
    }
    // Slight air drag so coasting slows naturally.
    if (this.speed > 0.1) {
      this._force.set(-vel.x * 0.055, 0, -vel.z * 0.055)
      body.applyForce(this._force)
    }

    this.inputThrottle = throttle
    this.inputBrake = brakeIn
    this.inputHandbrake = handbrake
  }

  /** Call after the physics step to update derived state. */
  postStep(dt) {
    const vehicle = this.vehicle
    const body = this.body
    this.getForward(this._fwd)
    const vel = body.velocity
    const fSpeed = vel.x * this._fwd.x + vel.y * this._fwd.y + vel.z * this._fwd.z
    this.forwardSpeed = fSpeed
    this.speed = Math.hypot(vel.x, vel.z)
    this.speedKmh = Math.abs(fSpeed) * 3.6
    const latX = vel.x - this._fwd.x * fSpeed
    const latZ = vel.z - this._fwd.z * fSpeed
    this.lateralSpeed = Math.hypot(latX, latZ)
    let grounded = 0
    for (let i = 0; i < 4; i++) if (vehicle.wheelInfos[i].isInContact) grounded++
    this.onGroundWheels = grounded
    this.airborne = grounded === 0
    this.airTime = this.airborne ? this.airTime + dt : 0
    this.drifting = grounded >= 2 && this.speed > 7 && (this.lateralSpeed > 2.6 || (this.inputHandbrake && this.speed > 6))
    this.wheelSlip = vehicle.sliding ? 1 : 0
    this.spin += (fSpeed / 0.38) * dt
    this.flipTimer = this.getUpY() < 0.25 ? this.flipTimer + dt : 0
    this.collisionCooldown = Math.max(0, this.collisionCooldown - dt)
  }

  /** Resolve a collision against an NPC oriented bounding box (in XZ). */
  collideOBB(npcX, npcZ, npcYaw, npcHalfW, npcHalfL) {
    const body = this.body
    const dx = body.position.x - npcX
    const dz = body.position.z - npcZ
    const playerYaw = this.getYaw()
    const axes = []
    const pf = [Math.sin(playerYaw), Math.cos(playerYaw)]
    const pr = [Math.cos(playerYaw), -Math.sin(playerYaw)]
    const nf = [Math.sin(npcYaw), Math.cos(npcYaw)]
    const nr = [Math.cos(npcYaw), -Math.sin(npcYaw)]
    axes.push([pf[0], pf[1]], [pr[0], pr[1]], [nf[0], nf[1]], [nr[0], nr[1]])
    const pHalfW = 0.98
    const pHalfL = 2.15
    let minOverlap = Infinity
    let nx = 0
    let nz = 0
    for (const [ax, az] of axes) {
      const dp = dx * ax + dz * az
      const rp = pHalfW * Math.abs(pr[0] * ax + pr[1] * az) + pHalfL * Math.abs(pf[0] * ax + pf[1] * az)
      const rn = npcHalfW * Math.abs(nr[0] * ax + nr[1] * az) + npcHalfL * Math.abs(nf[0] * ax + nf[1] * az)
      const overlap = rp + rn - Math.abs(dp)
      if (overlap <= 0) return null
      if (overlap < minOverlap) {
        minOverlap = overlap
        const sign = dp < 0 ? -1 : 1
        nx = ax * sign
        nz = az * sign
      }
    }
    if (minOverlap <= 0) return null
    // Push the player out along the minimum translation vector.
    body.position.x += nx * (minOverlap + 0.015)
    body.position.z += nz * (minOverlap + 0.015)
    const v = body.velocity
    const vn = v.x * nx + v.z * nz
    let relSpeed = 0
    if (vn < 0) {
      relSpeed = -vn
      const bounce = 0.25
      v.x -= (1 + bounce) * vn * nx
      v.z -= (1 + bounce) * vn * nz
      // Add a little deflection to make impacts feel physical without being punishing.
      const tx = -nz
      const tz = nx
      const vt = v.x * tx + v.z * tz
      v.x -= vt * 0.18 * tx
      v.z -= vt * 0.18 * tz
    } else {
      relSpeed = Math.hypot(v.x, v.z)
    }
    // Scrub some speed and add a small angular nudge.
    v.x *= 0.96
    v.z *= 0.96
    body.angularVelocity.y += (dx * nz - dz * nx) * 0.018
    return { overlap: minOverlap, nx, nz, speed: relSpeed }
  }
}
