import React, { useState } from 'react';
import { StyleSheet, View, } from 'react-native';
import {
    BORDER_RADIUS
} from '@/app/constants/theme';

 

export default function InsetShadowLg() {
    return (
        <>
            <View style={styles.shadowContainer}>
                <View style={styles.shadowBackdrop} />
                <View style={styles.translucentContent}>
                    {/* Content goes here */}
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
  shadowContainer: {
    position: 'absolute',
    top: '5%',
    left: '1.1%',
    width: '97.8%',
    height: '90%',
  },
  shadowBackdrop: {
    ...StyleSheet.absoluteFill,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: 'rgba(1, 1, 1, 0)', // Solid backing to project full shadow
    shadowColor: 'rgb(114, 114, 114)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 24,
    elevation: 24,
  },
  translucentContent: {
    ...StyleSheet.absoluteFill,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.2)', // Your low-opacity layer
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(154, 156, 155, 0.2)',
    overflow: 'hidden',
  },
});