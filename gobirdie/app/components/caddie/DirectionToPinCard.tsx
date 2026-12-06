import React from 'react';
import { Animated, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HapticPressable } from '@/components/haptic-tab';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BORDER_RADIUS, C, SPACING, f } from '@/app/constants/theme';
import { getCardinal } from '@/app/lib/compassHeading';
import { COMPASS_SIZE, DirectionCompass } from './DirectionCompass';
import { CADDIE_COLORS, CADDIE_NEON } from './caddieToastTheme';

export function DirectionToPinCard({
  heading,
  compassActive,
  onStartRound,
  animatedStyle,
}: {
  heading: number | null;
  compassActive: boolean;
  onStartRound: () => void;
  animatedStyle?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;
}) {
  const headingText = heading !== null ? `${Math.round(heading)}°` : '—';
  const headingMeta = heading !== null ? getCardinal(heading) : 'Waiting for compass...';

  return (
    <Animated.View style={[styles.directionModule, animatedStyle]}>
      <SafeBlurFill intensity={6} tint="dark" />

      <View style={styles.moduleGlow} pointerEvents="none" />

      <View style={styles.directionHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.eyebrow}>DIRECTION TO PIN</Text>
          <View style={styles.infoBadge}>
            <Text style={styles.infoText}>i</Text>
          </View>
        </View>

        <View style={styles.livePill}>
          {compassActive ? <View style={styles.liveDot} /> : null}
          <Text style={styles.liveText}>{compassActive ? 'LIVE' : 'IDLE'}</Text>
        </View>
      </View>

      <View style={styles.directionContent}>
        <View style={styles.headingBlock}>
          <Text style={styles.headingValue}>{headingText}</Text>
          <Text style={styles.headingMeta}>{headingMeta}</Text>
        </View>

        <DirectionCompass bearing={heading} />
      </View>

      <View style={styles.submitButtonFrame}>
        <HapticPressable
          waterPress={false}
          haptic={false}
          onPress={onStartRound}
          style={styles.submitButtonPressable}
        >
          <LinearGradient
            colors={['rgba(37, 255, 164, 0.08)', 'rgba(0, 255, 204, 0.06)', 'rgba(0, 255, 225, 0.08)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.submitGradient}
          >
            <SafeBlurFill intensity={6} tint="dark" />
            <Text style={styles.submitText}>Start Round</Text>
          </LinearGradient>
        </HapticPressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  directionModule: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.xxl,
    borderRadius: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderWidth: 1,
    borderColor: CADDIE_COLORS.border,
    paddingTop: SPACING.sd,
    paddingBottom: SPACING.md,
    overflow: 'hidden',
    boxShadow: CADDIE_COLORS.panelInset,
  },
  moduleGlow: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(0, 255, 166, 0.03)',
    boxShadow: 'inset 0 0 16px rgba(0, 255, 166, 0.22)',
    bottom: -36,
    left: -28,
  },
  directionHeader: {
    width: '100%',
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  eyebrow: {
    color: C.h.mint,
    letterSpacing: 2,
    fontSize: 10,
    fontFamily: f.m,
  },
  infoBadge: {
    width: 16,
    height: 16,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoText: {
    color: C.h.graphite,
    fontSize: 9,
    fontFamily: f.x,
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.pill,
    backgroundColor: `${CADDIE_NEON}10`,
    borderWidth: 1,
    borderColor: CADDIE_COLORS.border,
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: CADDIE_NEON,
    boxShadow: '0 0 10px rgba(18, 243, 160, 0.7)',
  },
  liveText: {
    color: C.h.mint,
    fontSize: 9,
    fontFamily: f.x,
    letterSpacing: 1,
  },
  directionContent: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    minHeight: COMPASS_SIZE,
  },
  headingBlock: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: SPACING.sm,
  },
  headingValue: {
    color: CADDIE_COLORS.text,
    fontSize: 40,
    lineHeight: 50,
    fontFamily: f.x,
    letterSpacing: -2,
  },
  headingMeta: {
    marginTop: 6,
    color: C.h.graphite,
    fontSize: 14,
    fontFamily: f.x,
    fontWeight: '200'
  },
  submitButtonFrame: {
    marginTop: SPACING.lg + 8,
    width: '94%',
    alignSelf: 'center',
    borderRadius: BORDER_RADIUS.pill,
    overflow: 'hidden',
    boxShadow: 'inset 0 0 14px rgba(0, 255, 183, 0.6)',
    borderColor: C.h.mint,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  submitButtonPressable: {
    width: '100%',
    position: 'relative',
    zIndex: 1,
  },
  submitGradient: {
    paddingVertical: SPACING.sm + 4,
    alignItems: 'center',
  },
  submitText: {
    fontSize: 14,
    fontFamily: f.ml,
    color: 'white',
    letterSpacing: 0.5,
  },
});
