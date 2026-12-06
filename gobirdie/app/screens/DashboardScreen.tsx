import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Animated, Platform, StyleSheet, View, type LayoutChangeEvent } from "react-native";
import { useFocusEffect, useNavigationContainerRef, useRouter } from "expo-router";
import { openFromRoot } from "../lib/openMenuDestination";
import HomeBg from "@/components/backgrounds/HomeBg";
import { useUser } from "../context/UserContext";
import { useWeather } from "../context/WeatherContext";
import { clubDataRouteForSource, preferredEditorMode } from "../lib/clubProfileEditor";
import { getTrackmanEngineCalibrationPercent } from "../lib/trackmanProfile";
import { SPACING } from "../constants/theme";

import AmbientFog from "../components/dashboard/AmbientFog";
import DashboardHeader, { getGreeting } from "../components/dashboard/DashboardHeader";
import WeatherStrip from "../components/dashboard/WeatherStrip";
import CalibrationCarousel from "../components/dashboard/CalibrationCarousel";
import CarouselDots from "../components/dashboard/CarouselDots";
import EngineCalibrationCard from "../components/dashboard/EngineCalibrationCard";
import BagAnalysisCard, { buildBagAnalysis } from "../components/dashboard/BagAnalysisCard";
import PlayingConditionsCard from "../components/dashboard/PlayingConditionsCard";
import {
  CALIBRATION_CARD_COUNT,
  CALIBRATION_SNAP_STRIDE,
} from "../components/dashboard/dashboardTheme";

import { ProfileLoadBoundary } from "../components/ProfileLoadBoundary";

export default function DashboardScreen() {
  return <ProfileLoadBoundary><Content /></ProfileLoadBoundary>;
}

function Content() {
  const router = useRouter();
  const navigationRef = useNavigationContainerRef();
  const {
    name,
    playPreferences,
    experienceLevels,
    trackmanProfiles,
    clubDistancesM,
    clubsInBag,
    clubProfileSource,
    clubProfileSetupComplete,
  } = useUser();
  const {
    weather,
    location,
    error: weatherError,
    isLoading: weatherLoading,
    refresh: refreshWeather,
    forceRefresh,
  } = useWeather();

  useFocusEffect(
    useCallback(() => { void refreshWeather(); }, [refreshWeather])
  );

  // ── Derived profile data ─────────────────────────────────────────────────
  const activeProfileSource = preferredEditorMode(clubProfileSource);
  const clubDataRoute = clubDataRouteForSource(clubProfileSource, clubProfileSetupComplete);
  const distanceUnit = playPreferences.distanceUnit;

  const engineCalibrationPct = useMemo(
    () => getTrackmanEngineCalibrationPercent(trackmanProfiles, clubDistancesM),
    [trackmanProfiles, clubDistancesM]
  );

  const bagAnalysis = useMemo(
    () => buildBagAnalysis(trackmanProfiles, clubDistancesM, clubsInBag, activeProfileSource, distanceUnit),
    [trackmanProfiles, clubDistancesM, clubsInBag, activeProfileSource, distanceUnit],
  );

  // Greeting is picked once per mount so it doesn't reshuffle on every re-render.
  const greeting = useMemo(() => getGreeting(), []);

  // ── Enter animations ─────────────────────────────────────────────────────
  const [fade] = useState(() => new Animated.Value(0));
  const [slide] = useState(() => new Animated.Value(24));
  const [card2] = useState(() => new Animated.Value(0));
  const [card3] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const enter = Animated.parallel([
      Animated.timing(fade,  { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(slide, { toValue: 0, tension: 60, friction: 9, useNativeDriver: true }),
    ]);
    const cards = Animated.stagger(120, [
      Animated.timing(card2, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(card3, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]);
    enter.start();
    cards.start();

    return () => {
      enter.stop();
      cards.stop();
    };
  }, [fade, slide, card2, card3]);

  // ── Layout + carousel state ──────────────────────────────────────────────
  const [weatherBottom, setWeatherBottom] = useState<number | null>(null);
  const [calibrationPage, setCalibrationPage] = useState(0);

  const onWeatherLayout = useCallback((event: LayoutChangeEvent) => {
    const { y, height } = event.nativeEvent.layout;
    setWeatherBottom(y + height);
  }, []);

  const onCalibrationScroll = useCallback((offsetX: number) => {
    const idx = Math.round(offsetX / CALIBRATION_SNAP_STRIDE);
    setCalibrationPage(Math.max(0, Math.min(CALIBRATION_CARD_COUNT - 1, idx)));
  }, []);

  // ── Navigation ───────────────────────────────────────────────────────────
  const openEditProfile = () =>
    openFromRoot(navigationRef.getRootState(), "/screens/EditProfileScreen", router);
  const openClubData = () => openFromRoot(navigationRef.getRootState(), clubDataRoute, router);
  const openHandbook = () => router.push("/screens/screens_components/AboutGobirdie");

  return (
    <HomeBg edges={["top", "left", "right"]}>
      <View style={styles.screen}>
        <AmbientFog />

        <View style={styles.content}>
          <DashboardHeader
            fade={fade}
            slide={slide}
            greeting={greeting}
            name={name}
            hcp={experienceLevels?.HCP}
            distanceUnit={distanceUnit}
            weatherCondition={weather?.condition}
            onEditProfile={openEditProfile}
          />

          <WeatherStrip
            opacity={card3}
            onLayout={onWeatherLayout}
            city={location?.city ?? null}
            weather={weather}
            distanceUnit={distanceUnit}
            showRetry={!!weatherError && !weatherLoading}
            onRetry={() => void forceRefresh()}
          />

          <CalibrationCarousel
            opacity={card2}
            weatherBottom={weatherBottom}
            onScrollOffset={onCalibrationScroll}
          >
            <EngineCalibrationCard
              calibrationPct={engineCalibrationPct}
              profileSyncIsAnchor={activeProfileSource === "anchor"}
              onSyncProfile={openClubData}
            />
            <BagAnalysisCard analysis={bagAnalysis} onOpenClubData={openClubData} />
            <PlayingConditionsCard
              weather={weather}
              locationCity={location?.city ?? null}
              onOpenHandbook={openHandbook}
              distanceUnit={distanceUnit}
            />
          </CalibrationCarousel>

          <CarouselDots
            opacity={card2}
            count={CALIBRATION_CARD_COUNT}
            activeIndex={calibrationPage}
          />
        </View>
      </View>
    </HomeBg>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: SPACING.sm,
  },

  content: {
    flex: 1,
    position: "relative",
    paddingTop: Platform.OS === "ios" ? 52 : 24,
    paddingBottom: 160,
  },
});
