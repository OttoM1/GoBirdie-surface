import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CtaBtnAuth from "@/components/CtaBtnAuth";
import { C, SPACING } from "../../constants/theme";

type Props = {
  label: string;
  disabled: boolean;
  onPress: () => void;
  paddingBottom: number;
  /** Omit to skip the hint line entirely (name gate). */
  hint?: string;
};

/** Floating primary CTA pinned over the bottom of the scroll body. */
export default function FooterCta({
  label,
  disabled,
  onPress,
  paddingBottom,
  hint,
}: Props) {
  return (
    <View
      style={[
        styles.flowFooterFloating,
        { paddingBottom },
      ]}
    >
      <CtaBtnAuth
        onPress={onPress}
        disabled={disabled}
        label={label}
        accessibilityLabel={label}
        waterPress={true}
        // accessibilityState={{ disabled: !nameGateValid }}
      />

      {/** Name gate:
      <Pressable
        containerStyle={styles.submitButtonFrame}
        onPress={() => {
          scrollToTop();
          completeNameGate();
        }}
        disabled={!nameGateValid}
        accessibilityRole="button"
        accessibilityLabel="Continue"
        accessibilityState={{ disabled: !nameGateValid }}
        style={styles.submitButtonPressable}
        >
        <SafeBlurFill
          intensity={12}
          tint="dark"
          style={{ borderRadius: BORDER_RADIUS.pill }}
          fallbackColor="rgba(255, 255, 255, 0.08)"
        />
        <LinearGradient
            colors={
              !nameGateValid
                ? [
                    'rgba(14, 14, 14, 0.22)',
                    'rgba(45, 45, 45, 0.2)',
                    'rgba(35, 35, 35, 0.13)',
                  ]
                : SUBMIT_GRADIENT_ENABLED
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.submitGradient}
          >
            <Text
              style={[
                styles.submitButtonText,
                !nameGateValid && styles.submitButtonTextDisabled,
              ]}
            >
              Continue →
            </Text>
          </LinearGradient>
      </Pressable>
      */}

      {/** Flow steps:
      <Pressable
        containerStyle={styles.submitButtonFrame}
        onPress={() => {
          scrollToTop();
          goNext();
        }}
        disabled={primaryDisabled}
        accessibilityRole="button"
        accessibilityLabel={primaryLabel}
        accessibilityState={{ disabled: primaryDisabled }}
        style={styles.submitButtonPressable}
        >
        <SafeBlurFill
          intensity={12}
          tint="dark"
          style={{ borderRadius: BORDER_RADIUS.pill }}
          fallbackColor="rgba(255, 255, 255, 0.08)"
        />
        <LinearGradient
            colors={
              primaryDisabled
                ? [
                    'rgba(39, 39, 39, 0.25)',
                    'rgba(0, 0, 0, 0.2)',
                    'rgba(35, 35, 35, 0.25)',
                  ]
                : SUBMIT_GRADIENT_ENABLED
            }
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitGradient}
          >
            <Text
              style={[
                styles.submitButtonText,
                primaryDisabled && styles.submitButtonTextDisabled,
              ]}
            >
              {primaryLabel}
            </Text>
          </LinearGradient>
      </Pressable>
      */}

      {hint !== undefined ? (
        <Text style={styles.footerHint}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  // ── Footer / CTA (floating over scroll; button matches AuthScreen submit) ─
  flowFooterFloating: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "transparent",
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.sm,
    pointerEvents: "box-none",
    zIndex: 50,
  },
  footerHint: {
    marginTop: SPACING.sm,
    marginBottom: 0,
    textAlign: "center",
    fontSize: 12,
    color: C.h.graphite,
    opacity: 0.72,
    lineHeight: 18,
  },
});
