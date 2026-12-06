import React from 'react';
import { Animated, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HapticPressable } from '@/components/haptic-tab';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BagControlsHeader } from '@/app/components/bagControls/BagControlsHeader';
import { CLUB_GRID_GAP, ClubSelectionCard } from '@/app/components/bagControls/ClubSelectionCard';
import { DefaultEditorSwitch } from '@/app/components/bagControls/DefaultEditorSwitch';
import { BORDER_RADIUS, SPACING, f } from '@/app/constants/theme';
import { useClubBagControls } from '@/app/hooks/useClubBagControls';
import { isClubInBag, TRACKMAN_CLUB_IDS } from '@/app/lib/trackmanProfile';
import { CtaBtn } from './CtaBtn';

type ClubProfileControlsProps = {
  context?: 'settings';
  embedded?: boolean;
};

export default function ClubProfileControls({
  context,
  embedded = false,
}: ClubProfileControlsProps = {}) {
  const insets = useSafeAreaInsets();
  const bag = useClubBagControls({ context, embedded });

  const controlsContent = (
    <ScrollView
      bounces={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
      scrollEnabled={!embedded}
    >
      <BagControlsHeader bagClubCount={bag.bagClubCount} />

      {bag.isSettings ? (
        <DefaultEditorSwitch value={bag.defaultEditor} onChange={bag.setDefaultEditor} />
      ) : (
        <View style={styles.actionRow} />
      )}

      <View style={styles.clubGrid}>
        {TRACKMAN_CLUB_IDS.map((id) => (
          <ClubSelectionCard
            key={id}
            clubId={id}
            selected={isClubInBag(id, bag.clubsInBag)}
            onToggle={() => bag.toggleClub(id)}
          />
        ))}
      </View>

      <Text style={styles.footer}>
        Only clubs in your bag appear on the profile screens and power the caddie when this bag is active.
      </Text>

      {!embedded ? (
        <View style={styles.saveWrap}>
          <CtaBtn label="Save Changes" onPress={bag.dismiss} style={styles.saveCta} />
        </View>
      ) : null}
    </ScrollView>
  );

  if (embedded) {
    return (
      <View style={styles.embeddedRoot}>
        <SafeBlurFill intensity={0} tint="dark" />

        <View style={styles.embeddedSheet}>
          <SafeBlurFill intensity={0} tint="dark" />
          {controlsContent}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <HapticPressable
        style={styles.backdrop}
        onPress={bag.dismiss}
        haptic={false}
        accessibilityRole="button"
        accessibilityLabel="Close club profile controls"
      />
            <SafeBlurFill intensity={0} tint="dark" />


      <Animated.View
        style={[
          styles.sheet,
          {
            marginBottom: Math.max(insets.bottom, SPACING.md),
            opacity: bag.fade,
            transform: [{ translateY: bag.slide }],
          },
        ]}
      >
        {controlsContent}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 1)',
  },
  sheet: {
    marginHorizontal: 4,
    overflow: 'hidden',
    maxHeight: '82%',
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: StyleSheet.hairlineWidth * 2,
    padding: 8,

    borderColor: 'rgba(203, 203, 203, 0.15)',
    //boxShadow: 'inset 0 0 6px rgba(254, 254, 254, 0.68)',
    backgroundColor: 'rgba(0, 1, 3, 0.55)',
  },
  embeddedRoot: {
    marginTop: SPACING.md,

  },
  embeddedSheet: {
    overflow: 'hidden',
        padding: 6,
/*
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    boxShadow: 'inset 0 0 8px rgba(107, 113, 115, 0.47)',
    backgroundColor: 'rgba(0, 0, 0, 0.29)',
*/
  },
  scroll: {
    paddingHorizontal: SPACING.xs,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  actionRow: {
    marginBottom: SPACING.md,
  },
  clubGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: CLUB_GRID_GAP,
    marginBottom: SPACING.lg,
  },
  footer: {
    fontSize: 12,
    marginBottom: SPACING.lg,
    textAlign: 'center',
    lineHeight: 18,

    fontFamily: f.x,
    fontWeight: '200',
    color: 'rgb(223, 223, 223)',
  },
  saveWrap: {
    alignItems: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  saveCta: {
    marginTop: 0,
  },
});
