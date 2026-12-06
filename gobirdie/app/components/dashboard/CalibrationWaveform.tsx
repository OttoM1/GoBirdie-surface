import React, { useEffect, useMemo } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import { C } from "../../constants/theme";

/**
 * 12 signal bars that breathe independently — "machine listening" aesthetic.
 * Deterministic heights/durations so there's no random jitter on re-render.
 */
const WAVEFORM_HEIGHTS  = [0.74, 0.38, 0.88, 0.32, 0.82, 0.42, 0.62, 0.42, 0.88, 0.36, 0.72, 0.51];
const WAVEFORM_DURATIONS = [680,  820,  560,  900,  740,  620,  960,  780,  640,  880,  720,  840];

type Props = {
  color: string;
};

export default function CalibrationWaveform(_props: Props) {
  const bars = useMemo(
    () => WAVEFORM_HEIGHTS.map(h => new Animated.Value(h * 0.4)),
    []
  );

  useEffect(() => {
    const anims = bars.map((bar, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(bar, {
            toValue: WAVEFORM_HEIGHTS[i],
            duration: WAVEFORM_DURATIONS[i],
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(bar, {
            toValue: 0.14 + (i % 3) * 0.08,
            duration: Math.round(WAVEFORM_DURATIONS[i] * 1.3),
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      )
    );

    const timers = anims.map((anim, i) =>
      setTimeout(() => anim.start(), i * 65),
    );
    return () => {
      timers.forEach(clearTimeout);
      anims.forEach((a) => a.stop());
    };
  }, [bars]);

  return (
    <View style={styles.waveformContainer}>
      {bars.map((bar, i) => (
        <Animated.View
          key={i}
          style={[
            styles.waveformBar,
            {
              backgroundColor: C.h.mint,
              opacity: 0.55 + (i % 4) * 0.08,
              transform: [{ scaleY: bar }],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  waveformContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2.2,
    height: 24,
    marginRight: 10,
  },

  waveformBar: {
    width: 1.4,
    height: 20,
    borderRadius: 1,
    // scaleY applied dynamically via Animated
  },
});
