import React, { useState } from 'react';
import { StyleSheet, View, } from 'react-native';
import {
    BORDER_RADIUS
} from '@/app/constants/theme';
 

export default function InsetShadowPill() {
    return (
        <>
            <View style={styles.pill} />
        </>
    );
}

const styles = StyleSheet.create({

    pill: {
        shadowColor: 'rgb(131, 255, 224)',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: .9,
        shadowRadius: 24,
        elevation: 24,

        position: 'absolute',
        top: '5%',
        left: '1.5%',
        width: '97%',
        height: '90%',
        borderRadius: BORDER_RADIUS.pill,
        backgroundColor: 'rgba(0, 0, 0, .98)',
        overflow: 'visible',
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: 'rgba(83, 255, 200, 0.2)'
    },
})