import React, { type ReactNode, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { usePathname } from 'expo-router';
import { SPACING, C, f, TM } from '@/app/constants/theme';
import CloseBtn, {
  type CloseIconName,
} from '@/app/screens/screens_components/CloseBtn';

function isTrackmanRoute(pathname: string): boolean {
  return pathname.includes('TrackmanScreen');
}

export type GlobalHeaderProps = {
  label: string;
  /** When true (default), first word is mint and the rest is white. */
  splitTitle?: boolean;
  children?: ReactNode;
  onClose?: () => void;
  showClose?: boolean;
  closeIcon?: CloseIconName;
  closeAccessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  /** Override route-based Trackman accent detection. */
  isTrackman?: boolean;
};

function splitLabel(label: string): { accent: string; rest: string } | null {
  const trimmed = label.trim();
  const space = trimmed.indexOf(' ');
  if (space <= 0) return null;
  return {
    accent: trimmed.slice(0, space),
    rest: trimmed.slice(space + 1),
  };
}

export default function GlobalHeader({
  label,
  splitTitle = true,
  children,
  onClose,
  showClose = true,
  closeIcon,
  closeAccessibilityLabel,
  style,
  isTrackman: isTrackmanProp,
}: GlobalHeaderProps) {
  const pathname = usePathname();
  const isTrackman = isTrackmanProp ?? isTrackmanRoute(pathname);
  const accentColor = isTrackman ? TM.orange : C.h.mint;

  const titleParts = useMemo(() => {
    if (!splitTitle) return null;
    return splitLabel(label);
  }, [label, splitTitle]);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.copy}>
        <View style={styles.titleRow}>
          {titleParts ? (
            <>
              <Text style={[styles.titleAccent, { color: accentColor }]}>
                {titleParts.accent}
              </Text>
              <Text style={styles.titleRest}>{titleParts.rest}</Text>
            </>
          ) : (
            <Text style={[styles.titleSingle, { color: accentColor }]}>{label}</Text>
          )}
        </View>
        {children}
      </View>

      {showClose ? (
        <CloseBtn
          onPress={onClose}
          icon={closeIcon}
          isTrackman={isTrackman}
          style={styles.closeBtn}
          accessibilityLabel={closeAccessibilityLabel}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.md,
    marginBottom: SPACING.xxl,
  },
  copy: {
    flex: 1,
    minWidth: 0,
    paddingTop: SPACING.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
  },
  titleAccent: {
    fontWeight: '400',
    fontFamily: '-apple-system, system-ui, sans-serif',
    fontSize: 38,
    lineHeight: 40,
    letterSpacing: -0.4,
  },
  titleRest: {

    fontWeight: '400',
    fontFamily: '-apple-system, system-ui, sans-serif',
    fontSize: 38,
    lineHeight: 40,
    color: C.h.titleWhite,
    letterSpacing: -0.5,
  },
  titleSingle: {
    fontFamily: f.x,
    fontSize: 38,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  closeBtn: {
    position: 'relative',
    top: 0,
    right: 0,
    flexShrink: 0,
  },
});
