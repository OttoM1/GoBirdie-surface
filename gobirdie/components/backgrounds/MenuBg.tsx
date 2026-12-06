import React, { type ReactNode } from 'react';
import {
  StyleSheet,
  View,
Image} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { SafeBlurFill } from '../SafeBlur';
import { SPACING } from '@/app/constants/theme';

const OPTIONAL_IMAGE = require('@/app/ui_assets/MenuOverlay.png');

type GlobalBgProps = {
  optionalImage?: typeof OPTIONAL_IMAGE;
  children: ReactNode;
  edges?: readonly Edge[];
  embedded?: boolean;
};

export default function MenuBg({ children, edges, embedded, optionalImage, }: GlobalBgProps) {
  const foreground = embedded ? (
    <View style={styles.children}>{children}</View>
  ) : (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      <View style={styles.children}>{children}</View>
    </SafeAreaView>
  );

  return (
    <LinearGradient
      colors={['rgb(0, 0, 0)', 'rgb(0, 0, 0)', 'rgb(0, 0, 0)', 'rgb(3,3,3)']}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={styles.motherContainer}
    >
      {optionalImage &&
        <>
        <Image source={optionalImage} style={styles.optionalImage} />
        </>
      }

   
      {/* 2. Use a standard container View instead of ImageBackground */}
      <View style={styles.container}>
        

             <LinearGradient
          colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.4)']}
          style={StyleSheet.absoluteFill}
        />

        <SafeBlurFill intensity={0} tint='dark' fallbackColor='rgba(21, 23, 25, 0.38)' />

        {foreground}

        

      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  motherContainer: { flex: 1 },
  container: { flex: 1, },
  safeArea: { flex: 1, zIndex: 2, elevation: 2 },
  children: { flex: 1 },
  optionalImage: {
    position: 'absolute',
    top: 0,       // This will now reliably pin the image container to the bottom
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
    transform: [{rotate: '0deg'}],
    opacity: 0.1,
    zIndex: 0,       // Keeps it sitting safely behind your UI elements
  },
  fadeOverlayStack: {
    ...StyleSheet.absoluteFill,
    zIndex: 1,
    elevation: 1,
  },
  fadeOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '52%', // matches cardImageBitmap height
    zIndex: 1,
  },

  fadeOverlay2: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '52%', // matches cardImageBitmap height
    zIndex: 1,
  },
});
