import React from "react";
import { StyleSheet, Text } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import {
  DISTANCE_UNIT_OPTIONS,
  HANDED_SIDE_OPTIONS,
  BALL_TYPE_OPTIONS,
} from "../../constants/profileOptions";
import { SPACING, f } from "../../constants/theme";
import PreferenceControl from "./PreferenceControl";
import { NEON, sectionStyles } from "./editProfileTheme";
import {
  PREFERRED_MISS_OPTIONS,
  type PreferredMiss,
} from '@/app/screens/Caddie/caddie_types/caddie';

const PREFERRED_MISS_PREFERENCE_OPTIONS = PREFERRED_MISS_OPTIONS.map((id) => ({
  id,
  label: id,
}));

type Props = {
  distanceUnit: string;
  ballType: string;
  handedSide: string;
  preferredMiss: PreferredMiss;
  onChangeDistanceUnit: (value: string) => void;
  onChangeBallType: (value: string) => void;
  onChangeHandedSide: (value: string) => void;
  onChangePreferredMiss: (value: PreferredMiss) => void;
};

/** Distance units, ball type and play side selectors. */
export default function PlayStyleSection({
  distanceUnit,
  ballType,
  handedSide,
  preferredMiss,
  onChangeDistanceUnit,
  onChangeBallType,
  onChangeHandedSide,
  onChangePreferredMiss,
}: Props) {
  return (
    <Animated.View
      entering={FadeInDown.delay(300).duration(800)}
      style={sectionStyles.section}
    >
      <Text style={styles.sectionTitle}></Text>

      <PreferenceControl
      // iconName="ruler-square"
        label="Distance Units"
        accessibilityLabel="Distance units"
        options={DISTANCE_UNIT_OPTIONS}
        value={distanceUnit}
        onChange={onChangeDistanceUnit}
      />

      <PreferenceControl
      //  iconName="golf"
        label="Golf Ball Type"
        accessibilityLabel="Golf ball type"
        options={BALL_TYPE_OPTIONS}
        value={ballType}
        onChange={onChangeBallType}
      />

      <PreferenceControl
      //  iconName="hand-back-right-outline"
        label="Play Side"
        accessibilityLabel="Play side"
        options={HANDED_SIDE_OPTIONS}
        value={handedSide}
        onChange={onChangeHandedSide}
      />

      <PreferenceControl<PreferredMiss>
        label="Preferred Miss"
        accessibilityLabel="Preferred miss"
        options={PREFERRED_MISS_PREFERENCE_OPTIONS}
        value={preferredMiss}
        onChange={onChangePreferredMiss}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: NEON,
    fontSize: 16,
    letterSpacing: 3,
    fontFamily: f.m,
    marginBottom: SPACING.xl,
  },
});
