import React from "react";
import { Animated, ScrollView, StyleSheet, View, type ScrollViewInstance } from "react-native";
import { SPACING } from "../../constants/theme";
import OverviewDots from "./OverviewDots";

const OVERVIEW_CARD_GAP = SPACING.md;

type Props = {
  opacity: Animated.Value;
  scrollRef: React.RefObject<ScrollViewInstance | null>;
  /** Width of one page (the visible viewport). */
  pageWidth: number;
  activePage: number;
  onScrollEnd: (offsetX: number) => void;
  /** Each child becomes one paging page. */
  children: React.ReactNode;
};

/** Horizontally paging overview deck with page dots underneath. */
export default function OverviewCarousel({
  opacity,
  scrollRef,
  pageWidth,
  activePage,
  onScrollEnd,
  children,
}: Props) {
  return (
    <Animated.View style={[styles.overviewWrap, { opacity,}]}>
      <ScrollView
        ref={scrollRef}
        horizontal 
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        nestedScrollEnabled
        decelerationRate="fast"
        onMomentumScrollEnd={(e) => onScrollEnd(e.nativeEvent.contentOffset.x)}
        style={styles.overviewScroll}
      >
        {React.Children.map(children, (page) =>
          page ? (
            <View
              style={{
                width: pageWidth,
                paddingHorizontal: OVERVIEW_CARD_GAP / 2,
              }}
            >
              {page}
            </View>
          ) : null
        )}
      </ScrollView>

      <OverviewDots activeIndex={activePage} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overviewWrap: { marginVertical: 2, width: "100%" },
  overviewScroll: {
    width: "100%",
    overflow: "visible",
  },
});
