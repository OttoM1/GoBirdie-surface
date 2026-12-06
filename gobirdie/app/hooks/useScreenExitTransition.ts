import { useCallback, useRef } from 'react';
import { Animated, useAnimatedValue, Easing } from 'react-native';
import { SCREEN_MOTION } from '../lib/screenTransitions';

export function useScreenExitTransition(
  duration = SCREEN_MOTION.EXIT_MS,
) {
  const opacity = useAnimatedValue(1);
  const translateY = useAnimatedValue(0);
  const isExiting = useRef(false);

  const runExitThen = useCallback(
    (action: () => void, exitDuration = duration) => {
      if (isExiting.current) return;
      isExiting.current = true;

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: exitDuration,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -SCREEN_MOTION.SLIDE_PX * 0.5,
          duration: exitDuration,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          action();
          return;
        }
        isExiting.current = false;
      });
    },
    [duration, opacity, translateY],
  );

  const shellStyle = {
    flex: 1 as const,
    opacity,
    transform: [{ translateY }],
  };

  return { runExitThen, shellStyle };
}
