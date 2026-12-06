import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { C, SPACING, f } from "../../constants/theme";

type Props = {
  opacity: Animated.Value;
  scale: Animated.Value;
  isLogin: boolean;
  onToggle: () => void;
};

/** "Already have an account? Sign In" footer switch. */
export default function AuthModeToggle({ opacity, scale, isLogin, onToggle }: Props) {
  return (
    <Animated.View style={[styles.authFooter, { opacity, transform: [{ scale }] }]}>
      <View style={styles.toggleContainer}>
        <Text style={styles.toggleText}>
          {isLogin ? "Don't have an account ? " : "Already have an account ? "}
        </Text>
          <Pressable
            waterPress={false}
            accessibilityRole="button"
            onPress={onToggle}
          >
            <Text style={styles.toggleLink}>
              {isLogin ? "Sign Up" : "Sign In"}
            </Text>
          </Pressable>
      </View>
    </Animated.View>
  );
}

// ─── Styles ───

const styles = StyleSheet.create({
  authFooter: { width: "100%" },
  toggleContainer: {
    marginTop: SPACING.xxl,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: SPACING.sm,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '200',
    fontFamily: f.m,
    color: C.h.titleWhite,
    opacity: 0.7,
    marginTop: SPACING.xxl,
  },
  toggleLink: {
    fontSize: 14,
    color: "rgb(0, 255, 200)",
    fontFamily: f.m,
    marginTop: SPACING.xxl,
  },
});
