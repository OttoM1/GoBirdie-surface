import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BORDER_RADIUS, C, SPACING, UI, f } from '@/app/constants/theme';
import { MAX_BAG_CLUBS } from '@/app/lib/trackmanProfile';

export function BagControlsHeader({ bagClubCount }: { bagClubCount: number }) {
  return (
    <View style={styles.headerRow}>
      <View style={styles.headerCopy}>
        <Text style={styles.headerTitle}>Club & Bag Controls</Text>
        <Text style={styles.headerSubtitle}>Add the clubs that you have in your bag.</Text>
      </View>

      <View style={styles.headerBadge}>
        <Text style={styles.headerBadgeCount}>
          {bagClubCount} / {MAX_BAG_CLUBS}
        </Text>
        <Text style={styles.headerBadgeLabel}>ACTIVE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sd,
    marginBottom: SPACING.lg,
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
    paddingTop: 2,
  },
  headerTitle: {
    fontFamily: f.x,
    fontSize: 22,
    lineHeight: 28,
    color: UI.text.primary,
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontFamily: f.l,
    fontSize: 13,
    fontWeight: '200',
    lineHeight: 18,
    color: UI.text.secondary,
  },
  headerBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.sd,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: StyleSheet.hairlineWidth * 2,
    boxShadow: 'inset 0 0 4px rgba(26, 221, 152, 0.5)',
    borderColor: 'rgba(74, 235, 160, 0.52)',
    backgroundColor: 'rgba(60, 184, 126, 0.06)',
    minWidth: 64,
  },
  headerBadgeCount: {
    fontFamily: f.x,
    fontSize: 15,
    lineHeight: 20,
    color: C.h.mint,
  },
  headerBadgeLabel: {
    fontFamily: f.ml,
    fontSize: 9,
    letterSpacing: 1.2,
    color: C.h.mint,
    marginTop: 2,
  },
});
