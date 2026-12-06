export function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/** 8-point abbreviation, e.g. `SW`. */
export function getCardinal(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(normalizeDeg(deg) / 45) % 8];
}

const POINTS_16 = [
  'North', 'North-northeast', 'Northeast', 'East-northeast',
  'East', 'East-southeast', 'Southeast', 'South-southeast',
  'South', 'South-southwest', 'Southwest', 'West-southwest',
  'West', 'West-northwest', 'Northwest', 'North-northwest',
];

/** 16-point name, e.g. `South-southwest`. */
export function directionLabel(deg: number): string {
  return POINTS_16[Math.round(normalizeDeg(deg) / 22.5) % 16];
}
