import React from "react";
import { Animated, StyleSheet, View } from "react-native";
import { C } from "../../constants/theme";

type Props = {
  opacity: Animated.Value;
  count: number;
  activeIndex: number;
};

export default function CarouselDots({ opacity, count, activeIndex }: Props) {
  return (
    <Animated.View pointerEvents="none" style={[styles.calibrationDotsRow, { opacity }]}>
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={[styles.calibrationDot, i === activeIndex && styles.calibrationDotActive]}
        />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  calibrationDotsRow: {
    position: "absolute",
    bottom: 124,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    zIndex: 6,
  },

  calibrationDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.22)",
  },

  calibrationDotActive: {
    width: 22,
    backgroundColor: C.h.mint,
    boxShadow: "0 0 8px rgba(78, 217, 152, 0.55)",
  },
});
