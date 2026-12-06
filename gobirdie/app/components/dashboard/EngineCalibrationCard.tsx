import { useUser } from "../../context/UserContext";
import React, { useMemo } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { C, SPACING, BORDER_RADIUS, f } from "../../constants/theme";
import { cardStyles } from "./dashboardTheme";
import CalibrationWaveform from "./CalibrationWaveform";
import ProfileSyncEyebrow from "./ProfileSyncEyebrow";
import SyncProfileButton from "./SyncProfileButton";

function getCalibrationStatus(pct: number): {
  //label: string;
  hint: string;
  color: string;
} {
  if (pct >= 95)
    return {  hint: "Fully dialled in to your swing", color: C.h.mint };
  if (pct >= 60)
    return {  hint: "Calibration is almost there!", color: C.h.mint };
  if (pct >= 25)
    return {   hint: "Customize your clubs to gain accuracy", color: C.h.bluemint };
  return {  hint: "Enter your shot data to get started", color: C.h.graphite };
}

type Props = {
  calibrationPct: number;
  profileSyncIsAnchor: boolean;
  onSyncProfile: () => void;
};

/** Carousel card — engine calibration percentage, progress and status. */
export default function EngineCalibrationCard({
  calibrationPct,
  profileSyncIsAnchor,
  onSyncProfile,
}: Props) {
  const { syncStatus, retrySync } = useUser();
  const status = useMemo(
    () => getCalibrationStatus(calibrationPct),
    [calibrationPct]
  );

  return (
    <>
      <Animated.View
        accessibilityLabel={`Engine calibration ${calibrationPct} percent. ${status.hint}`}
        style={cardStyles.pressableArea}
      >
        {/* Header row — waveform lives top-right next to pct badge */}
        <View style={cardStyles.calibrationHeaderRow}>
          <View>
            <ProfileSyncEyebrow anchor={profileSyncIsAnchor} />
            <Text style={[cardStyles.calibrationTitle, styles.title]}>Engine Calibration</Text>
          </View>

          <View style={styles.calibrationHeaderRight}>
            <CalibrationWaveform color={status.color} />
            <View style={styles.pctBadge}>
              <Text style={styles.pctText}>{calibrationPct}</Text>
              <Text style={styles.pctSuffix}>%</Text>
            </View>
          </View>
        </View>

        {/* Progress track */}
        <View style={styles.trackWrap}>
          <View style={styles.track}>
            <View style={[styles.trackFill, { width: `${calibrationPct}%` }]} />
          </View>
        </View>

        {/* Status row */}
        <View style={styles.calibrationFooterRow}>
            {/* 
          <View style={[styles.statusPill, { borderColor: status.color + "55" }]}>
            <View style={[styles.statusDot, { backgroundColor: status.color }]} />
            <Text style={[styles.statusLabel, { color: status.color }]}>
              {status.label}
            </Text>
          </View>
          */}
          <Text style={cardStyles.calibrationHint}>{syncStatus === "failed" ? "Profile sync failed. The last successful write wins." : syncStatus === "pending" ? "Profile changes are waiting to sync." : status.hint}</Text>
        </View>
      </Animated.View>

      <SyncProfileButton
        label={syncStatus === "failed" ? "Retry profile sync" : undefined}
        onPress={syncStatus === "failed" ? retrySync : onSyncProfile}
      />
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: f.m,
    color: 'rgb(236, 254, 248)',
  },

  calibrationHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  pctBadge: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingBottom: 2,
  },

  pctText: {
    fontSize: 20,
    fontFamily: 'System',
    fontWeight: '200',
    color: C.h.mint,
    letterSpacing: -1,
    lineHeight: 31,
  },

  pctSuffix: {
    fontSize: 14,
    fontFamily: f.x,
    color: C.h.mint,
    opacity: 0.9,
    marginBottom: 4,
    marginLeft: 2,
  },

  trackWrap: { marginBottom: SPACING.sd },

  track: {
    height: 1,
    backgroundColor: "rgba(185, 185, 185, 0.33)",
    borderRadius: 2,
  },

  trackFill: {
    height: "100%",
    backgroundColor: C.h.mint,
    borderRadius: 2,
  },

  calibrationFooterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: StyleSheet.hairlineWidth,
  },

  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },

  statusLabel: {
    fontSize: 9,
    fontFamily: f.x,
    letterSpacing: 1.2,
  },
});
