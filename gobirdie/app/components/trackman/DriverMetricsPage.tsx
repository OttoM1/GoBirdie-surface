import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SafeBlurFill } from "@/components/SafeBlur";
import { MPS_TO_MPH, type FullClubDefault, type TrackmanField } from "../../lib/trackmanProfile";
import { displayFieldValue } from "../../lib/clubProfileFieldUtils";
import { C, TM, f } from "../../constants/theme";
import { panelStyles } from "./trackmanTheme";

type Props = {
  /** Personalized Driver default. */
  def: FullClubDefault;
  /** Local (unsaved) Driver input row. */
  row: Record<TrackmanField, string>;
};

/** First overview page: Driver club speed, launch angle and spin rate. */
export default function DriverMetricsPage({ def, row }: Props) {
  const clubSpeedMph = Math.round((def.ballSpeedMs * MPS_TO_MPH) / 1.5);
  const launch = displayFieldValue(row.launchAngleDeg, "launchAngleDeg", def);
  const spin = displayFieldValue(row.spinRPM, "spinRPM", def);

  return (
    <View style={panelStyles.metricsPanel}>
      <SafeBlurFill intensity={12} tint="dark" />
      <View style={styles.metricItem}>
        <View style={styles.metricIcon}>
          <Ionicons name="speedometer-outline" size={16} color={C.h.mint} />
        </View>
        <View style={styles.metricCopy}>
          <Text style={styles.metricLabel}>Club Speed</Text>
          <Text style={styles.metricValue}>
            {clubSpeedMph}
            <Text style={styles.metricUnit}> mph</Text>
          </Text>
        </View>
      </View>
      <View style={styles.metricDivider} />
      <View style={styles.metricItem}>
        <View style={styles.metricIcon}>
          <Ionicons name="navigate-outline" size={16} color={C.h.mint} />
        </View>
        <View style={styles.metricCopy}>
          <Text style={styles.metricLabel}>Launch Angle</Text>
          <Text style={styles.metricValue}>
            {Number(launch).toFixed(1)}°
            <Text style={styles.metricUnit}> deg</Text>
          </Text>
        </View>
      </View>
      <View style={styles.metricDivider} />
      <View style={styles.metricItem}>
        <View style={styles.metricIcon}>
          <Ionicons name="radio-button-on-outline" size={16} color={C.h.mint} />
        </View>
        <View style={styles.metricCopy}>
          <Text style={styles.metricLabel}>Spin Rate</Text>
          <Text style={styles.metricValue}>
            {Math.round(Number(spin))}
            <Text style={styles.metricUnit}> rpm</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  metricItem: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    minWidth: 0,
  },
  metricIcon: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.07)",
    borderRadius: 12,
    height: 24,
    justifyContent: "center",
    marginRight: 4,
    width: 24,
  },
  metricCopy: { flex: 1, minWidth: 0 },
  metricLabel: {
    color: "rgba(255, 255, 255, 1)",
    fontSize: 10,
    fontFamily: f.l,
    marginBottom: 6,
  },
  metricValue: {
    color: TM.orange,
    fontSize: 15,
    fontFamily: f.ml,
    letterSpacing: 0,
  },
  metricUnit: {
    color: "rgba(222, 222, 222, 0.82)",
    fontSize: 9,
    fontFamily: f.l,
  },
  metricDivider: {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    height: 58,
    marginHorizontal: 8,
    width: StyleSheet.hairlineWidth,
  },
});
