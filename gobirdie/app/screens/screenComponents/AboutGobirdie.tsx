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
  'Your own club profile from Trackman shot data — every club in the bag is modeled on how you actually hit it, not a tour template.',
  'Wind, air, and lie hit each club differently: a driver and a wedge do not move the same amount in the same weather — the engine respects that.',
  'True three-dimensional ball flight in software: lift, drag, spin, and how speed fades through the air — not one shortcut for the whole answer.',
  'Weather modeled in depth — humidity, temperature, wind that changes with height, and how a cold or wet ball behaves — not a single wind number for the whole sky.',
  'Carry, curve, peak height, and roll after landing — each adjusted for what’s on the ground and in the air, kept within believable limits on the course.',
] as const;

export default function AboutGobirdie() {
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
        accessibilityLabel="Close about GoBirdie"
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

          <Text style={styles.kicker}>ABOUT</Text>
          <View style={styles.titleRow}>
            <Text style={styles.titleGo}>Go</Text>
            <Text style={styles.titleBirdie}>Birdie</Text>
          </View>

         

          <Text style={styles.lead}>
            GoBirdie is your on-course physics engine: play the number the situation actually
            needs when wind, air, lie, slope, and elevation move the target — tuned to
            your clubs, not someone else’s bag.
          </Text>

          <Text style={styles.body}>
            This is not a yardage formula on a spreadsheet. A compact flight model
            runs in the background — the same class of thinking as serious aerospace
            work — to see how today’s conditions differ from a fair baseline, then
            applies that gap to distances you already trust.
          </Text>

          <Text style={styles.bodyEmphasis}>
            The foundation is your own club profile built from Trackman-style launch
            and distance data. Every value in the bag reacts on its own when the
            environment changes — long clubs and short clubs do not get the same
            correction in the same wind or air. Sync your shot data so each club call
            starts from how you hit it, not a one-size-fits-all chart.
          </Text>

          <Text style={styles.body}>
            No flat “add 10 yards” cheat sheets. Results stay capped so they remain
            playable on the course.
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
Engineered by Aerodynamics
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
    backgroundColor: 'rgba(0, 0, 0, 0.62)',
  },
  sheet: {
verticalAlign: 'middle',
    overflow: 'hidden',
    maxHeight: '63%',
    marginHorizontal: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: StyleSheet.hairlineWidth,
        borderColor: 'rgba(205, 230, 227, 0.3)',
padding: 8,

    boxShadow: 'inset 0 0 10px rgba(175, 184, 188, 0.47)',
    backgroundColor: 'rgba(2, 5, 8, 0.16)',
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
    color: 'rgba(0, 255, 166, 0.84)',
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
