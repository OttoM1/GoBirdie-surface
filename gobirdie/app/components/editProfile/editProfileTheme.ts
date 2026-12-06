import { StyleSheet } from "react-native";
import { SPACING } from "../../constants/theme";

export const NEON = "#12F3A0";

/** Wrapper shared by the Account / Play Style / Club Profile sections. */
export const sectionStyles = StyleSheet.create({
  section: {
    paddingHorizontal: SPACING.sm,
    marginBottom: 34,
    marginTop: SPACING.md
  },
});
