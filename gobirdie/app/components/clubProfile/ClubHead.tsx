import React from "react";
import { Image, StyleSheet, View } from "react-native";
import type { TrackmanClubId } from "../../lib/trackmanProfile";

type Props = {
  clubId: TrackmanClubId;
};

/** Club-head thumbnail picked by club family (wood / wedge / iron). */
export default function ClubHead({ clubId }: Props) {
  const isWoodClub =
    clubId === "Driver" || clubId.endsWith("-Wood") || clubId === "Hybrid";
  const isWedgeClub = clubId.endsWith("-Wedge");
  const imageSource = isWoodClub
    ? require("../../ui_assets/wood.png")
    : isWedgeClub
      ? require("../../ui_assets/wedge2.png")
      : require("../../ui_assets/iron.png");

  return (
    <View style={styles.clubImageWrap}>
      <Image source={imageSource} style={styles.clubImg} />
    </View>
  );
}

const styles = StyleSheet.create({
  clubImageWrap: {
    height: 82,
    marginRight: 10,
    position: "relative",
    width: 70,
  },
  clubImg: {
    marginTop: 10,
    opacity: 0.7,
    width: "76%",
    height: "70%",
  },
});
