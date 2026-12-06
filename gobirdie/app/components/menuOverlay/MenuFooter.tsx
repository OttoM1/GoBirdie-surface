import React from "react";
import { Animated, StyleSheet, Text } from "react-native";

type Props = {
  opacity: Animated.Value;
  appVersion: string;
};

/** Credits + version line pinned to the bottom of the menu. */
export default function MenuFooter({ opacity, appVersion }: Props) {
  return (
    <Animated.View style={[styles.footerCopy, { opacity }]}>
      <Text style={styles.legalLinkText}>Engineered by Aerodynamics</Text>
      <Text style={styles.footerMuted}>GoBirdie v{appVersion}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  footerCopy: {
    position: "absolute",
    bottom: 0,
    left: 0,
    textAlign: "center",
    width: "100%",
    paddingBottom: 80,
    marginTop: "auto",
  },
  footerMuted: {
    color: "rgba(255,255,255,0.36)",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 18,
    letterSpacing: 2,
  },
  legalLinkText: {
    color: "rgb(118, 255, 216)",
    fontSize: 12,
    lineHeight: 12,
    textAlign: "center",
    fontFamily: "System",
    fontWeight: "200",
    fontStyle: 'italic',
    letterSpacing: 1.4,
  },
});
