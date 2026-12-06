import { useEffect, useMemo, useState } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { useWeather } from '../../app/context/WeatherContext';
import type { WeatherData } from '../../app/lib/weatherService';

const HOME_BG_SOURCES = {
  //HomeMain
  main: require('../../app/ui_assets/HomeStock.png'),
  night: require('../../app/ui_assets/HomeStock.png'),
  fog: require('../../app/ui_assets/HomeFog.png'),
  rain: require('../../app/ui_assets/HomeRain.png'),
  sun: require('../../app/ui_assets/HomeStock.png'),
} as const satisfies Record<string, ImageSourcePropType>;

/** Local clock hour is between 11 PM (inclusive) and 6 AM (exclusive). */
export const isNightTime = (date: Date = new Date()): boolean => {
  const hour = date.getHours();
  return hour >= 23 || hour < 6;
};

export const resolveHomeBgSource = (
  weather: WeatherData | null,
  now: Date = new Date(),
): ImageSourcePropType => {
  const condition = weather?.condition;

  if (condition === 'Foggy') {
    return HOME_BG_SOURCES.fog;
  }

  if (
    condition === 'Rain' ||
    condition === 'Drizzle' ||
    condition === 'Showers' ||
    condition === 'Thunderstorm'
  ) {
    return HOME_BG_SOURCES.rain;
  }

  if (isNightTime(now)) {
    return HOME_BG_SOURCES.night;
  }

  if (condition === 'Clear Sky') {
    return HOME_BG_SOURCES.sun;
  }

  return HOME_BG_SOURCES.main;
};

/** Weather-aware home background; re-evaluates on weather changes and every minute for time boundaries. */
export const useHomeBgSource = (): ImageSourcePropType => {
  const { weather } = useWeather();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(intervalId);
  }, []);

  return useMemo(() => resolveHomeBgSource(weather, now), [weather, now]);
};
