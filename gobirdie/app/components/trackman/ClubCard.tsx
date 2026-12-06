import React from "react";
import { Animated, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeBlurFill } from "@/components/SafeBlur";
import type { FullClubDefault, TrackmanClubId, TrackmanField } from "../../lib/trackmanProfile";
import type { ShotFeasibilityIssue } from "../../lib/shotFeasibility";
import { BORDER_RADIUS, SPACING } from "../../constants/theme";
import ClubCardHeader from "./ClubCardHeader";
import ClubCardBody from "./ClubCardBody";

type Props = {
  clubId: TrackmanClubId;
  opacity: Animated.Value;
  isActive: boolean;
  hasOverride: boolean;
  /**
   * The *personalized* default for this club: what the engine will use when
   * the user hasn't filled in an explicit override. Surfacing it as the
   * placeholder keeps the UI honest about the actual fallback value.
   */
  def: FullClubDefault;
  row: Record<TrackmanField, string>;
  distanceUnit: string;
  fieldIssuesByField: Partial<Record<TrackmanField, ShotFeasibilityIssue[]>>;
  onToggle: () => void;
  onChangeField: (field: TrackmanField, raw: string) => void;
  onSave: () => void;
  onReset: () => void;
  onRemoveFromBag: () => void;
};

/** Collapsible per-club launch-data card. */
export default function ClubCard({
  clubId,
  opacity,
  isActive,
  hasOverride,
  def,
  row,
  distanceUnit,
  fieldIssuesByField,
  onToggle,
  onChangeField,
  onSave,
  onReset,
  onRemoveFromBag,
}: Props) {
  return (
    <Animated.View
      style={[styles.clubCard, isActive && styles.clubCardActive, { opacity }]}
    >
      <LinearGradient
        pointerEvents="none"
        colors={["transparent", "transparent", "rgba(255, 64, 0, 0)", "rgba(255, 111, 33, 0)"]}
        locations={[0, 0.5, 1]}
        start={{ x: 1, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={[StyleSheet.absoluteFill, isActive && styles.clubCardActiveGradient]}
      />
      <SafeBlurFill intensity={12} tint="dark" />

      <ClubCardHeader
        clubId={clubId}
        isActive={isActive}
        hasOverride={hasOverride}
        def={def}
        carryRaw={row.carryM}
        distanceUnit={distanceUnit}
        onToggle={onToggle}
      />

      {isActive ? (
        <ClubCardBody
          clubId={clubId}
          isActive={isActive}
          hasOverride={hasOverride}
          def={def}
          row={row}
          distanceUnit={distanceUnit}
          fieldIssuesByField={fieldIssuesByField}
          onChangeField={onChangeField}
          onSave={onSave}
          onReset={onReset}
          onRemoveFromBag={onRemoveFromBag}
        />
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  clubCard: {
    borderRadius: BORDER_RADIUS.lg,
 boxShadow: "inset 0 0 10px rgba(210, 212, 212, 0.4)",

    backgroundColor: "rgba(7, 8, 8, 0.62)",
    marginBottom: SPACING.lg,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(240, 240, 240, 0.43)",
  },
  clubCardActive: {
        boxShadow: "inset 0 0 10px rgba(255, 104, 16, 0.63)",

    borderWidth: 1,
    borderColor: "rgba(255, 111, 33, 0.95)",
    backgroundColor: "rgba(18, 15, 13, 0.38)",
  },

    clubCardActiveGradient: {
      display: "none"
    },
});
