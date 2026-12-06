import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { HapticTextInput, type HapticTextInputProps } from '@/components/haptic-tab';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BORDER_RADIUS, C, SPACING, f } from '@/app/constants/theme';
import InsetShadowLg from './InsetShadowLg';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type FrozenInputKind = 'email' | 'name' | 'hcp';

export type FrozenInputVariant = 'auth' | 'onboarding';
type FrozenInputIcon = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

const KIND_ICON: Partial<Record<FrozenInputKind, FrozenInputIcon>> = {
  email: 'email-outline',
};

export type FrozenInputProps = Omit<HapticTextInputProps, 'children'> & {
  /** Preset keyboard/placeholder behavior; explicit props override these defaults. */
  kind?: FrozenInputKind;
  /** `auth` — pill blur shell (Auth, Edit Profile); `onboarding` — name/HCP gate layout. */
  variant?: FrozenInputVariant;
  /** Onboarding only — valid-state shell when the field is filled and passes validation. */
  valid?: boolean;
  /** Leading icon inside the field shell (defaults per `kind` when omitted). */
  icon?: FrozenInputIcon;
};

const KIND_DEFAULTS: Record<FrozenInputKind, Partial<HapticTextInputProps>> = {
  email: {
    placeholder: 'Email address',
    keyboardType: 'email-address',
    autoCapitalize: 'none',
    autoComplete: 'email',
    maxLength: 40,
    autoCorrect: false,
  },
  name: {
    placeholder: 'Your name',
    keyboardType: 'default',
    autoCapitalize: 'words',
    autoCorrect: true,
    maxLength: 16,
    returnKeyType: 'done',
    accessibilityLabel: 'Your name',
  },
  hcp: {
    placeholder: '0',
    keyboardType: 'decimal-pad',
    maxLength: 5,
    accessibilityLabel: 'Handicap index',
    autoCorrect: false,
  },
};

export function FrozenInput({
  kind,
  variant = 'auth',
  valid = false,
  containerStyle,
  style,
  icon,
  suffix,
  placeholderTextColor,
  ...rest
}: FrozenInputProps) {
  const kindDefaults = kind ? KIND_DEFAULTS[kind] : {};
  const isOnboarding = variant === 'onboarding';
  const resolvedIcon = icon ?? (kind ? KIND_ICON[kind] : undefined);

  const resolvedPrefix = resolvedIcon
    ? (
        <View style={styles.inputIconWrap} pointerEvents="none">
          <MaterialCommunityIcons
            name={resolvedIcon}
            size={22}
            color={'rgba(255, 255, 255, 0.4)'}
          />
        </View>
      )
    : undefined;

  const resolvedSuffix =
    suffix ??
    (kind === 'hcp' && isOnboarding ? (
      <Text style={styles.hcpUnitLabel}>HCP</Text>
    ) : undefined);

  const resolvedPlaceholderColor =
    placeholderTextColor ??
    (kind === 'hcp' && isOnboarding ? C.h.graphite + '95' : C.h.graphite);

  return (
    <HapticTextInput
      {...kindDefaults}
      keyboardAppearance="dark"
      placeholderTextColor={resolvedPlaceholderColor}
      underlineColorAndroid="transparent"
      {...rest}
      containerStyle={[
        isOnboarding ? styles.hcpInputWrap : styles.inputBlurShell,
        isOnboarding && valid && styles.hcpInputWrapValid,
        !isOnboarding && styles.authShellMargin,
        containerStyle,
      ]}
      style={[
        isOnboarding
          ? kind === 'hcp'
            ? styles.hcpInput
            : styles.nameInput
          : styles.input,
        !isOnboarding && styles.inputOverBlur,
        resolvedIcon && !isOnboarding && styles.inputWithLeadingIcon,
        style,
      ]}
      prefix={resolvedPrefix}
      suffix={resolvedSuffix}
    >
      <SafeBlurFill
        intensity={16}
        tint="dark"
        style={{ borderRadius: BORDER_RADIUS.lg }}
        fallbackColor="rgba(255, 255, 255, 0.08)"
      />
    </HapticTextInput>
  );
}

export default FrozenInput;

const styles = StyleSheet.create({
  authShellMargin: {
    marginBottom: SPACING.lg,
  },
  inputBlurShell: {
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: 'rgba(94, 102, 104, 0.56)',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',

    boxShadow: '0 3px 14px rgba(0, 0, 0, 0.78), inset 0 0 8px rgba(200, 221, 235, 0.34)',
    overflow: 'hidden',
  },
  input: {
    backgroundColor: 'rgba(2, 3, 3, 0.32)',
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
    fontSize: 20,
    color: C.h.titleWhite,
    fontFamily: f.x,
    fontWeight: '300',
    letterSpacing: 1.3,
  },
  inputOverBlur: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  inputIconWrap: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputWithLeadingIcon: {
    paddingLeft: 0,
  },
  hcpInputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,

    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: 'rgba(94, 102, 104, 0.56)',
        backgroundColor: 'rgba(0, 0, 0, 0.24)',
    minHeight: 80,
    overflow: 'hidden',
   boxShadow: ' inset 0 0 8px rgba(222, 237, 248, 0.39),  0 0 12px rgba(0, 0, 0, 0.51)',
  },
  hcpInputWrapValid: {
    backgroundColor: 'rgba(11, 12, 12, 0)',
  },
  hcpInput: {
    flex: 1,
    letterSpacing: 1.2,
    fontSize: 20,

    fontFamily: 'System',
    fontWeight: '500',
    color: C.h.titleWhite,
    paddingVertical: SPACING.md,
  },
  nameInput: {
    flex: 1,
    fontSize: 19,
    letterSpacing: 1.3,
    color: C.h.titleWhite,

    fontFamily: f.x,
    fontWeight: '300',
    paddingVertical: SPACING.md,
  },
  hcpUnitLabel: {
    fontSize: 14,
    fontFamily: f.ml,
    color: C.h.graphite,
    opacity: 0.9,
    marginLeft: SPACING.sm,
  },
});
