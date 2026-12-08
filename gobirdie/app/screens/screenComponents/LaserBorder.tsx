import React, { useCallback, useEffect, useRef } from 'react';
import {
    StyleSheet,
  Text,
  View,
} from 'react-native';
import { BORDER_RADIUS, C, SPACING, f } from '../../constants/theme';



export default function LaserBorder() {
    return (
        <View style={styles.wrapper}>
                          <View style={styles.laser} />
            <View style={styles.dot} />
            <Text style={styles.textLeft}>0</Text>
            <Text style={styles.textRight}>300</Text>

            <View style={styles.leftLine} />
            <View style={styles.rightLine} />

             <View style={styles.leftLine2} />
            <View style={styles.rightLine2} />

             <View style={styles.leftLine3} />
            <View style={styles.rightLine3} />

            
            <View style={styles.cube} />
</View>
        );
}

const styles = StyleSheet.create({

    wrapper: {
        position: 'relative',
        marginVertical: SPACING.xxl,
        height: 40,
        width: '100%',
        display: 'flex',
        backgroundColor: 'transparent',
    },
  
    laser: {
        width: '100%', height: StyleSheet.hairlineWidth * 2,
        boxShadow: '0 0 6px rgba(107, 255, 230, 0.68)',
        position: 'absolute',
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
        bottom: 20,
        alignSelf: 'center',
  },
  
  dot: {
      height: 10,
      width: 10,
      borderRadius: 5,
      borderWidth: StyleSheet.hairlineWidth,
      alignSelf: 'center',
      position: 'absolute',
      borderColor: C.h.mint,
      boxShadow: 'inset 0 0 4px rgb(0, 230, 150), 0 0 12px rgba(106, 255, 205, 0.71)',
      bottom: 16.2,
      backgroundColor: 'rgb(6, 69, 42)',
      zIndex:999
    },
    cube: {
         height: 24,
      width: 1,
      alignSelf: 'center',
      position: 'absolute',
      borderColor: C.h.mint,

        bottom: 9,
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
    },

    textLeft: {
        height: 'auto',
        width: 'auto',
        position: 'absolute',
        left: 0,
        bottom: -16,
        fontSize: 12,
        color: C.h.bluemint,
        opacity: .7

    },

    textRight: {
        height: 'auto',
        width: 'auto',
        position: 'absolute',
        right: 0,
        bottom: -16,
        fontSize: 12,
        color: C.h.bluemint,
        opacity: .7

    },

    leftLine: {
        height: 22,
        width: StyleSheet.hairlineWidth * 2,
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
        position: 'absolute',
        left: 0,
        bottom: 10,
                boxShadow: '0 0 8px rgba(111, 243, 221, 0.68)',

    },

    rightLine: {
        height: 22,
        width: StyleSheet.hairlineWidth * 2,
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
        position: 'absolute',
        right: 0,
        bottom: 10,
                boxShadow: '0 0 8px rgba(111, 243, 221, 0.68)',

    },

    leftLine2: {
        height: 16,
        width: StyleSheet.hairlineWidth,
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
        position: 'absolute',
        left: '16%',
        bottom: 12,
    },

    rightLine2: {
         height: 16,
        width: StyleSheet.hairlineWidth,
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
        position: 'absolute',
        right: '16%',
        bottom: 12,
    },

    leftLine3: {
        height: 12,
        width: StyleSheet.hairlineWidth,
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
        position: 'absolute',
        left: '32%',
        bottom: 14,
    },

    rightLine3: {
       
        height: 12,
        width: StyleSheet.hairlineWidth,
        backgroundColor: 'rgba(0, 132, 77, 0.66)',
        position: 'absolute',
        right: '32%',
        bottom: 14,
    },
})