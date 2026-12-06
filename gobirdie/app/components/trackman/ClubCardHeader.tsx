import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable } from "react-native-gesture-handler";
import { SafeBlurFill } from "@/components/SafeBlur";
import type { FullClubDefault, TrackmanClubId } from "../../lib/trackmanProfile";
import { displayFieldValue } from "../../lib/clubProfileFieldUtils";
import { metersToDisplay, usesImperialDisplay } from "../../lib/displayUnits";
import { TM, UI, f } from "../../constants/theme";
import ClubHeadImage from "./ClubHeadImage";

const CLUB_SPECS: Partial<Record<TrackmanClubId, { loft: string; length: string; swingWeight: string }>> = {
  Driver: { loft: "10.5°", length: "45.75 in", swingWeight: "D2" },
  "3-Wood": { loft: "15.0°", length: "43.00 in", swingWeight: "D2" },
  "5-Wood": { loft: "18.0°", length: "42.00 in", swingWeight: "D2" },
  Hybrid: { loft: "21.0°", length: "40.50 in", swingWeight: "D2" },
};

type Props = {
  clubId: TrackmanClubId;
  isActive: boolean;
  hasOverride: boolean;
  def: FullClubDefault;
  /** Local (unsaved) carry input for this club. */
  carryRaw: string;
  distanceUnit: string;
  onToggle: () => void;
};

/** Tappable club card header: head art, name + specs, carry readout, chevron. */
export default function ClubCardHeader({
  clubId,
  isActive,
  hasOverride,
  def,
  carryRaw,
  distanceUnit,
  onToggle,
}: Props) {
  const spec = CLUB_SPECS[clubId] ?? { loft: "Standard", length: "Profile", swingWeight: "D2" };
  const headerCarry = metersToDisplay(
    displayFieldValue(carryRaw, "carryM", def, distanceUnit),
    distanceUnit,
  );
  const headerCarryUnit = usesImperialDisplay(distanceUnit) ? " yd" : " m";

  return (
    <Pressable
      // waterPress={false}

      style={styles.clubHeaderRow}
      onPress={onToggle}
      accessibilityRole="button"
      accessibilityState={{ expanded: isActive }}
      accessibilityLabel={`${clubId}, ${hasOverride ? "custom, " : ""}carry ${headerCarry} ${headerCarryUnit.trim()}`}
      hitSlop={6}
    >
      <SafeBlurFill intensity={12} tint="dark" />

      <View style={styles.clubHeaderLeft}>

        <ClubHeadImage clubId={clubId} />
        <View style={styles.clubTitleBlock}>
          <View style={styles.clubNameRow}>
            <Text style={styles.clubTitle}>{clubId}</Text>
            {hasOverride ? (
              <View style={styles.overridePill}>
                <Text style={styles.overridePillText}>✦ Custom</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.clubSpecText}>
            {spec.loft}  •  {spec.length}  •  {spec.swingWeight}
          </Text>
        </View>
      </View>
      <View style={styles.carryBlock}>
        <Text style={styles.carryLabel}>Carry</Text>
        <Text style={styles.carryValue}>
          {headerCarry}
          <Text style={styles.carryUnit}>{headerCarryUnit}</Text>
        </Text>
      </View>
      <Ionicons

        name={isActive ? "chevron-down" : "chevron-forward"}
        size={24}
        color={TM.orange}

      />

    </Pressable>
  );
}

const styles = StyleSheet.create({
  clubHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 94,
    paddingVertical: 3,
    paddingLeft: 16,
    paddingRight: 12,
  },
  clubHeaderLeft: { flexDirection: "row", alignItems: "center", flex: 1, minWidth: 0 },
  clubTitleBlock: { flex: 1, minWidth: 0 },
  clubNameRow: { alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 8 },
  clubTitle: { fontSize: 19, fontFamily: f.m, color: TM.white, letterSpacing: 0 },
  clubSpecText: {
 //   color: 'rgba(255, 255, 255, 0.55)',
   color: TM.orange,
    fontSize: 12,
    fontFamily: f.l,
    lineHeight: 22,
    marginTop: 8,
  },
  carryBlock: {
    marginLeft: 8,
    marginRight: 8,
    minWidth: 56,
  },
  carryLabel: { color: TM.orange, fontSize: 12, fontFamily: f.ml, marginBottom: 2 },
  carryValue: { color: TM.white, fontSize: 22, fontFamily: f.l, letterSpacing: 0 },
  carryUnit: { color: "rgba(255, 255, 255, 0.62)", fontSize: 11, fontFamily: f.ml },
  overridePill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: UI.radius.pill,



    backgroundColor: "rgba(224, 90, 17, 0.05)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,111,33,0.5)",
  },
  overridePillText: {
    fontSize: 9,
    color: TM.orange,
    fontFamily: f.l,

    letterSpacing: 0.8,
  },
});
