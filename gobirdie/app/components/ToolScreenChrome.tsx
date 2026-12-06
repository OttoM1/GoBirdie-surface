import React, { ReactNode } from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BORDER_RADIUS, C, SPACING, SORA } from '@/app/constants/theme';

type ChromeProps = {
  children: ReactNode;
  /** When false, only gradient + noise (e.g. full-screen intro). */
  safeArea?: boolean;
  contentStyle?: ViewStyle;
};

/**
 * Matches DashboardScreen: gradient, noise texture, soft ambient orbs.
 */
export function ToolScreenChrome({
  children,
  safeArea = true,
  contentStyle,
}: ChromeProps) {
  const inner = (
    <ImageBackground
      source={require('../ui_assets/Overlay.png')}
      imageStyle={styles.noiseBitmap}
      resizeMode="cover"
      style={styles.fill}
    >
      <View style={styles.ambientGlow1} pointerEvents="none" />
      <View style={styles.ambientGlow2} pointerEvents="none" />
      <View style={[styles.fill, contentStyle]}>{children}</View>
    </ImageBackground>
  );

  return (
    <LinearGradient
      colors={['#0a0a0a', '#050505', '#000000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.fill}
    >
      {safeArea ? (
        <SafeAreaView style={styles.fill} edges={['top', 'left', 'right']}>
          {inner}
        </SafeAreaView>
      ) : (
        inner
      )}
    </LinearGradient>
  );
}

type HeaderProps = {
  onBack: () => void;
  backLabel?: string;
  rightSlot?: ReactNode;
};

export function ToolScreenHeader({
  onBack,
  backLabel = '← Back',
  rightSlot,
}: HeaderProps) {
  return (
    <View style={styles.headerRow}>
      <Pressable
        onPress={onBack}
        hitSlop={12}
        style={({ pressed }) => [styles.backPress, pressed && { opacity: 1 }]}
      >
        <Text style={styles.backText}>{backLabel}</Text>
      </Pressable>
      {rightSlot ? <View style={styles.headerRight}>{rightSlot}</View> : null}
    </View>
  );
}

/** Left accent strip like dashboard tool cards */
export function CardAccentEdge() {
  return <View style={styles.cardGlowEdge} />;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  noiseBitmap: {
    width: '100%',
    height: '100%',
    opacity: 0.12,
  },
  ambientGlow1: {
    position: 'absolute',
    top: -80,
    left: -60,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#000',
    opacity: 0.1,
  },
  ambientGlow2: {
    position: 'absolute',
    bottom: 80,
    right: -80,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#000',
    opacity: 0.1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.sd,
    paddingBottom: SPACING.md,
  },
  backPress: {
    paddingVertical: SPACING.sm,
    paddingRight: SPACING.md,
  },
  backText: {
    fontSize: 16,
    fontFamily: SORA.semiBold,
    color: C.h.bluemint,
    letterSpacing: 0.2,
  },
  headerRight: { flexShrink: 0 },
  cardGlowEdge: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: C.h.mint,
    opacity: 0.65,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderBottomLeftRadius: BORDER_RADIUS.xl,
  },
});
