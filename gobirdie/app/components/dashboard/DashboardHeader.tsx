import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { SafeBlurFill } from "@/components/SafeBlur";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { distanceUnitLabel, usesImperialDisplay } from "../../lib/displayUnits";
import { C, SPACING, BORDER_RADIUS, f } from "../../constants/theme";

const anytime = [
  "Ready when you are,",
  "Just tell me when,",
  "Map is set. You lead,",
];

const lateNight = [
  "Still awake,",
  "Late-night practice,",
  "Grind doesn't stop,",
];

export function getGreeting(): string {
  const h = new Date().getHours();
  const pool =
    h >= 22 || h <= 5
      ? [...anytime, ...lateNight, ...lateNight]
      : anytime;
  return pool[Math.floor(Math.random() * pool.length)];
}

type Props = {
  fade: Animated.Value;
  slide: Animated.Value;
  greeting: string;
  name: string;
  /** Empty string when the user hasn't set a handicap. */
  hcp: string;
  distanceUnit: string;
  weatherCondition?: string;
  onEditProfile: () => void;
};

export default function DashboardHeader({
  fade,
  slide,
  greeting,
  name,
  hcp,
  distanceUnit,
  weatherCondition,
  onEditProfile,
}: Props) {
  const hasHcp = hcp != null && String(hcp).trim() !== "";
  const unitLabel = distanceUnitLabel(distanceUnit);
  const tempUnit = usesImperialDisplay(distanceUnit) ? "Fahrenheit" : "Celsius";

  return (
    <Animated.View
      style={[styles.header, { opacity: fade, transform: [{ translateY: slide }] }]}
    >
      {/**
       <Pressable style={styles.aboutGobirdie} waterPress={true}
          onPress={() => router.push('/screens/screens_components/AboutGobirdie')}
          hitSlop={10}
          accessibilityRole="button"
          haptic={false}
          accessibilityLabel="About GoBirdie"
       >
         <Text style={styles.aboutGobirdieText}>?</Text>
       </Pressable>
      */}

      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={styles.eyebrow}>{greeting}</Text>
          <View style={styles.heroNameWrap}>
            <Text style={styles.heroName}>{name}</Text>
          </View>
        </View>
      </View>

      {(hasHcp || weatherCondition) && (
        <View style={styles.tagRow}>
          {hasHcp ? (
            <Pressable
              style={styles.tag}
              waterPress={false}
              haptic={false}
              accessibilityRole="button"
              accessibilityLabel={`Handicap ${hcp}. Edit profile`}
              onPress={onEditProfile}
            >
              <SafeBlurFill intensity={6} tint="dark" />
              <Text style={styles.tagText}>HCP {hcp}</Text>
            </Pressable>
          ) : null}

          <Pressable
            style={styles.tag}
            haptic={false}
            waterPress={false}
            accessibilityRole="button"
            accessibilityLabel={`${unitLabel} and ${tempUnit}. Edit profile`}
            onPress={onEditProfile}
          >
            <SafeBlurFill intensity={6} tint="dark" />
            <Text style={styles.tagText}>{unitLabel}</Text>
          </Pressable>

          {weatherCondition ? (
            <View style={styles.tag}>
              <SafeBlurFill intensity={6} tint="dark" />
              <Text style={styles.tagText}>{weatherCondition}</Text>
            </View>
          ) : null}
        </View>
      )}

      {/*
        Unit pill

        <View style={styles.unitToggle}>
          <Pressable style={styles.unitToggleButton} waterPress={true}
            onPress={() => {
              setPlayPreferences({
                ...playPreferences,
                distanceUnit: playPreferences.distanceUnit === "yards" ? "meters" : "yards",
              });
            }}
          >
            <Text style={styles.unitToggleText}>{playPreferences.distanceUnit === "yards" ? "Yards" : "Meters"}</Text>
          </Pressable>
        </View>
      */}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    top: 20,
    left: 0,
    right: 0,
    zIndex: 10,
    marginBottom: SPACING.xl,
    paddingBottom: SPACING.md,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  headerLeft: { flex: 1 },

  eyebrow: {
    fontSize: 12,
    fontFamily: f.m,
    letterSpacing: 1.6,
    color: C.h.graphite,
    textTransform: "uppercase",
    marginBottom: SPACING.sm,
  },

  heroNameWrap: {
    position: "relative",
  },

  heroName: {
    fontSize: 38,
    fontFamily: f.m,
    color: "white",
    letterSpacing: -0.8,
    lineHeight: 44,
  },

  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },

  tag: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: "rgba(0, 0, 0, 0.26)",
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: "rgba(199, 253, 228, 0.32)",
    boxShadow: "inset 0 0 5px rgba(225, 231, 237, 0.48)",
  },

  tagText: {
    fontSize: 13,
    fontFamily: f.ml,
    color: C.h.titleWhite,
    letterSpacing: 0.3,
  },
});
