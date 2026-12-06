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
// import { CtaIconName } from '@/app/screens/screens_components/CtaBtn';

export type CtaIconName =
  | ''
  | ''
  | ''
  | '';

  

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

export function CtaBtnAuth({
  label,
  onPress,
  disabled = false,
  pulse = false,
  waterPress = false,
  haptic = true,
  icon,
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
    ? (['rgba(37,255,164,0.18)', 'rgba(0,255,204,0.07)', 'rgba(18,243,160,0.14)'] as const)
    : ([
        'rgba(37, 255, 164, 0.08)',
        'rgba(0, 255, 204, 0.06)',
        'rgba(0, 255, 225, 0.08)',
      ] as const);

  const disabledColors = ['rgba(54, 54, 54, 0.07)', 'rgba(123, 123, 123, 0.03)'] as const;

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
        waterPress={true}
        haptic={true}
        //        haptic={haptic}

        disabled={disabled}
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
          <SafeBlurFill intensity={icon ? 22 : 20} tint="dark" />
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

export default CtaBtnAuth;

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    borderRadius: BORDER_RADIUS.pill,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255, 255, 255, 1)',
   borderColor: 'rgb(0, 0, 0)',
  // borderColor: 'rgba(78,217,152,0.6)',
    //boxShadow: 'inset 0 0 14px rgba(0,255,183,0.6), inset 0 0 6px rgba(162, 254, 231, 0.66)',
  },
  frameInline: {
    marginTop: SPACING.lg + 8,

   borderColor: 'rgb(0, 0, 0)',

   // borderColor: 'rgba(78,217,152,0.6)',
  // boxShadow: 'inset 0 0 14px rgba(0, 255, 183, 0.6),  0 0 8px rgba(41, 91, 79, 0.72), inset 0 0 6px rgba(162, 254, 231, 0.45)',
  },
  frameDisabled: {
    borderColor: 'rgba(66, 66, 66, 0.75)',
   // boxShadow: 'inset 0 0 14px rgba(108, 108, 108, 0.59),  0 0 10px rgba(28, 33, 33, 0.72)',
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
    paddingVertical: SPACING.lg - 4,
  },
  label: {
    color: '#000',
    fontSize: 19,
    fontFamily: f.x,
    fontWeight: '600',
    letterSpacing: 0.6,
  },
  labelDisabled: {
    color: 'rgb(0, 0, 0)',
    fontFamily: f.x,
  },
  pressed: {
    opacity: 0.78,
  },
});
