import React from "react";
import { Animated, Image, StyleSheet, View } from "react-native";
import { SPACING } from "../../constants/theme";

type Props = {
  opacity: Animated.Value;
  scale: Animated.Value;
};

/** GoBirdie logo — first step of the entry staircase. */
export default function AuthHeader({ opacity, scale }: Props) {
  return (
    <Animated.View style={[styles.header, { opacity, transform: [{ scale }] }]}>

      <View style={styles.logoWrapper}>
        <Image source={require("@/app/ui_assets/gb-logo.png")}
          style={{ width: "100%", height: "100%", resizeMode: "cover" }}
        />
      </View>


      {/**
      <Text style={styles.title}>
        <Text style={styles.titleGo}>Go</Text>
        <Text style={styles.titleBirdie}>Birdie</Text>
      </Text>

      */}
    </Animated.View>
  );
}

// ─── Styles ───

const styles = StyleSheet.create({
  logoWrapper: {
    width: "84%",
    height: 66,
    backgroundColor: "transparent",
  },
  header: {
    alignItems: "center",
    marginBottom: SPACING.xxl,
  },
});
