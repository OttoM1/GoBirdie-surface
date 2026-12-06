import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenTransition } from '@/app/components/ScreenTransition';
import { CtaBtnAuth } from '@/components/CtaBtnAuth';
import MenuBg from '@/components/backgrounds/MenuBg';
import { SPACING, f } from '@/app/constants/theme';
import { stepStyles } from './StepHeading';

const MANUAL_CADDIE_IMAGE = require('@/app/ui_assets/MenuOverlay.png');

export type ManualCaddieCta = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function ManualCaddieShell({
  shotActive,
  cta,
  onBack,
  onExit,
  children,
}: {
  shotActive: boolean;
  cta: ManualCaddieCta;
  onBack: () => void;
  onExit: () => void;
  children: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();

  return (
    <ScreenTransition>
      <MenuBg optionalImage={MANUAL_CADDIE_IMAGE}>
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [styles.headerSide, pressed && stepStyles.pressed]}
          >
            <Text style={styles.headerExit}>Back</Text>
          </Pressable>

          {shotActive ? (
            <Pressable
              onPress={onExit}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Exit manual caddie"
              style={({ pressed }) => [
                styles.headerSide,
                styles.headerSideEnd,
                pressed && stepStyles.pressed,
              ]}
            >
              <Text style={styles.headerSideText}>Exit</Text>
            </Pressable>
          ) : (
            <View style={styles.headerSide} />
          )}
        </View>

        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            style={styles.keyboardView}
            bounces={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.scroll,
              { paddingBottom: Math.max(insets.bottom, 16) + 108 },
            ]}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          >
            {children}
          </ScrollView>
        </KeyboardAvoidingView>

        <View style={[styles.ctaWrap, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <CtaBtnAuth
            label={cta.label}
            onPress={cta.onPress}
            disabled={cta.disabled}
            haptic={false}
            style={styles.ctaBtn}
          />
        </View>
      </MenuBg>
    </ScreenTransition>
  );
}

const styles = StyleSheet.create({
  keyboardView: { flex: 1 },
  header: {
    position: 'absolute',
    opacity: 1,
    minHeight: 50,
    zIndex: 999,
    paddingHorizontal: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    top: 0,
    left: 0,
  },
  headerSide: {
    minWidth: 60,
    minHeight: 40,
    justifyContent: 'center',
  },
  headerSideEnd: {
    alignItems: 'flex-end',
    paddingRight: SPACING.sm,
  },
  headerSideText: {
    color: 'rgb(255, 255, 255)',
    fontSize: 18,
    fontWeight: '200',
    fontFamily: f.x,
  },
  headerExit: {
    fontWeight: '200',

    color: 'rgb(255, 255, 255)',
    fontSize: 18,
    fontFamily: f.x,
  },
  scroll: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    marginBottom: SPACING.lg,
    marginTop: SPACING.xxl + 24,
  },
  ctaWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
  ctaBtn: {
    marginTop: 0,
  },
});
