import React from "react";
import { Animated, StyleSheet } from "react-native";
import GlobalHeader from "@/components/GlobalHeader";

type Props = {
  opacity: Animated.Value;
  translateY: Animated.Value;
};

/** Fading / sliding "Simulator Bag" screen header. */
export default function TrackmanHeader({ opacity, translateY }: Props) {
  return (
    <Animated.View
      style={[
        styles.header,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      <GlobalHeader label="LM Bag" />

      {/**
      <Text style={styles.title}>
        Launch<Text style={styles.brandTrack}>Sim Bag</Text>
      </Text>
      */}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: { marginTop: 0,  maxWidth: "100%" },
});
