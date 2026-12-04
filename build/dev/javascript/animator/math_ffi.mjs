// Trigonometric helpers (degrees) for the draw language and curve tessellation.

export function sinDeg(deg) {
  return Math.sin((deg * Math.PI) / 180);
}

export function cosDeg(deg) {
  return Math.cos((deg * Math.PI) / 180);
}

export function atan2Deg(y, x) {
  return (Math.atan2(y, x) * 180) / Math.PI;
}
