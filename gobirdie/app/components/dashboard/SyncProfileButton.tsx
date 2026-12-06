import React, { useEffect, useMemo, useState } from "react";
import { Animated, Easing, StyleSheet, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeBlurFill } from "@/components/SafeBlur";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { C, SPACING, BORDER_RADIUS, f } from "../../constants/theme";

type Props = {
  onPress: () => void;
  label?: string;
};

export default function SyncProfileButton({
  onPress,
  label = "Sync Profile",
}: Props) {
  const [pulse] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const pulseStyle = useMemo(
    () => ({
      transform: [
        { translateY: pulse.interpolate({ inputRange: [0, 1], outputRange: [0, -1] }) },
        { scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.026] }) },
      ],
    }),
    [pulse],
  );

  return (
    <Animated.View style={[styles.submitButtonFrame, pulseStyle]}>
      <Pressable
        onPress={onPress}
        haptic={false}
        waterPress={false}
        accessibilityRole="button"
        accessibilityLabel={label.replace(/\s*→\s*$/, "")}
        style={styles.submitButtonPressable}
      >
        <LinearGradient
          colors={[
            "rgba(37, 255, 164, 0.08)",
            "rgba(0, 255, 204, 0.06)",
            "rgba(0, 255, 225, 0.08)",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.submitGradient}
        >
          <SafeBlurFill intensity={6} tint="dark" />
          <Text style={styles.submitText}>{label}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  submitButtonFrame: {
    marginTop: SPACING.lg + 8,
    width: "100%",
    borderRadius: BORDER_RADIUS.pill,
    overflow: "hidden",
    boxShadow: "inset 0 0 14px rgba(0, 255, 183, 0.6)",
    borderColor: C.h.mint,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },

  submitButtonPressable: {
    width: "100%",
    position: "relative",
    zIndex: 1,
  },

  submitGradient: {
    paddingVertical: SPACING.sm + 4,
    alignItems: "center",
  },

  submitText: {
    fontSize: 14,
    fontFamily: f.ml,
    color: "white",
    letterSpacing: 0.5,
  },
});
