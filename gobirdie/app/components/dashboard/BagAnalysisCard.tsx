import React from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  TRACKMAN_CLUB_IDS,
  countClubsInBag,
  isClubInBag,
  MPS_TO_MPH,
  type TrackmanClubId,
  type PartialTrackmanEntry,
  type TrackmanProfileMap,
} from "../../lib/trackmanProfile";
import {
  compactDistanceSuffix,
  formatCarryDistance,
  metersToDisplay,
  usesImperialDisplay,
} from "../../lib/displayUnits";
import type { ProfileEditorMode } from "../../lib/clubProfileEditor";
import { C, SPACING, f } from "../../constants/theme";
import { cardStyles, NULL_DISPLAY } from "./dashboardTheme";
import InsightCardHeader from "./InsightCardHeader";
import InsightCardScroll from "./InsightCardScroll";
import InsightRow from "./InsightRow";
import SyncProfileButton from "./SyncProfileButton";
import WeatherDatum from "./WeatherDatum";

// ─── Bag analysis derivation ──────────────────────────────────────────────────

export type BagAnalysis = {
  clubsLogged: number;
  totalClubs: number;
  driverCarry: string;
  driverSpeedMph: string;
  driverLaunchDeg: string;
  gapInsight: { tag: string; detail: string; note: string };
  profileTitle: string;
};

function parseUserCarryM(
  clubId: TrackmanClubId,
  profiles: TrackmanProfileMap,
  clubDistancesM: Record<string, string>,
): number | null {
  const fromMap = clubDistancesM[clubId];
  if (fromMap?.trim()) {
    const n = parseFloat(fromMap);
    if (Number.isFinite(n) && n > 0) return n;
  }
  const legacy = profiles[clubId]?.carryM;
  if (typeof legacy === "number" && Number.isFinite(legacy) && legacy > 0) {
    return legacy;
  }
  return null;
}

function hasUserLaunchData(entry: PartialTrackmanEntry | undefined): boolean {
  if (!entry) return false;
  return (
    (typeof entry.ballSpeedMs === "number" &&
      Number.isFinite(entry.ballSpeedMs) &&
      entry.ballSpeedMs > 0) ||
    (typeof entry.launchAngleDeg === "number" &&
      Number.isFinite(entry.launchAngleDeg) &&
      entry.launchAngleDeg > 0) ||
    (typeof entry.spinRPM === "number" &&
      Number.isFinite(entry.spinRPM) &&
      entry.spinRPM > 0)
  );
}

function hasUserClubData(
  source: ProfileEditorMode,
  clubId: TrackmanClubId,
  profiles: TrackmanProfileMap,
  clubDistancesM: Record<string, string>,
): boolean {
  if (parseUserCarryM(clubId, profiles, clubDistancesM) != null) return true;
  return hasUserLaunchData(profiles[clubId]);
}

function bagProfileTitle(source: ProfileEditorMode): string {
  if (source === "trackman") return "Trackman Profile";
  return "Launch Profile";
}

export function buildBagAnalysis(
  profiles: TrackmanProfileMap,
  clubDistancesM: Record<string, string>,
  clubsInBag: Record<string, boolean>,
  clubProfileSource: ProfileEditorMode,
  distanceUnit: string,
): BagAnalysis {
  const useYards = usesImperialDisplay(distanceUnit);
  const unitSuffix = compactDistanceSuffix(distanceUnit);
  const fmt = (m: number) => formatCarryDistance(m, distanceUnit);

  const bagClubIds = TRACKMAN_CLUB_IDS.filter((id) =>
    isClubInBag(id, clubsInBag),
  );
  const totalClubs = countClubsInBag(clubsInBag);

  const clubsLogged = bagClubIds.filter((id) =>
    hasUserClubData(clubProfileSource, id, profiles, clubDistancesM),
  ).length;

  const driverCarryM = parseUserCarryM("Driver", profiles, clubDistancesM);
  const driverEntry = profiles.Driver;
  const driverSpeedMs = driverEntry?.ballSpeedMs;
  const driverLaunch = driverEntry?.launchAngleDeg;

  const driverCarry =
    driverCarryM != null ? fmt(driverCarryM) : NULL_DISPLAY;
  const driverSpeedMph =
    typeof driverSpeedMs === "number" &&
    Number.isFinite(driverSpeedMs) &&
    driverSpeedMs > 0
      ? String(Math.round(driverSpeedMs * MPS_TO_MPH))
      : NULL_DISPLAY;
  const driverLaunchDeg =
    typeof driverLaunch === "number" &&
    Number.isFinite(driverLaunch) &&
    driverLaunch > 0
      ? driverLaunch.toFixed(1)
      : NULL_DISPLAY;

  const logged = bagClubIds
    .map((id) => ({
      id,
      carryM: parseUserCarryM(id, profiles, clubDistancesM),
    }))
    .filter(
      (club): club is { id: TrackmanClubId; carryM: number } =>
        club.carryM != null,
    )
    .sort((a, b) => b.carryM - a.carryM);

  let gapInsight: BagAnalysis["gapInsight"];
  if (bagClubIds.length === 0) {
    gapInsight = {
      tag: "NO BAG",
      detail: "No clubs selected in your bag",
      note: "Open club data to add clubs and distances",
    };
  } else if (logged.length >= 2) {
    let maxGap = 0;
    let from = logged[0].id;
    let to = logged[1].id;
    for (let i = 0; i < logged.length - 1; i++) {
      const gap = logged[i].carryM - logged[i + 1].carryM;
      if (gap > maxGap) {
        maxGap = gap;
        from = logged[i].id;
        to = logged[i + 1].id;
      }
    }
    const gapDisplay = metersToDisplay(maxGap, distanceUnit);
    if (gapDisplay >= (useYards ? 14 : 12)) {
      gapInsight = {
        tag: "WIDE GAP",
        detail: `${gapDisplay}${unitSuffix} between ${from} → ${to}`,
        note: "Verify carry numbers or add a bridging club",
      };
    } else {
      gapInsight = {
        tag: "EVEN LADDER",
        detail: `${logged.length} clubs with carry logged`,
        note: `Largest step is ${gapDisplay}${unitSuffix}`,
      };
    }
  } else if (logged.length === 1) {
    gapInsight = {
      tag: "BUILD BAG",
      detail: `Only ${logged[0].id} carry logged so far`,
      note: "Add 7-iron & wedges for a full ladder",
    };
  } else {
    gapInsight = {
      tag: "NO DATA",
      detail:
        clubProfileSource === "trackman"
          ? "No measured Trackman numbers yet"
          : "No carry distances set yet",
      note:
        clubProfileSource === "trackman"
          ? "Enter Driver carry and launch data"
          : "Pick your bag and set carry distances",
    };
  }

  return {
    clubsLogged,
    totalClubs,
    driverCarry,
    driverSpeedMph,
    driverLaunchDeg,
    gapInsight,
    profileTitle: bagProfileTitle(clubProfileSource),
  };
}

// ─── Card ─────────────────────────────────────────────────────────────────────

type Props = {
  analysis: BagAnalysis;
  onOpenClubData: () => void;
};

/** Carousel card — driver anchor and bag ladder gaps. */
export default function BagAnalysisCard({ analysis, onOpenClubData }: Props) {
  const launchValue =
    analysis.driverLaunchDeg === NULL_DISPLAY
      ? NULL_DISPLAY
      : `${analysis.driverLaunchDeg}°`;

  return (
    <InsightCardScroll>
      <View style={cardStyles.pressableArea}>
        <InsightCardHeader
          eyebrow="PROFILE · BAG ANALYSIS"
          title={analysis.profileTitle}
          badge={`${analysis.clubsLogged}/${analysis.totalClubs}`}
        />

        <View style={cardStyles.conditionsBody}>
          <InsightRow
            detail={analysis.gapInsight.detail}
            note={analysis.gapInsight.note}
          />
        </View>

        <View style={styles.bagDriverRow}>
          <View style={styles.bagDriverMain}>
            <Text style={styles.bagDriverLabel}>DRIVER CARRY</Text>
            <Text style={styles.bagDriverValue}>{analysis.driverCarry}</Text>
          </View>
          <WeatherDatum label="SPEED" value={analysis.driverSpeedMph} />
          <WeatherDatum label="LAUNCH" value={launchValue} />
        </View>
      </View>

      <SyncProfileButton label="Open Club Data" onPress={onOpenClubData} />
    </InsightCardScroll>
  );
}

const styles = StyleSheet.create({
  bagDriverRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 11,
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },

  bagDriverMain: {
    flex: 1,
  },

  bagDriverLabel: {
    fontSize: 18,
    fontFamily: f.ml,
    color: C.h.graphite,
    letterSpacing: 1.4,
    marginVertical: 4,
  },

  bagDriverValue: {
    fontSize: 24,
    fontFamily: f.ml,
    color: C.h.mint,
    letterSpacing: -0.5,
    lineHeight: 32,
  },
});
