import React from "react";
import { StyleSheet } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import ClubProfileControls from "../../screens/screens_components/ClubProfileControls";
import { CtaBtn } from "../../screens/screens_components/CtaBtn";
import { SPACING } from "../../constants/theme";
import { sectionStyles } from "./editProfileTheme";
import { SafeBlurFill } from "@/components/SafeBlur";

type Props = {
  onSave: () => void;
};

/** Embedded club profile controls followed by the "Save changes" CTA. */
export default function ClubProfileSection({ onSave }: Props) {
  return (
    <Animated.View
      entering={FadeInDown.delay(350).duration(800)}
      style={sectionStyles.section}
    >
      <ClubProfileControls context="settings" embedded />
      <CtaBtn
        waterPress={false}
        label="Save changes"
        onPress={onSave}
        style={styles.saveCta}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  saveCta: {
    marginBottom: SPACING.lg,
  },
});
