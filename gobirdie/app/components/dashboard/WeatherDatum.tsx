import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { C, f } from "../../constants/theme";

type Props = {
  label: string;
  value: string;
};

export default function WeatherDatum({ label, value }: Props) {
  return (
    <View style={styles.wDatum}>
      <Text style={styles.wDatumValue}>{value}</Text>
      <Text style={styles.wDatumLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wDatum: { alignItems: "center" },

  wDatumValue: {
    fontSize: 15,
    fontFamily: f.l,
    color: "rgb(240, 240, 240)",
    letterSpacing: 0.9,
  },

  wDatumLabel: {
    fontSize: 10,
    fontFamily: f.m,
    color: C.h.graphite,
    letterSpacing: 1,
    marginTop: 3,
    opacity: 0.75,
  },
});
