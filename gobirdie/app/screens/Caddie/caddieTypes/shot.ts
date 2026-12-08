export type BallLie = 'Fairway' | 'Rough' | 'Sand' | 'Tee box';
export type PreferredMiss = 'None' | 'Short' | 'Long';
export const PREFERRED_MISS_OPTIONS: PreferredMiss[] = ['None', 'Short', 'Long'];
export function normalizePreferredMiss(value: unknown): PreferredMiss {
  return value === 'Short' || value === 'Long' ? value : 'None';
}
export type Elevation = '0m' | '+5m' | '+10m' | '+15m' | '-5m' | '-10m' | '-15m';
export type ShotType = 'Normal' | 'Punch' | 'High' | 'Knockdown' | 'Draw' | 'Fade';

export type EditField = 'ballLie' | 'preferredMiss' | 'elevation' | 'shotType';

export type ShotDetails = {
  ballLie: BallLie;
  preferredMiss: PreferredMiss;
  elevation: Elevation;
  directionDeg: number;
  directionLabel: string;
  cardinal: string;
  shotType: ShotType;
};

export type ClubConfidenceEntry = {
  club: string;
  confidence: number;
};

export type AdjustmentEntry = {
  label: string;
  value: string;
  direction: 'up' | 'down' | 'neutral';
};

export type ShotResult = {
  club: string;
  confidence: number;
  rawDistanceM: number;
  adjustedDistanceM: number;
  clubStack: ClubConfidenceEntry[];
  adjustments: AdjustmentEntry[];
};

export const BALL_LIE_OPTIONS: BallLie[] = ['Fairway', 'Rough', 'Sand'];
export const ELEVATION_UP_OPTIONS: Elevation[] = ['0m', '+5m', '+10m'];
export const ELEVATION_DOWN_OPTIONS: Elevation[] = ['-5m', '-10m'];

export const DEMO_SHOT: ShotDetails = {
  ballLie: 'Fairway',
  preferredMiss: 'None',
  elevation: '0m',
  directionDeg: 214,
  directionLabel: 'SW · Slight Right',
  cardinal: 'SW',
  shotType: 'Normal',
};
