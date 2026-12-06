import React, { useEffect, useMemo } from "react";
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FloatingParticles } from "@/components/backgrounds/FloatingParticles";
import { SPACING } from "../constants/theme";
import GlobalHeader from "@/components/GlobalHeader";
import MenuBg from "@/components/backgrounds/MenuBg";
import { router, useNavigationContainerRef } from "expo-router";
import { closeToTabs } from "../lib/openMenuDestination";

import GuideSectionList from "../components/guide/GuideSectionList";
import {
  CARD_ANIM_DURATION,
  CARD_SLIDE_OFFSET,
  CARD_STAGGER_MS,
  GUIDE_SECTIONS,
} from "../components/guide/guideContent";

function createCardAnims(count: number) {
  return Array.from({ length: count }, () => ({
    translateX: new Animated.Value(CARD_SLIDE_OFFSET),
    opacity: new Animated.Value(0),
  }));
}

function animateCardsIn(cardAnims: ReturnType<typeof createCardAnims>) {
  cardAnims.forEach(({ translateX, opacity }) => {
    translateX.setValue(CARD_SLIDE_OFFSET);
    opacity.setValue(0);
  });

  return Animated.stagger(
    CARD_STAGGER_MS,
    cardAnims.map(({ translateX, opacity }) =>
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: CARD_ANIM_DURATION,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: CARD_ANIM_DURATION * 0.85,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ),
  );
}

export default function Guide() {
  const navigationRef = useNavigationContainerRef();
  const cardAnims = useMemo(() => createCardAnims(GUIDE_SECTIONS.length), []);

  useEffect(() => {
    const animation = animateCardsIn(cardAnims);
    animation.start();

    return () => {
      animation.stop();
      cardAnims.forEach(({ translateX, opacity }) => {
        translateX.stopAnimation();
        opacity.stopAnimation();
      });
    };
  }, [cardAnims]);

  return (
    <View style={styles.root}>
      <MenuBg embedded>
        <FloatingParticles particleCount={6} />
        <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
          <ScrollView
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
          >
            <GlobalHeader label="App Guide" />

            <GuideSectionList
              sections={GUIDE_SECTIONS}
              cardAnims={cardAnims}
              onDone={() => closeToTabs(navigationRef.getRootState(), router)}
            />
          </ScrollView>
        </SafeAreaView>
      </MenuBg>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#000",
  },
  safe: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxl + 68,
  },
});
