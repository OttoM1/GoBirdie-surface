import { StyleSheet } from "react-native";
import type { TrackmanClubId, TrackmanField } from "../../lib/trackmanProfile";

export type ClubGroup = { title: string; ids: TrackmanClubId[] };

export const CLUB_GROUPS: ClubGroup[] = [
  { title: "Woods", ids: ["Driver", "3-Wood", "5-Wood"] },
  { title: "Hybrid", ids: ["Hybrid"] },
  { title: "Long Irons", ids: ["1-iron", "2-iron", "3-iron"] },
  { title: "Mid Irons", ids: ["4-iron", "5-iron", "6-iron"] },
  { title: "Short Irons", ids: ["7-iron", "8-iron", "9-iron"] },
  { title: "Wedges", ids: ["P-Wedge", "S-Wedge", "L-Wedge"] },
];

// Field display order. Carry distance leads because it's the most-used number.
// Side-spin trails as an "advanced" field most users skip.
export const FIELD_ORDER: TrackmanField[] = [
  "carryM",
  "ballSpeedMs",
  "launchAngleDeg",
  "launchDirDeg",
  "spinRPM",
  "apexHeightM",
  "spinAxisDeg",
];

/** Carry-chart pages in the overview carousel (filtered to clubs in the bag). */
export const CARRY_GROUPS: { label: string; ids: TrackmanClubId[] }[] = [
  { label: "Woods & Hybrid", ids: ["Driver", "3-Wood", "5-Wood", "Hybrid"] },
  { label: "Irons", ids: ["1-iron", "2-iron", "3-iron", "4-iron", "5-iron", "6-iron", "7-iron"] },
  { label: "Short & Wedges", ids: ["8-iron", "9-iron", "P-Wedge", "S-Wedge", "L-Wedge"] },
];

/** Glass panel shell shared by every page of the overview carousel. */
export const panelStyles = StyleSheet.create({
  metricsPanel: {
    alignItems: "center",
    backgroundColor: "rgba(8, 9, 10, 0.62)",
    borderColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 15,
    borderWidth: StyleSheet.hairlineWidth * 2,
    boxShadow: "inset 0 0 12px rgba(255, 255, 255, 0.2)",
    flexDirection: "row",
    minHeight: 100,
    overflow: "hidden",
    paddingRight: 2,
    paddingLeft: 10,

  },
});
