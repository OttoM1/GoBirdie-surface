import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import {
  SHOT_SHAPE_BUTTON_IDS,
  SHOT_SHAPE_PRESETS,
  type ShotShapeId,
} from "@gobirdie/anchor";
import { BORDER_RADIUS, C, SPACING, TM, f } from "../../constants/theme";
import { MINT } from "./clubProfileTheme";

const SHOT_SHAPE_OPTIONS: readonly ShotShapeId[] = [
  "straight",
  ...SHOT_SHAPE_BUTTON_IDS,
];

type Props = {
  shotShape: ShotShapeId | undefined;
  onSelectShape: (shapeId: ShotShapeId) => void;
};

/** "Ball curve" chip row for picking a club's shot shape preset. */
export default function ShotShapeSelector({ shotShape, onSelectShape }: Props) {
  const selectedShape = shotShape ?? "straight";

  return (
    <View style={styles.curveBlock}>
      <View style={styles.curveHeaderRow}>
        <View>
          <Text style={styles.curveTitle}>Ball curve</Text>
        </View>
        {/**
         <View style={styles.curveValuePill}>
          <Text style={styles.curveValueText}>
            {SHOT_SHAPE_PRESETS[selectedShape].spinAxisDeg > 0
              ? `+${SHOT_SHAPE_PRESETS[selectedShape].spinAxisDeg}`
              : SHOT_SHAPE_PRESETS[selectedShape].spinAxisDeg}
            °
          </Text>
        </View>

         */}
      </View>
      <ScrollView
        horizontal
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.curveChipContent}
      >
        {SHOT_SHAPE_OPTIONS.map((shapeId) => {
          const preset = SHOT_SHAPE_PRESETS[shapeId];
          const active = shapeId === selectedShape;
          return (
            <Pressable
              key={shapeId}
              haptic={false}
              waterPress={false}
              onPress={() => onSelectShape(shapeId)}
              style={[
                styles.curveChip,
                active && styles.curveChipActive,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={preset.label}
            >
              <Text
                style={[
                  styles.curveChipText,
                  active && styles.curveChipTextActive,
                ]}
              >
                {preset.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  curveBlock: {
    backgroundColor: "rgba(11, 11, 11, 0.79)",
    borderColor: "rgba(56, 234, 154, 0.51)",
    boxShadow: "inset 0 0 8px rgba(37, 255, 190, 0.57)",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 28,
    overflow: "hidden",
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  curveHeaderRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    gap: 10,
  },
  curveTitle: {
    color: TM.white,
    fontSize: 16,
    marginTop: - SPACING.md,
    fontFamily: f.m,
    letterSpacing: 0,
  },
  curveChipContent: {
    gap: 8,
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  curveChip: {
    backgroundColor: "rgba(0, 0, 0, 0.16)",
    borderColor: "rgba(209, 209, 209, 0.49)",
    boxShadow: "inset 0 0 6px rgba(113, 113, 113, 0.55)",
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  curveChipActive: {
    boxShadow: "inset 0 0 6px rgba(29, 214, 146, 0.55)",
    borderColor: C.h.mint,
  },
  curveChipText: {
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: 11,
    fontFamily: f.ml,
    letterSpacing: 0,
  },
  curveChipTextActive: {
    color: MINT,
  },
});
