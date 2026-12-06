import React from "react";
import { StyleSheet, Text } from "react-native";
import { SPACING, TM, f } from "../../constants/theme";
import { MINT } from "./clubProfileTheme";

/** Bottom-of-page note explaining where anchor values are stored. */
export default function ClubProfileFootnote() {
  return (
    <Text style={styles.footnote}>
      <Text style={styles.brandGoBirdieFoot}>GoBirdie</Text>
      {" "}anchor values are stored on your account and power shot estimates across the app.
    </Text>
  );
}

const styles = StyleSheet.create({
  brandGoBirdieFoot: {
    color: MINT,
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
