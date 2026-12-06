import React from "react";
import { Text, View } from "react-native";
import { cardStyles } from "./dashboardTheme";

type Props = {
  eyebrow: React.ReactNode;
  title: string;
  badge: React.ReactNode;
  badgeNumberOfLines?: number;
};

export default function InsightCardHeader({
  eyebrow,
  title,
  badge,
  badgeNumberOfLines,
}: Props) {
  return (
    <View style={cardStyles.calibrationHeaderRow}>
      <View style={cardStyles.conditionsHeaderCopy}>
        <Text style={cardStyles.conditionsEyebrow}>{eyebrow}</Text>
        <Text style={cardStyles.calibrationTitle}>{title}</Text>
      </View>

      <View style={cardStyles.conditionBadge}>
        <Text style={cardStyles.conditionText} numberOfLines={badgeNumberOfLines}>
          {badge}
        </Text>
      </View>
    </View>
  );
}
