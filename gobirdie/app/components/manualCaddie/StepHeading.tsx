import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { C, SPACING, f } from '@/app/constants/theme';

export function StepHeading({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={styles.stepHeading}>
      <Text style={styles.stepTitle}>{title}</Text>
      {hint ? <Text style={styles.stepHint}>{hint}</Text> : null}
    </View>
  );
}

export const stepStyles = StyleSheet.create({
  step: {
    gap: SPACING.sd,
  },
  pressed: {
    opacity: 0.7,
  },
});

const styles = StyleSheet.create({
  stepHeading: {
    marginTop: -12,
    marginBottom: SPACING.xs,
  },
  stepTitle: {
    marginTop: SPACING.md,
    color: C.h.titleWhite,
    fontStyle: 'italic',
    fontSize: 30,
    lineHeight: 32,
    fontFamily: f.x,
    fontWeight: 300,
    letterSpacing: 1.5,
  },
  stepHint: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.4)',
    fontSize: 13,
    lineHeight: 19,
    fontFamily: f.ml,
  },
});
