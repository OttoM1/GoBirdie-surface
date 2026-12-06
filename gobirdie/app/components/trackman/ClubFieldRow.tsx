import React from "react";
import { Platform, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";
import {
  TRACKMAN_FIELD_META,
  type FullClubDefault,
  type TrackmanField,
} from "../../lib/trackmanProfile";
import type { ShotFeasibilityIssue } from "../../lib/shotFeasibility";
import { fieldPlaceholder, fieldUnitLabel } from "../../lib/clubProfileFieldUtils";
import { C, SPACING, TM, UI, f } from "../../constants/theme";

type Props = {
  field: TrackmanField;
  value: string;
  def: FullClubDefault;
  distanceUnit: string;
  fieldIssues: ShotFeasibilityIssue[];
  workableHint: string | null;
  onChangeText: (raw: string) => void;
};

/** Label + numeric input for one launch field, with inline feasibility feedback. */
export default function ClubFieldRow({
  field,
  value,
  def,
  distanceUnit,
  fieldIssues,
  workableHint,
  onChangeText,
}: Props) {
  const meta = TRACKMAN_FIELD_META[field];
  const stacked = useWindowDimensions().fontScale >= 1.4;
  const keyboardType = meta.allowNegative && Platform.OS === "ios"
    ? "numbers-and-punctuation"
    : meta.allowNegative || meta.allowDecimal
      ? Platform.OS === "ios" ? "decimal-pad" : "numeric"
      : "number-pad";
  const maxLength = meta.allowNegative ? 6 : 5;
  const hasError = fieldIssues.some((i) => i.severity === "error");
  const hasWarn = fieldIssues.some((i) => i.severity === "warn");

  return (
    <View style={styles.fieldGroup}>
      <View style={[styles.fieldRow, stacked && styles.stackedRow]}>
        <View style={[styles.fieldLabelWrap, stacked && styles.stackedItem]}>
          <Text style={styles.fieldLabel}>{meta.label}</Text>
          <Text style={styles.fieldUnit}>{fieldUnitLabel(field, distanceUnit)}</Text>
        </View>
        <TextInput
          style={[
            styles.fieldInput,
            stacked && styles.stackedItem,
            hasError && styles.fieldInputError,
            hasWarn && !hasError && styles.fieldInputWarn,
          ]}
          accessibilityLabel={`${meta.label}, ${fieldUnitLabel(field, distanceUnit)}`}
          returnKeyType="done"
          keyboardType={keyboardType}
          placeholder={fieldPlaceholder(field, def, distanceUnit)}
          placeholderTextColor={TM.dim}
          value={value}
          onChangeText={onChangeText}
          maxLength={maxLength}
          underlineColorAndroid="transparent"
        />
      </View>
      {fieldIssues.length > 0 ? (
        <View style={styles.fieldFeedback}>
          {fieldIssues.map((issue) => (
            <Text
              key={issue.code}
              style={
                issue.severity === "error"
                  ? styles.fieldError
                  : styles.fieldWarn
              }
            >
              {issue.message}
            </Text>
          ))}
          {workableHint ? (
            <Text style={styles.fieldWorkable}>{workableHint}</Text>
          ) : null}
        </View>
      ) : null}
      {meta.hint && fieldIssues.length === 0 ? (
        <Text style={styles.fieldHint}>{meta.hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fieldGroup: {
    marginBottom: SPACING.xl,
  },
  fieldRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  stackedRow: { flexDirection: "column", alignItems: "stretch" },
  stackedItem: { flex: 0 },
  fieldLabelWrap: { flex: 1 },
  fieldLabel: { fontSize: 15, color: TM.white, fontFamily: f.ml, marginTop: 4 },
  fieldUnit: { fontSize: 11, color: TM.orange, marginTop: 2, fontFamily: f.m },
  fieldInput: {
    flex: 1,
    backgroundColor: TM.inputBg,
    borderRadius: UI.radius.thumb,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: "rgba(233, 92, 40, 0.59)",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: 19,
    fontFamily: f.ml,
    color: TM.white,
    textAlign: "right",
  },
  fieldHint: {
    fontSize: 11,
    color: TM.muted,
    marginTop: 4,
    marginLeft: 2,
    lineHeight: 15,
    opacity: 0.85,
  },
  fieldFeedback: {
    marginTop: 6,
    marginLeft: 2,
    gap: 4,
  },
  fieldError: {
    fontSize: 11,
    color: C.h.error,
    lineHeight: 15,
    fontFamily: f.m,
  },
  fieldWarn: {
    fontSize: 11,
    color: TM.orange,
    lineHeight: 15,
    fontFamily: f.l,
  },
  fieldWorkable: {
    fontSize: 11,
    color: "rgba(255, 200, 140, 0.95)",
    lineHeight: 15,
    fontFamily: f.ml,
    marginTop: 2,
  },
  fieldInputError: {
    borderColor: "rgba(255, 72, 48, 0.85)",
  },
  fieldInputWarn: {
    borderColor: "rgba(255, 180, 80, 0.75)",
  },
});
