import React from 'react';
import { Animated, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CADDIE_TOAST_BG } from '@/app/hooks/useCaddieToast';
import { CADDIE_COLORS } from './caddieToastTheme';

const OVERLAY = require('@/app/ui_assets/MenuOverlay.png');

export function CaddieToastBackground({
  opacity,
  onLoadEnd,
}: {
  opacity: Animated.Value;
  onLoadEnd: () => void;
}) {
  return (
    <>
      <LinearGradient
        colors={[CADDIE_COLORS.bg, 'rgb(0, 0, 0)', CADDIE_COLORS.bg]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View style={[StyleSheet.absoluteFill, { opacity }]}>
        <Image
          source={OVERLAY}
          resizeMode="cover"
          style={styles.bgImg}
        //  imageStyle={styles.backgroundImage}
        />
        
        
          <LinearGradient
            colors={['rgba(0, 0, 0, 0.4)', 'rgba(0, 0, 0, 0.13)', 'rgba(0, 0, 0, 0.4)']}
            style={StyleSheet.absoluteFill}
          />
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  bgImg: {
    ...StyleSheet.absoluteFill,
    opacity: .2
  },
  backgroundBlender: {
    position: 'absolute',
    top: '40%',
    left: 0,
    width: '100%',
    height: '30%',
  },
  backgroundImage: {
    width: '100%',
    height: '45%',
    opacity: 0.4,
  },
  backgroundOverlay: {
    opacity: 0.2,
    width: '100%',
    height: '50%',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
