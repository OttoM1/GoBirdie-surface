import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { C, SPACING, f } from "../../constants/theme";
import { IS_SHORT_SCREEN, ROW_HEIGHT, type MenuItem } from "./menuOverlayTheme";

type Props = {
  item: MenuItem;
  translateX: Animated.Value;
  opacity: Animated.Value;
  onPress: (item: MenuItem) => void;
};

/** One slide-in navigation row in the app menu. */
export default function MenuRow({ item, translateX, opacity, onPress }: Props) {
  return (
    <Animated.View
      style={{
        width: "100%",
        opacity,
        transform: [{ translateX }],
      }}
    >
      <Pressable
        waterPress={false}
        haptic={false}
        onPress={() => onPress(item)}
        style={({ pressed }) => [
          styles.menuRow,
          item.danger && styles.menuRowDanger,
          pressed && styles.menuRowPressed,
        ]}
        hitSlop={6}
        accessibilityRole="button"
        accessibilityLabel={item.title}
        accessibilityHint={
          item.danger ? "Signs you out of your account" : undefined
        }
      >
        <View style={styles.menuTextBlock}>
          <Text style={styles.menuRowTitle}>{item.title}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  menuRow: {
    flexDirection: "column",
    width: "100%",
    minHeight: ROW_HEIGHT,
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: IS_SHORT_SCREEN ? 10 : 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000",
    shadowOpacity: 0.34,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  menuRowDanger: {
    borderColor: "rgba(255, 0, 0, 0.1)",
  },
  menuRowPressed: {
    opacity: 1,
    transform: [{ scale: 1 }],
  },
  menuTextBlock: {
    paddingLeft: SPACING.sm,
    gap: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    minWidth: "96%",
    alignSelf: "center",
    //borderBottomWidth: 1,
    //borderBottomColor: "rgba(190, 188, 188, 0.2)",
  },
  menuRowTitle: {
    color: C.h.titleWhite,
    fontSize: 17,
    lineHeight: 20,
    fontFamily: f.ml,
    letterSpacing: 2.5,
    textTransform: "uppercase",
    textAlign: "center",
  },
});
