import React from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { SPACING, TM, f } from "../../constants/theme";

type Props = {
  title: string;
  fadeAnim: Animated.Value;
  children: React.ReactNode;
};

/** Uppercase group heading (Woods, Irons, ...) above that group's club cards. */
export default function ClubGroupBlock({ title, fadeAnim, children }: Props) {
  return (
    <Animated.View style={[styles.groupBlock, { opacity: fadeAnim }]}>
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
