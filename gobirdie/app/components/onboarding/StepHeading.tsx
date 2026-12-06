import React from "react";
import { StyleSheet, Text, type StyleProp, type TextStyle } from "react-native";
import { C, SPACING, f } from "../../constants/theme";

type Props = {
  kicker: string;
  title: string;
  subtitle: string;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
};

/** Kicker / title / subtitle stack at the top of each step. */
export default function StepHeading({
  kicker,
  title,
  subtitle,
  titleStyle,
  subtitleStyle,
}: Props) {
  return (
    <>
      <Text style={styles.stepKicker}>{kicker}</Text>
      <Text style={[styles.stepTitle, titleStyle]}>{title}</Text>
      <Text style={[styles.stepSubtitle, subtitleStyle]}>{subtitle}</Text>
    </>
  );
}

const styles = StyleSheet.create({
  stepKicker: {
    fontSize: 12,
    fontFamily: f.ml,
    color: C.h.graphite,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    marginBottom: SPACING.md,
  },
  stepTitle: {
    fontSize: 29,
    color: C.h.titleWhite,
    letterSpacing: -0.6,
    lineHeight: 32,
    fontWeight: '500',
    fontFamily: f.x,
    marginBottom: SPACING.md,
  },
  stepSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: f.l,
    fontWeight: "300",
    color: C.h.graphite,
    opacity: 0.85,
    marginBottom: SPACING.xxl * 1.9,
  },
});
