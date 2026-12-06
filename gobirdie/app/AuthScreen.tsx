import React, { useState, useEffect, useRef, useCallback } from "react";

import {
  View,
  StyleSheet,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  type ScrollViewInstance,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { SPACING } from "./constants/theme";
import { SCREEN_MOTION } from "./lib/screenTransitions";
import { useUser } from "./context/UserContext";
import { useAuth } from "./context/AuthContext";
import { useDevUiAccess } from "./context/DevUiAccessContext";
import AuthBackground from "./components/auth/AuthBackground";
import AuthHeader from "./components/auth/AuthHeader";
import AuthForm from "./components/auth/AuthForm";
import AuthDivider from "./components/auth/AuthDivider";
import SocialButtons from "./components/auth/SocialButtons";
import AuthModeToggle from "./components/auth/AuthModeToggle";
import DevDashboardButton from "./components/auth/DevDashboardButton";

const STAIR_COUNT = 7;
/** Milliseconds added per step from title (0) down to the last block (6). */
const STAIR_STEP_MS = 260;
const STAIR_FADE_MS = 4000;
/** Scale finishes early in the opacity ramp — visible while the block is still faint. */
const STAIR_SCALE_MS = Math.round(STAIR_FADE_MS * 0.12);
const STAIR_SCALE_FROM = SCREEN_MOTION.STAIR_SCALE_FROM;
const EXIT_TO_DASHBOARD_MS = SCREEN_MOTION.AUTH_EXIT_MS;

export default function AuthScreen() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { email, setEmail } = useUser();
  const { requestMagicLink } = useAuth();
  const { enableDevUiAccess } = useDevUiAccess();
  const scrollViewRef = useRef<ScrollViewInstance>(null);

  const scrollToTop = useCallback(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  }, []);

  const [inputFadeAnim] = useState(() => new Animated.Value(1));
  /** 0: title, 1: inputs+error, 2: primary CTA, 3: divider, 4: social, 5: mode switch, 6: dev. */
  const [stairOpacities] = useState(() =>
    Array.from({ length: STAIR_COUNT }, () => new Animated.Value(0)),
  );
  const [stairScales] = useState(() =>
    Array.from({ length: STAIR_COUNT }, () => new Animated.Value(STAIR_SCALE_FROM)),
  );
  const [screenExitAnim] = useState(() => new Animated.Value(1));
  const isNavigatingToDashboard = useRef(false);

  useEffect(() => {
    // Opacity + scale share the same staircase delay so scale reads during the soft fade-in.
    const blocks = stairOpacities.map((opacity, i) =>
      Animated.sequence([
        Animated.delay(i * STAIR_STEP_MS),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 1,
            duration: STAIR_FADE_MS,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),
          Animated.timing(stairScales[i], {
            toValue: 1,
            duration: STAIR_SCALE_MS,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),
        ]),
      ]),
    );
    Animated.parallel(blocks).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one-shot entry animation on mount
  }, []);

  const handleContinue = async () => {
    setError("");

    const trimmed = email.trim();
    if (!trimmed.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);
    const result = await requestMagicLink(trimmed, {
      signInOnly: isLogin,
    });
    setLoading(false);

    if (result.success) {
      router.push("./VerifyEmailScreen");
    } else {
      setError(result.error ?? "Something went wrong");
    }
  };

  const handleSubmit = () => {
    scrollToTop();
    void handleContinue();
  };

  const navigateToDashboardDev = useCallback(() => {
    if (!__DEV__ || isNavigatingToDashboard.current) return;
    isNavigatingToDashboard.current = true;
    scrollToTop();

    void enableDevUiAccess().then(() => {
      Animated.timing(screenExitAnim, {
        toValue: 0,
        duration: EXIT_TO_DASHBOARD_MS,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (!finished) {
          isNavigatingToDashboard.current = false;
          return;
        }
        router.replace("/OnboardingScreen");
      });
    });
  }, [enableDevUiAccess, router, screenExitAnim, scrollToTop]);

  const toggleMode = () => {
    Animated.sequence([
      Animated.timing(inputFadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start(() => {
      setIsLogin(!isLogin);
      setEmail("");
      setError("");

      Animated.timing(inputFadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: false,
      }).start();
    });
  };

  return (
    <Animated.View style={[styles.motherContainer, { opacity: screenExitAnim }]}>
      <LinearGradient
        colors={["rgb(8,8,8)", "rgb(8,8,8)", "rgb(8,8,8)", "rgb(8,8,8)"]}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={styles.motherContainer}
      >
        <View style={styles.container}>


         <AuthBackground /> 


      
          <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={styles.keyboardView}
            >
              <ScrollView
                ref={scrollViewRef}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                scrollEnabled={true}
                bounces={false}
              >
                <View style={styles.topSpacer} />

                <AuthHeader opacity={stairOpacities[0]} scale={stairScales[0]} />

                <AuthForm
                  inputOpacity={inputFadeAnim}
                  fieldOpacity={stairOpacities[1]}
                  fieldScale={stairScales[1]}
                  ctaOpacity={stairOpacities[2]}
                  ctaScale={stairScales[2]}
                  isLogin={isLogin}
                  loading={loading}
                  email={email}
                  error={error}
                  onChangeEmail={setEmail}
                  onSubmit={handleSubmit}
                >
                  <AuthDivider opacity={stairOpacities[3]} scale={stairScales[3]} />
                
                  {/*
                  <SocialButtons opacity={stairOpacities[4]} scale={stairScales[4]} />
               */}
                </AuthForm>

                <AuthModeToggle
                  opacity={stairOpacities[5]}
                  scale={stairScales[5]}
                  isLogin={isLogin}
                  onToggle={toggleMode}
                />
                {__DEV__ && (
                  <DevDashboardButton opacity={stairOpacities[6]} scale={stairScales[6]} onPress={navigateToDashboardDev} />
                )}
               
              </ScrollView>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  motherContainer: { flex: 1 },
  container: { flex: 1, overflow: "hidden" },
  safeArea: { flex: 1, zIndex: 2 },
  keyboardView: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.sm + 4,
    paddingTop: SPACING.sm,
    paddingBottom: 0,
    justifyContent: "space-between",
  },
  topSpacer: { height: 0 },
});
