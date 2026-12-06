import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { C, SPACING, TM, f } from "../../constants/theme";

type Props = {
  anchor: boolean;
};

export default function ProfileSyncEyebrow({ anchor }: Props) {
  return (
    <View style={styles.profileSyncEyebrowRow}>
      <Text style={styles.profileSyncPrefix}>PROFILE SYNC · </Text>
      {anchor ? (
        <>
          <Text style={styles.brandTrackGo}>G</Text>
          <Text style={styles.brandMan2}>B</Text>
        </>
      ) : (
        <>
          <Text style={styles.brandTrack}>L</Text>
          <Text style={styles.brandMan}>M</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  profileSyncEyebrowRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  profileSyncPrefix: {
    fontSize: 12,
    fontFamily: f.ml,
    letterSpacing: 1.6,
    color: TM.muted,
    textTransform: "uppercase",
  },
  brandTrack: {
    fontSize: 12,
    fontFamily: f.ml,
    letterSpacing: 1.6,
    color: C.h.mint,
  },
  brandTrackGo: {
    fontSize: 12,
    fontFamily: f.ml,
    letterSpacing: 1.6,
    color: C.h.mint,
  },
  brandMan: {
    fontSize: 12,
    fontFamily: f.m,
    letterSpacing: 1.6,
    color: TM.lightGrey,
  },
  brandMan2: {
    fontSize: 12,
    fontFamily: f.m,
    letterSpacing: 1.6,
    color: C.h.titleWhite,
  },
});
