import React from "react";
import { StyleSheet, View } from "react-native";
import { C, SPACING } from "../../constants/theme";

type Props = {
  /** 0–1 share of the flow completed. */
  fraction: number;
};

export default function ProgressBar({ fraction }: Props) {
  return (
    <View style={styles.progressOuter}>
      <View
        style={[
          styles.progressInner,
          { width: `${fraction * 100}%` },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  progressOuter: {
    height: .4,
    marginHorizontal: SPACING.lg,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.06)",
    overflow: "hidden",
  },
  progressInner: {
    height: "100%",
    borderRadius: 2,
    backgroundColor: C.h.titleWhite,
  },
});
