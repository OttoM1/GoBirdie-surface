import React, { type ReactNode } from 'react';
import {
  StyleSheet,
  ImageBackground,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

type AppBgProps = {
  children: ReactNode;
  /** Omit `'bottom'` on tab screens so the tab bar owns the home-indicator inset (avoids a double gap). */
  edges?: readonly Edge[];
};

export default function AppBg({ children, edges }: AppBgProps) {
  return (
    <LinearGradient
      colors={['rgb(5,5,5)', 'rgb(5,5,5)', 'rgb(5,5,5)', 'rgb(5,5,5)']}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={styles.motherContainer}
    >
      <ImageBackground
        source={require('../../app/ui_assets/TrackmanScreen2.png')}
        imageStyle={styles.cardImageBitmap}
        resizeMode="cover"
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea} edges={edges}>
          <View style={styles.children}>{children}</View>
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  motherContainer: { flex: 1, overflow: 'hidden' },
  container: { flex: 1,   
 },
  safeArea: { flex: 1 },
  children: { flex: 1 },
  cardImageBitmap: {
    width: '100%',
    height: '100%',
    opacity: 0.62,
  },
});
