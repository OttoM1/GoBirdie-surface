import React, { useMemo } from "react";
import { Text, View } from "react-native";
import { usesImperialDisplay } from "../../lib/displayUnits";
import type { WeatherData } from "../../lib/weatherService";
import { cardStyles } from "./dashboardTheme";
import InsightCardHeader from "./InsightCardHeader";
import InsightCardScroll from "./InsightCardScroll";
import InsightRow from "./InsightRow";
import SyncProfileButton from "./SyncProfileButton";
import { getAtmosphericSubtitle } from "./WeatherStrip";

type Insight = { tag: string; detail: string; note: string };

function getPlayingInsights(
  temperature: number,
  windSpeed: number,
  humidity: number,
): Insight[] {
  const insights: Insight[] = [];

  if (temperature < 10) {
    insights.push({
      tag: "LOW CARRY",
      detail: "Dense cold air detected",
      note: "Carry reduced slightly",
    });
  } else if (temperature > 24) {
    insights.push({
      tag: "LONG CARRY",
      detail: "Thin warm air",
      note: "Slight carry increase",
    });
  }

  if (humidity > 78) {
    insights.push({
      tag: "SOFT GROUND",
      detail: "High moisture content",
      note: "Reduced rollout on fairway",
    });
  } else if (humidity < 42) {
    insights.push({
      tag: "FIRM & FAST",
      detail: "Low humidity air",
      note: "Extra rollout on all clubs",
    });
  }

  if (windSpeed >= 7) {
    insights.push({
      tag: "WIND EFFECT",
      detail: "Significant wind",
      note: "Adjust aim & club selection",
    });
  }

  return insights.slice(0, 2);
}

type Props = {
  weather: WeatherData | null;
  locationCity: string | null;
  onOpenHandbook: () => void;
  distanceUnit: string;
};

/** Carousel card — live weather insights and engine impact notes. */
export default function PlayingConditionsCard({
  weather,
  locationCity,
  onOpenHandbook,
  distanceUnit,
}: Props) {
  const insights = useMemo(() => {
    if (!weather) return [];
    const rows = getPlayingInsights(
      weather.temperature,
      weather.windSpeed,
      weather.humidity,
    );
    if (rows.length === 0) {
      rows.push({
        tag: "BASELINE",
        detail: getAtmosphericSubtitle(weather.temperature, weather.windSpeed),
        note: usesImperialDisplay(distanceUnit)
          ? "Carry holds close to calibrated yardages"
          : "Carry holds close to calibrated distances",
      });
    }
    return rows;
  }, [weather, distanceUnit]);

  return (
    <InsightCardScroll>
      <View style={cardStyles.pressableArea}>
        <InsightCardHeader
          eyebrow={`LIVE WEATHER · ${(locationCity ?? "Unknown").toUpperCase()}`}
          title="Playing Conditions"
          badge={weather?.condition ?? "Loading"}
          badgeNumberOfLines={1}
        />

        <View style={cardStyles.conditionsBody}>
          {weather ? (
            insights.map((insight, i) => (
              <InsightRow key={i} detail={insight.detail} note={insight.note} />
            ))
          ) : (
            <Text style={cardStyles.calibrationHint}>
              Fetching live conditions for your location…
            </Text>
          )}
        </View>
      </View>
      <SyncProfileButton label="GoBirdie Pro" onPress={onOpenHandbook} />
    </InsightCardScroll>
  );
}
