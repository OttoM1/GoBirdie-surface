import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { SPACING } from "../../constants/theme";
import { stairStyles } from "./authTheme";

type Props = {
  opacity: Animated.Value;
  scale: Animated.Value;
};

/** "or" separator between the email CTA and the social buttons. */
export default function AuthDivider({ opacity, scale }: Props) {
  return (
    <Animated.View
      style={[
        stairStyles.stairBlock,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}></Text>
        <View style={styles.dividerLine} />
      </View>
    </Animated.View>
  );
}

// ─── Styles ───

const styles = StyleSheet.create({
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.xl,
    marginTop: SPACING.xxl * 2,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0)",
  },
  dividerText: {
    fontSize: 14,
    color: "rgb(0, 255, 200)",
    marginHorizontal: SPACING.lg,
    opacity: 0.8,
  },
});
