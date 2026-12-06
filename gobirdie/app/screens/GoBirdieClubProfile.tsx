import React, { useEffect, useState } from "react";
import { Animated, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from "react-native";
import GoBirdieClubProfileBg from "@/components/backgrounds/GoBirdieClubProfileBg";
import GlobalHeader from "@/components/GlobalHeader";
import { SPACING } from "../constants/theme";
import { useGoBirdieClubProfile } from "../hooks/useGoBirdieClubProfile";
import { CLUB_GROUPS, type ClubGroup } from "../lib/clubProfileFieldUtils";
import { isClubInBag, type TrackmanClubId } from "../lib/trackmanProfile";
import CtaBtn from "./screens_components/CtaBtn";
import ClubCard from "../components/clubProfile/ClubCard";
import ClubGroupBlock from "../components/clubProfile/ClubGroupBlock";
import ModeSelector from "../components/clubProfile/ModeSelector";
import ClubProfileFootnote from "../components/clubProfile/ClubProfileFootnote";

import { ProfileLoadBoundary } from "../components/ProfileLoadBoundary";

export default function GoBirdieClubProfile() {
  return <ProfileLoadBoundary><Content /></ProfileLoadBoundary>;
}

function Content() {
  const bag = useGoBirdieClubProfile();
  const { router } = bag;

  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [slideAnim] = useState(() => new Animated.Value(20));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 380, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 9, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const renderClubCard = (clubId: TrackmanClubId) => (
    <ClubCard
      key={clubId}
      clubId={clubId}
      activeClub={bag.activeClub}
      def={bag.personalizedDefaults[clubId]}
      manualRow={bag.modeLocal[clubId]}
      localRow={bag.local[clubId]}
      generated={bag.anchor.clubs[clubId]}
      profileInputMode={bag.mode}
      manualFieldOrder={bag.fieldOrder}
      activeFieldIssues={bag.activeFieldIssues}
      shotShape={bag.shotShapeByClub[clubId]}
      distanceUnit={bag.distanceUnit}
      fadeAnim={fadeAnim}
      onSetActiveClub={bag.setActiveClub}
      onChangeField={bag.changeField}
      onSelectShape={bag.selectShape}
      onSaveClub={bag.saveClub}
      onResetClub={bag.resetClub}
      onRemoveFromBag={bag.removeFromBag}
    />
  );

  const renderClubGroup = (group: ClubGroup) => {
    const ids = group.ids.filter((id) => isClubInBag(id, bag.clubsInBag));
    if (ids.length === 0) return null;
    return (
      <ClubGroupBlock key={group.title} title={group.title} fadeAnim={fadeAnim}>
        {ids.map(renderClubCard)}
      </ClubGroupBlock>
    );
  };

  return (
    <GoBirdieClubProfileBg edges={["top", "bottom", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.fill}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          overScrollMode="never"
        >
          <GlobalHeader label="GoBirdie Bag" />

          <ModeSelector
            fadeAnim={fadeAnim}
            slideAnim={slideAnim}
            onOpenAboutCarryOnly={() => router.push("../screens/screens_components/AboutCarryOnly")}
            onOpenClubProfileControls={() =>
              router.push({
                pathname: "../screens/screens_components/ClubProfileControls",
                params: { editor: "anchor" },
              })
            }
          />

          {CLUB_GROUPS.map(renderClubGroup)}

          <CtaBtn label="Save changes" onPress={bag.save} style={{ marginBottom: SPACING.xl }} />

          <ClubProfileFootnote />
          <View style={styles.bottomPad} />
        </ScrollView>
      </KeyboardAvoidingView>
    </GoBirdieClubProfileBg>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: {
    paddingHorizontal: SPACING.sm,
    paddingTop: Platform.OS === "ios" ? 16 : SPACING.lg,
    paddingBottom: 36,
  },
  bottomPad: { height: 32 },
});
