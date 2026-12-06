import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BORDER_RADIUS, C, SPACING, f } from '@/app/constants/theme';
import type { ShotResult } from '@/app/screens/Caddie/caddie_types/caddie';
import { StepHeading, stepStyles } from './StepHeading';

export function ResultStep({ result, displayDistance, distanceSuffix }: {
  result: ShotResult;
  distanceSuffix: 'yd' | 'm';
  displayDistance: (meters: number) => number;
}) {
  return (
    <View style={stepStyles.step}>
              <StepHeading title="Let it rip!" />

      <View style={styles.resultHero}>
        <SafeBlurFill intensity={0} tint="dark" />
        <View style={styles.resultRow}>
          <Text style={styles.resultKicker}>PLAYS LIKE</Text>
          <View style={styles.resultValueWrap}>
            <Text style={styles.playsLikeValue}>{displayDistance(result.adjustedDistanceM)}</Text>
            <Text style={styles.playsLikeUnit}>{distanceSuffix}</Text>
          </View>
        </View>

        <View style={styles.heroDivider} />

        <View style={styles.resultRow}>
          <Text style={styles.resultKicker}>CLUB</Text>
          <Text style={styles.clubName}>{result.club}</Text>
        </View>

        <View style={styles.heroDivider} />

        <View style={styles.resultRow}>
          <Text style={styles.resultKicker}>RAW DISTANCE</Text>
          <View style={styles.resultValueWrap}>
            <Text style={styles.playsLikeMeta}>{displayDistance(result.rawDistanceM)}</Text>
            <Text style={styles.playsLikeUnit}>{distanceSuffix}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  resultHero: {
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xs,
    borderRadius: 10,
    marginTop: SPACING.xxl * 1.6,
    borderWidth: StyleSheet.hairlineWidth,
    /*
    borderColor: 'rgba(206, 209, 208, 0.61)',
    overflow: 'hidden',
     boxShadow: ' inset 0 0 8px rgba(223, 238, 235, 0.61)',
     */

  },
  resultKicker: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 14,
    lineHeight: 15,
    fontFamily: f.x,
    letterSpacing: 1.8,
    flexShrink: 1,
  },
  resultRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  resultValueWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'flex-end',
    gap: 5,
    flexShrink: 0,
  },
  playsLikeValue: {
    color: C.h.mint,
    fontSize: 52,
    lineHeight: 64,
    fontFamily: f.x,
    fontWeight: '300',
    letterSpacing: -2,
    textAlign: 'right',
    textShadowColor: 'rgba(83,255,183,0.22)',
    textShadowRadius: 12,
  },
  playsLikeUnit: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 15,
    lineHeight: 24,
    fontFamily: f.x,
    letterSpacing: 0.5,
  },
  playsLikeMeta: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 26,
    lineHeight: 32,
    fontFamily: f.l,
    letterSpacing: -0.4,
    textAlign: 'right',
  },
  heroDivider: {
    alignSelf: 'stretch',
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginVertical: SPACING.xs,
  },
  clubName: {
    color: C.h.mint,
    fontSize: 30,
    lineHeight: 36,
    fontFamily: f.l,
    letterSpacing: 0.2,
    textAlign: 'right',
    flexShrink: 1,
  },
});
