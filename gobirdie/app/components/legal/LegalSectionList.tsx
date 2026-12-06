import React from "react";
import { Animated, StyleSheet, View } from "react-native";
import TextCard from "../../screens/screens_components/TextCard";
import { BORDER_RADIUS, SPACING } from "../../constants/theme";
import type { LEGAL_SECTIONS } from "./legalContent";

type CardAnim = {
  translateX: Animated.Value;
  opacity: Animated.Value;
};

type Props = {
  sections: typeof LEGAL_SECTIONS;
  /** One animation pair per section, index-aligned with `sections`. */
  cardAnims: CardAnim[];
};

/** Staggered slide-in stack of privacy / terms cards. */
export default function LegalSectionList({ sections, cardAnims }: Props) {
  return (
    <View style={styles.sectionStack}>
      {sections.map((section, index) => {
        const { translateX, opacity } = cardAnims[index];

        return (
          <Animated.View
            key={section.title}
            style={{
              width: "100%",
              opacity,
              transform: [{ translateX }],
            }}
          >
            <TextCard
                title={section.title}
                body={section.body}
             //  eyebrow={section.eyebrow}
              // icon={section.icon}
              //  image={section.image}
                style={styles.card}
            />

            {/** 
            <View style={styles.card}>
              <SafeBlurFill intensity={16} tint="dark" />
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                  <MaterialCommunityIcons
                    name={section.icon}
                    size={20}
                    color={C.h.mint}
                  />
                </View>
                <Text style={styles.cardTitle}>{section.title}</Text>
              </View>
              <Text style={styles.cardBody}>{section.body}</Text>
            </View>
            */}
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionStack: {
    gap: SPACING.xxl,
  },
  card: {
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: "rgba(81, 88, 86, 0.4)",
    boxShadow: "inset 0 0 8px rgba(98, 107, 106, 0.4)",

    overflow: "hidden",

    backgroundColor: "rgba(0, 1, 4, 0.4)",
    padding: SPACING.md,
  },
});
