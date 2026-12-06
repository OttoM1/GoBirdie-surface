import React from "react";
import { StyleSheet, View } from "react-native";
import MenuRow from "./MenuRow";
import { ROW_GAP, type MenuItem, type RowAnim } from "./menuOverlayTheme";

type Props = {
  items: MenuItem[];
  /** One animation pair per item, index-aligned with `items`. */
  rowAnims: RowAnim[];
  onItemPress: (item: MenuItem) => void;
};

/** Vertically stacked menu destinations with staggered row animations. */
export default function MenuList({ items, rowAnims, onItemPress }: Props) {
  return (
    <View style={styles.menuList}>
      {items.map((item, index) => {
        const { translateX, opacity } = rowAnims[index];

        return (
          <MenuRow
            key={item.id}
            item={item}
            translateX={translateX}
            opacity={opacity}
            onPress={onItemPress}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  menuList: {
    marginBottom: 63,
    flex: 1,
    gap: ROW_GAP + 40,
    position: "absolute",
    top: "32%",
    left: 0,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
});
