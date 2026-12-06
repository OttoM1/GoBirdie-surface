import type { NativeStackNavigationOptions } from 'expo-router';

/** In-screen motion — matches Auth / Onboarding / Dashboard pacing. */
export const SCREEN_MOTION = {
  ENTER_MS: 560,
  EXIT_MS: 420,
  AUTH_ENTER_MS: 720,
  AUTH_EXIT_MS: 520,
  SLIDE_PX: 22,
  STAIR_STEP_MS: 200,
  STAIR_FADE_MS: 640,
  STAIR_SCALE_FROM: 0.96,
} as const;

const MODAL_CONTENT = { backgroundColor: 'transparent' } as const;

/** Stack route presets for expo-router `<Stack.Screen options={...} />`. */
export const ROUTE_ANIM = {
  none: { animation: 'none' } satisfies NativeStackNavigationOptions,
  splash: { animation: 'none' } satisfies NativeStackNavigationOptions,
  auth: {
    animation: 'fade',
    animationDuration: 520,
  } satisfies NativeStackNavigationOptions,
  authSlow: {
    animation: 'fade',
    animationDuration: 650,
  } satisfies NativeStackNavigationOptions,
  default: {
    animation: 'fade',
    animationDuration: 380,
  } satisfies NativeStackNavigationOptions,
  tool: {
    animation: 'fade',
    animationDuration: 320,
  } satisfies NativeStackNavigationOptions,
  modal: {
    presentation: 'transparentModal',
    animation: 'fade',
    animationDuration: 280,
    contentStyle: MODAL_CONTENT,
  } satisfies NativeStackNavigationOptions,
} as const;

export const STACK_SCREEN_DEFAULTS = {
  headerShown: false,
  animation: 'fade',
  animationDuration: SCREEN_MOTION.ENTER_MS,
  contentStyle: { backgroundColor: '#000' },
  gestureEnabled: false,
  fullScreenGestureEnabled: false,
} satisfies NativeStackNavigationOptions;
