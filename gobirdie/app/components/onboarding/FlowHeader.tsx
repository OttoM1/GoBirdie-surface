import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { C, NATIVE_TINT, SPACING, f } from "../../constants/theme";

type Props = {
  /** Omit to render an empty spacer instead of the back button (name gate). */
  onBack?: () => void;
  backDisabled?: boolean;
};

/** Back button + centred GoBirdie wordmark. */
export default function FlowHeader({ onBack, backDisabled = false }: Props) {
  return (
    <View style={styles.flowHeader}>
      {onBack ? (
        <Pressable
          haptic={false}
          onPress={onBack}
          disabled={backDisabled}
          hitSlop={16}
          accessibilityRole="button"
          accessibilityLabel="Previous step"
          accessibilityState={{ disabled: backDisabled }}
          style={styles.headerSide}
        >
          <Text
            style={[
              styles.backText,
              backDisabled && styles.backTextDisabled,
            ]}
          >Back</Text>
        </Pressable>
      ) : (
        <View style={styles.headerSide} />
      )}
      <View style={styles.headerBrandWrap}>
        <Text style={styles.headerBrand}>
          <Text key="go" style={{ color: C.h.mint }}>
            Go
          </Text>
          <Text key="birdie" style={{ color: C.h.titleWhite }}>
            Birdie
          </Text>
        </Text>
      </View>
      <View style={styles.headerSide} />
    </View>
  );
}

const PRIMARY = NATIVE_TINT.bluemintBright;

const styles = StyleSheet.create({
  flowHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.sm + 4,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  headerSide: {
    minHeight: 44,
    width: "33%",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  headerBrandWrap: {
    flex: 1,
    alignItems: "center",
  },
  headerBrand: {
    textAlign: "center",
    fontSize: 20,
    fontFamily: f.x,
    color: C.h.mint,
    letterSpacing: -.5,
  },
  backText: {
    fontSize: 16,
    marginTop: SPACING.sm + 2,
    color: PRIMARY,
    fontFamily: f.l,
    fontWeight: "200"
  },
  backTextDisabled: {
    opacity: 0,
  },
});
