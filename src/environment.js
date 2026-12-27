import * as THREE from 'three'
import { SUN_DIRECTION } from './config.js'
import { groundQuad, mergeColored, makeGlowTexture } from './utils.js'

export const FOG = { color: '#ffbb92', near: 105, far: 430, oceanNear: 50, oceanFar: 360 }
export const OCEAN_LEVEL = -0.42
export const SUN = new THREE.Vector3(SUN_DIRECTION.x, SUN_DIRECTION.y, SUN_DIRECTION.z).normalize()

const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const skyFragment = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uBelow;
  uniform float uTime;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = p * 2.02 + vec2(11.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.18, h));
    col = mix(col, uZenith, smoothstep(0.12, 0.68, h));
    if (h < 0.0) col = mix(uHorizon, uBelow, smoothstep(0.0, -0.07, h));

    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    float band = exp(-abs(h) * 9.0);
    col = mix(col, uSunColor, clamp(pow(sd, 4.0) * 0.55 + pow(sd, 18.0) * 0.4, 0.0, 0.9) * band);
    col += uSunColor * pow(sd, 90.0) * 0.45;

    // Long golden-hour cloud streaks, stretched around the horizon.
    float az = atan(d.z, d.x);
    vec2 cuv = vec2(az * 1.25, h * 7.5);
    float cl = fbm(cuv + vec2(uTime * 0.004, 0.0));
    float cl2 = fbm(cuv * 2.3 + vec2(3.1 - uTime * 0.003, 1.7));
    float clouds = smoothstep(0.5, 0.8, cl * 0.74 + cl2 * 0.32);
    clouds *= smoothstep(0.025, 0.12, h) * (1.0 - smoothstep(0.32, 0.62, h));
    vec3 cloudCol = mix(vec3(1.0, 0.66, 0.52), vec3(1.0, 0.9, 0.83), smoothstep(0.05, 0.42, h));
    cloudCol = mix(cloudCol, uSunColor * 1.2, pow(sd, 2.5) * 0.65);
    // bright warm rim on the sun side of each cloud
    clouds *= 0.72;
    col = mix(col, cloudCol, clouds);

    float disc = smoothstep(0.99935, 0.99972, sd);
    col = mix(col, vec3(1.0, 0.95, 0.84) * 1.9, disc);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const oceanVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying float vCrest;

  float waveH(vec2 p, float t) {
    float h = 0.0;
    h += sin(p.x * 0.105 + t * 0.85) * 0.115;
    h += sin(p.y * 0.19 - t * 1.15 + p.x * 0.05) * 0.075;
    h += sin((p.x + p.y) * 0.31 + t * 1.6) * 0.05;
    h += sin((p.x * 0.62 - p.y) * 0.52 - t * 2.0) * 0.03;
    return h;
  }

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    float h = waveH(wp.xz, uTime);
    wp.y += h;
    float e = 0.9;
    float hx = waveH(wp.xz + vec2(e, 0.0), uTime);
    float hz = waveH(wp.xz + vec2(0.0, e), uTime);
    vNormalW = normalize(vec3(h - hx, e, h - hz));
    vCrest = h;
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

const oceanFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSky;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uFogColor;
  uniform vec2 uFog;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying float vCrest;

  void main() {
    vec3 n = normalize(vNormalW);
    float d1 = sin(vWorld.x * 1.55 + uTime * 2.1 + sin(vWorld.z * 1.1 + uTime * 1.2) * 1.5);
    float d2 = sin(vWorld.z * 2.05 - uTime * 1.75 + sin(vWorld.x * 0.8) * 1.6);
    float d3 = sin((vWorld.x + vWorld.z) * 3.1 + uTime * 2.7);
    n.x += (d1 * 0.05 + d3 * 0.025);
    n.z += (d2 * 0.06 - d3 * 0.02);
    n = normalize(n);

    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = max(dot(n, V), 0.0);
    float fres = pow(1.0 - ndv, 4.0);

    vec3 water = mix(uDeep, uShallow, smoothstep(-0.12, 0.22, vCrest + 0.06) * 0.8);
    water += uShallow * 0.12;
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 skyRef = mix(uHorizon, uSky, smoothstep(0.0, 0.55, R.y));
    vec3 col = mix(water, skyRef, clamp(0.2 + fres * 0.72, 0.0, 1.0));

    vec3 L = normalize(uSunDir);
    vec3 H = normalize(V + L);
    float nh = max(dot(n, H), 0.0);
    float sparkle = pow(nh, 420.0) * 5.0 + pow(nh, 90.0) * 0.55;
    float path = pow(max(dot(R, L), 0.0), 22.0);
    col += uSunColor * (sparkle + path * 0.7);

    // Gentle foam bands rolling into the beach and over the highest crests.
    float band = sin(vWorld.z * 0.95 - uTime * 1.25 + sin(vWorld.x * 0.085 + 0.6) * 2.2);
    float band2 = sin(vWorld.z * 1.65 - uTime * 1.7 + sin(vWorld.x * 0.19) * 1.7);
    float shore = smoothstep(63.0, 54.6, vWorld.z);
    float lines = smoothstep(0.72, 0.97, band * 0.5 + 0.5) * 0.85 + smoothstep(0.8, 0.98, band2 * 0.5 + 0.5) * 0.5;
    float foam = lines * shore * smoothstep(53.6, 54.8, vWorld.z);
    foam += smoothstep(0.215, 0.27, vCrest) * 0.22;
    foam = clamp(foam, 0.0, 0.9);
    col = mix(col, vec3(1.0, 0.95, 0.88), foam);

    float dist = length(cameraPosition - vWorld);
    float fogF = smoothstep(uFog.x, uFog.y, dist);
    col = mix(col, uFogColor, fogF);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

function linear(hex) {
  return new THREE.Color(hex)
}

/** Build the sky dome, golden-hour lighting, ocean and coastline. */
export function createEnvironment(scene, renderer, { quality = 'high' } = {}) {
  const fogColor = linear(FOG.color)
  scene.fog = new THREE.Fog(fogColor, FOG.near, FOG.far)
  scene.background = linear('#ffb98f')

  // ---------- Sky dome ----------
  const skyUniforms = {
    uZenith: { value: linear('#153f86') },
    uMid: { value: linear('#4f8ed6') },
    uHorizon: { value: linear('#ffc493') },
    uSunColor: { value: linear('#ffd39c') },
    uSunDir: { value: SUN.clone() },
    uBelow: { value: linear('#eab18c') },
    uTime: { value: 0 },
  }
  const skyGeo = new THREE.SphereGeometry(1, 48, 32)
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: skyVertex,
    fragmentShader: skyFragment,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    toneMapped: false,
  })
  const sky = new THREE.Mesh(skyGeo, skyMat)
  sky.scale.setScalar(900)
  sky.frustumCulled = false
  sky.renderOrder = -100
  scene.add(sky)

  // Soft solar halo sprite that sits over the sky shader.
  const glowTex = makeGlowTexture('rgba(255,226,180,1)', 'rgba(255,160,90,0)', 256)
  const haloMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: 0xffd9ad,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthTest: false,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  })
  const halo = new THREE.Sprite(haloMat)
  halo.scale.setScalar(270)
  halo.renderOrder = -95
  halo.frustumCulled = false
  scene.add(halo)

  // ---------- Image based lighting (procedural environment map) ----------
  const pmrem = new THREE.PMREMGenerator(renderer)
  pmrem.compileEquirectangularShader()
  const envScene = new THREE.Scene()
  const envSky = new THREE.Mesh(new THREE.SphereGeometry(40, 40, 24), skyMat)
  envSky.material = skyMat
  envScene.add(envSky)
  const envGround = new THREE.Mesh(
    new THREE.CircleGeometry(39, 32).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: linear('#c69a78') })
  )
  envGround.position.y = -1.2
  envScene.add(envGround)
  // A couple of bright studio-style horizon cards give clearcoat paints crisp highlights.
  const cardCols = ['#ffe4c4', '#a9d8ff', '#ffc69a', '#d7ecff']
  const cardSpots = [
    [-16, 10, 28, 22, 8],
    [22, 14, -22, 14, 20],
    [8, 22, 18, 26, 6],
    [-26, 16, 4, 8, 16],
  ]
  cardSpots.forEach(([x, y, z, w, h], i) => {
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(cardCols[i]).multiplyScalar(2.2), side: THREE.DoubleSide })
    )
    card.position.set(x, y, z)
    card.lookAt(0, 0, 0)
    envScene.add(card)
  })
  const envRT = pmrem.fromScene(envScene, 0.035, 0.1, 120)
  scene.environment = envRT.texture
  scene.environmentIntensity = 0.95
  pmrem.dispose()
  envScene.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
  })
  envGround.material.dispose()

  // ---------- Lights ----------
  const hemi = new THREE.HemisphereLight(linear('#b8d4ff'), linear('#d8a278'), 0.62)
  scene.add(hemi)

  const sun = new THREE.DirectionalLight(linear('#ffd2a4'), 3.35)
  sun.castShadow = true
  const shadowSize = quality === 'low' ? 1024 : 2048
  sun.shadow.mapSize.set(shadowSize, shadowSize)
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 260
  sun.shadow.camera.left = -62
  sun.shadow.camera.right = 62
  sun.shadow.camera.top = 62
  sun.shadow.camera.bottom = -62
  sun.shadow.bias = -0.00035
  sun.shadow.normalBias = 0.05
  scene.add(sun)
  scene.add(sun.target)

  const rim = new THREE.DirectionalLight(linear('#8fc2ff'), 0.55)
  rim.position.set(-SUN.x * 60, 32, -SUN.z * 60)
  scene.add(rim)

  // ---------- Land, beach and dunes ----------
  const sandPalette = ['#e6c99b', '#e9cf9f', '#e2c393', '#edd4a8', '#dfbf8e']
  const matteParts = []
  // Main land plate
  matteParts.push({ geo: groundQuad(0, -128, 620, 326, -0.03), color: '#7d766c' })
  // Dry sand shelf
  matteParts.push({ geo: groundQuad(0, 42.6, 620, 20.2, 0.02), color: '#e8cb9c' })
  // Patches of tone across the beach for a less flat look
  for (let i = 0; i < 26; i++) {
    const x = -150 + ((i * 53.7) % 300)
    const z = 34.5 + ((i * 19.3) % 16.5)
    const w = 12 + ((i * 7.1) % 14)
    const d = 2.2 + ((i * 3.7) % 4.5)
    matteParts.push({ geo: groundQuad(x, z, w, d, 0.024 + (i % 3) * 0.002, (i % 5) * 0.05 - 0.1), color: sandPalette[i % sandPalette.length] })
  }
  // Damp sand at the waterline
  matteParts.push({ geo: groundQuad(0, 51.9, 620, 1.9, 0.029), color: '#c2a57b' })
  // Sand slope into the sea
  const slopeAngle = Math.atan2(1.45, 4.7)
  const slopeGeo = new THREE.PlaneGeometry(620, Math.hypot(4.7, 1.45), 1, 1)
  slopeGeo.rotateX(-Math.PI / 2 + slopeAngle)
  slopeGeo.translate(0, -0.66, 55.05)
  matteParts.push({ geo: slopeGeo, color: '#b89a70' })
  // Underwater bed so the sea reads as teal near the shore
  matteParts.push({ geo: groundQuad(0, 80, 700, 60, -2.2), color: '#5d8c8c' })

  const matte = new THREE.Mesh(
    mergeColored(matteParts),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, metalness: 0.0, envMapIntensity: 0.35 })
  )
  matte.receiveShadow = true
  matte.name = 'land-beach'
  scene.add(matte)
  matteParts.forEach((p) => p.geo.dispose())

  // ---------- Ocean ----------
  const oceanUniforms = {
    uTime: { value: 0 },
    uDeep: { value: linear('#0a3f78') },
    uShallow: { value: linear('#1fb4c4') },
    uSky: { value: linear('#6aa6e6') },
    uHorizon: { value: linear('#ffc79b') },
    uSunColor: { value: linear('#fff0d2') },
    uSunDir: { value: SUN.clone() },
    uFogColor: { value: fogColor.clone() },
    uFog: { value: new THREE.Vector2(FOG.oceanNear, FOG.oceanFar) },
  }
  const oceanGeo = new THREE.PlaneGeometry(1400, 760, quality === 'low' ? 80 : 130, quality === 'low' ? 44 : 70)
  oceanGeo.rotateX(-Math.PI / 2)
  const oceanMat = new THREE.ShaderMaterial({
    uniforms: oceanUniforms,
    vertexShader: oceanVertex,
    fragmentShader: oceanFragment,
    fog: false,
  })
  const ocean = new THREE.Mesh(oceanGeo, oceanMat)
  ocean.position.set(0, OCEAN_LEVEL, 250)
  ocean.frustumCulled = false
  ocean.name = 'ocean'
  scene.add(ocean)

  // A second distant ocean sheet reaches the horizon so the plane edge is never visible.
  const farOceanMat = new THREE.MeshBasicMaterial({ color: linear('#5b8fbf'), fog: true })
  const farOceanGeo = new THREE.PlaneGeometry(2600, 1300)
  farOceanGeo.rotateX(-Math.PI / 2)
  const farOcean = new THREE.Mesh(farOceanGeo, farOceanMat)
  farOcean.position.set(0, OCEAN_LEVEL - 0.22, 870)
  scene.add(farOcean)

  function update(dt, time, camera, focus) {
    skyUniforms.uTime.value = time
    oceanUniforms.uTime.value = time
    sky.position.copy(camera.position)
    halo.position.copy(camera.position).addScaledVector(SUN, 760)
    // Keep the shadow frustum centred on the hero car.
    if (focus) {
      sun.position.set(focus.x + SUN.x * 120, focus.y + SUN.y * 120, focus.z + SUN.z * 120)
      sun.target.position.set(focus.x, focus.y, focus.z)
      sun.target.updateMatrixWorld()
    }
  }

  return { update, sun, hemi, sky, halo, ocean, fogColor, skyUniforms, oceanUniforms, shadowSize }
}
