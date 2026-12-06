import React, { type ReactNode } from 'react';
import {
  StyleSheet,
  ImageBackground,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useHomeBgSource } from './homeBgSource';
import { FloatingParticles } from './FloatingParticles';
import { SafeBlurFill } from '@/components/SafeBlur';
const HomeStock = require('../../app/ui_assets/HomeStock.png');
type HomeBgProps = {
  children: ReactNode;
  /** Omit `'bottom'` on tab screens so the tab bar owns the home-indicator inset (avoids a double gap). */
  edges?: readonly Edge[];
};

export default function HomeBg({ children, edges }: HomeBgProps) {
  const backgroundSource = useHomeBgSource();

  return (
    <LinearGradient
              colors={['rgb(0, 0, 0)', 'rgb(0, 0, 0)']}

      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={styles.motherContainer}
    >
      <ImageBackground
        source={HomeStock}
        imageStyle={styles.cardImageBitmap}
        resizeMode="cover"
        style={styles.container}
      >
        <LinearGradient   colors={[
                  'rgba(0, 0, 0, 0)',
                  'rgba(0, 0, 0, 0.78)',
                                'rgba(0, 0, 0, 0.2)',

            'rgba(0, 0, 0, 0.1)',
              ]}
              style={styles.backgroundBlender}
              >
               <SafeBlurFill intensity={0} tint='dark' /> 

        </LinearGradient>
              
              
                      <View style={styles.fadeOverlayStack} pointerEvents="none">
       
            <LinearGradient
          colors={['transparent', 'transparent','rgb(0, 0, 0)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.fadeOverlay}
          pointerEvents="none"
              >
                                </LinearGradient>

               <LinearGradient
          colors={['transparent', 'transparent', 'rgba(6, 6, 6, 0.5)', 'rgba(6, 6, 6, 0.82)']}
          start={{ x: 1, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={styles.fadeOverlay}
          pointerEvents="none"
        >
          </LinearGradient>
          <FloatingParticles />
                  </View>

               <ImageBackground
        source={require('../../app/ui_assets/Overlay.png')}
        imageStyle={styles.cardImageBitmap2}
                  resizeMode="cover"
                  style={styles.cont}
          >
          <LinearGradient
          colors={['rgba(5, 5, 5, 0.4)','rgba(5, 5, 5, 0.6)']}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={styles.fadeOverlay3}
          pointerEvents="none"
        >
                  </LinearGradient>         
        
        </ImageBackground>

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
  safeArea: { flex: 1, zIndex: 2, elevation: 2 },
  children: { flex: 1 },
    cardImageBitmap: {
    width: '110%',
    height: '47%',
      opacity: 0.5,
    },
     cardImageBitmap2: {
    width: '100%',
    height: '100%',
       opacity: 0.4,
    },
    cont: {
        zIndex: -1,
        position: 'absolute',
        bottom: 0,
      left: 0,
        opacity: 0.28,
        right: 0,
        height: '56%',
width:'100%'
    },
  fadeOverlayStack: {
    ...StyleSheet.absoluteFill,
    zIndex: 1,
    elevation: 1,
  },
  fadeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '52%',    // matches cardImageBitmap height
    zIndex: 1,
    },
  
  fadeOverlay2: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '52%',    // matches cardImageBitmap height
    zIndex: 1,
  },

  fadeOverlay3: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '20%',    // matches cardImageBitmap height
    zIndex: 1,
  },


    backgroundBlender: {
        position: 'absolute',
        top: '42%',
        left: 0,
        width: '100%',
        height: '30%'
},
});