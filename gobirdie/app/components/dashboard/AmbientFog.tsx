import React, { useCallback, useState } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { useActiveScreenEffect } from "../../hooks/useActiveScreenEffect";

export default function AmbientFog() {
  const [x2] = useState(() => new Animated.Value(0));

  useActiveScreenEffect(useCallback(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(x2, { toValue: -10, duration: 26000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(x2, { toValue: 6, duration: 26000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ])
    );
    const timer = setTimeout(() => loop.start(), 5200);
    return () => {
      clearTimeout(timer);
      loop.stop();
    };
  }, [x2]));

  return (
    <View style={[StyleSheet.absoluteFill, styles.fogRoot]} pointerEvents="none">
      {/* Cool blue fog — lower zone */}
      <Animated.View
        pointerEvents="none"
        style={[styles.blueLayer, { transform: [{ translateX: x2 }] }]}
      >
        <LinearGradient
          colors={["transparent", "rgba(0, 190, 255, 0.011)", "transparent"]}
          start={{ x: 0.65, y: 0 }}
          end={{ x: 0.35, y: 1 }}
          style={styles.fill}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  fogRoot: {
    zIndex: 0,
    elevation: 0,
  },
  blueLayer: {
    position: "absolute",
    top: "54%",
    left: -20,
    right: -20,
    height: "32%",
  },
  fill: { flex: 1 },
});
