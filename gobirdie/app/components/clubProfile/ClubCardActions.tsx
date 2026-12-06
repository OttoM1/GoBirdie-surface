import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import type { TrackmanClubId } from "../../lib/trackmanProfile";
import { BORDER_RADIUS, C, SPACING, TM, f } from "../../constants/theme";
import { MINT } from "./clubProfileTheme";

type Props = {
  clubId: TrackmanClubId;
  hasOverride: boolean;
  accent?: string;
  onSave: () => void;
  onReset: () => void;
  onRemoveFromBag: () => void;
};

/** Save / reset / remove-from-bag buttons at the bottom of an open club card. */
export default function ClubCardActions({
  clubId,
  hasOverride,
  accent = MINT,
  onSave,
  onReset,
  onRemoveFromBag,
}: Props) {
  return (
    <View style={styles.actions}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Save changes to ${clubId}`}
        haptic={false}
        onPress={onSave}
        style={({ pressed }) => [styles.save, { borderColor: accent, opacity: pressed ? 0.75 : 1 }]}
      >
        <Text style={[styles.saveText, { color: accent }]}>Save changes</Text>
      </Pressable>
      <View style={styles.secondary}>
        {hasOverride ? (
          <Pressable accessibilityRole="button" accessibilityLabel={`Reset ${clubId} to defaults`}
            style={styles.action} onPress={onReset} haptic={false}>
            <Text style={styles.actionText}>Reset to defaults</Text>
          </Pressable>
        ) : null}
        <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${clubId} from bag`}
          style={styles.action} onPress={onRemoveFromBag} haptic={false}>
          <Text style={[styles.actionText, { color: C.h.error }]}>Remove from bag</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: SPACING.xs, marginTop: SPACING.md },
  save: { borderWidth: 1, borderRadius: BORDER_RADIUS.pill, minHeight: 48, justifyContent: "center", padding: SPACING.sm },
  saveText: { textAlign: "center", fontSize: 17, fontFamily: f.ml },
  secondary: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", columnGap: SPACING.md },
  action: { minHeight: 48, justifyContent: "center", paddingHorizontal: SPACING.sm },
  actionText: { textAlign: "center", fontSize: 14, color: TM.muted, fontFamily: f.m },
});
