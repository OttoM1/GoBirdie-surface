import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View, Image } from 'react-native';
import { SafeBlurFill } from '@/components/SafeBlur';


/** Darkened Wayglim background for the club profile setup choice screen. */
export default function ClubProfileValidationBg() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>

      <Image 
        source={require('@/app/ui_assets/GobirdieTech.png')} 
        style={{ position: 'absolute', top: 0, left: 0, opacity: 0, height: '100%', width: '100%' }}
                resizeMode='cover'

      />
<SafeBlurFill tint='dark' intensity={12} />
      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0, 0, 0, 0.7)', 'rgba(0,0,0,0)']}
        style={{ position: 'absolute', bottom: '35%', left: 0,  top: '35%', width: '100%' }}
      />
      
      <LinearGradient
        colors={['rgba(0,0,0,0.25)', 'rgba(0,0,0,0.52)', 'rgba(0,0,0,0.7)']}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}
