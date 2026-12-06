import React, { useEffect, useState, useMemo } from 'react';
import { StyleSheet, View, Animated, useAnimatedValue, Dimensions, StyleProp, ViewStyle } from 'react-native';
import { C } from '@/app/constants/theme';
interface FloatingParticlesProps {
  /** Total number of particles to render. Default is 25. */
  particleCount?: number;
  /** Custom styles to override or add to the absolute container. */
  style?: StyleProp<ViewStyle>;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Color palette requested: Mint green, pastel green, and blue mint
const PARTICLE_COLORS = [C.h.mint, C.h.baby, C.h.r];

const Particle = React.memo(() => {
  const animationProgress = useAnimatedValue(0);

  // Generate random static properties per particle so they look unique
  const [config] = useState(() => {
    const size = Math.random() * 3 + 1; // Small size: 3px to 8px
    return {
      size,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      initialX: Math.random() * SCREEN_WIDTH,
      initialY: Math.random() * SCREEN_HEIGHT,
      driftX: (Math.random() - 0.5) * 60, // Local horizontal drift
      driftY: -(Math.random() * 120 + 80), // Move upward by 80 to 200 points
      duration: Math.random() * 6000 + 5000, // Duration between 5s and 11s
      maxOpacity: Math.random() * 0.3 + 0.2, // Subtle opacity: 0.2 to 0.6
    };
  });

  useEffect(() => {
    let active = true;

    const startDrift = () => {
      if (!active) return;
      animationProgress.setValue(0);

      Animated.timing(animationProgress, {
        toValue: 1,
        duration: config.duration,
        useNativeDriver: true,
        isInteraction: false, // Prevents blocking navigation transitions
      }).start(({ finished }) => {
        // Only loop again if the animation finished naturally and we're still mounted.
        if (finished && active) startDrift();
      });
    };

    // Stagger the initial start times so they don't all fade in at once
    const initialTimeout = setTimeout(startDrift, Math.random() * 5000);

    return () => {
      active = false;
      clearTimeout(initialTimeout);
      animationProgress.stopAnimation();
    };
  }, [animationProgress, config.duration]);

  // Interpolate movement paths based on the 0 -> 1 progress timeline
  const translateY = animationProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, config.driftY],
  });

  const translateX = animationProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, config.driftX],
  });

  // Soft fade in at the start, soft fade out before resetting
  const opacity = animationProgress.interpolate({
    inputRange: [0, 0.2, 0.8, 1],
    outputRange: [0, config.maxOpacity, config.maxOpacity, 0],
  });

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          width: config.size,
          height: config.size,
          borderRadius: config.size / 2,
          backgroundColor: config.color,
          left: config.initialX,
          top: config.initialY,
          opacity,
          transform: [{ translateX }, { translateY }],
        },
      ]}
    />
  );
});

Particle.displayName = 'Particle';

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  particleCount = 10,
  style,
}) => {
  const particles = useMemo(
    () => Array.from({ length: particleCount }, (_, i) => <Particle key={i} />),
    [particleCount]
  );

  return (
    <View style={[styles.container, style]} pointerEvents="none">
      {particles}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'transparent',
    zIndex: 0,
  },
  particle: {
    position: 'absolute',
  },
});