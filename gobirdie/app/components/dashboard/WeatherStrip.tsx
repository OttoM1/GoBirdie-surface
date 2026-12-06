import React from "react";
import {
  Animated,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { formatTemperatureC, formatWindSpeed } from "../../lib/displayUnits";
import type { WeatherData } from "../../lib/weatherService";
import { C, SPACING, BORDER_RADIUS, f } from "../../constants/theme";
import { WEATHER_TOP_OFFSET } from "./dashboardTheme";
import WeatherDatum from "./WeatherDatum";

export function getAtmosphericSubtitle(
  temperature: number,
  windSpeed: number,
): string {
  const tempDesc =
    temperature < 10 ? "Freezing" :
    temperature < 17 ? "Chilly" :
    temperature < 24 ? "Warm" :
    temperature < 30 ? "Hot" :
    temperature < 35 ? "Toasty" : "Burning";

  const windDesc =
    windSpeed < 1.5 ? "calm breeze" :
    windSpeed < 3.5 ? "light breeze" :
    windSpeed < 6 ? "steady wind" :
    windSpeed < 8 ? "gusty" :
    windSpeed < 12 ? "storm warning" : "extreme wind";

  return `${tempDesc} · ${windDesc}`;
}

type Props = {
  opacity: Animated.Value;
  onLayout: (event: LayoutChangeEvent) => void;
  city: string | null;
  weather: WeatherData | null;
  distanceUnit: string;
  showRetry: boolean;
  onRetry: () => void;
};

/** Location + atmospheric subtitle on the left, instrument cluster on the right. */
export default function WeatherStrip({
  opacity,
  onLayout,
  city,
  weather,
  distanceUnit,
  showRetry,
  onRetry,
}: Props) {
  return (
    <Animated.View
      onLayout={onLayout}
      style={[styles.cardWrap, styles.weatherCard, { opacity, marginTop: WEATHER_TOP_OFFSET }]}
    >
      <View style={styles.weatherStrip}>
        <View style={styles.weatherLeft}>
          <Text style={styles.weatherCity} numberOfLines={1}>
            {city ?? "Unknown location"}
          </Text>
          {weather ? (
            <Text style={styles.weatherAtmospheric}>
              {getAtmosphericSubtitle(weather.temperature, weather.windSpeed)}
            </Text>
          ) : null}
        </View>

        {weather ? (
          <View style={styles.weatherRight}>
            <WeatherDatum
              label="TEMP"
              value={formatTemperatureC(weather.temperature, distanceUnit)}
            />
            <WeatherDatum
              label="WIND"
              value={formatWindSpeed(weather.windSpeed, distanceUnit)}
            />
            <WeatherDatum label="HUM" value={`${weather.humidity}%`} />
          </View>
        ) : showRetry ? (
          <Pressable
            waterPress={false}
            haptic={false}
            onPress={onRetry}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Weather unavailable. Tap to retry"
          >
            <Text style={styles.weatherMuted}>Unavailable · Retry</Text>
          </Pressable>
        ) : (
          <Text style={styles.weatherMuted}>Fetching…</Text>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrap: { marginBottom: SPACING.sd },

  weatherCard: { zIndex: 5 },

  weatherStrip: {
    marginTop: SPACING.md,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.sm,
    minHeight: 90,
    overflow: "hidden",
    gap: SPACING.sd,
  },

  weatherLeft: { flex: 1 },

  weatherCity: {
    fontSize: 19,
    fontFamily: f.m,
    color: C.h.titleWhite,
    marginTop: 5,
    letterSpacing: 2,
  },

  weatherAtmospheric: {
    fontSize: 10,
    fontFamily: f.l,
    color: C.h.graphite,
    letterSpacing: 0.6,
    marginTop: 3,
    opacity: 0.8,
    maxWidth: 178,
  },

  weatherRight: {
    flexDirection: "row",
    gap: 24,
    alignItems: "flex-start",
    paddingTop: 2,
  },

  weatherMuted: {
    fontSize: 12,
    color: C.h.graphite,
    fontFamily: f.ml,
    paddingTop: 6,
    opacity: 0.72,
  },
});
