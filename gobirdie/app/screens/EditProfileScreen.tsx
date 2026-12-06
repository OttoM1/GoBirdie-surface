import React, { useCallback, useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useNavigationContainerRef, useRouter } from "expo-router";
import { closeToTabs } from "../lib/openMenuDestination";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useUser } from "../context/UserContext";
import { SPACING } from "../constants/theme";
import GlobalBg from "@/components/backgrounds/GlobalBg";
import GlobalHeader from "@/components/GlobalHeader";
import { LinearGradient } from "expo-linear-gradient";
import Video from "@/components/backgrounds/Video";
import AccountSection from "../components/editProfile/AccountSection";
import PlayStyleSection from "../components/editProfile/PlayStyleSection";
import ClubProfileSection from "../components/editProfile/ClubProfileSection";
import GlobalBg2 from "@/components/backgrounds/GlobalBg2";

/** Keep HCP to digits + a single one-decimal fraction (mirrors onboarding). */
function normalizeHcpInput(raw: string): string {
  let s = raw.replace(/[^0-9.]/g, "");
  const d = s.indexOf(".");
  if (d === -1) return s;
  s = s.slice(0, d + 1) + s.slice(d + 1).replace(/\./g, "");
  const [w, frac] = s.split(".");
  if (frac === undefined) return w ?? "";
  return `${w ?? ""}.${frac.slice(0, 1)}`;
}

function isValidHcp(s: string): boolean {
  const t = s.trim();
  if (!t) return false;
  const n = parseFloat(t);
  if (Number.isNaN(n)) return false;
  return n >= 0 && n <= 54;
}

function isValidEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
}

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const navigationRef = useNavigationContainerRef();
  const {
    name,
    setName,
    email,
    setEmail,
    playPreferences,
    setPlayPreference,
    experienceLevels,
    setExperienceLevel,
  } = useUser();

  // Draft state — edits stay local until "Save changes"; "Back" discards them.
  // Re-seed during render if the saved profile changes externally (e.g. remote load).
  const [draftName, setDraftName] = useState(name);
  const [draftEmail, setDraftEmail] = useState(email);
  const [draftHcp, setDraftHcp] = useState(experienceLevels.HCP);
  const [draftDistanceUnit, setDraftDistanceUnit] = useState(
    playPreferences.distanceUnit,
  );
  const [draftBallType, setDraftBallType] = useState(playPreferences.ballType);
  const [draftHandedSide, setDraftHandedSide] = useState(
    playPreferences.handedSide,
  );
  const [draftPreferredMiss, setDraftPreferredMiss] = useState(
    playPreferences.preferredMiss,
  );
  const [profileSnapshot, setProfileSnapshot] = useState({
    name,
    email,
    hcp: experienceLevels.HCP,
    distanceUnit: playPreferences.distanceUnit,
    ballType: playPreferences.ballType,
    handedSide: playPreferences.handedSide,
    preferredMiss: playPreferences.preferredMiss,
  });

  if (
    name !== profileSnapshot.name ||
    email !== profileSnapshot.email ||
    experienceLevels.HCP !== profileSnapshot.hcp ||
    playPreferences.distanceUnit !== profileSnapshot.distanceUnit ||
    playPreferences.ballType !== profileSnapshot.ballType ||
    playPreferences.handedSide !== profileSnapshot.handedSide ||
    playPreferences.preferredMiss !== profileSnapshot.preferredMiss
  ) {
    setProfileSnapshot({
      name,
      email,
      hcp: experienceLevels.HCP,
      distanceUnit: playPreferences.distanceUnit,
      ballType: playPreferences.ballType,
      handedSide: playPreferences.handedSide,
      preferredMiss: playPreferences.preferredMiss,
    });
    setDraftName(name);
    setDraftEmail(email);
    setDraftHcp(experienceLevels.HCP);
    setDraftDistanceUnit(playPreferences.distanceUnit);
    setDraftBallType(playPreferences.ballType);
    setDraftHandedSide(playPreferences.handedSide);
    setDraftPreferredMiss(playPreferences.preferredMiss);
  }

  const handleBack = useCallback(() => {
    closeToTabs(navigationRef.getRootState(), router);
  }, [navigationRef, router]);

  const handleSave = useCallback(() => {
    const trimmedEmail = draftEmail.trim();
    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    const normalizedHcp = normalizeHcpInput(draftHcp).trim();
    if (normalizedHcp && !isValidHcp(normalizedHcp)) {
      Alert.alert("Invalid handicap", "Enter a handicap between 0 and 54.");
      return;
    }

    setName(draftName.trim());
    setEmail(trimmedEmail);
    setExperienceLevel("HCP", normalizedHcp);
    setPlayPreference("distanceUnit", draftDistanceUnit);
    setPlayPreference("ballType", draftBallType);
    setPlayPreference("handedSide", draftHandedSide);
    setPlayPreference("preferredMiss", draftPreferredMiss);
    handleBack();
  }, [
    draftBallType,
    draftDistanceUnit,
    draftEmail,
    draftHandedSide,
    draftPreferredMiss,
    draftHcp,
    draftName,
    handleBack,
    setEmail,
    setExperienceLevel,
    setName,
    setPlayPreference,
  ]);

  return (
    <View style={styles.container}>
          <GlobalBg embedded>

{/**<WayglimBackground layout='block' />
 */}
        
      {/* BACKGROUND 
      <ImageBackground
        source={BG}
        resizeMode="cover"
        style={[StyleSheet.absoluteFill, { height: '100%', width: '100%', opacity: 0.5 }]}
      >
         <LinearGradient
          colors={['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.22)', 'rgba(0,0,0,0.32)']}
          style={StyleSheet.absoluteFill}
        />
       
      </ImageBackground>
      <SafeBlurFill intensity={0} tint="dark" />
*/}

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          bounces={false}
          overScrollMode="never"
          contentContainerStyle={{
            paddingTop: insets.top + 4,
            paddingBottom: insets.bottom + 80,
          }}
        >
          <Animated.View
            entering={FadeInDown.delay(100).duration(800)}
            style={styles.heroSection}
          >
            <GlobalHeader label="App Settings" />
          </Animated.View>

          <AccountSection
            name={draftName}
            email={draftEmail}
            hcp={draftHcp}
            onChangeName={setDraftName}
            onChangeEmail={setDraftEmail}
            onChangeHcp={(v) => setDraftHcp(normalizeHcpInput(v))}
          />

          <PlayStyleSection
            distanceUnit={draftDistanceUnit}
            ballType={draftBallType}
            handedSide={draftHandedSide}
            preferredMiss={draftPreferredMiss}
            onChangeDistanceUnit={setDraftDistanceUnit}
            onChangeBallType={setDraftBallType}
            onChangeHandedSide={setDraftHandedSide}
            onChangePreferredMiss={setDraftPreferredMiss}
          />

          <ClubProfileSection onSave={handleSave} />

          {/** delete btn 


    <Animated.View
      style={[
        styles.frame,
       
      ]}
    >
      <Pressable
        onPress={confirmDeleteAccount}
            waterPress={false}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Delete account"
       
        
      >
        <LinearGradient
          colors={['rgba(69, 0, 0, 0.37)', 'rgba(21, 0, 0, 0.32)', 'rgba(77, 0, 0, 0.32)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={
            styles.gradient
          }
        >
          <SafeBlurFill intensity={8} tint="dark" />
         
          <Text style={styles.label}>Delete account</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
    */}
        </ScrollView>
      </KeyboardAvoidingView>
          </GlobalBg>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(5, 5, 5)",
  },
  flex: {
    flex: 1,
  },

  heroSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 8,
    marginBottom: 28,
    paddingHorizontal: SPACING.sm
  },
});
