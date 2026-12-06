/**
 * Profile preference option ids — shared by OnboardingScreen and EditProfileScreen.
 * Stored in UserContext as `playPreferences.distanceUnit`, etc.
 */

export const DISTANCE_UNIT_OPTIONS = [
  { id: 'yards', label: 'Yards' },
  { id: 'meters', label: 'Meters' },
] as const;

export const BALL_TYPE_OPTIONS = [
  { id: 'hard', label: 'Hard' },
  { id: 'medium', label: 'Medium' },
  { id: 'soft', label: 'Soft' },
] as const;

export const HANDED_SIDE_OPTIONS = [
  { id: 'left', label: 'Left-handed' },
  { id: 'right', label: 'Right-handed' },
] as const;

export type DistanceUnitId = (typeof DISTANCE_UNIT_OPTIONS)[number]['id'];
export type BallTypeId = (typeof BALL_TYPE_OPTIONS)[number]['id'];
export type HandedSideId = (typeof HANDED_SIDE_OPTIONS)[number]['id'];