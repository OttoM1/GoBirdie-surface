import React, { useEffect, useMemo } from 'react';
import {
  Alert,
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
import { useUser } from '../../context/UserContext';
import {
  countClubsInBag,
  isClubInBag,
  MAX_BAG_CLUBS,
  TRACKMAN_CLUB_IDS,
  type TrackmanClubId,
} from '../../lib/trackmanProfile';

export default function ActiveClubs() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { editingClubsInBag, setClubInBag } = useUser();
  const fade = useAnimatedValue(0);
  const slide = useAnimatedValue(16);

  const bagClubCount = useMemo(() => countClubsInBag(editingClubsInBag), [editingClubsInBag]);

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

  const handleBagToggle = (clubId: TrackmanClubId, inBag: boolean) => {
    if (inBag) {
      if (bagClubCount >= MAX_BAG_CLUBS && !isClubInBag(clubId, editingClubsInBag)) {
        Alert.alert(
          'Bag limit',
          `You can carry up to ${MAX_BAG_CLUBS} clubs. Remove one before adding another.`,
        );
        return;
      }
      setClubInBag(clubId, true);
      return;
    }
    setClubInBag(clubId, false);
  };

  return (
    <View style={styles.root}>
      <Pressable
              haptic={false}

        style={styles.backdrop}
        onPress={dismiss}
        accessibilityRole="button"
                waterPress={false}

        accessibilityLabel="Close bag editor"
          />
          <SafeBlurFill intensity={20} tint='dark' />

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
        <SafeBlurFill intensity={28} tint="dark" />

        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
                  <Text style={styles.kicker}>YOUR BAG</Text>
                  <Text style={styles.kicker2}>{bagClubCount} of {MAX_BAG_CLUBS}</Text>
          <View style={styles.titleRow}>
            <Text style={styles.titleGo}>My </Text>
            <Text style={styles.titleBirdie}>Bag</Text>
          </View>

          <Text style={styles.lead}>
            Tap a club to add
            or remove it from your bag.
          </Text>

          <View style={styles.bagChipGrid}>
            {TRACKMAN_CLUB_IDS.map((id) => {
              const selected = isClubInBag(id, editingClubsInBag);
              return (
                <Pressable
                  key={id}
                  waterPress={false}
                        haptic={false}

                  onPress={() => handleBagToggle(id, !selected)}
                  style={[styles.bagChip, selected && styles.bagChipSelected]}
                  accessibilityRole="button"
                  accessibilityLabel={`${id} ${selected ? 'in bag' : 'not in bag'}`}
                  accessibilityState={{ selected }}
                >
                  <Text
                    style={[styles.bagChipText, selected && styles.bagChipTextSelected]}
                  >
                    {id}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.footer}>
            Only clubs in your bag appear on the Trackman screen.
          </Text>

          <Pressable
            onPress={dismiss}
            waterPress={false}
                  haptic={false}

            accessibilityRole="button"
            accessibilityLabel="Done"
            style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
          >
            <Text style={styles.ctaText}>Done</Text>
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
    backgroundColor: 'rgba(0, 0, 0, 0.63)',
  },
  sheet: {
    overflow: 'hidden',
    maxHeight: '88%',
      marginHorizontal: SPACING.sm,
    bottom: 56,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    boxShadow: 'inset 0 0 10px rgba(167, 170, 171, 0.32)',
    backgroundColor: 'rgba(12, 14, 16, 0.16)',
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
  
    kicker2: {
        position: 'absolute',
        top: 16,
        right: 16,
        alignSelf: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.14)',
        paddingHorizontal: 22,
        paddingVertical: 8,
        borderRadius: BORDER_RADIUS.pill,
    fontSize: 11,
    fontFamily: f.m,
        letterSpacing: 1.4,
        borderWidth: StyleSheet.hairlineWidth * 2,
        borderColor: 'rgba(37, 255, 211, 0.48)',
    boxShadow: 'inset 0 0 6px rgba(31, 238, 166, 0.75)',
    color: C.h.mint,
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
    fontSize: 15,
    lineHeight: 22,
    fontFamily: f.l,
    color: 'rgba(238, 242, 245, 0.95)',
    marginBottom: SPACING.xxl,
  },
  bagChipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.lg,
      marginBottom: SPACING.xl,
  },
  bagChip: {
    paddingHorizontal: SPACING.lg + 4,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.pill,
        borderWidth: StyleSheet.hairlineWidth * 2,
      borderColor: 'rgba(255, 255, 255, 0.22)',
     boxShadow: 'inset 0 0 6px rgba(137, 138, 138, 0.75)', 
    backgroundColor: 'rgba(8, 9, 10, 0.55)',
  },
  bagChipSelected: {

        borderColor: 'rgba(37, 255, 211, 0.48)',
    boxShadow: 'inset 0 0 6px rgba(31, 238, 166, 0.75)',    backgroundColor: 'rgba(0, 0, 0, 0.17)',
  },
  bagChipText: {
    fontSize: 16,
    fontFamily: f.m,
    color: 'rgba(255,255,255,0.72)',
  },
  bagChipTextSelected: {
    color: C.h.mint,
  },
  footer: {
    fontSize: 13,
    fontFamily: f.x,
    fontWeight: '200',
    marginVertical: SPACING.md,
    textAlign: 'center',
    lineHeight: 19,
    color: 'rgb(223, 223, 223)',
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
    fontFamily: f.m,
    color: C.h.mint,
    letterSpacing: 0.3,
  },
});
