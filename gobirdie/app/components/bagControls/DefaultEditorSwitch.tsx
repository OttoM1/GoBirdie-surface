import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { HapticPressable } from '@/components/haptic-tab';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BORDER_RADIUS, C, SPACING, TM, f } from '@/app/constants/theme';
import type { ProfileEditorMode } from '@/app/lib/clubProfileEditor';

/** Settings-only switch: which bag (GoBirdie anchor or Trackman) powers the caddie. */
export function DefaultEditorSwitch({
  value,
  onChange,
}: {
  value: ProfileEditorMode;
  onChange: (mode: ProfileEditorMode) => void;
}) {
  const anchor = value === 'anchor';
  const trackman = value === 'trackman';

  return (
    <View style={styles.defaultEditorWrap}>
      <View style={styles.segmentedWrap}>
        <SafeBlurFill intensity={8} tint="dark" />

        <View style={[styles.segmentActive, { left: anchor ? 6 : '50%' }]} />

        <HapticPressable
          waterPress={false}
          haptic={false}
          style={styles.segmentButton}
          onPress={() => onChange('anchor')}
          accessibilityRole="button"
          accessibilityState={{ selected: anchor }}
          accessibilityLabel="Default to GoBirdie profile"
        >
          <View style={anchor ? styles.segmentIconActive : styles.segmentIcon} />
          <View>
            <Text style={anchor ? styles.segmentTextActive : styles.segmentText}>GoBirdie</Text>
            <Text style={styles.segmentSub}>Carry & anchor</Text>
          </View>
        </HapticPressable>

        <HapticPressable
          waterPress={false}
          haptic={false}
          style={styles.segmentButton}
          onPress={() => onChange('trackman')}
          accessibilityRole="button"
          accessibilityState={{ selected: trackman }}
          accessibilityLabel="Default to Trackman profile"
        >
          <View style={trackman ? styles.segmentIconTrackman : styles.segmentIcon} />
          <View>
            <Text style={trackman ? styles.segmentTextActive : styles.segmentText}>Monitor</Text>
            <Text style={styles.segmentSub}>Launch data</Text>
          </View>
        </HapticPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  defaultEditorWrap: {
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  segmentedWrap: {
    height: 72,
    borderRadius: BORDER_RADIUS.pill,
    backgroundColor: 'rgba(2, 2, 2, 0.2)',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: 'rgba(125, 155, 146, 0.2)',
    flexDirection: 'row',
    boxShadow: 'inset 0 0 5px rgba(0, 255, 170, 0.48)',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  segmentActive: {
    position: 'absolute',
    width: '48%',
    top: 6,
    bottom: 6,
    borderRadius: BORDER_RADIUS.pill,
    backgroundColor: 'rgba(43, 248, 224, 0.06)',
    boxShadow: 'inset 0 0 7px rgba(21, 254, 215, 0.63)',
  },
  segmentButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    zIndex: 2,
  },
  segmentIconActive: {
    width: 10,
    height: 10,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: C.h.mint,
  },
  segmentIconTrackman: {
    width: 10,
    height: 10,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: TM.orange,
  },
  segmentIcon: {
    width: 10,
    height: 10,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  segmentTextActive: {
    color: C.h.titleWhite,
    fontSize: 15,
    fontFamily: f.l,
  },
  segmentText: {
    color: 'rgba(255, 255, 255, 0.48)',
    fontSize: 15,
    fontFamily: f.l,
  },
  segmentSub: {
    color: 'rgba(255, 255, 255, 0.38)',
    fontSize: 11,
    marginTop: 2,
    fontFamily: f.l,
  },
});
