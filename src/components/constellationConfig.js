// Tune the constellation's density, motion, color, and interaction here.
export const CONSTELLATION_CONFIG = Object.freeze({
  particleCount: 56,
  mobileParticleCount: 30,
  mobileBreakpoint: 700,
  minSize: 0.7,
  maxSize: 1.8,
  minSpeed: 0.9,
  maxSpeed: 4.2,
  minOpacity: 0.12,
  maxOpacity: 0.32,
  color: null, // null follows the existing theme text color; otherwise use a CSS color.
  connectionDistance: 150,
  mobileConnectionDistance: 110,
  connectionOpacity: 0.26,
  connectionWidth: 0.8,
  mouseRadius: 170,
  mobileMouseRadius: 125,
  mouseMode: 'repel', // Use 'attract' to gently pull particles toward the pointer.
  mouseStrength: 11,
  mouseSmoothing: 4.5,
  glowChance: 0.19,
  glowIntensity: 9,
  mobilePixelRatio: 1.5,
  maxPixelRatio: 2,
})
