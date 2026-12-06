import React, { ReactNode, useEffect } from 'react';
import { Animated, Easing, StyleSheet, useAnimatedValue, ViewStyle } from 'react-native';
import { SCREEN_MOTION } from '../lib/screenTransitions';

type Variant = 'default' | 'auth' | 'gate' | 'none';

type ScreenTransitionProps = {
  children: ReactNode;
  variant?: Variant;
  style?: ViewStyle;
};

export function ScreenTransition({
  children,
  variant = 'default',
  style,
}: ScreenTransitionProps) {
  const opacity = useAnimatedValue(variant === 'none' ? 1 : 0);
  const translateY = useAnimatedValue(variant === 'none' ? 0 : SCREEN_MOTION.SLIDE_PX);

  useEffect(() => {
    if (variant === 'none') return;

    const duration =
      variant === 'auth' || variant === 'gate'
        ? SCREEN_MOTION.AUTH_ENTER_MS
        : SCREEN_MOTION.ENTER_MS;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY, variant]);

  if (variant === 'none') {
    return <>{children}</>;
  }

  return (
    <Animated.View
      style={[styles.fill, style, { opacity, transform: [{ translateY }] }]}
    >
      {children}
    </Animated.View>
  );
}

type ScreenStaggerBlockProps = {
  index: number;
  children: ReactNode;
  style?: ViewStyle;
};

/** Staggered reveal for auth-flow blocks (title, choices, footer). */
export function ScreenStaggerBlock({
  index,
  children,
  style,
}: ScreenStaggerBlockProps) {
  const opacity = useAnimatedValue(0);
  const scale = useAnimatedValue(SCREEN_MOTION.STAIR_SCALE_FROM);

  useEffect(() => {
    Animated.sequence([
      Animated.delay(index * SCREEN_MOTION.STAIR_STEP_MS),
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: SCREEN_MOTION.STAIR_FADE_MS,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: Math.round(SCREEN_MOTION.STAIR_FADE_MS * 0.12),
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [index, opacity, scale]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ scale }] }]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
