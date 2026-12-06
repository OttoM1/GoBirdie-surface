import Constants from "expo-constants";
import { Animated, Dimensions } from "react-native";
import type { Href } from "expo-router";
import type Ionicons from "@expo/vector-icons/Ionicons";
import type MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

const { width, height } = Dimensions.get("window");

export const MENU_DRAWER_WIDTH = Math.min(Math.round(width * 1), 680);
export const NEON = "#21e6ad";
export const NAV_DELAY_MS = 260;
export const APP_VERSION = Constants.expoConfig?.version ?? "—";
export const IS_SHORT_SCREEN = height < 780;
export const ROW_HEIGHT = IS_SHORT_SCREEN ? 68 : 74;
export const ROW_GAP = IS_SHORT_SCREEN ? 12 : 16;
export const ROW_SLIDE_OFFSET = -56;
export const ROW_STAGGER_MS = 90;
export const ROW_ANIM_DURATION = 460;

export type MenuItem = {
  id: string;
  title: string;
  eyebrow?: string;
  icon: keyof typeof Ionicons.glyphMap | keyof typeof MaterialCommunityIcons.glyphMap;
  iconSet?: "material";
  route?: Href;
  danger?: boolean;
};

export type RowAnim = {
  translateX: Animated.Value;
  opacity: Animated.Value;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "settings",
    title: "Settings",
    icon: "settings-outline",
    route: "/screens/EditProfileScreen",
  },
  {
    id: "trackman",
    title: "Club Data",
    icon: "golf-outline",
    route: "/screens/TrackmanScreen",
  },
  {
    id: "guide",
    title: "Guide",
    icon: "book-open-page-variant-outline",
    iconSet: "material",
    //route: '/guide',
    route: "/screens/Guide",
  },
  {
    id: "pro",
    title: "Privacy & Legal",
    icon: "trophy-outline",
    iconSet: "material",
    route: "/screens/Legal",
  },
  {
    id: "logout",
    title: "Log Out",
    eyebrow: "See you soon",
    icon: "log-out-outline",
    danger: true,
  },
];

export const FOOTER_FADE_DELAY_MS = MENU_ITEMS.length * ROW_STAGGER_MS;
export const FOOTER_FADE_MS = 800;
