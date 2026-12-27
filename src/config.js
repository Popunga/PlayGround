// The 56-coat NPC fleet. Every entry is a distinct metallic clearcoat.
export const NPC_PAINTS = [
  { name: 'Rosso Corsa', hex: '#d5122b' },
  { name: 'Crimson Kiss', hex: '#9e1235' },
  { name: 'Raspberry Riot', hex: '#d81b60' },
  { name: 'Hot Coral', hex: '#ff5d5d' },
  { name: 'Tangerine Fury', hex: '#ff6a1a' },
  { name: 'Papaya Crush', hex: '#ff9138' },
  { name: 'Solar Flare', hex: '#ffc21a' },
  { name: 'Saffron Gold', hex: '#e0a100' },
  { name: 'Champagne Fizz', hex: '#e8d2a6' },
  { name: 'Ivory Pearl', hex: '#f3ecd9' },
  { name: 'Arctic White', hex: '#f4f8ff' },
  { name: 'Platinum Mist', hex: '#d7dde3' },
  { name: 'Silver Lining', hex: '#aeb8c4' },
  { name: 'Titanium Grey', hex: '#7f8b9b' },
  { name: 'Nardo Grey', hex: '#9aa1a8' },
  { name: 'Gunmetal', hex: '#4b5565' },
  { name: 'Graphite Night', hex: '#2a303b' },
  { name: 'Obsidian', hex: '#0d1117' },
  { name: 'Midnight Navy', hex: '#101d4a' },
  { name: 'Cobalt Dream', hex: '#173fc9' },
  { name: 'Azure Coast', hex: '#1976f2' },
  { name: 'Neon Sky', hex: '#28b8ff' },
  { name: 'Ice Cyan', hex: '#7fe3f2' },
  { name: 'Aqua Glow', hex: '#0fc9c2' },
  { name: 'Turquoise Wave', hex: '#10a6a0' },
  { name: 'Sea Foam', hex: '#8ee0c4' },
  { name: 'Mint Ice', hex: '#6fd6a8' },
  { name: 'Emerald Rush', hex: '#18a558' },
  { name: 'Racing Green', hex: '#0c5b3c' },
  { name: 'Forest Moss', hex: '#385b33' },
  { name: 'Olive Drab', hex: '#69753a' },
  { name: 'Lime Surge', hex: '#95dc24' },
  { name: 'Chartreuse', hex: '#c7e637' },
  { name: 'Lemon Drop', hex: '#f1ee4f' },
  { name: 'Sandstorm', hex: '#d8b27c' },
  { name: 'Rose Gold', hex: '#e39b8c' },
  { name: 'Desert Rose', hex: '#cc7f76' },
  { name: 'Copper Bronze', hex: '#b26336' },
  { name: 'Burnt Orange', hex: '#d44d1c' },
  { name: 'Terracotta', hex: '#bd5a3c' },
  { name: 'Chocolate', hex: '#5b3824' },
  { name: 'Merlot', hex: '#681b30' },
  { name: 'Plum Crazy', hex: '#7620a3' },
  { name: 'Ultra Violet', hex: '#9b4dff' },
  { name: 'Electric Indigo', hex: '#4a2df0' },
  { name: 'Lavender Haze', hex: '#b295e6' },
  { name: 'Periwinkle', hex: '#6e80d6' },
  { name: 'Slate Blue', hex: '#4f6d91' },
  { name: 'Steel Blue', hex: '#3b6da8' },
  { name: 'Pacific Teal', hex: '#0d7f86' },
  { name: 'Magenta Pop', hex: '#ff2aa3' },
  { name: 'Bubblegum', hex: '#ff86bd' },
  { name: 'Flamingo', hex: '#ff7096' },
  { name: 'Deep Violet', hex: '#3e1d6e' },
  { name: 'Mint Chrome', hex: '#b7f0de' },
  { name: 'Sunset Bronze', hex: '#c98b4a' },
]

export const PLAYER_PAINT = { name: 'Liquid Sunset', hex: '#ff5a2a' }

if (new Set(NPC_PAINTS.map((p) => p.hex)).size !== 56) {
  throw new Error('NPC palette must contain 56 unique paints')
}

export const WORLD = {
  bounds: { minX: -123, maxX: 125, minZ: -113, maxZ: 58 },
  coastZ: 24,
  pier: { x: 42, width: 7, startZ: 36, endZ: 97.6, deckEndZ: 100 },
  start: { x: -63, z: 26.2, yaw: Math.PI / 2 },
  gatesTotal: 10,
  drive: 47,
}

export const SUN_DIRECTION = { x: 0.78, y: 0.27, z: 0.43 }

// Large-scale layout shared by rendering, navigation, minimap and colliders.
export const ROAD_LINES = {
  vertical: [
    { x: -84, width: 12, z0: -102, z1: 24, name: 'West Avenue' },
    { x: -28, width: 12, z0: -102, z1: 24, name: 'Palmetto Drive' },
    { x: 28, width: 12, z0: -102, z1: 24, name: 'Harbor Lane' },
    { x: 84, width: 12, z0: -102, z1: 24, name: 'East Avenue' },
    { x: -112, width: 10, z0: -102, z1: 24, name: 'Outer West' },
    { x: 112, width: 10, z0: -102, z1: 24, name: 'Outer East' },
  ],
  horizontal: [
    { z: 24, width: 16, x0: -118, x1: 118, name: 'Coastal Boulevard' },
    { z: -24, width: 12, x0: -118, x1: 118, name: 'Chroma Street' },
    { z: -68, width: 12, x0: -118, x1: 118, name: 'Palmetto Street' },
    { z: -102, width: 12, x0: -118, x1: 118, name: 'Skyline Ridge' },
  ],
}

export const BLOCKS = [
  { x0: -78, x1: -34, z0: -18, z1: 16, kind: 'hotel' },
  { x0: -22, x1: 22, z0: -18, z1: 16, kind: 'tower' },
  { x0: 34, x1: 78, z0: -18, z1: 16, kind: 'stunt' },
  { x0: -78, x1: -34, z0: -62, z1: -30, kind: 'city' },
  { x0: -22, x1: 22, z0: -62, z1: -30, kind: 'park' },
  { x0: 34, x1: 78, z0: -62, z1: -30, kind: 'city' },
  { x0: -78, x1: -34, z0: -96, z1: -74, kind: 'skyline' },
  { x0: -22, x1: 22, z0: -96, z1: -74, kind: 'skyline' },
  { x0: 34, x1: 78, z0: -96, z1: -74, kind: 'skyline' },
]

export const GATES = [
  { id: 'coast', name: 'Coast Line', x: -22, y: 2.35, z: 26.2, rotY: Math.PI / 2 },
  { id: 'stunt', name: 'Stunt Lot Air', x: 52, y: 3.15, z: -8.5, rotY: 0 },
  { id: 'plaza', name: 'Chroma Plaza', x: 13, y: 2.35, z: 10.5, rotY: 0 },
  { id: 'beach', name: 'Tide Pools', x: -48, y: 2.35, z: 45, rotY: 0.5 },
  { id: 'pier', name: 'Sunset Pier', x: 42, y: 2.35, z: 88, rotY: 0 },
  { id: 'park', name: 'Palmetto Park', x: 8, y: 2.35, z: -43.5, rotY: 0.65 },
  { id: 'west', name: 'West Avenue', x: -84, y: 2.35, z: -48, rotY: 0 },
  { id: 'east', name: 'East Avenue', x: 84, y: 2.35, z: -46, rotY: 0 },
  { id: 'ridge', name: 'Skyline Ridge', x: -56, y: 2.35, z: -102, rotY: Math.PI / 2 },
  { id: 'heights', name: 'Heights Run', x: 56, y: 2.35, z: -102, rotY: Math.PI / 2 },
]
