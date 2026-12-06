import React from "react";
import { StyleSheet, Text } from "react-native";
import { SPACING, TM, f } from "../../constants/theme";

/** "Trackman API sync arrives…" disclaimer under the save button. */
export default function TrackmanFootnote() {
  return (
    <Text style={styles.footnote}>
      <Text style={styles.brandTrack2}>Trackman</Text>
      {" "}API sync arrives in a future release. Until then these values are stored on your account.
    </Text>
  );
}

const styles = StyleSheet.create({
  brandTrack2: {

    color: TM.orange,
    fontFamily: f.x,
  },

  footnote: {
    fontSize: 11,
    color: TM.muted,
    textAlign: "center",
    marginTop: SPACING.xl,
    lineHeight: 16,
        marginBottom: SPACING.xxl + 10,

    paddingHorizontal: SPACING.md,
    opacity: 0.85,
  },
});
