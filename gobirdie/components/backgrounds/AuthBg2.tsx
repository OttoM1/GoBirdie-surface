import React from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";



/** Dimmed background photo plus the diagonal tint overlay. */
export default function AuthBg2() {
  return (
    <>
     
          <View style={{
      position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "100%",
              zIndex: 1,
    backgroundColor: 'rgb(2, 2, 2)'
}}>
          

           <View style={styles.laserWrap}>

        <View style={styles.laser}></View>

              </View>
              </View>
    </>
  );
}

// ─── Styles ───

const styles = StyleSheet.create({
  fadeOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "100%",
    zIndex: -1,
  },
  authBg: {
    //    ...StyleSheet.absoluteFill,
    top: 0,
    left: 0,
    pointerEvents: "none",
    width: "100%",
    height: "100%",
    position: "absolute",
    opacity: 0.32,
    },
  
  laserWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%', // matches cardImageBitmap height
    zIndex: 0,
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
  
  laser2: {
    position: 'absolute',
    bottom: -500,
    right: 28,
    width: 1600,
    height: 1600,
    borderRadius: 800,
    borderColor: 'rgba(88, 255, 233, 0.8)',
    boxShadow: 'inset 0 0 12px rgba(79, 255, 223, 0.83), 0 0 12px rgba(127, 255, 229, 0.86)', 
      borderWidth: 1
  },
});
