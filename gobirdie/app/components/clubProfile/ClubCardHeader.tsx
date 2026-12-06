import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { SafeBlurFill } from "@/components/SafeBlur";
import type { TrackmanClubId } from "../../lib/trackmanProfile";
import { TM, UI, f } from "../../constants/theme";
import { MINT, MINT_BORDER_SOFT } from "./clubProfileTheme";
import ClubHead from "./ClubHead";

type Props = {
  clubId: TrackmanClubId;
  isActive: boolean;
  hasOverride: boolean;
  spec: { loft: string; length: string; swingWeight: string };
  headerCarry: number;
  headerCarryUnit: string;
  onPress: () => void;
};

/** Tappable card header: club head, name + spec line, carry readout, chevron. */
export default function ClubCardHeader({
  clubId,
  isActive,
  hasOverride,
  spec,
  headerCarry,
  headerCarryUnit,
  onPress,
}: Props) {
  return (
    <Pressable
      waterPress={false}
      style={styles.clubHeaderRow}
      haptic={false}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ expanded: isActive }}
      accessibilityLabel={`${clubId}, ${hasOverride ? "custom, " : ""}carry ${headerCarry} ${headerCarryUnit.trim()}`}
      hitSlop={6}
    >
      <SafeBlurFill intensity={12} tint="dark" />

      <View style={styles.clubHeaderLeft}>
        <ClubHead clubId={clubId} />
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
        color={MINT}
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
    color: MINT,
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
  carryLabel: { color: MINT, fontSize: 12, fontFamily: f.ml, marginBottom: 2 },
  carryValue: { color: TM.white, fontSize: 22, fontFamily: f.l, letterSpacing: 0 },
  carryUnit: { color: "rgba(255, 255, 255, 0.62)", fontSize: 11, fontFamily: f.ml },
  overridePill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: UI.radius.pill,
    backgroundColor: "rgba(33, 255, 185, 0.08)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: MINT_BORDER_SOFT,
  },
  overridePillText: {
    fontSize: 9,
    color: MINT,
    fontFamily: f.l,
    letterSpacing: 0.8,
  },
});
