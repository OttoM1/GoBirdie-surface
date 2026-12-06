export const C = {
  h: {
    graphite: "#ccc8c8", //

    bluemint: "#949191", // 'rgba(0, 125, 100, 0.9)'

    mint: "rgb(0, 255, 200)",
    light: "#20f591",
    baby: "#36f5f5",
    link: "#71d8fa",
    error: "#ff0d3a",
    titleWhite: 'rgb(234, 240, 245)',
    gShadow: 'rgba(11, 255, 137, 0.57)',

    r: "#4ed998", // 'rgba(175, 237, 2, 0.9)' //3feb36

    shadow: "rgba(68, 219, 139, 0.2)",
  },
};

/** Expo Google Fonts face names (use with `fontFamily`, not `fontWeight`). */
export const SORA = {
  
  thin: 'Sora_100Thin',
  extraLight: 'Sora_200ExtraLight',
  light: 'Sora_300Light',
  regular: 'Sora_400Regular',
  medium: 'Sora_500Medium',
  semiBold: 'Sora_600SemiBold',

  bold: 'Sora_700Bold',
  extraBold: 'Sora_800ExtraBold',
} as const;

/** Semantic weights: 200 / 300 / 500 / 700 → Sora faces. */
export const f = {
  l: SORA.thin,
 ml: SORA.extraLight,
  m: SORA.extraLight,

  x: '-apple-system, System, sans-serif',
} as const;

export type AppFontWeight = keyof typeof f;

export const appFont = (weight: AppFontWeight | 'regular' = 'regular') => ({
  fontFamily: weight === 'regular' ? SORA.regular : f[weight],
});


export const TM = {
  orange: 'rgb(255, 111, 33)',
  orangeSoft: 'rgba(0, 0, 0, 0.55)',
  orangeBorder: 'rgba(255, 51, 0, 0.6)',
  darkGrey: '#1A1A1A',
  charcoal: '#2D2D2D',
  white: '#FFFFFF',
  lightGrey: '#B8B8B8',
  muted: 'rgba(255, 255, 255, 0.45)',
  dim: 'rgba(255, 255, 255, 0.28)',
  cardBg: 'rgba(26, 26, 26, 0.42)',
  cardActiveBg: 'rgba(26, 26, 26, 0.42)',
  inputBg: 'rgba(0, 0, 0, 0.18)',
  pillBorder: 'rgba(255, 51, 0, 0.42)',
};



export const UI = {
  text: {
    primary: "#FFFFFF",
    secondary: "rgba(255, 255, 255, 0.5)",
  },
  surface: {
    screen: "#000000",
    card: "rgba(8, 8, 8, 0.8)",
    cardBorder: "rgba(255, 255, 255, 0.1)",
    listRowBorder: "rgba(255, 255, 255, 0.05)",
    nav: "rgba(20, 20, 20, 0.95)",
    navBorder: "rgba(255, 255, 255, 0.08)",
    pill: "rgba(255, 255, 255, 0.1)",
    streakRing: "rgba(255, 255, 255, 0.2)",
    streakFill: "rgba(255, 255, 255, 0.1)",
    progressTrack: "rgba(255, 255, 255, 0.05)",
    progressFill: "#FFFFFF",
    sphereFallback: "#222222",
  },
  radius: {
    card: 24,
    listRow: 20,
    thumb: 12,
    pill: 12,
    nav: 35,
    streak: 25,
    progress: 3,
  },
  type: {
    sectionLabel: { fontSize: 10, fontFamily: f.x, letterSpacing: 1.5 },
    meta: { fontSize: 10, fontFamily: f.x, letterSpacing: 1 },
    nav: { fontSize: 10, fontFamily: f.x, letterSpacing: 0.5 },
  },
} as const;

export const NATIVE_TINT = {
  mintMuted: "#2f825b",

  bluemintBright: "#d0cece",
} as const;

export const FONTS = {
  heading: f.x,
  body: SORA.regular,
  mono: "Courier",
  default: SORA.regular,
} as const;

export const SPACING = {
  neg: -4,
  xs: 4,
  sm: 8,
  sd: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
  full: 9999,
};
