import React from "react";
import { Animated, StyleSheet, View } from "react-native";
import TextCard from "../../screens/screens_components/TextCard";
import CtaBtn from "../../screens/screens_components/CtaBtn";
import { SPACING } from "../../constants/theme";
import type { GuideSection } from "./guideContent";

type CardAnim = {
  translateX: Animated.Value;
  opacity: Animated.Value;
};

type Props = {
  sections: GuideSection[];
  /** One animation pair per section, index-aligned with `sections`. */
  cardAnims: CardAnim[];
  onDone: () => void;
};

/** Staggered slide-in stack of guide cards, closed off by the Done button. */
export default function GuideSectionList({ sections, cardAnims, onDone }: Props) {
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
              eyebrow={section.eyebrow}
            //  icon={section.icon}
              image={section.image}
              link={section.link}
              linkText={section.linkText}
              style={styles.card}
            />
          </Animated.View>
        );
      })}

      <CtaBtn
        label="Done"
        onPress={onDone}
        waterPress={false}
        haptic={false}
        pulse={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionStack: {
    gap: SPACING.xxl,
    marginBottom: SPACING.xxl,
  },
  card: {
    boxShadow: "0 0 0px rgba(0,0,0,0)",
    borderWidth: 0,
    borderRadius: 0,
  },
});
