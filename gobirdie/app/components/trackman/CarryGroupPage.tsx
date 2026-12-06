import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeBlurFill } from "@/components/SafeBlur";
import type { PersonalizedDefaults, TrackmanClubId } from "../../lib/trackmanProfile";
import { displayFieldValue, type LocalProfile } from "../../lib/clubProfileFieldUtils";
import { carryInputUnit, metersToDisplay } from "../../lib/displayUnits";
import { TM, f } from "../../constants/theme";
import { panelStyles } from "./trackmanTheme";

type Props = {
  label: string;
  ids: TrackmanClubId[];
  local: LocalProfile;
  personalizedDefaults: PersonalizedDefaults;
  distanceUnit: string;
};

/** Overview page: carry bar chart for one group of bag clubs. */
export default function CarryGroupPage({
  label,
  ids,
  local,
  personalizedDefaults,
  distanceUnit,
}: Props) {
  const rows = ids.map((id) => {
    const def = personalizedDefaults[id];
    const distance = metersToDisplay(
      displayFieldValue(local[id].carryM, "carryM", def, distanceUnit),
      distanceUnit,
    );
    return { id, distance };
  });
  const maxDistance = Math.max(...rows.map((r) => r.distance), 1);

  return (
    <View style={[panelStyles.metricsPanel, styles.carryPanel]}>
      <SafeBlurFill intensity={12} tint="dark" />
      <Text style={styles.carryGroupLabel}>{label}</Text>
      {rows.map(({ id, distance }) => (
        <View key={id} style={styles.carryRow}>
          <Text style={styles.carryClubName}>{id}</Text>
          <View style={styles.barTrack}>
            <View
              style={[
                styles.barFill,
                { width: `${Math.max(4, (distance / maxDistance) * 100)}%` as any },
              ]}
            />
          </View>
          <Text style={styles.carryYds}>{distance}</Text>
          <Text style={styles.carryYdsUnit}>
            {carryInputUnit(distanceUnit)}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  carryPanel: {
    flexDirection: "column",
    alignItems: "stretch",
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 14,
    minHeight: 100,
  },
  carryGroupLabel: {
    fontSize: 9,
        marginLeft: 3,

    fontFamily: f.m,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: TM.orange,
    marginBottom: 8,
  },
  carryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  carryClubName: {
    marginLeft: 3,
    width: 58,
    fontSize: 11,
    fontFamily: f.ml,
    color: "rgba(255,255,255,0.72)",
  },
  barTrack: {
    flex: 1,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 2,
    marginHorizontal: 8,
    overflow: "hidden",
  },
  barFill: {
    height: 3,
    backgroundColor: TM.orange,
    borderRadius: 2,
    opacity: 0.85,
  },
  carryYds: {
    marginRight: 3,
    fontSize: 12,
    fontFamily: f.ml,
    color: TM.white,
    width: 34,
    textAlign: "right",
  },
  carryYdsUnit: {
        marginRight: 6,

    fontSize: 9,
    fontFamily: f.ml,
    color: "rgba(255,255,255,0.38)",
    marginLeft: 2,
    width: 12,
  },
});
