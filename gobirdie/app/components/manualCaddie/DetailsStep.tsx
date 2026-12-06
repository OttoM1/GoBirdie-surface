import React from 'react';
import { StyleSheet, View } from 'react-native';
import PreferenceControl from '@/app/components/editProfile/PreferenceControl';
import { SPACING } from '@/app/constants/theme';
import {
  BALL_LIE_OPTIONS,
  ELEVATION_DOWN_OPTIONS,
  ELEVATION_UP_OPTIONS,
  PREFERRED_MISS_OPTIONS,
  type BallLie,
  type Elevation,
  type PreferredMiss,
  type ShotDetails,
} from '@/app/screens/Caddie/caddie_types/caddie';
import { StepHeading, stepStyles } from './StepHeading';

const BALL_LIE_PREFERENCE_OPTIONS = BALL_LIE_OPTIONS.map((id) => ({ id, label: id }));
const ELEVATION_UP_PREFERENCE_OPTIONS = ELEVATION_UP_OPTIONS.map((id) => ({ id, label: id }));
const ELEVATION_DOWN_PREFERENCE_OPTIONS = ELEVATION_DOWN_OPTIONS.map((id) => ({ id, label: id }));
const PREFERRED_MISS_PREFERENCE_OPTIONS = PREFERRED_MISS_OPTIONS.map((id) => ({ id, label: id }));

export function DetailsStep({
  shot,
  onBallLieChange,
  onElevationChange,
  onPreferredMissChange,
}: {
  shot: ShotDetails;
  onBallLieChange: (value: BallLie) => void;
  onElevationChange: (value: Elevation) => void;
  onPreferredMissChange: (value: PreferredMiss) => void;
}) {
  return (
    <View style={stepStyles.step}>
      <StepHeading title="Optional details" />

      <View style={styles.detailPreferencePreview}>
        <PreferenceControl<BallLie>
        //  iconName="golf-tee"
          label="Ball lie"
          accessibilityLabel="Ball lie"
          options={BALL_LIE_PREFERENCE_OPTIONS}
          value={shot.ballLie}
          onChange={onBallLieChange}
        />
        <PreferenceControl<Elevation>
        //  iconName="elevation-rise"
          label="Elevation"
          accessibilityLabel="Elevation"
          optionRows={[ELEVATION_UP_PREFERENCE_OPTIONS, ELEVATION_DOWN_PREFERENCE_OPTIONS]}
          value={shot.elevation}
          onChange={onElevationChange}
        />
        <PreferenceControl<PreferredMiss>
          label="Preferred miss"
          accessibilityLabel="Preferred miss"
          options={PREFERRED_MISS_PREFERENCE_OPTIONS}
          value={shot.preferredMiss}
          onChange={onPreferredMissChange}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  detailPreferencePreview: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },
});
