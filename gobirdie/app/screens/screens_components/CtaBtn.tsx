import React, { useEffect } from 'react';
import {
  Animated,
  useAnimatedValue,
  Easing,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeBlurFill } from '@/components/SafeBlur';
import { HapticPressable as Pressable } from '@/components/haptic-tab';
import { useWaterPressAnim } from '@/components/water-press';
import { BORDER_RADIUS, C, SPACING, f } from '@/app/constants/theme';

export type CtaIconName =
  | 'arrow-right'
  | 'crosshairs-gps'
  | 'calculator-variant'
  | 'plus';

export type CtaBtnProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: CtaIconName;
  /** Subtle breathing pulse on the button frame. */
  pulse?: boolean;
  waterPress?: boolean;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function CtaBtn({
  label,
  onPress,
  disabled = false,
  icon,
  pulse = false,
  waterPress = true,
  haptic = true,
  style,
  accessibilityLabel,
}: CtaBtnProps) {
  const breath = useAnimatedValue(0);
  const { animatedStyle: waterStyle, handlers: waterHandlers } = useWaterPressAnim(
    disabled || !waterPress,
  );

  useEffect(() => {
    if (!pulse || disabled) {
      breath.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(breath, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [breath, disabled, pulse]);

  const pulseStyle =
    pulse && !disabled
      ? {
          transform: [
            {
              translateY: breath.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -1],
              }),
            },
            {
              scale: breath.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 1.026],
              }),
            },
          ],
        }
      : undefined;

  const activeColors = icon
    ? (['rgba(37, 255, 164, 0.18)', 'rgba(0,255,204,0.07)', 'rgba(18,243,160,0.14)'] as const)
    : ([
        'rgba(2, 40, 24, 0.36)',
        'rgba(2, 41, 34, 0.39)',
        'rgba(2, 45, 40, 0.38)',
      ] as const);

  const disabledColors = ['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.03)'] as const;

  return (
    <Animated.View
      style={[
        styles.frame,
        !icon && styles.frameInline,
        disabled && styles.frameDisabled,
        pulseStyle,
        waterPress ? waterStyle : undefined,
        style,
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled}
        waterPress={false}
        haptic={false}
        onPressIn={waterPress ? waterHandlers.onPressIn : undefined}
        onPressOut={waterPress ? waterHandlers.onPressOut : undefined}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled }}
        style={({ pressed }) => [
          styles.pressable,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <LinearGradient
          colors={disabled ? disabledColors : activeColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.gradient,
            icon ? styles.gradientWithIcon : styles.gradientTextOnly,
          ]}
        >
          <SafeBlurFill intensity={icon ? 10 : 8} tint="dark" />
          {icon ? (
            <MaterialCommunityIcons
              name={icon}
              size={20}
              color={disabled ? 'rgba(255,255,255,0.35)' : C.h.mint}
            />
          ) : null}
          <Text style={[styles.label, disabled && styles.labelDisabled]}>
            {label}
          </Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

export default CtaBtn;

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    borderRadius: BORDER_RADIUS.pill,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: 'rgba(111, 242, 181, 0.7)',
    boxShadow: 'inset 0 0 14px rgba(0,255,183,0.5)',
  },
  frameInline: {
    marginTop: SPACING.lg + 8,
    borderColor: 'rgba(105, 241, 178, 0.82)',
    boxShadow: 'inset 0 0 14px rgba(0, 255, 183, 0.6)',
  },
  frameDisabled: {
    borderColor: 'rgba(255,255,255,0.1)',
    boxShadow: 'none',
  },
  pressable: {
    width: '100%',
    position: 'relative',
    zIndex: 1,
  },
  gradient: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientWithIcon: {
    minHeight: 58,
    flexDirection: 'row',
    gap: 9,
  },
  gradientTextOnly: {
    paddingVertical: SPACING.sm + 4,
  },
  label: {
    color: '#f2fff9',
    fontSize: 14,
    fontFamily: f.l,
    letterSpacing: 0.6,
  },
  labelDisabled: {
    color: 'rgba(255,255,255,0.35)',
    fontFamily: f.ml,
  },
  pressed: {
    opacity: 1,
  },
});
