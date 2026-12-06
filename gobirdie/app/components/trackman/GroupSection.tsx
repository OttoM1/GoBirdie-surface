import React from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { SPACING, TM, f } from "../../constants/theme";

type Props = {
  title: string;
  opacity: Animated.Value;
  children: React.ReactNode;
};

/** Uppercase section title followed by its content, fading in with the screen. */
export default function GroupSection({ title, opacity, children }: Props) {
  return (
    <Animated.View style={[styles.groupBlock, { opacity }]}>
      <Text style={styles.groupTitle}>{title}</Text>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  groupBlock: { marginBottom: 8 },
  groupTitle: {
    fontSize: 14,
    color: TM.white,
    fontFamily: f.m,
    letterSpacing: 2.4,
    marginBottom: SPACING.lg,
    marginTop: 26,
    textTransform: "uppercase",
  },
});
