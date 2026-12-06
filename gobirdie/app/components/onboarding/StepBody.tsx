import React from "react";
import { Animated, StyleSheet } from "react-native";

type Props = {
  opacity: Animated.Value;
  slide: Animated.Value;
  children: React.ReactNode;
};

/** Fade + horizontal slide wrapper driven by the screen's step transition. */
export default function StepBody({ opacity, slide, children }: Props) {
  return (
    <Animated.View
      style={[
        styles.stepBody,
        {
          opacity,
          transform: [{ translateX: slide }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  stepBody: { flex: 1 },
});
