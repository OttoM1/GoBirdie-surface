import React, { type ReactNode } from 'react';
import {
  StyleSheet,
  ImageBackground,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { SafeBlurFill } from '@/components/SafeBlur';

type TrackmanBgProps = {
  children: ReactNode;
  /** Omit `'bottom'` on tab screens so the tab bar owns the home-indicator inset (avoids a double gap). */
  edges?: readonly Edge[];
};

export default function TrackmanBg({ children, edges }: TrackmanBgProps) {
  return (
    <LinearGradient
      colors={['rgb(0, 0, 0)', 'rgb(0, 0, 0)', 'rgb(0, 0, 0)', 'rgb(0, 0, 0)']}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={styles.motherContainer}
    >
      <ImageBackground
        source={require('../../app/ui_assets/TracmanTech.png')}
        imageStyle={styles.cardImageBitmap}
        resizeMode="cover"
        style={styles.container}
      >
        <SafeBlurFill intensity={0} tint='dark' />
        
            <LinearGradient
        colors={['transparent','rgba(0, 0, 0, 0.69)', 'rgba(0, 0, 0, 0.49)', 'rgb(0, 0, 0)']}
        style={styles.fill2}
      ></LinearGradient>

        <SafeAreaView style={styles.safeArea} edges={edges}>
          <View style={styles.children}>{children}</View>
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  motherContainer: { flex: 1 },
  container: { flex: 1 },
  safeArea: { flex: 1 },
  children: { flex: 1 },
  cardImageBitmap: {
    width: '100%',
    height: '100%',
    marginTop: '-15%',
    opacity: 0.24,
  },

  fill2: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    top: '25%'
  }
});
