import React from "react";
import { Animated, StyleSheet } from "react-native";
import { LinearGradient, type LinearGradientProps } from "expo-linear-gradient";

type Props = {
  opacity: Animated.Value;
  gradientColors: LinearGradientProps["colors"];
  children: React.ReactNode;
};

/** Fading content/tint shell shared by every onboarding phase. */
export default function OnboardingBackdrop({
  opacity,
  gradientColors,
  children,
}: Props) {
  return (
    <Animated.View style={[styles.fill, { opacity }]}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={styles.fill}
      >
        {children}
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
