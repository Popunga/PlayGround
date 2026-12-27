import * as THREE from 'three'

/** Distant skyline, mountains and ocean haze dressing beyond the playable city. */
export function addBackdrop(kit) {
  const rng = kit.rng
  const walls = ['#e9b8a4', '#b9cfe0', '#f0d9bd', '#c9b7df', '#a9d3d0', '#e8c6c9', '#d7c3a8', '#9fb6cf', '#f3d9a5']
  const glass = ['#2b6b8f', '#3b7fa3', '#255a7a', '#4a88a8', '#1f5876']

  // Far towers to the north (seen past Skyline Ridge), softened by fog.
  const defs = [
    [-214, -140, 22, 20, 52, 'w'], [-178, -160, 18, 18, 74, 'g'], [-146, -146, 22, 20, 44, 'w'],
    [-112, -158, 20, 18, 86, 'g'], [-84, -144, 24, 20, 56, 'w'], [-48, -164, 20, 20, 96, 'g'],
    [-18, -148, 26, 22, 62, 'w'], [16, -160, 22, 20, 78, 'g'], [48, -150, 24, 22, 58, 'w'],
    [82, -162, 22, 20, 88, 'g'], [116, -146, 22, 20, 54, 'w'], [148, -156, 22, 20, 72, 'g'],
    [182, -142, 24, 20, 50, 'w'], [216, -152, 20, 20, 66, 'g'],
    // Flanking the city east and west
    [-238, -86, 22, 26, 58, 'w'], [-252, -28, 24, 24, 44, 'g'], [-246, 16, 26, 22, 34, 'w'],
    [240, -90, 22, 24, 60, 'g'], [252, -34, 24, 24, 46, 'w'], [248, 8, 24, 22, 36, 'g'],
  ]
  for (const [x, z, w, d, h, kind] of defs) {
    if (kind === 'g') {
      const tint = glass[Math.floor(rng() * glass.length)]
      kit.box('gloss', x, h / 2, z, w * 0.82, h, d * 0.82, tint)
      kit.box('matte', x, h / 2, z, w, h * 0.22, d, walls[Math.floor(rng() * walls.length)])
      kit.box('matte', x, h * 0.56, z, w * 0.9, 0.8, d * 0.9, '#efe4d4')
      kit.box('gloss', x, h + 3.5, z, w * 0.4, 7, d * 0.4, tint)
      kit.box('matte', x, h + 7.3, z, w * 0.5, 0.8, d * 0.5, '#f1e8db')
    } else {
      const wall = walls[Math.floor(rng() * walls.length)]
      kit.box('matte', x, h / 2, z, w, h, d, wall)
      kit.box('matte', x, h + 0.6, z, w * 0.66, 1.6, d * 0.66, '#f4ebdf')
      kit.box('matte', x, h + 2.2, z, w * 0.4, 2.4, d * 0.4, wall)
      // Broad horizontal glazing bands
      for (let i = 1; i < 4; i++) {
        const y = (h * i) / 4
        kit.box('gloss', x, y, z, w + 0.2, 1.4, d + 0.2, glass[Math.floor(rng() * glass.length)])
      }
    }
  }

  // Layered blue-mauve ridge line on the horizon.
  const ridges = [
    [-250, -236, 90, 54, '#a98683'], [-160, -252, 104, 68, '#b28f88'], [-70, -240, 120, 58, '#9d7f80'],
    [22, -258, 110, 74, '#b6938c'], [118, -242, 122, 64, '#a78685'], [212, -254, 104, 70, '#b4938b'],
    [286, -226, 96, 52, '#a98b85'], [-316, -222, 94, 50, '#a98b85'],
    // Side hills
    [-296, -80, 86, 46, '#ad8e86'], [-292, 4, 80, 38, '#b6968c'],
    [296, -84, 88, 48, '#ad8e86'], [292, 2, 82, 40, '#b6968c'],
  ]
  for (const [x, z, r, h, col] of ridges) {
    const g = new THREE.ConeGeometry(r, h, 7, 1)
    g.rotateY(rng() * 3)
    g.scale(1, 1, 0.72)
    g.translate(x, h / 2 - 1.5, z)
    kit.add('matte', g, col)
  }
  // Low warm haze bank at the foot of the ridge.
  kit.box('matte', 0, 4.5, -222, 900, 9, 8, '#c9a79b')
  kit.box('matte', -262, 4, -40, 8, 8, 460, '#c7a79d')
  kit.box('matte', 262, 4, -40, 8, 8, 460, '#c7a79d')
}
