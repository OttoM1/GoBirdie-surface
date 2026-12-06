import React from "react";
import { StyleSheet, Text, View } from "react-native";
import ClubCardActions from "../clubProfile/ClubCardActions";
import type { FullClubDefault, TrackmanClubId, TrackmanField } from "../../lib/trackmanProfile";
import {
  formatWorkableHint,
  type ShotFeasibilityIssue,
} from "../../lib/shotFeasibility";
import { carryInputUnit, formatMetersForCarryInput } from "../../lib/displayUnits";
import { TM, f } from "../../constants/theme";
import { FIELD_ORDER } from "./trackmanTheme";
import ClubFieldRow from "./ClubFieldRow";

type Props = {
  clubId: TrackmanClubId;
  isActive: boolean;
  hasOverride: boolean;
  def: FullClubDefault;
  row: Record<TrackmanField, string>;
  distanceUnit: string;
  fieldIssuesByField: Partial<Record<TrackmanField, ShotFeasibilityIssue[]>>;
  onChangeField: (field: TrackmanField, raw: string) => void;
  onSave: () => void;
  onReset: () => void;
  onRemoveFromBag: () => void;
};

/** Expanded club card: field inputs plus save / reset / remove actions. */
export default function ClubCardBody({
  clubId,
  isActive,
  hasOverride,
  def,
  row,
  distanceUnit,
  fieldIssuesByField,
  onChangeField,
  onSave,
  onReset,
  onRemoveFromBag,
}: Props) {
  return (
    <View style={styles.clubBody}>
      <Text style={styles.clubHint}>
        PGA Tour defaults shown as placeholders ({formatMetersForCarryInput(def.stockCarryM, distanceUnit)} {carryInputUnit(distanceUnit)} driver carry).
      </Text>

      {FIELD_ORDER.map((field) => {
        const fieldIssues = isActive ? (fieldIssuesByField[field] ?? []) : [];
        const workableHint = isActive
          ? formatWorkableHint(fieldIssues, field, distanceUnit)
          : null;
        return (
          <ClubFieldRow
            key={field}
            field={field}
            value={row[field]}
            def={def}
            distanceUnit={distanceUnit}
            fieldIssues={fieldIssues}
            workableHint={workableHint}
            onChangeText={(v) => onChangeField(field, v)}
          />
        );
      })}

      <ClubCardActions clubId={clubId} hasOverride={hasOverride} accent={TM.orange}
        onSave={onSave} onReset={onReset} onRemoveFromBag={onRemoveFromBag} />
    </View>
  );
}

const styles = StyleSheet.create({
  clubBody: {
    paddingHorizontal: 20,
    paddingBottom: 22,
  },
  clubHint: {
    fontSize: 12,
    color: TM.muted,
    marginBottom: 44,
    marginTop: 14,

      lineHeight: 18,
    fontFamily: f.l,
  },

});
