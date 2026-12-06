import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { BORDER_RADIUS, C, SPACING, f } from "../../constants/theme";
import { prefChoiceTitleLabel } from "./PreferenceStep";
import StepBody from "./StepBody";
import StepHeading from "./StepHeading";
import { FLOW_TOTAL, NARRATIVE_STEPS } from "./onboardingTheme";

type Props = {
  name: string;
  hcp: string;
  preferences: {
    intensity: string;
    distanceUnit: string;
    ballType: string;
    handedSide: string;
  };
  opacity: Animated.Value;
  slide: Animated.Value;
};

/** Final "calibrated" step with the profile summary chips. */
export default function OutroStep({
  name,
  hcp,
  preferences,
  opacity,
  slide,
}: Props) {
  const meta = NARRATIVE_STEPS[FLOW_TOTAL - 1];
  const who = name.trim();
  const outroTitle = who
    ? `All set, ${who} !`
    : meta.title;

  return (
    <StepBody opacity={opacity} slide={slide}>
      <StepHeading
        kicker={meta.kicker}
        title={outroTitle}
        subtitle={meta.subtitle}
        titleStyle={{textAlign: "center", marginVertical: SPACING.xl, fontSize: 31}}
        subtitleStyle={{textAlign: "center", marginTop: SPACING.xxl, fontSize: 16, color: "white", lineHeight: 32}}
      />
      <View style={styles.outroChips}>
        {[
          preferences.intensity,
          ...(hcp ? [`HCP ${hcp}`] : []),
          ...(preferences.distanceUnit === "yards"
            ? ["Yards"]
            : preferences.distanceUnit === "meters"
              ? ["Meters"]
              : []),
          ...(preferences.ballType
            ? [prefChoiceTitleLabel("ball", preferences.ballType)]
            : []),
          ...(preferences.handedSide
            ? [prefChoiceTitleLabel("side", preferences.handedSide)]
            : []),
        ]
          .filter(Boolean)
          .map((label) => (
            <View key={String(label)} style={styles.outroChip}>
              <Text style={styles.outroChipText}>{label}</Text>
            </View>
          ))}
      </View>
    </StepBody>
  );
}

const styles = StyleSheet.create({
  outroChips: { opacity: 0,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",

    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  outroChip: {
    paddingHorizontal: SPACING.md,

    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.08)",
  },
  outroChipText: {
    color: C.h.graphite,
    fontSize: 13,
    fontFamily: f.ml,
  },
});
