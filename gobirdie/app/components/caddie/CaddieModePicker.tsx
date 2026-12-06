import React from 'react';
import { StyleSheet, Text, Pressable, View } from 'react-native';
// import { HapticPressable } from '@/components/haptic-tab';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BORDER_RADIUS, C, SPACING, f } from '@/app/constants/theme';
import { CADDIE_COLORS, CADDIE_NEON } from './caddieToastTheme';

/** "?" link to the manual caddie explainer plus the (single) mode switch. */
export function CaddieModePicker({ onAbout }: { onAbout: () => void }) {
  return (
    <>
      {/** 
      <View style={styles.aboutWrap}>
        <HapticPressable waterPress={false} style={styles.aboutButton} onPress={onAbout}>
          <Text style={styles.aboutText}>?</Text>
        </HapticPressable>
      </View>
*/}
      <View style={styles.segmentedWrap}>
        <SafeBlurFill intensity={2} tint="dark" />
        <View style={styles.segmentActive} />
        <Pressable style={styles.segmentButton}
          onPress={onAbout}
        //  disabled
        >
          <View>
            <Text style={styles.segmentTextActive}>About Manual Caddie ?</Text>
          </View>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  aboutWrap: {
    flexDirection: 'row',
    minHeight: 32,
    marginBottom: SPACING.sm,
  },
  aboutButton: {
    flex: 1,
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aboutText: {
    backgroundColor: 'transparent',
    paddingVertical: 2,
    paddingHorizontal: 11,
    borderRadius: '50%',
    boxShadow: 'inset 0 0 5px rgba(73, 255, 222, 0.57)',
    color: CADDIE_NEON,
    textAlign: 'center',
    fontFamily: f.ml,
    fontSize: 24,
  },
  segmentedWrap: {
    height: 72,
    borderRadius: BORDER_RADIUS.pill,
    backgroundColor: 'rgba(2, 2, 2, 0.2)',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: 'rgba(67, 67, 67, 0.2)',
    flexDirection: 'row',
    boxShadow: 'inset 0 0 6px rgba(122, 134, 130, 0.38)',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  segmentActive: {
    position: 'absolute',
    left: 6,
    right: 6,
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
    backgroundColor: CADDIE_NEON,
  },
  segmentTextActive: {
    color: C.h.titleWhite,
    fontSize: 15,
    fontFamily: f.m,
    fontWeight: '300'
  },
  segmentSub: {
    color: CADDIE_COLORS.muted2,
    fontSize: 11,
    marginTop: 2,
    fontFamily: f.l,
  },
});
