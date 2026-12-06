import React, { useEffect } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  useAnimatedValue,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HapticPressable as Pressable } from '../../../components/haptic-tab';
import { BORDER_RADIUS, C, SPACING, f } from '../../constants/theme';
import { SafeBlurFill } from '@/components/SafeBlur';

const HIGHLIGHTS = [
  'Enter carry distance only — no launch monitor required.',
  'GoBirdie generates ball speed, launch angle, and spin from your carry numbers.',
  'Fastest way to build a full bag profile when you know how far each club goes.',
] as const;

export default function AboutCarryOnly() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const fade = useAnimatedValue(0);
  const slide = useAnimatedValue(16);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, slide]);

  const dismiss = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/home');
  };

  return (
    <View style={styles.root}>
              <SafeBlurFill intensity={18} tint="dark" />

      <Pressable
        style={styles.backdrop}
                waterPress={false}

        onPress={dismiss}
        accessibilityRole="button"
        accessibilityLabel="Close about carry only mode"
      />

      <Animated.View
        style={[
          styles.sheet,
          {
            marginBottom: Math.max(insets.bottom, SPACING.md),
            opacity: fade,
            transform: [{ translateY: slide }],
          },
        ]}
      >

        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          <Text style={styles.kicker}>INPUT MODE</Text>
          <View style={styles.titleRow}>
            <Text style={styles.titleGo}>Carry </Text>
            <Text style={styles.titleBirdie}>Only</Text>
          </View>

          <Text style={styles.lead}>
            Tell GoBirdie how far each club carries. The anchor engine builds a complete
            Trackman-style profile from those distances alone.
          </Text>

          <View style={styles.list}>
            {HIGHLIGHTS.map((line) => (
              <View key={line} style={styles.bulletRow}>
                <Text style={styles.bulletMark}>·</Text>
                <Text style={styles.bulletText}>{line}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.footer}>
            Switch to Trackman range mode when you want to enter launch data directly.
          </Text>

          <Pressable
            onPress={dismiss}
            waterPress={true}
            accessibilityRole="button"
            accessibilityLabel="Got it"
            style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          >
            <Text style={styles.ctaText}>Got it</Text>
          </Pressable>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'transparent',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 1)',
  },
  sheet: {
    overflow: 'hidden',
    maxHeight: '56%',
    bottom: '8%',
    marginHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(194, 241, 219, 0.4)',
  },
  scroll: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  kicker: {
    fontSize: 10,
    fontFamily: f.x,
    letterSpacing: 1.4,
    color: C.h.bluemint,
    marginBottom: SPACING.sm,
  },
  titleRow: {
    marginTop: SPACING.md,
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: SPACING.md,
  },
  titleGo: {
    fontSize: 30,
    fontFamily: f.x,
    color: C.h.titleWhite,
    letterSpacing: -0.5,
  },
  titleBirdie: {
    fontSize: 30,
    fontFamily: f.x,
    color: C.h.mint,
    letterSpacing: -0.5,
  },
  lead: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: f.ml,
    color: 'rgba(238, 242, 245, 0.95)',
    marginBottom: SPACING.md,
  },
  list: {
    gap: SPACING.sd,
    marginBottom: SPACING.lg,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  bulletMark: {
    fontSize: 16,
    fontFamily: f.l,
    lineHeight: 21,
    color: C.h.mint,
    marginTop: -1,
  },
  bulletText: {
    flex: 1,
    fontSize: 12,
    fontFamily: f.l,
    lineHeight: 21,
    color: 'rgba(220, 224, 228, 0.9)',
  },
  footer: {
    fontSize: 13,
    marginVertical: SPACING.md,
    textAlign: 'center',
    lineHeight: 19,
    color: 'rgba(255, 255, 255, 0.42)',
    marginBottom: SPACING.lg,
  },
  cta: {
    alignSelf: 'flex-end',
    paddingVertical: SPACING.sd,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    borderColor: 'rgba(78, 217, 152, 0.45)',
    backgroundColor: 'rgba(78, 217, 152, 0.12)',
  },
  ctaPressed: {
    opacity: 0.85,
  },
  ctaText: {
    alignSelf: 'flex-end',
    fontSize: 15,
    marginBottom: SPACING.md,
    fontFamily: f.x,
    color: C.h.mint,
    letterSpacing: 0.3,
  },
});
