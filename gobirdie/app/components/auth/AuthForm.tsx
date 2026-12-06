import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import CtaBtnAuth from "@/components/CtaBtnAuth";
import FrozenInput from "@/components/FrozenInput";
import { C, SPACING } from "../../constants/theme";
import { stairStyles } from "./authTheme";

type Props = {
  /** Cross-fade driven by the sign-in / sign-up toggle. */
  inputOpacity: Animated.Value;
  fieldOpacity: Animated.Value;
  fieldScale: Animated.Value;
  ctaOpacity: Animated.Value;
  ctaScale: Animated.Value;
  isLogin: boolean;
  loading: boolean;
  email: string;
  error: string;
  onChangeEmail: (value: string) => void;
  onSubmit: () => void;
  /** Rendered after the CTA inside the cross-fading wrapper (divider + social row). */
  children?: React.ReactNode;
};

/** Email input, inline error and magic-link CTA. */
export default function AuthForm({
  inputOpacity,
  fieldOpacity,
  fieldScale,
  ctaOpacity,
  ctaScale,
  isLogin,
  loading,
  email,
  error,
  onChangeEmail,
  onSubmit,
  children,
}: Props) {
  return (
    <Animated.View style={[styles.formStairWrap, { opacity: inputOpacity }]}>
      <Animated.View style={[stairStyles.stairBlock, { opacity: fieldOpacity, transform: [{ scale: fieldScale }] }, { marginTop: SPACING.lg }]}>

        <View style={styles.inputGroup}>
          <FrozenInput
            icon="email-outline"
            kind="email"
            style={{ fontSize: 20 }}
            value={email}
            onChangeText={onChangeEmail}
          />
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </Animated.View>

      <Animated.View style={[stairStyles.stairBlock, { opacity: ctaOpacity, transform: [{ scale: ctaScale }] }]}>

        <CtaBtnAuth
          style={{ marginTop: -2 }}
          label={isLogin ? "Send sign-in link" : "Send sign-up link"}
          onPress={onSubmit}
          disabled={loading}
        />

        {/**
        <Pressable
        containerStyle={styles.submitButtonFrame}
        onPress={() => {
          scrollToTop();
          void handleContinue();
        }}
        disabled={loading}
        style={styles.submitButtonPressable}
      >
        <SafeBlurFill
          intensity={12}
          tint="dark"
          style={{ borderRadius: BORDER_RADIUS.pill }}
          fallbackColor="rgba(255, 255, 255, 0.08)"
        />
        <LinearGradient
            colors={[

'rgba(37, 255, 164, 0.018)',
                                        'rgba(0, 255, 204, 0.16)',

              'rgba(0, 255, 225, 0.018)',
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.submitGradient}
          >
            {loading ? (
              <ActivityIndicator color={C.h.graphite} />
            ) : (
              <Text style={styles.submitText}>
                {isLogin ? 'Send sign-in link' : 'Send sign-up link'}
              </Text>
            )}
          </LinearGradient>
      </Pressable>
  */}
      </Animated.View>

      {children}
    </Animated.View>
  );
}

// ─── Styles ───

const styles = StyleSheet.create({
  formStairWrap: { width: "100%" },
  inputGroup: { marginBottom: SPACING.md, marginTop: SPACING.xxl },
  errorText: {
    color: C.h.error,
    fontSize: 14,
    textAlign: "center",
    marginBottom: SPACING.md,
    marginTop: SPACING.md,
  },
});
