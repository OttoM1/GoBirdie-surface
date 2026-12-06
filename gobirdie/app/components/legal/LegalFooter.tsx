import React from "react";
import { StyleSheet, Text } from "react-native";
import { SPACING, f } from "../../constants/theme";

type Props = {
  appName: string;
  appVersion: string;
};

/** App name / version / copyright line at the bottom of the legal hub. */
export default function LegalFooter({ appName, appVersion }: Props) {
  return (
    <>
          {/** 
          <View style={styles.checklist}>
            <Text style={styles.checklistLabel}>BEFORE STORE SUBMISSION</Text>
            {LAUNCH_CHECKLIST.map((item) => (
              <View key={item} style={styles.checkRow}>
                <MaterialCommunityIcons name="checkbox-blank-circle-outline" size={15} color={C.h.mint} />
                <Text style={styles.checkText}>{item}</Text>
              </View>
            ))}
          </View>

          */}

      <Text style={styles.footer}>GoBirdie v{appVersion}</Text>
    </>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginVertical: SPACING.xl,
    textAlign: "center",
    fontFamily: f.ml,

    color: "rgba(255,255,255,0.36)",
    fontSize: 12,
    lineHeight: 18,
  },
});
