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
import { BORDER_RADIUS, C, TM, SPACING, f } from '@/app/constants/theme';

export type TrackmanIconName =
  | 'arrow-right'
  | 'crosshairs-gps'
  | 'calculator-variant'
  | 'plus';

export type TrackmanButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: TrackmanIconName;
  /** Subtle breathing pulse on the button frame. */
  pulse?: boolean;
  waterPress?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function TrackmanButton({
  label,
  onPress,
  disabled = false,
  icon,
  pulse = false,
  waterPress = false,
  style,
  accessibilityLabel,
}: TrackmanButtonProps) {
  const breath = useAnimatedValue(0);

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

  return (
    <Animated.View
      style={[
        styles.frame,
        !icon && styles.frameInline,
        disabled && styles.frameDisabled,
        pulseStyle,
        style,
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled}
        waterPress={true}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled }}
        style={({ pressed }) => [
          styles.pressable,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <LinearGradient
          colors={['rgba(0, 0, 0, 0.3)', 'rgba(0, 0, 0, 0.3)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.gradient,
            icon ? styles.gradientWithIcon : styles.gradientTextOnly,
          ]}
        >
          <SafeBlurFill intensity={icon ? 8 : 6} tint="dark" />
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

export default TrackmanButton;

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    borderRadius: BORDER_RADIUS.pill,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: 'rgba(255, 118, 54, 0.6)',
    boxShadow: 'inset  0 0 14px rgba(255, 82, 25, 0.7)',
  },
  frameInline: {
    marginTop: SPACING.lg + 8,
    borderColor: 'rgba(255, 118, 54, 0.6)',
    boxShadow: 'inset  0 0 14px rgba(255, 82, 25, 0.7)',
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
    color: TM.orange,
    fontSize: 14,
    fontFamily: f.x,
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
