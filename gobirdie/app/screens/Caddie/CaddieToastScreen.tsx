import React from 'react';
import { Animated, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenTransition } from '@/app/components/ScreenTransition';
import { CaddieBrandHeader } from '@/app/components/caddie/CaddieBrandHeader';
import { CaddieModePicker } from '@/app/components/caddie/CaddieModePicker';
import { CaddieToastBackground } from '@/app/components/caddie/CaddieToastBackground';
import { DirectionToPinCard } from '@/app/components/caddie/DirectionToPinCard';
import { CADDIE_COLORS } from '@/app/components/caddie/caddieToastTheme';
import { SPACING } from '@/app/constants/theme';
import { stairStyle, useCaddieToast } from '@/app/hooks/useCaddieToast';
import { LinearGradient } from 'expo-linear-gradient';
import Video from '@/components/backgrounds/Video';

export default function CaddieToastScreen() {
  const insets = useSafeAreaInsets();
  const toast = useCaddieToast();

  return (
    <ScreenTransition variant="none">
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />

        <CaddieToastBackground opacity={toast.bgOpacity} onLoadEnd={toast.beginReveal} />

        


        <Animated.View style={[styles.contentLayer, { opacity: toast.screenOpacity }]}>
          <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
            <Animated.View style={[styles.header, stairStyle(toast.blockAnims[0])]}>
              <CaddieBrandHeader />
            </Animated.View>

            <View style={[styles.bottomSheetWrap, { paddingBottom: Math.max(insets.bottom, 156) }]}>
              <View style={styles.bottomSheet}>
                <Animated.View style={stairStyle(toast.blockAnims[1])}>
                  <CaddieModePicker onAbout={toast.openAbout} />
                </Animated.View>

                <DirectionToPinCard
                  heading={toast.compassHeading}
                  compassActive={toast.compassActive}
                  onStartRound={toast.startRound}
                  animatedStyle={stairStyle(toast.blockAnims[2])}
                />
              </View>
            </View>
          </SafeAreaView>
        </Animated.View>
      </View>
    </ScreenTransition>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CADDIE_COLORS.bg,
  },
  contentLayer: {
    flex: 1,
  },
  safe: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    paddingTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  bottomSheetWrap: {
    paddingHorizontal: SPACING.sm,
  },
  bottomSheet: {
    overflow: 'hidden',
  },
});
