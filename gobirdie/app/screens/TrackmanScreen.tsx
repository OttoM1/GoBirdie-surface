import React, { useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewInstance,
} from "react-native";
import TrackmanBg from "@/components/backgrounds/TrackmanBg";
import { SPACING } from "../constants/theme";
import { isClubInBag, type TrackmanClubId } from "../lib/trackmanProfile";
import { useTrackmanProfile } from "../hooks/useTrackmanProfile";
import TrackmanButton from "./screenComponents/TrackmanButton";
import TrackmanHeader from "../components/trackman/TrackmanHeader";
import GroupSection from "../components/trackman/GroupSection";
import OverviewCarousel from "../components/trackman/OverviewCarousel";
import DriverMetricsPage from "../components/trackman/DriverMetricsPage";
import CarryGroupPage from "../components/trackman/CarryGroupPage";
import ClubInspectorPage from "../components/trackman/ClubInspectorPage";
import ClubCard from "../components/trackman/ClubCard";
import TrackmanFootnote from "../components/trackman/TrackmanFootnote";
import { CLUB_GROUPS, type ClubGroup } from "../components/trackman/trackmanTheme";

import { ProfileLoadBoundary } from "../components/ProfileLoadBoundary";

export default function TrackmanScreen() {
  return <ProfileLoadBoundary><Content /></ProfileLoadBoundary>;
}

function Content() {
  const tm = useTrackmanProfile();
  const overviewScrollRef = useRef<ScrollViewInstance>(null);

  const renderClubCard = (clubId: TrackmanClubId) => (
    <ClubCard
      key={clubId}
      clubId={clubId}
      opacity={tm.fadeAnim}
      isActive={tm.activeClub === clubId}
      hasOverride={tm.hasOverride(clubId)}
      def={tm.personalizedDefaults[clubId]}
      row={tm.local[clubId]}
      distanceUnit={tm.distanceUnit}
      fieldIssuesByField={tm.activeFieldIssues}
      onToggle={() => tm.toggleClub(clubId)}
      onChangeField={(field, v) => tm.changeField(clubId, field, v)}
      onSave={tm.saveClub}
      onReset={() => tm.resetClub(clubId)}
      onRemoveFromBag={() => tm.removeFromBag(clubId)}
    />
  );

  const renderBagClubGroup = (group: ClubGroup) => {
    const ids = group.ids.filter((id) => isClubInBag(id, tm.clubsInBag));
    if (ids.length === 0) return null;
    return (
      <GroupSection key={group.title} title={group.title} opacity={tm.fadeAnim}>
        {ids.map(renderClubCard)}
      </GroupSection>
    );
  };

  return (
    <TrackmanBg edges={["top", "bottom", "left", "right"]}>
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
          <TrackmanHeader opacity={tm.fadeAnim} translateY={tm.slideAnim} />

          <GroupSection title="Anchor Profile Overview" opacity={tm.fadeAnim}>
            <OverviewCarousel
              opacity={tm.fadeAnim}
              scrollRef={overviewScrollRef}
              pageWidth={tm.overviewViewportWidth}
              activePage={tm.overviewPage}
              onScrollEnd={tm.onOverviewScrollEnd}
            >
              <DriverMetricsPage def={tm.personalizedDefaults.Driver} row={tm.local.Driver} />
              {tm.carryGroups.map((g, i) => (
                <CarryGroupPage
                  key={String(i)}
                  label={g.label}
                  ids={g.ids}
                  local={tm.local}
                  personalizedDefaults={tm.personalizedDefaults}
                  distanceUnit={tm.distanceUnit}
                />
              ))}
              <ClubInspectorPage
                bagClubIds={tm.bagClubIds}
                inspectedClub={tm.inspectedClub}
                onInspect={tm.setInspectedClub}
                def={tm.personalizedDefaults[tm.inspectedClub]}
                row={tm.local[tm.inspectedClub]}
                distanceUnit={tm.distanceUnit}
                hasCustom={tm.hasOverride(tm.inspectedClub)}
              />
            </OverviewCarousel>

            <TrackmanButton
              onPress={tm.openClubProfileControls}
              style={styles.controlsOpenBtn}
              accessibilityLabel="Open club profile controls"
              label="Add Clubs +"
            />
          </GroupSection>

          {CLUB_GROUPS.map(renderBagClubGroup)}

          <TrackmanButton label="Save changes" onPress={tm.save} style={styles.saveBtn} />

          <TrackmanFootnote />
          <View style={styles.bottomPad} />
        </ScrollView>
      </KeyboardAvoidingView>
    </TrackmanBg>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scroll: {
    paddingHorizontal: SPACING.sm,
    paddingTop: Platform.OS === "ios" ? 8 : SPACING.lg,
    paddingBottom: 36,
  },
  controlsOpenBtn: {
    position: "relative",
    marginBottom: SPACING.xl,
    marginTop: SPACING.lg,
  },
  saveBtn: {
    marginBottom: SPACING.xl,
  },
  bottomPad: { height: 32 },
});
