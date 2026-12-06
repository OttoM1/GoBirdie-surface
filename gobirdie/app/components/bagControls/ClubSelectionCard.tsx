import React from 'react';
import { useWindowDimensions, Image, StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { HapticPressable } from '@/components/haptic-tab';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BORDER_RADIUS, SPACING, UI, f } from '@/app/constants/theme';
import type { TrackmanClubId } from '@/app/lib/trackmanProfile';

const CLUB_IMAGES = {
  wood: require('@/app/ui_assets/wood.png'),
  iron: require('@/app/ui_assets/iron.png'),
  wedge: require('@/app/ui_assets/wedge.png'),
} as const;

const SHEET_H_PAD = SPACING.md * 2 + 16;
export const CLUB_GRID_GAP = SPACING.md;

function clubImage(id: TrackmanClubId) {
  if (id === 'Driver' || id.endsWith('-Wood') || id === 'Hybrid') return CLUB_IMAGES.wood;
  if (id.endsWith('-iron')) return CLUB_IMAGES.iron;
  return CLUB_IMAGES.wedge;
}

function displayClubName(id: TrackmanClubId): string {
  if (id.endsWith('-iron')) return id.replace('-iron', '-Iron');
  return id;
}

export function ClubSelectionCard({
  clubId,
  selected,
  onToggle,
}: {
  clubId: TrackmanClubId;
  selected: boolean;
  onToggle: () => void;
}) {
  const { width, fontScale } = useWindowDimensions();
  const columns = fontScale >= 1.8 ? 1 : fontScale >= 1.3 ? 2 : 3;
  const cardWidth = (Math.min(width, 680) - SHEET_H_PAD - CLUB_GRID_GAP * (columns - 1)) / columns;
  return (
    <HapticPressable
      waterPress={false}
      haptic={false}
      onPress={onToggle}
      style={[styles.clubCard, { width: cardWidth, minHeight: columns === 1 ? 88 : cardWidth * 1.1 }, selected && styles.clubCardSelected]}
      accessibilityRole="button"
      accessibilityLabel={`${displayClubName(clubId)} ${selected ? 'in bag' : 'not in bag'}`}
      accessibilityState={{ selected }}
    >
      <SafeBlurFill intensity={0} tint="dark" />

      <View style={styles.clubCardInner}>
        <Text style={styles.clubCardLabel}>
          {displayClubName(clubId)}
        </Text>

        {selected ? (
          <View style={styles.clubCardCheck}>
            <MaterialCommunityIcons name="check" size={11} color="rgb(30, 255, 187)" />
          </View>
        ) : null}

        <View style={styles.clubImageWrap}>
          <Image source={clubImage(clubId)} style={styles.clubImg} resizeMode="contain" />
        </View>
      </View>
    </HapticPressable>
  );
}

const styles = StyleSheet.create({
  clubCard: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    overflow: 'hidden',
    padding: 3,
    backgroundColor: 'rgba(4, 4, 4, 0.63)',
    boxShadow: 'inset 0 0 6px rgba(226, 226, 226, 0.4)',
  },
  clubCardSelected: {
    borderColor: 'rgba(79, 255, 199, 0.46)',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    boxShadow: 'inset 0 0 6px rgba(18, 224, 176, 0.74)',
  },
  clubCardInner: {
    flex: 1,
    paddingTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  clubCardLabel: {
    fontFamily: f.m,
    fontSize: 11,
    lineHeight: 14,
    color: UI.text.primary,
    paddingRight: 18,
  },
  clubCardCheck: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: ' rgba(40, 255, 180, 0.89)',
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  clubImageWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xs,
  },
  clubImg: {
    width: '88%',
    height: 46,
    opacity: 0.72,
  },
});
