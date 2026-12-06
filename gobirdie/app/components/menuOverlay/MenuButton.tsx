import React from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";
import { HapticPressable as Pressable } from "@/components/haptic-tab";
import { NEON } from "./menuOverlayTheme";

type Props = {
  onPress: () => void;
};

/** Round grid button that opens the app menu. */
export default function MenuButton({ onPress }: Props) {
  return (
    <View style={styles.authMenuButtonFrame}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        hitSlop={8}
        style={({ pressed }) => [
          styles.authMenuButtonPressable,
          pressed && { opacity: 1 },
        ]}
      >
        <LinearGradient
          colors={["rgba(33,230,173,0.14)", "rgba(6, 10, 12, 0.7)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.authMenuButtonGradient}
        >
          <Ionicons name="grid-outline" size={25} color={NEON} />
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  authMenuButtonFrame: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: "hidden",
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 7,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.28)",
    backgroundColor: "rgba(6,10,12,0.82)",
  },
  authMenuButtonPressable: {
    width: "100%",
    height: "100%",
  },
  authMenuButtonGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
