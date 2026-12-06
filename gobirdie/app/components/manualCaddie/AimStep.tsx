import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DirectionCompass } from '@/app/components/caddie/DirectionCompass';
import { C, SPACING, f } from '@/app/constants/theme';
import { directionLabel } from '@/app/lib/compassHeading';
import type { CompassQuality } from '@/app/lib/locationService';
import { StepHeading, stepStyles } from './StepHeading';

function QualityNote({
  quality,
  trueNorth,
  error,
  ready,
  devSimulatorAim,
}: {
  quality: CompassQuality;
  trueNorth: boolean;
  error: boolean;
  ready: boolean;
  devSimulatorAim?: boolean;
}) {
  let text: string | null = null;
  let tone: 'warn' | 'muted' = 'muted';

  if (error) {
    text = 'Compass unavailable. Allow location access to aim.';
    tone = 'warn';
  } else if (!ready) {
    text = 'Waking the compass…';
  } else if (devSimulatorAim) {
    text = null;
  } else if (quality === 'low') {
    text = 'Low accuracy. Move the phone in a figure 8 to calibrate.';
    tone = 'warn';
  } else if (!trueNorth) {
    text = 'Using magnetic north until GPS settles.';
  }

  if (!text) return null;
  return (
    <Text style={[styles.qualityNote, tone === 'warn' && styles.qualityNoteWarn]}>{text}</Text>
  );
}

export function AimStep({
  heading,
  locked,
  quality,
  trueNorth,
  error,
  devSimulatorAim,
  onRelease,
}: {
  heading: number | null;
  locked: boolean;
  quality: CompassQuality;
  trueNorth: boolean;
  error: boolean;
  devSimulatorAim?: boolean;
  onRelease: () => void;
}) {
  const ready = heading !== null;

  return (
    <View style={stepStyles.step}>
      <StepHeading title="Point at the pin" />

      <View style={styles.compassWrap}>
        <DirectionCompass bearing={heading} />
      </View>

      <View style={styles.headingReadout}>
        <Text style={styles.headingValue}>{ready ? `${Math.round(heading)}°` : '––'}</Text>
        <Text style={styles.headingCardinal}>{ready ? directionLabel(heading) : 'Searching'}</Text>
        {locked ? (
          <Pressable
            onPress={onRelease}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Re-aim the compass"
            style={({ pressed }) => pressed && stepStyles.pressed}
          >
            <Text style={styles.reaimText}>Re-aim ?</Text>
          </Pressable>
        ) : null}
      </View>

      <QualityNote
        quality={quality}
        trueNorth={trueNorth}
        error={error}
        ready={ready}
        devSimulatorAim={devSimulatorAim}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  compassWrap: {
    width: '100%',
    marginVertical: SPACING.xxl * 1.8,
    alignItems: 'center',
    transform: [{ scale: 1.4 }],
  },
  headingReadout: {
    alignItems: 'center',
    marginTop: SPACING.sm,
    gap: SPACING.sm,
  },
  headingValue: {
    color: 'rgb(83, 255, 183)',
    fontSize: 52,
    lineHeight: 58,
    fontFamily: f.x,
    fontWeight: '200',
    letterSpacing: 1,
    marginLeft: 16,
  },
  headingCardinal: {
    marginTop: 2,
    color: C.h.graphite,
    opacity: .7,
    fontSize: 12,
    fontFamily: f.m,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  reaimText: {
    color: 'rgba(248, 251, 250, 0.91)',
    fontSize: 20,
    fontFamily: f.x,
    fontWeight: '200',
    textDecorationLine: 'underline',
  },
  qualityNote: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.35)',
    fontSize: 12,
    lineHeight: 17,
    fontFamily: f.ml,
  },
  qualityNoteWarn: {
    color: 'rgba(255,177,102,0.85)',
  },
});
