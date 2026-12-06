import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CaddieInput from '@/components/CaddieInput';
//import LaserBorder from '@/app/screens/screens_components/LaserBorder';
import { BORDER_RADIUS, SPACING, f } from '@/app/constants/theme';
import { StepHeading, stepStyles } from './StepHeading';

export function DistanceStep({
  distance,
  onDistanceChange,
  onSubmit,
  valid,
  distanceSuffix,
}: {
  distance: string;
  onDistanceChange: (value: string) => void;
  onSubmit: () => void;
  valid: boolean;
  distanceSuffix: 'yd' | 'm';
}) {
  return (
    <>
      <View style={stepStyles.step}>
        <StepHeading title="How far is the pin?" />
{/** CaddieInput */}
        <CaddieInput
          value={distance}
          onChangeText={onDistanceChange}
          placeholder="0"
          keyboardType="decimal-pad"
          onSubmitEditing={valid ? onSubmit : undefined}
          maxLength={3}
          autoFocus
          accessibilityLabel={`Distance to the pin in ${distanceSuffix === 'yd' ? 'yards' : 'metres'}`}
          containerStyle={styles.distanceShell}
          style={styles.distanceInput}
          suffix={<Text style={styles.distanceUnit}>{distanceSuffix.toUpperCase()}</Text>}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  distanceShell: {
    marginBottom: 0,
    marginTop: SPACING.xxl * 1.6,
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  distanceInput: {
    flex: 1,
    textAlign: 'center',
    fontSize: 50,
    fontFamily: f.x,
    fontWeight: '200',
    letterSpacing: 1.8,

  },
  distanceUnit: {
    position: 'absolute',
    right: SPACING.lg,
    color: 'rgb(255, 255, 255)',
    fontSize: 14,
    fontFamily: f.x,
    letterSpacing: 2,
  },
});
