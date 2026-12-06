import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { C, SPACING, f } from "../../constants/theme";

/** Lede heading above the legal section cards. */
export default function LegalIntro() {
  return (
    <>
            {/** 
                      <CloseBtn />


          

          <View style={styles.hero}>
<Text style={styles.title}>Terms<Text style={{color: C.h.mint}}>&</Text>Privacy</Text>

          </View>
          */}
         
{/** 
          <View style={styles.statusCard}>
            <SafeBlurFill intensity={12} tint="dark" />
            <View style={styles.statusIcon}>
              <MaterialCommunityIcons name="progress-check" size={24} color={C.h.mint} />
            </View>
            <View style={styles.statusCopy}>
              <Text style={styles.statusTitle}>{LEGAL_META.effectiveDate}</Text>
              <Text style={styles.statusBody}>
                This is suitable as an in-app legal hub while preparing release. Final
                policy wording should be reviewed before public submission.
              </Text>
            </View>
          </View>

          */}

      <View style={styles.lede}>
        <Text style={styles.ledeTitle}></Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  lede: {
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.xs,
    gap: SPACING.sm,
  },
  ledeTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontFamily: f.x,
    color: C.h.titleWhite,
    letterSpacing: 0.2,
  },
});
