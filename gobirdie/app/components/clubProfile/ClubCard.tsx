import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeBlurFill } from "@/components/SafeBlur";
import type {
  PersonalizedDefaults,
  TrackmanClubId,
  TrackmanField,
} from "../../lib/trackmanProfile";
import type { AnchorClubEntry, ShotShapeId } from "../../lib/clubProfileLogic";
import { isEditableInMode, type ClubProfileInputMode } from "../../lib/anchorProfileEditor";
import type { ShotFeasibilityIssue } from "../../lib/shotFeasibility";
import {
  displayFieldValue,
  formatStored,
  clubRowHasInput,
  CLUB_SPECS,
  TRACKMAN_FIELD_ORDER,
} from "../../lib/clubProfileFieldUtils";
import { metersToDisplay, usesImperialDisplay } from "../../lib/displayUnits";
import { BORDER_RADIUS, SPACING, TM, f } from "../../constants/theme";
import { MINT_BORDER, MINT_GLOW } from "./clubProfileTheme";
import ClubCardHeader from "./ClubCardHeader";
import ShotShapeSelector from "./ShotShapeSelector";
import ClubFieldRow from "./ClubFieldRow";
import ClubCardActions from "./ClubCardActions";

function generatedFieldValue(
  entry: AnchorClubEntry | undefined,
  field: TrackmanField,
): number | undefined {
  if (!entry) return undefined;
  if (field === "carryM") return entry.carryM;
  if (field === "ballSpeedMs") return entry.ballSpeedMs;
  if (field === "launchAngleDeg") return entry.launchAngleDeg;
  if (field === "spinRPM") return entry.spinRPM;
  if (field === "apexHeightM") return entry.maxHeightM;
  if (field === "launchDirDeg") return entry.launchDirectionDeg;
  if (field === "spinAxisDeg") return entry.spinAxisDeg;
  return undefined;
}

function formatGeneratedField(
  entry: AnchorClubEntry | undefined,
  field: TrackmanField,
  def: PersonalizedDefaults[TrackmanClubId],
  distanceUnit: string,
): string {
  const generated = generatedFieldValue(entry, field);
  if (generated != null && Number.isFinite(generated)) {
    return formatStored(generated, field, distanceUnit);
  }
  return formatStored(displayFieldValue("", field, def, distanceUnit), field, distanceUnit);
}

function profileModeCopy(mode: ClubProfileInputMode): string {
  return mode === "trackmanRange"
    ? "Edit ball speed, launch angle, and carry. GoBirdie generates the rest."
    : "Carry only. GoBirdie generates a full Launch-Monitor-style profile.";
}

type Props = {
  clubId: TrackmanClubId;
  activeClub: TrackmanClubId | null;
  def: PersonalizedDefaults[TrackmanClubId];
  /** Row filtered to the mode's editable fields (drives override + carry fallback). */
  manualRow: Record<TrackmanField, string>;
  /** Unfiltered row (drives editable input values). */
  localRow: Record<TrackmanField, string>;
  /** Anchor-generated profile, absent for clubs the anchor skipped or does not model. */
  generated: AnchorClubEntry | undefined;
  profileInputMode: ClubProfileInputMode;
  manualFieldOrder: readonly TrackmanField[];
  activeFieldIssues: Partial<Record<TrackmanField, ShotFeasibilityIssue[]>>;
  shotShape: ShotShapeId | undefined;
  distanceUnit: string;
  fadeAnim: Animated.Value;
  onSetActiveClub: (clubId: TrackmanClubId | null) => void;
  onChangeField: (clubId: TrackmanClubId, field: TrackmanField, raw: string) => void;
  onSelectShape: (clubId: TrackmanClubId, shapeId: ShotShapeId) => void;
  onSaveClub: () => void;
  onResetClub: (clubId: TrackmanClubId) => void;
  onRemoveFromBag: (clubId: TrackmanClubId) => void;
};

/** Expandable per-club card: header summary plus shot shape, launch fields and actions when open. */
export default function ClubCard({
  clubId,
  activeClub,
  def,
  manualRow,
  localRow,
  generated: generatedEntry,
  profileInputMode,
  manualFieldOrder,
  activeFieldIssues,
  shotShape,
  distanceUnit,
  fadeAnim,
  onSetActiveClub,
  onChangeField,
  onSelectShape,
  onSaveClub,
  onResetClub,
  onRemoveFromBag,
}: Props) {
  const isActive = activeClub === clubId;
  const hasOverride = clubRowHasInput(manualRow, manualFieldOrder);
  const spec = CLUB_SPECS[clubId] ?? {
    loft: "Standard",
    length: "Profile",
    swingWeight: "i2",
  };
  const carryDisplay = metersToDisplay(
    displayFieldValue(manualRow.carryM, "carryM", def, distanceUnit),
    distanceUnit,
  );
  const exportedCarry = generatedEntry?.carryM;
  const headerCarry =
    exportedCarry != null && Number.isFinite(exportedCarry)
      ? metersToDisplay(exportedCarry, distanceUnit)
      : carryDisplay;
  const headerCarryUnit = usesImperialDisplay(distanceUnit) ? " yd" : " m";

  return (
    <Animated.View
      style={[styles.clubCard,
        isActive && styles.clubCardActive,
        { opacity: fadeAnim }]}
    >
      <LinearGradient
        pointerEvents="none"
        colors={["transparent", "transparent", "rgba(33, 255, 185, 0)", "rgba(33, 255, 185, 0)"]}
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
        spec={spec}
        headerCarry={headerCarry}
        headerCarryUnit={headerCarryUnit}
        onPress={() => onSetActiveClub(isActive ? null : clubId)}
      />

      {isActive ? (
        <View style={styles.clubBody}>
          <Text style={styles.clubHint}>
            {profileModeCopy(profileInputMode)}
          </Text>

          <ShotShapeSelector
            shotShape={shotShape}
            onSelectShape={(shapeId) => onSelectShape(clubId, shapeId)}
          />

          {TRACKMAN_FIELD_ORDER.map((field) => {
            const editable = isEditableInMode(profileInputMode, field);
            const value = editable
              ? localRow[field]
              : formatGeneratedField(generatedEntry, field, def, distanceUnit);
            const fieldIssues =
              editable && isActive && activeClub === clubId
                ? (activeFieldIssues[field] ?? [])
                : [];
            return (
              <ClubFieldRow
                key={field}
                field={field}
                editable={editable}
                value={value}
                fieldIssues={fieldIssues}
                showWorkableHint={editable && isActive && activeClub === clubId}
                def={def}
                distanceUnit={distanceUnit}
                onChangeText={(v) => onChangeField(clubId, field, v)}
              />
            );
          })}

          <ClubCardActions
            clubId={clubId}
            hasOverride={hasOverride}
            onSave={onSaveClub}
            onReset={() => onResetClub(clubId)}
            onRemoveFromBag={() => onRemoveFromBag(clubId)}
          />
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({

  clubCard: {
    borderRadius: BORDER_RADIUS.lg,
    boxShadow: "inset 0 0 8px rgba(241, 241, 241, 0.5)",
    backgroundColor: "rgba(4, 4, 4, 0.62)",
    marginBottom: SPACING.lg,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(240, 240, 240, 0.5)",

  },
  clubCardActive: {
    boxShadow: `inset 0 0 10px ${MINT_GLOW}`,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: MINT_BORDER,
    backgroundColor: "rgba(8, 18, 14, 0.38)",
  },
  clubCardActiveGradient: {
    display: "none",
  },
  clubBody: {
    paddingHorizontal: 20,
    paddingBottom: 22,
  },
  clubHint: {
    fontSize: 12,
    color: TM.muted,
    marginBottom: 16,
    marginTop: 14,
    lineHeight: 18,
    fontFamily: f.l,
  },
});
