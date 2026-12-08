import React, { useMemo } from 'react';
import {
  Animated,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useNavigationContainerRef, usePathname } from 'expo-router';
import { closeToTabs } from '@/app/lib/openMenuDestination';
import { SPACING, C, TM } from '@/app/constants/theme';
import { SafeBlurFill } from '@/components/SafeBlur';
import { HapticPressable as Pressable } from '@/components/haptic-tab';
import { useWaterPressAnim } from '@/components/water-press';

export type CloseIconName = 'close' | 'arrow-back' | 'chevron-back';

function isTrackmanRoute(pathname: string): boolean {
  return pathname.includes('TrackmanScreen');
}

export type CloseBtnProps = {
  onPress?: () => void;
  icon?: CloseIconName;
  waterPress?: boolean;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  /** Override route-based Trackman accent detection. */
  isTrackman?: boolean;
};

export default function CloseBtn({
  onPress,
  icon = 'close',
  waterPress = true,
  haptic = true,
  style,
  accessibilityLabel = 'Close',
  isTrackman: isTrackmanProp,
}: CloseBtnProps) {
  const pathname = usePathname();
  const navigationRef = useNavigationContainerRef();
  const isTrackman = isTrackmanProp ?? isTrackmanRoute(pathname);
  const accent = useMemo(
    () =>
      isTrackman
        ? {
            icon: TM.orange,
            borderColor: 'rgba(227, 75, 15, 0.58)',
            boxShadow: 'inset 0 0 7px rgba(255, 98, 20, 0.62)',
          }
        : {
            icon: C.h.mint,
            borderColor: 'rgba(14, 177, 128, 0.59)',
            boxShadow: 'inset 0 0 7px rgba(0, 238, 194, 0.51)',
          },
    [isTrackman],
  );

  const { animatedStyle: waterStyle, handlers: waterHandlers } = useWaterPressAnim(
    !waterPress,
  );

  const handlePress =
    onPress ??
    (() => {
      closeToTabs(navigationRef.getRootState(), router);
    });

  return (
    <Animated.View style={[styles.wrapper, waterPress ? waterStyle : undefined, style]}>
      <Pressable
        style={[
          styles.closeButton,
          {
            borderColor: accent.borderColor,
            boxShadow: accent.boxShadow,
          },
        ]}
        onPress={handlePress}
        waterPress={false}
        haptic={false}
        onPressIn={waterPress ? waterHandlers.onPressIn : undefined}
        onPressOut={waterPress ? waterHandlers.onPressOut : undefined}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
      >
        <SafeBlurFill intensity={10} tint="dark" />
        <Ionicons name={icon} size={30} color={accent.icon} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    top: SPACING.xl,
    right: 4,
    zIndex: 5,
  },
  closeButton: {
    width: 48,
    height: 48,
    overflow: 'hidden',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.12)',
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
});
