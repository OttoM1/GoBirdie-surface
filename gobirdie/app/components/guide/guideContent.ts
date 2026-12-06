import type { ImageSourcePropType } from "react-native";

export type GuideSection = {
 // icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  title: string;
  body: string;
  eyebrow?: string;
  image?: ImageSourcePropType;
  link?: string;
  linkText?: string;
};

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    //icon: 'home-variant-outline',
    title: "Main Screen",
    eyebrow: "Main",
    link: "/screens/DashboardScreen",
    linkText: "Open",
    body:
      "Home is where you land after sign-in. It shows local weather, whether your clubs are set up, and if the GoBirdie engine is ready to recommend a club.\n\nOpen the menu from here when you want to change profile details, edit club data, read this guide, or review privacy and legal information.",
    image: require("@/app/ui_assets/dashboard.png"),
  },
  {
   // icon: 'golf-tee',
    title: "Caddie Screen",
    eyebrow: "Caddie",

    link: "/screens/Caddie/CaddieToastScreen",
    linkText: "Open",
    body:
      "Play is your on-course caddie. Choose manual mode when you want to enter distance and aim yourself, or automated mode when GPS can measure the shot for you on a mapped course.\n\nBoth paths use your bag numbers, lie, elevation, and conditions to suggest a club and explain the adjustments.",
    image: require("@/app/ui_assets/dashboard.png"),
  },
  {
    //icon: 'account-cog-outline',
    title: "Settings Screen",
    eyebrow: "Settings",

    link: "/screens/EditProfileScreen",
    linkText: "Open",
    body:
      "Settings is your player profile: name, email, handicap, units, preferred ball, and which bag is active.\n\nYou can maintain two bags — for example a launch-monitor bag with measured numbers and a GoBirdie bag built from carry distances you enter yourself.",
    image: require("@/app/ui_assets/dashboard.png"),
  },
  {
    //icon: 'golf',
    title: "Club Data Screen",
    eyebrow: "Club data",

    link: "/screens/TrackmanScreen",
    linkText: "Open",
    body:
      "Club Data is where every club in your bag gets its numbers. Tap a club to enter carry distance, or full launch-monitor data when you have it.\n\nAccurate club data is what makes recommendations match how you actually hit — not a generic tour bag.",
    image: require("@/app/ui_assets/dashboard.png"),
  },
  {
   // icon: 'shield-check-outline',
    title: "Privacy & Legal Screen",
    eyebrow: "Privacy & Legal",

    link: "/screens/Legal",
    linkText: "Open",
    body:
      "Privacy & Legal covers how GoBirdie handles your account data, location and weather permissions, and safe use on the course.\n\nYou can permanently delete your account there or contact support for data and privacy requests.",
    image: require("@/app/ui_assets/dashboard.png"),
  },
];

export const CARD_SLIDE_OFFSET = -56;
export const CARD_STAGGER_MS = 90;
export const CARD_ANIM_DURATION = 460;
