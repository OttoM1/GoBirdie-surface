import React from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { CtaBtn } from "../../screens/screens_components/CtaBtn";
import { SPACING, f } from "../../constants/theme";
import { MINT, MINT_BORDER_SOFT } from "./clubProfileTheme";

type Props = {
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  onOpenAboutCarryOnly: () => void;
  onOpenClubProfileControls: () => void;
};

/** Carry-only actions. Partial-data editing stays implemented and hidden for R01. */
export default function ModeSelector({
  fadeAnim,
  slideAnim,
  onOpenAboutCarryOnly,
  onOpenClubProfileControls,
}: Props) {
  return (
    <Animated.View
      style={[
        styles.modeCard,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Pressable
        waterPress={false}
        haptic={false}
        style={styles.helpBtn}
        onPress={onOpenAboutCarryOnly}
        accessibilityRole="button"
        accessibilityLabel="Open carry-only help"
      >
        <Text style={styles.helpText}>Help</Text>
      </Pressable>

      <CtaBtn
        onPress={onOpenClubProfileControls}
        waterPress={false}
        accessibilityLabel="Manage clubs"
        label="Manage clubs"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  modeCard: {
    overflow: "hidden",
    paddingVertical: 14,
    marginVertical: SPACING.xs,
  },
  helpBtn: {
    alignSelf: "flex-end",
    minHeight: 32,
    marginBottom: SPACING.sm,
    paddingVertical: 2,
    paddingHorizontal: 11,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: MINT_BORDER_SOFT,
    alignItems: "center",
    justifyContent: "center",
  },
  helpText: {
    color: MINT,
    textAlign: "center",
    fontFamily: f.ml,
    fontSize: 14,
  },
});
