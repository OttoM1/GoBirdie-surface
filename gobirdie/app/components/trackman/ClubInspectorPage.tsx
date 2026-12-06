import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable } from "react-native-gesture-handler";
import { SafeBlurFill } from "@/components/SafeBlur";
import {
  MPS_TO_MPH,
  type FullClubDefault,
  type TrackmanClubId,
  type TrackmanField,
} from "../../lib/trackmanProfile";
import { displayFieldValue } from "../../lib/clubProfileFieldUtils";
import {
  apexInputUnit,
  carryInputUnit,
  metersToApexDisplay,
  metersToDisplay,
} from "../../lib/displayUnits";
import { C, TM, f } from "../../constants/theme";
import { panelStyles } from "./trackmanTheme";

type Props = {
  bagClubIds: TrackmanClubId[];
  inspectedClub: TrackmanClubId;
  onInspect: (clubId: TrackmanClubId) => void;
  /** Personalized default for the inspected club. */
  def: FullClubDefault;
  /** Local (unsaved) input row for the inspected club. */
  row: Record<TrackmanField, string>;
  distanceUnit: string;
  /** Only read by the commented-out "Custom" badge below. */
  hasCustom: boolean;
};

/** Last overview page: club chips plus carry / speed / launch / spin / apex for the picked club. */
export default function ClubInspectorPage({
  bagClubIds,
  inspectedClub,
  onInspect,
  def,
  row,
  distanceUnit,
}: Props) {
  const inspCarry = metersToDisplay(
    displayFieldValue(row.carryM, "carryM", def, distanceUnit),
    distanceUnit,
  );
  const inspSpeed = Math.round(
    displayFieldValue(row.ballSpeedMs, "ballSpeedMs", def) * MPS_TO_MPH,
  );
  const inspLaunch = displayFieldValue(row.launchAngleDeg, "launchAngleDeg", def);
  const inspSpin = Math.round(displayFieldValue(row.spinRPM, "spinRPM", def));
  const inspApex = metersToApexDisplay(
    displayFieldValue(row.apexHeightM, "apexHeightM", def, distanceUnit),
    distanceUnit,
  );

  return (
    <View style={[panelStyles.metricsPanel, styles.inspectorPanel]}>
      <SafeBlurFill intensity={12} tint="dark" />
      <ScrollView
        horizontal
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        style={styles.chipScroll}
        contentContainerStyle={styles.chipContent}
      >
        {bagClubIds.map((id) => {
          const active = id === inspectedClub;
          return (
            <Pressable

              key={id}
             // waterPress={false}
              onPress={() => onInspect(id)}
              style={[
                styles.chip,
                active && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  active && styles.chipTextActive,
                ]}
              >
                {id}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.inspDivider} />

      <View style={styles.inspMetrics}>
        <View style={styles.inspMetric}>
          <Ionicons name="flag-outline" size={12} color={C.h.mint} />
          <Text style={styles.inspVal}>
            {inspCarry}
            <Text style={styles.inspUnit}> {carryInputUnit(distanceUnit)}</Text>
          </Text>
          <Text style={styles.inspLbl}>Carry</Text>
        </View>

        <View style={styles.inspSep} />

        <View style={styles.inspMetric}>
          <Ionicons name="speedometer-outline" size={12} color={C.h.mint} />
          <Text style={styles.inspVal}>
            {inspSpeed}
            <Text style={styles.inspUnit}> mph</Text>
          </Text>
          <Text style={styles.inspLbl}>Ball Spd</Text>
        </View>

        <View style={styles.inspSep} />

        <View style={styles.inspMetric}>
          <Ionicons name="navigate-outline" size={12} color={C.h.mint} />
          <Text style={styles.inspVal}>
            {Number(inspLaunch).toFixed(1)}
            <Text style={styles.inspUnit}>°</Text>
          </Text>
          <Text style={styles.inspLbl}>Launch</Text>
        </View>

        <View style={styles.inspSep} />

        <View style={styles.inspMetric}>
          <Ionicons name="radio-button-on-outline" size={12} color={C.h.mint} />
          <Text style={styles.inspVal}>
            {inspSpin}
            <Text style={styles.inspUnit}> rpm</Text>
          </Text>
          <Text style={styles.inspLbl}>Spin</Text>
        </View>

        <View style={styles.inspSep} />

        <View style={styles.inspMetric}>
          <Ionicons name="trending-up-outline" size={12} color={C.h.mint} />
          <Text style={styles.inspVal}>
            {inspApex}
            <Text style={styles.inspUnit}> {apexInputUnit(distanceUnit)}</Text>
          </Text>
          <Text style={styles.inspLbl}>Apex</Text>
        </View>
      </View>
{/** 
      {hasCustom && (
        <View style={styles.customBadge}>
          <Text style={styles.customBadgeText}>✦ Custom</Text>
        </View>
      )}
      */}
    </View>
  );
}

const styles = StyleSheet.create({
  inspectorPanel: {
    flexDirection: "column",
    alignItems: "stretch",
    paddingTop: 12,
    paddingBottom: 10,
    minHeight: 100,
  },
  chipScroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  chipContent: {
    paddingHorizontal: 12,
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255, 255, 255, 0.31)",
    backgroundColor: "rgba(2,2,2,0.4)",
  },
  chipActive: {
    borderColor: TM.orange,
    backgroundColor: "rgba(179, 63, 0, 0.17)",
  },
  chipText: {
    fontSize: 9,
    fontFamily: f.ml,
    color: "rgba(255,255,255,0.8)",
  },
  chipTextActive: {
    color: TM.orange,
  },
  inspDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginHorizontal: 12,
    marginTop: 10,
    marginBottom: 8,
  },
  inspMetrics: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 2,
    flex: 1,
  },
  inspMetric: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  inspVal: {
    fontSize: 12,
    fontFamily: f.ml,
    color: TM.white,
    letterSpacing: 0,
    marginTop: 2,
  },
  inspUnit: {
    fontSize: 9,
    fontFamily: f.l,
    color: "rgba(240, 240, 240, 0.58)",
  },
  inspLbl: {
    fontSize: 8,
    fontFamily: f.l,
    color: TM.orange,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  inspSep: {
    width: StyleSheet.hairlineWidth,
    height: 32,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
});
