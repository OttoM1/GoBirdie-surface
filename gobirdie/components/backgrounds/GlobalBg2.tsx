import React, { type ReactNode } from 'react';
import {
  StyleSheet,
  View,
Image} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { SafeBlurFill } from '../SafeBlur';
import { SPACING } from '@/app/constants/theme';

type GlobalBgProps = {
  children: ReactNode;
  edges?: readonly Edge[];
  embedded?: boolean;
};

export default function GlobalBg({ children, edges, embedded }: GlobalBgProps) {
  const foreground = embedded ? (
      <View style={styles.children}>{children}
      <View style={styles.laserWrap}>

        <View style={styles.laser}></View>

          </View>

      </View>
  ) : (
          <SafeAreaView style={styles.safeArea} edges={edges}>
               
     

              <View style={styles.laserWrap}>

        <View style={styles.laser}></View>

              </View>

      <View style={styles.children}>{children}</View>
    </SafeAreaView>
  );

  return (
    <LinearGradient
      colors={['rgb(4,4,4)', 'rgb(4,4,4)', 'rgb(4,4,4)', 'rgb(3,3,3)']}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={styles.motherContainer}
    >
      {/* 2. Use a standard container View instead of ImageBackground */}
      <View style={styles.container}>
        
     

           <View style={styles.laserWrap}>

        <View style={styles.laser}></View>

              </View>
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
  cardImageBitmap: {
    position: 'absolute',
    top: 0,       // This will now reliably pin the image container to the bottom
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
    opacity: .35,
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
  
  laserWrap: {
    position: 'absolute',
    bottom: 0,
      left: 0,
    right: 0,
    width: '100%',
    height: '100%', // matches cardImageBitmap height
    zIndex: -1,
    display: 'flex',
    overflow: 'hidden'
  },
  laser: {
    position: 'absolute',
    top: 80,
    left: -100,
    width: 1800,
    height: 1800,
    borderRadius: 900,
    borderColor: 'rgba(74, 255, 231, 0.8)',
    boxShadow: 'inset 0 0 12px rgba(79, 255, 223, 0.83), 0 0 12px rgba(127, 255, 229, 0.86)', 
    borderWidth: 1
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
