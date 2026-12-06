import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Linking,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { HapticPressable as Pressable } from '@/components/haptic-tab';
import { C, SPACING, appFont, f } from './constants/theme';
import { useAuth } from './context/AuthContext';
import { navigateAfterAuth } from './lib/postAuthRoute';
import CtaBtnAuth from '../components/CtaBtnAuth';
import { SafeBlurFill } from '@/components/SafeBlur';
import GlobalHeader from '@/components/GlobalHeader';

const RESEND_COOLDOWN_SEC = 60;
const AUTH_BG = require('./ui_assets/Auth2.png');

/*
function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  if (local.length <= 2) return `${local[0] ?? ''}*@${domain}`;
  return `${local.slice(0, 2)}…@${domain}`;
}
*/

export default function VerifyEmailScreen() {
  const router = useRouter();
  const {
    isAuthenticated,
    isLoading: authLoading,
    pendingMagicLinkEmail,
    resendMagicLink,
  } = useAuth();
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState('');
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SEC);
  const navigatedRef = useRef(false);

  const email = pendingMagicLinkEmail ?? '';

  useEffect(() => {
    if (!email) {
      router.replace('/AuthScreen');
    }
  }, [email, router]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => {
      setCooldown((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  useEffect(() => {
    if (authLoading || !isAuthenticated || navigatedRef.current) return;
    navigatedRef.current = true;
    void navigateAfterAuth(router);
  }, [authLoading, isAuthenticated, router]);

  const handleOpenMail = useCallback(() => {
    void Linking.openURL('mailto:');
  }, []);

  const handleResend = useCallback(async () => {
    if (cooldown > 0 || resendLoading) return;
    setError('');
    setResendLoading(true);
    const result = await resendMagicLink();
    setResendLoading(false);
    if (result.success) {
      setCooldown(RESEND_COOLDOWN_SEC);
    } else {
      setError(result.error ?? 'Could not resend email');
    }
  }, [cooldown, resendLoading, resendMagicLink]);

  return (
    <View style={styles.motherContainer}>
      <LinearGradient
        colors={['rgb(8,8,8)', 'rgb(8,8,8)']}
        style={StyleSheet.absoluteFill}
      />
      <Image source={AUTH_BG} resizeMode="cover" style={styles.authBg} />
      <LinearGradient
        colors={[
          'rgba(1, 1, 1, 0.6)',
          'rgba(0, 0, 0, 0.35)',
          'rgba(0, 0, 0, 0.4)',
          'rgba(0, 0, 0, 0.8)',
        ]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea}>

        <GlobalHeader label="Check Email" />
       
        <View style={styles.content}>
         

          <Text style={styles.body}>
            <Text style={[styles.mainTxt, {fontSize: 24, fontWeight: '500'}   ]}>
            We sent a sign-in link to</Text>
            {'\n'}
            <Text style={styles.emailHighlight}>{(email)}. {'\n'}</Text>
                      <Text style={styles.mainTxt}>

            The link expires after a
              short time.
              </Text>
          </Text>

          {isAuthenticated ? (
            <View style={styles.signingInRow}>
              <ActivityIndicator color={C.h.bluemint} />
              <Text style={styles.signingInText}>Signing you in…</Text>
            </View>
          ) : (
            <>
              <CtaBtnAuth
                label="Open mail app"
                onPress={handleOpenMail}
                  style={styles.cta}
                  pulse={true}
                  waterPress={true}
                  haptic={true}
                />

              <Pressable
                onPress={() => void handleResend()}
                disabled={cooldown > 0 || resendLoading}
                style={styles.resendPressable}
              >
                {resendLoading ? (
                  <ActivityIndicator color={C.h.graphite} size="small" />
                ) : (
                  <Text style={[styles.resendText, cooldown > 0 && styles.resendMuted]}>
                    {cooldown > 0
                      ? `Resend link in ${cooldown}s`
                      : 'Resend sign-in link'}
                  </Text>
                )}
              </Pressable>
            </>
          )}

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Text style={styles.hint}>
            Didn’t get it? Check spam, or wait a minute if you’ve requested several links.
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  motherContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  authBg: {
    ...StyleSheet.absoluteFill,
    opacity: 0.4,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  backBtn: {
    marginTop: SPACING.sm,
    alignSelf: 'flex-start',
    padding: SPACING.xs,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  
  body: {
    ...appFont('regular'),
    fontSize: 22,
    color: 'rgb(242, 242, 242)',
    textAlign: 'center',
    lineHeight: 38,
    fontFamily: f.l,
    flexDirection: 'column',
    position: 'absolute',
    top: '18%',
    left: 0,
    right: 0,
    //marginTop: -SPACING.xxl,
    //marginBottom: SPACING.lg,
    display: 'flex',
    alignItems: 'center',
    fontWeight: '300'
    
  },
  mainTxt: {

    color: 'rgb(241, 241, 241)',
    textAlign: 'center',
    lineHeight: 38,
    fontFamily: f.l,

  },
  emailHighlight: {
    color: C.h.mint,
    fontWeight: '600',
  },
  cta: {
    marginTop: SPACING.xxl,
  },
  resendPressable: {
    alignSelf: 'center',
    paddingVertical: SPACING.sm,
    minHeight: 36,
    justifyContent: 'center',
  },
  resendText: {
    ...appFont('regular'),
    fontSize: 15,
    color: C.h.graphite,
    textDecorationLine: 'underline',
  },
  resendMuted: {
    opacity: 0.55,
    textDecorationLine: 'none',
  },
  errorText: {
    color: '#ff6b6b',
    textAlign: 'center',
    fontSize: 14,
  },
  hint: {
    fontSize: 13,
    color: 'rgb(255, 255, 255)',
    textAlign: 'center',
    marginTop: SPACING.md,
    position: 'absolute',
     bottom: 32,
    lineHeight: 20,
    fontFamily: f.l,
    fontWeight: '200',
  },
  signingInRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  signingInText: {
    color: C.h.graphite,
    fontSize: 16,
  },
});
