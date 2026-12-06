import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { CALIBRATION_SNAP_OFFSETS } from "./dashboardTheme";

type Props = {
  children: React.ReactNode;
};

/** Vertical scroll shell wrapping the content of a carousel insight card. */
export default function InsightCardScroll({ children }: Props) {
  return (
    <ScrollView
      horizontal={false}
      directionalLockEnabled
      bounces={false}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="always"
      scrollEventThrottle={16}
      nestedScrollEnabled
      decelerationRate="fast"
      disableIntervalMomentum
      snapToOffsets={CALIBRATION_SNAP_OFFSETS}
      snapToAlignment="center"
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 6,
    width: '100%',
  },
});
