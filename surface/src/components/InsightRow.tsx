import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../theme";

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
    gap: spacing.sm,
  },

  conditionsInsightCopy: {
    flex: 1,
    gap: 2,
  },

  conditionsInsightDetail: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
  },

  conditionsInsightNote: {
    fontSize: 13,
    color: colors.mint,
    lineHeight: 16,
  },
});
