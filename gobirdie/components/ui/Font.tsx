import { useFonts } from '@expo-google-fonts/sora/useFonts';
import { Sora_200ExtraLight } from '@expo-google-fonts/sora/200ExtraLight';
import { Sora_400Regular } from '@expo-google-fonts/sora/400Regular';
import { Sora_500Medium } from '@expo-google-fonts/sora/500Medium';
import { Sora_600SemiBold } from '@expo-google-fonts/sora/600SemiBold';
import { Sora_700Bold } from '@expo-google-fonts/sora/700Bold';
import { Sora_800ExtraBold } from '@expo-google-fonts/sora/800ExtraBold';
import type { ReactNode } from 'react';

/** Faces loaded at app root (f.* + regular + semi/extra bold for legacy styles). */
export const SORA_FONT_ASSETS = {
  Sora_200ExtraLight,
  Sora_400Regular,
  Sora_500Medium,
  Sora_600SemiBold,
  Sora_700Bold,
  Sora_800ExtraBold,
} as const;

export function useSoraFonts() {
  return useFonts(SORA_FONT_ASSETS);
}

type SoraFontsProviderProps = {
  children: ReactNode;
};

/** Blocks the tree until Sora faces are loaded. */
export function SoraFontsProvider({ children }: SoraFontsProviderProps) {
  const [fontsLoaded, fontError] = useSoraFonts();

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return <>{children}</>;
}
