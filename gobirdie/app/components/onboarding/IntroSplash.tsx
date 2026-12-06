import React from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { C, SPACING, f } from "../../constants/theme";

type Props = {
  main: string;
  sub: string;
  canDismiss: boolean;
  onDismiss: () => void;
  textOpacity: Animated.Value;
  pulse: Animated.Value;
};

/** Auto-advancing intro snippets shown between the name gate and the flow. */
export default function IntroSplash({
  main,
  sub,
  canDismiss,
  onDismiss,
  textOpacity,
  pulse,
}: Props) {
  return (
    <SafeAreaView style={styles.fill}>
      <Pressable
        waterPress={false}
        onPress={onDismiss}
        disabled={!canDismiss}
        accessibilityRole="button"
        accessibilityLabel="Begin onboarding"
        accessibilityState={{ disabled: !canDismiss }}
        style={styles.introContainer}
      >
        {/** 
        <View style={styles.introBadge}>
          <SafeBlurFill intensity={8} tint='dark' />
           <Text key="go" style={[styles.introBadgeText, { color: C.h.r }]}>
                  Go
                </Text>
          <Text key="birdie" style={[styles.introBadgeText, { color: C.h.titleWhite }] }>
                  Birdie
          </Text>
         
      </View>
*/}

        <Animated.View
          style={[styles.introContent, { opacity: textOpacity }]}
        >
          <Text style={styles.introHello}>{main}</Text>
          <Text style={styles.introSubtext}>{sub}</Text>
        </Animated.View>

        {canDismiss && (
          <Animated.View
            style={[
              styles.tapIndicator,
              {
                opacity: textOpacity,
                transform: [{ scale: pulse }],
              },
            ]}
            pointerEvents="none"
          >
            <Text style={styles.tapIndicatorText}>Tap anywhere to begin</Text>
          </Animated.View>
        )}
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, },
  introContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.sm + 4,
  },
  introContent: {
    alignItems: "center",
    maxWidth: 380,
  },
  introHello: {
    fontSize: 37,
    fontFamily: "System",
    fontWeight: "500",
    color: 'white',
    textAlign: "center",
    opacity: .86,
    marginTop: - SPACING.xxl,
    marginBottom: SPACING.lg,
    letterSpacing: 1.2,
  },
  introSubtext: {
    fontSize: 19,
    lineHeight: 26,
    fontFamily: f.x,
    fontWeight: '200',
    color: C.h.graphite,
    textAlign: "center",
    opacity: 1,
    letterSpacing: 0.2,
  },
  tapIndicator: {
    position: "absolute",
    bottom: 56,
    alignSelf: "center",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
  },
  tapIndicatorText: {
    fontSize: 16,
    fontFamily: f.x,
    color: C.h.titleWhite,
    opacity: 0.9,
    letterSpacing: 0.8,
  },
});
