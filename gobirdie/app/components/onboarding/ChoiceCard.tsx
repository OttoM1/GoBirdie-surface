import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { BORDER_RADIUS, C, SPACING, f } from "../../constants/theme";

type Props = {
  label: string;
  hint: string;
  selected: boolean;
  /** Unselected fill override; falls back to the default glass fill. */
  backgroundColor?: string;
  /** Attitude (Vision) step uses pill corners and a grey rim. */
  attitude: boolean;
  onPress: () => void;
};

/** Single radio tile for a preference choice. */
export default function ChoiceCard({
  label,
  hint,
  selected,
  backgroundColor,
  attitude,
  onPress,
}: Props) {
  return (
    <Pressable
      haptic={false}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      hitSlop={8}
      style={({ pressed }) => [
        styles.choiceCard,
        !selected &&
          (backgroundColor != null
            ? { backgroundColor }
            : styles.choiceCardDefaultBg),
        attitude && styles.choiceCardAttitude,
        selected && styles.choiceCardSelected,
        pressed && styles.choiceCardPressed,
      ]}
    >
      <View style={styles.choiceHeaderRow}>
        <Text style={styles.choiceLabel}>{label}</Text>
        <View
          style={[
            styles.choiceRadio,
            selected && styles.choiceRadioSelected,
          ]}
        >
          {selected ? <View style={styles.choiceRadioDot} /> : null}
        </View>
      </View>
      {hint ? (
        <Text style={styles.choiceHint}>{hint}</Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  choiceCard: {
    minHeight: 92,
    borderRadius: 30,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    backgroundColor: "rgba(255,255,255,0.045)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    shadowColor: "#7FFFD4",
    shadowOpacity: 0.06,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
  },
  choiceCardDefaultBg: {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
  },
  /** Attitude step (Vision) — neutral grey rim, pill corners, airier stacking */
  choiceCardAttitude: {
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    borderColor: "rgba(150, 148, 148, 0.65)",
  },
  choiceCardSelected: {
    backgroundColor: "rgba(67, 255, 195, 0.08)",
    borderColor: "rgba(67,255,195,0.18)",
    shadowColor: "#43FFC3",
    shadowOpacity: 0.16,
    shadowRadius: 28,
  },
  choiceCardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.995 }],
  },
  choiceHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  choiceLabel: {
    flex: 1,
    fontSize: 20,
    fontFamily: f.m,
    color: "rgb(232,232,232)",
    letterSpacing: -0.3,
  },
  choiceHint: {
    fontSize: 13,
    lineHeight: 18,
    color: C.h.graphite,
    fontWeight: "200",
  },
  choiceRadio: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  choiceRadioSelected: {
    borderColor: C.h.mint,
    backgroundColor: "rgba(78, 217, 152, 0.18)",
  },
  choiceRadioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: C.h.mint,
  },
});
