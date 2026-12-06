import { Dimensions, StyleSheet } from "react-native";
import { C, SPACING, BORDER_RADIUS, f } from "../../constants/theme";

/** Glass card shell — shared with EditProfile / Onboarding choice tiles */
export const GLASS_CARD_BG = "rgba(2, 2, 2, 0.3)";
export const WEATHER_TOP_OFFSET = "57%";
export const CALIBRATION_BELOW_WEATHER = 16;

const { width: SCREEN_WIDTH } = Dimensions.get("window");
export const CALIBRATION_CARD_WIDTH = SCREEN_WIDTH - SPACING.sm * 2;
export const CALIBRATION_CARD_GAP = SPACING.lg;
export const CALIBRATION_SNAP_STRIDE = CALIBRATION_CARD_WIDTH + CALIBRATION_CARD_GAP;
export const CALIBRATION_CARD_COUNT = 3;
export const CALIBRATION_SNAP_OFFSETS = Array.from(
  { length: CALIBRATION_CARD_COUNT },
  (_, i) => i * CALIBRATION_SNAP_STRIDE,
);

export const NULL_DISPLAY = "—";

/** Text + layout styles shared by every card in the calibration carousel. */
export const cardStyles = StyleSheet.create({
  pressableArea: { width: "100%" },

  calibrationHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 18,
  },

  calibrationTitle: {
    fontSize: 18,
    fontFamily: f.m,
    color: C.h.titleWhite,
    letterSpacing: -0.3,
    marginTop: 4,
  },

  calibrationHint: {
    flex: 1,
    fontSize: 12,
    color: C.h.graphite,
    fontFamily: f.ml,
    lineHeight: 16,
    opacity: 0.78,
  },

  conditionBadge: {
    alignSelf: "flex-start",
    maxWidth: "42%",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(78, 217, 152, 0.35)",
  },

  conditionText: {
    fontSize: 11,
    fontFamily: f.ml,
    color: C.h.mint,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  conditionsHeaderCopy: {
    flex: 1,
    marginRight: SPACING.sm,
  },

  conditionsEyebrow: {
    fontSize: 10,
    fontFamily: f.ml,
    letterSpacing: 1.6,
    color: C.h.graphite,
    textTransform: "uppercase",
    opacity: 0.72,
    marginBottom: SPACING.xs,
  },

  conditionsBody: {
    marginTop: 19,
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
});
