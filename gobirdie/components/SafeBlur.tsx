import React from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

type Tint = 'dark' | 'light' | 'default' | 'extraLight' | 'regular' | 'prominent';

type Props = {
  intensity?: number;
  tint?: Tint;
  style?: StyleProp<ViewStyle>;
  /** Background fallback color used on Android (and when blur is unsupported). */
  fallbackColor?: string;
  children?: React.ReactNode;
};

// The app-wide Android target included its own blur views, creating a recursive render tree.
export function SafeBlur({
  intensity = 18,
  tint = 'dark',
  style,
  fallbackColor = 'rgba(0,0,0,0.55)',
  children,
}: Props) {
  if (Platform.OS === 'ios') {
    return (
      <BlurView intensity={intensity} tint={tint} style={style}>
        {children}
      </BlurView>
    );
  }

  return (
    <View style={[style, { backgroundColor: fallbackColor }]}>{children}</View>
  );
}

/** Convenience absolute-fill variant – same API but always StyleSheet.absoluteFill. */
export function SafeBlurFill(props: Omit<Props, 'style'> & { style?: StyleProp<ViewStyle> }) {
  return <SafeBlur {...props} style={[StyleSheet.absoluteFill, props.style]} />;
}
