import React from "react";
import { StyleSheet, Text } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import CtaBtn from "../../screens/screens_components/CtaBtn";
import { C, SPACING, f } from "../../constants/theme";

type Props = {
  onRequestData: () => void;
  onContactSupport: () => void;
  onDeleteAccount: () => void;
  deleting: boolean;
  exporting: boolean;
};

/** Data export, support contact, and account deletion actions. */
export default function LegalActions({
  onRequestData,
  onContactSupport,
  onDeleteAccount,
  deleting,
  exporting,
}: Props) {
  return (
    <>
      <Text style={styles.actionTitle}>Your data</Text>

      <CtaBtn
        label={exporting ? "Preparing profile…" : "Export my profile"}
        disabled={exporting}
        onPress={onRequestData}
        waterPress={true}
        accessibilityLabel="Share a JSON copy of my synced GoBirdie profile"
      />

      <Text style={styles.actionTitle}>Need help with privacy or your data?</Text>

      <CtaBtn
        label="Contact Support"
        onPress={onContactSupport}
        waterPress={true}
        accessibilityLabel="Contact GoBirdie support"
      />

      <Text style={styles.actionTitle}>Sad to see you go.</Text>

      <Pressable
        onPress={onDeleteAccount}
        disabled={deleting}
        haptic={false}
        waterPress={true}
        accessibilityLabel="Delete GoBirdie account"
        style={styles.deleteAccountBtn}
      >
        <Text style={styles.deleteAccountText}>
          {deleting ? "Deleting Account…" : "Delete Account"}
        </Text>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  deleteAccountBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    alignSelf: "center",
    marginBottom: SPACING.xxl,
    marginTop: SPACING.lg,
    width: "100%",

    boxShadow: "inset 0 0 12px rgba(163, 0, 0, 0.8)",
    backgroundColor: "rgba(28, 1, 1, 0.68)",
    fontFamily: f.x,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: C.h.error + "90",
    borderRadius: 999,
    height: 42,
    textAlignVertical: "center",
  },
  deleteAccountText: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 14,
    fontFamily: f.x,
    color: C.h.titleWhite,
    letterSpacing: 0.8,
  },
  actionTitle: {
    fontSize: 19,
    lineHeight: 23,
    fontFamily: f.x,
    color: C.h.titleWhite,
    marginTop: SPACING.xxl + 8,
    marginBottom: SPACING.sm,
    textAlign: "center",
  },
});
