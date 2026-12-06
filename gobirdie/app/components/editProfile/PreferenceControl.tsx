import React, { useMemo } from "react";
import { PixelRatio, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { SafeBlurFill } from "@/components/SafeBlur";
import { SPACING, C, f } from "../../constants/theme";
import { NEON } from "./editProfileTheme";
import type { IconName } from "./ProfileRow";

/** Single knob for chip label size — padding and line height derive from this. */
const CHIP_FONT_SIZE = 16;

function getChipMetrics(fontSize: number) {
  return {
    fontSize,
    lineHeight: Math.round(fontSize * 1.25),
    paddingHorizontal: Math.round(fontSize * 1.6),
    paddingVertical: Math.round(fontSize * 0.5),
  };
}

type PreferenceOption<T extends string> = {
  id: T;
  label: string;
};

type Props<T extends string> = {
  //iconName: IconName;
  label: string;
  accessibilityLabel: string;
  options?: readonly PreferenceOption<T>[];
  /** When set, renders multiple segmented rows under one label (e.g. uphill / downhill). */
  optionRows?: readonly (readonly PreferenceOption<T>[])[];
  value: T;
  onChange: (value: T) => void;
};

function SegmentedRow<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  chip,
  style,
}: {
  options: readonly PreferenceOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel: string;
  chip: ReturnType<typeof getChipMetrics>;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[styles.segmented, style]}
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <Pressable
            haptic={false}
            key={opt.id}
            onPress={() => onChange(opt.id)}
            accessibilityRole="radio"
            accessibilityLabel={opt.label}
            accessibilityState={{ selected: active }}
            style={[
              styles.segment,
              {
                paddingHorizontal: chip.paddingHorizontal,
                paddingVertical: chip.paddingVertical,
              },
              active && styles.segmentActive,
            ]}
          >
            {active ? <View style={styles.chipGlow} pointerEvents="none" /> : null}
            <Text
              allowFontScaling={false}
              style={[
                styles.chipText,
                {
                  fontSize: chip.fontSize,
                  lineHeight: chip.lineHeight,
                },
                active && styles.chipTextActive,
              ]}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Labelled segmented radio group for a single play preference. */
export default function PreferenceControl<T extends string>({
 // iconName,
  label,
  accessibilityLabel,
  options,
  optionRows,
  value,
  onChange,
}: Props<T>) {
  const fontScale = PixelRatio.getFontScale();
  const chip = useMemo(
    () => getChipMetrics(CHIP_FONT_SIZE * fontScale),
    [fontScale],
  );

  const rows = optionRows ?? (options ? [options] : []);

  return (
    <View style={styles.preferenceGroup}>
      <View style={styles.preferenceLabelRow}>
       
       {/**  <View style={styles.preferenceIcon}>
                    <MaterialCommunityIcons name={iconName} size={22} color={NEON} />

          <SafeBlurFill intensity={6} tint="dark" />
        </View>
        */}
        <Text style={styles.preferenceLabel}>{label}</Text>
      </View>

      {rows.map((rowOptions, index) => (
        <SegmentedRow
          key={rowOptions.map((o) => o.id).join("-")}
          options={rowOptions}
          value={value}
          onChange={onChange}
          accessibilityLabel={accessibilityLabel}
          chip={chip}
          style={index > 0 ? styles.segmentedRowGap : undefined}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  preferenceGroup: {
    marginBottom: SPACING.xl,
    marginTop: SPACING.xs,
  },
  preferenceLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xl,
    marginBottom: 10,
  },
  preferenceIcon: {
    overflow: "hidden",
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255, 255, 255, 0.4)",
    boxShadow: "inset 0 0 8px rgba(247, 247, 247, 0.36)",
  },
  preferenceLabel: {
    color: C.h.titleWhite,
    fontSize: 21,
    fontFamily: f.x,
    fontWeight: '300',
    letterSpacing: 0.2,
  },
  segmented: {
    flexDirection: "row",
    alignSelf: "flex-end",
    width: "100%",
    marginTop: 12,
    minHeight: 46,
    overflow: "hidden",
    //borderRadius: 14,

    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(237, 237, 237, 0.5)",
    //boxShadow: " inset 0 0 6px rgba(204, 200, 200, 0.55)",
  },
  segmentedRowGap: {
    marginTop: 8,
  },
  segment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  segmentActive: {
    //borderRadius: 12,
    borderBottomWidth: StyleSheet.hairlineWidth ,
    borderBottomColor: "rgb(54, 254, 141)",
    overflow: "hidden",
   // boxShadow:  " inset 0 0 8px rgba(43, 238, 156, 0.9)",
  },
  chipText: {
    color: C.h.titleWhite,
    textAlign: "center",
    fontWeight: '200',
    includeFontPadding: false,
  },
  chipTextActive: { color: C.h.mint, fontWeight: '500' },

  chipGlow: {
    ...StyleSheet.absoluteFill,
    opacity: 0.045,
  },
});
