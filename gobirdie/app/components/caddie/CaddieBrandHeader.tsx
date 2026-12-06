import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { BORDER_RADIUS, f, SPACING } from '@/app/constants/theme';
import { CADDIE_NEON } from './caddieToastTheme';

export function CaddieBrandHeader() {
  return (
    <>
      <View style={styles.brandRow}>
       
        <Image source={require('@/app/ui_assets/gb-logo.png')}
        style={styles.logo}
        />
      </View>
      <View style={styles.heroSpacer} />
    </>
  );
}

const styles = StyleSheet.create({
  logo: {
    position: 'absolute',
   marginTop: SPACING.xl * 2,
    width: 200,
    height: 40,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  brandOuter: {
    width: 22,
    height: 22,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1.5,
    borderColor: CADDIE_NEON,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 0 10px rgba(18, 243, 160, 0.45)',
  },
  brandInner: {
    width: 8,
    height: 8,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: CADDIE_NEON,
  },
  brandText: {
    color: CADDIE_NEON,
    letterSpacing: 3,
    fontSize: 13,
    fontFamily: f.m,
  },
  heroSpacer: {
    marginTop: 28,
  },
});
