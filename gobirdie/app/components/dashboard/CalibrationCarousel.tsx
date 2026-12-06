import React from "react";
import { Animated, ScrollView, StyleSheet } from "react-native";
import { SPACING } from "../../constants/theme";
import FieldCard from "./FieldCard";
import {
  CALIBRATION_BELOW_WEATHER,
  CALIBRATION_CARD_GAP,
  CALIBRATION_CARD_WIDTH,
  CALIBRATION_SNAP_OFFSETS,
} from "./dashboardTheme";

type Props = {
  opacity: Animated.Value;
  /** Bottom edge of the weather strip; the carousel pins itself just below it. */
  weatherBottom: number | null;
  onScrollOffset: (offsetX: number) => void;
  /** Each child becomes one snapping page wrapped in a glass `FieldCard`. */
  children: React.ReactNode;
};

/** Horizontally snapping deck of dashboard cards. */
export default function CalibrationCarousel({
  opacity,
  weatherBottom,
  onScrollOffset,
  children,
}: Props) {
  return (
    <Animated.View
      style={[
        styles.cardWrap,
        styles.calibrationCard,
        weatherBottom != null && { top: weatherBottom + CALIBRATION_BELOW_WEATHER },
        { opacity },
      ]}
    >
      <ScrollView
        horizontal
        directionalLockEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.calibrationTopicRow}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        nestedScrollEnabled
        decelerationRate="fast"
        disableIntervalMomentum
        snapToOffsets={CALIBRATION_SNAP_OFFSETS}
        snapToAlignment="center"
        onScroll={(e) => onScrollOffset(e.nativeEvent.contentOffset.x)}
        onMomentumScrollEnd={(e) => onScrollOffset(e.nativeEvent.contentOffset.x)}
      >
        {React.Children.map(children, (page) =>
          page ? (
            <FieldCard style={[styles.calibrationFieldCard, { width: CALIBRATION_CARD_WIDTH }]}>
              {page}
            </FieldCard>
          ) : null
        )}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrap: { marginBottom: SPACING.sd },

  calibrationCard: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 160,
    zIndex: 5,
  },

  calibrationTopicRow: {
    gap: CALIBRATION_CARD_GAP,
    paddingRight: CALIBRATION_CARD_GAP,
  },

  calibrationFieldCard: {
    marginBottom: 0,
    minHeight: 0,
  },
});
