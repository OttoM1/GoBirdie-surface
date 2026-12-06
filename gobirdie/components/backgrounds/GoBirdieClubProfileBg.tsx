import React, { ReactNode } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeBlurFill } from '@/components/SafeBlur';

type Props = {
  children: ReactNode;
  edges?: Edge[];
};

/** Mint-themed shell background for the GoBirdie anchor club profile editor. */
export default function GoBirdieClubProfileBg({
  children,
  edges = ['top', 'left', 'right'],
}: Props) {
  return (
    <View style={styles.fill}>
      <LinearGradient
        colors={['rgb(0, 0, 0)', 'rgb(0, 0, 0)', 'rgb(0, 0, 0)']}
        style={styles.fill}
      >
        <ImageBackground
          source={require('../../app/ui_assets/GobirdieTech.png')}
          imageStyle={styles.noise}
          resizeMode="cover"
          style={styles.fill}
        >
          <SafeBlurFill intensity={0} tint='dark' />
          
            <LinearGradient
        colors={['transparent','rgba(0, 0, 0, 0.69)', 'rgba(0, 0, 0, 0.49)', 'rgb(0, 0, 0)']}
        style={styles.fill2}
      ></LinearGradient>
          <SafeBlurFill intensity={0} tint="dark" />
          <SafeAreaView style={styles.fill} edges={edges}>
            {children}
          </SafeAreaView>
        </ImageBackground>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  noise: { opacity: 0.24, height: '85%' },
  fill2: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    top: '25%'
  }
});
