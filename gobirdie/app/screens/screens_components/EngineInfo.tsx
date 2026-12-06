import React, { useEffect } from 'react';
import {
  Animated,
  useAnimatedValue,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HapticPressable as Pressable } from '../../../components/haptic-tab';
import { BORDER_RADIUS, C, SPACING, f } from '../../constants/theme';
import { SafeBlurFill } from '@/components/SafeBlur';
const HIGHLIGHTS = [
  'Your location — live wind, temperature, and humidity for where you\'re playing.',
  'Direction to the pin — compass heading turns weather wind into headwind, tailwind, or cross along your shot line.',
  'Trackman club data — your bag distances so each call starts from how you actually hit it.',
  'Distance to target — the yardage you\'re trying to cover.',
  'Lie and elevation — fairway, rough, sand, and uphill/downhill shift the playable number.',
] as const;

export default function EngineInfo() {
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
      <Pressable
        style={styles.backdrop}
        onPress={dismiss}
                waterPress={false}

        accessibilityRole="button"
        accessibilityLabel="Close engine info"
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
                  <SafeBlurFill intensity={28} tint='dark' />

        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >

          <Text style={styles.kicker}>ENGINE</Text>
          <View style={styles.titleRow}>
            <Text style={styles.titleGo}>What</Text>
            <Text style={styles.titleBirdie}> It Needs</Text>
          </View>

          <Text style={styles.lead}>
            GoBirdie turns real-time conditions into a playable number. Without these
            inputs, wind stays a guess instead of a headwind or tailwind on your line.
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
            Point at the pin, keep location on, and sync your bag.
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
    backgroundColor: 'rgba(1, 1, 2, 0.58)',
  },
  sheet: {
    verticalAlign: 'middle',

    overflow: 'hidden',
    maxHeight: '63%',
    marginHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: StyleSheet.hairlineWidth,
        borderColor: 'rgba(214, 239, 231, 0.29)',
padding: 8,
    boxShadow: 'inset 0 0 10px rgba(176, 194, 200, 0.42)',
    backgroundColor: 'rgba(4, 5, 5, 0.48)',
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
  body: {
    fontSize: 13,
    lineHeight: 21,
    fontFamily: f.l,
    color: C.h.graphite,
    marginBottom: SPACING.md,
  },
  bodyEmphasis: {
    fontSize: 13,
    lineHeight: 21,
    fontFamily: f.ml,
    color: 'rgba(220, 228, 232, 0.92)',
    marginBottom: SPACING.lg,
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
