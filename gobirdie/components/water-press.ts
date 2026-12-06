import { useCallback, useMemo } from 'react';
import { Animated, useAnimatedValue, type ViewStyle } from 'react-native';

/** Squash on press — wider + flatter, like a water droplet landing. */
export const WATER_SQUASH = {
  scaleX: .98,
  scaleY: 1.03,
} as const;

/** Press-in: quick, damped settle. Press-out: elastic rebound with overshoot. */
export const WATER_PRESS_SPRING = {
  in: { tension: 260, friction: 16 },
  out: { tension: 28, friction: 4.5 },
} as const;

export type WaterPressHandlers = {
  onPressIn: () => void;
  onPressOut: () => void;
};

export function runWaterPressIn(
  scaleX: Animated.Value,
  scaleY: Animated.Value,
): Animated.CompositeAnimation {
  return Animated.parallel([
    Animated.spring(scaleX, {
      toValue: WATER_SQUASH.scaleX,
      ...WATER_PRESS_SPRING.in,
      useNativeDriver: true,
    }),
    Animated.spring(scaleY, {
      toValue: WATER_SQUASH.scaleY,
      ...WATER_PRESS_SPRING.in,
      useNativeDriver: true,
    }),
  ]);
}

export function runWaterPressOut(
  scaleX: Animated.Value,
  scaleY: Animated.Value,
): Animated.CompositeAnimation {
  return Animated.parallel([
    Animated.spring(scaleX, {
      toValue: 1,
      ...WATER_PRESS_SPRING.out,
      useNativeDriver: true,
    }),
    Animated.spring(scaleY, {
      toValue: 1,
      ...WATER_PRESS_SPRING.out,
      useNativeDriver: true,
    }),
  ]);
}

/** Per-instance squash/rebound for buttons, links, and focused inputs. */
export function useWaterPressAnim(disabled = false): {
  animatedStyle: Animated.WithAnimatedValue<Pick<ViewStyle, 'transform'>>;
  handlers: WaterPressHandlers;
} {
  const scaleX = useAnimatedValue(1);
  const scaleY = useAnimatedValue(1);

  const onPressIn = useCallback(() => {
    if (disabled) return;
    runWaterPressIn(scaleX, scaleY).start();
  }, [disabled, scaleX, scaleY]);

  const onPressOut = useCallback(() => {
    if (disabled) return;
    runWaterPressOut(scaleX, scaleY).start();
  }, [disabled, scaleX, scaleY]);

  const animatedStyle = useMemo(
    () => ({
      transform: [{ scaleX }, { scaleY }],
    }),
    [scaleX, scaleY],
  );

  return {
    animatedStyle,
    handlers: { onPressIn, onPressOut },
  };
}
