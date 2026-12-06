import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { C, SPACING, f } from "../../constants/theme";

type Props = {
  detail: string;
  note: string;
};

export default function InsightRow({ detail, note }: Props) {
  return (
    <View style={styles.conditionsInsightRow}>
      <View style={styles.conditionsInsightCopy}>
        <Text style={styles.conditionsInsightDetail}>{detail}</Text>
        <Text style={styles.conditionsInsightNote}>{note}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  conditionsInsightRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.sm,
  },

  conditionsInsightCopy: {
    flex: 1,
    gap: 2,
  },

  conditionsInsightDetail: {
    fontSize: 13,
    fontFamily: f.l,
    color: "rgba(220, 220, 220, 0.82)",
    lineHeight: 18,
  },

  conditionsInsightNote: {
    fontSize: 13,
    fontFamily: f.ml,
    color: C.h.mint,
    lineHeight: 16,
  },
});
