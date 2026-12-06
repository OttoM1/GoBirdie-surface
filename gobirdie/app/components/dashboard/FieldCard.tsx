import React from "react";
import {
  ImageBackground,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { SafeBlurFill } from "@/components/SafeBlur";
import { SPACING, BORDER_RADIUS } from "../../constants/theme";
import { GLASS_CARD_BG } from "./dashboardTheme";

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  accent?: boolean;
  backgroundImage?: ImageSourcePropType;
};

export default function FieldCard({
  children,
  style,
  accent = false,
  backgroundImage,
}: Props) {
  return (
    <View style={[styles.fieldCard, accent && styles.fieldCardAccent, style]}>
      {backgroundImage ? (
        <ImageBackground
          source={backgroundImage}
          style={styles.fieldCardBackdrop}
          imageStyle={styles.fieldCardBackdropImage}
          resizeMode="cover"
        />
      ) : null}
      <SafeBlurFill
        intensity={0}
        tint="dark"
        style={{ borderRadius: BORDER_RADIUS.xl }}
        fallbackColor={GLASS_CARD_BG}
      />
      <View style={styles.fieldCardInner}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  fieldCardBackdrop: {
    ...StyleSheet.absoluteFill,
    borderRadius: BORDER_RADIUS.xl,
    overflow: "hidden",
  },

  fieldCardBackdropImage: {
    borderRadius: BORDER_RADIUS.xl,
    opacity: 0,
  },

  fieldCard: {
   // borderRadius: BORDER_RADIUS.xl,
    overflow: "hidden",
    marginBottom: SPACING.sm,
    minHeight: 188,
  },

  fieldCardAccent: {},

  fieldCardInner: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    zIndex: 1,
  },
});
