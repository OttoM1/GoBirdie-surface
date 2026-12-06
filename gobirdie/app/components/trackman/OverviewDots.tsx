import React from "react";
import { StyleSheet, View } from "react-native";
import { TM } from "../../constants/theme";

type Props = {
  activeIndex: number;
};

/** Five page dots; the active one stretches into an orange pill. */
export default function OverviewDots({ activeIndex }: Props) {
  return (
    <View style={styles.dotsRow}>
      {[0, 1, 2, 3, 4].map((dot) => (
        <View
          key={dot}
          style={[
            styles.dot,
            dot === activeIndex && styles.dotActive,
            dot === activeIndex && styles.dotActivePill,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  dotsRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 14,
    justifyContent: "center",
    marginBottom: 28,
    marginTop: 22,
  },
  dot: {
    backgroundColor: "rgba(255, 255, 255, 0.22)",
    borderRadius: 5,
    height: 9,
    width: 9,
  },
  dotActive: { backgroundColor: TM.orange },
  dotActivePill: {
    width: 22,
    borderRadius: 5,
  },
});
