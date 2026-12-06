import React from "react";
import { Animated, Platform, StyleSheet, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { SafeBlurFill } from "@/components/SafeBlur";
import { C, SPACING } from "../../constants/theme";
import { stairStyles } from "./authTheme";

const SOCIAL_PROVIDERS = [
  { provider: "google", icon: "logo-google" },
  { provider: "apple", icon: "logo-apple" },
  { provider: "facebook", icon: "logo-facebook" },
] as const;

type Props = {
  opacity: Animated.Value;
  scale: Animated.Value;
};

/** Disabled Google / Apple / Facebook placeholders until social sign-in ships. */
export default function SocialButtons({ opacity, scale }: Props) {
  return (
    <Animated.View
      style={[
        stairStyles.stairBlock,
        styles.socialStairBlock,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <View style={styles.socialRow}>
        {SOCIAL_PROVIDERS.map(({ provider, icon }) => (
          <Pressable
            key={provider}
            containerStyle={styles.socialButton}
            style={styles.socialButtonInner}
            disabled
            accessibilityRole="button"
            accessibilityLabel={`Continue with ${provider}`}
            accessibilityHint="Social sign-in will be available in a later release"
            accessibilityState={{ disabled: true }}
          >
            <SafeBlurFill intensity={6} tint="dark" />
            <Ionicons
              name={icon}
              size={28}
              color={C.h.mint}
              style={styles.socialIcon}
            />
          </Pressable>
        ))}
      </View>
    </Animated.View>
  );
}

// ─── Styles ───

const styles = StyleSheet.create({
  socialStairBlock: {
    alignItems: "center",
  },

  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    gap: SPACING.xxl + 18,
    marginTop: SPACING.md,
  },

  socialButton: {
    width: 56,
    height: 56,
    overflow: "hidden",
    borderRadius: 28,
    backgroundColor: "rgba(14, 20, 20, 0.44)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(37, 255, 208, 0.42)",
    boxShadow: "inset 0 0 6px rgba(74, 246, 177, 0.6)",
  },

  socialButtonInner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  socialIcon: {
    textAlign: "center",
    ...(Platform.OS === "android" ? { includeFontPadding: false } : null),
  },
});
