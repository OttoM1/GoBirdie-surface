import React from "react";
import { StyleSheet, View } from "react-native";
import type { LinearGradientProps } from "expo-linear-gradient";
import WayglimBackground from "@/components/backgrounds/Wayglim";
import { useOnboardingFlow } from "./hooks/useOnboardingFlow";
import OnboardingBackdrop from "./components/onboarding/OnboardingBackdrop";
import FlowFrame from "./components/onboarding/FlowFrame";
import FooterCta from "./components/onboarding/FooterCta";
import IntroSplash from "./components/onboarding/IntroSplash";
import NameStep from "./components/onboarding/NameStep";
import PreferenceStep from "./components/onboarding/PreferenceStep";
import OutroStep from "./components/onboarding/OutroStep";

const GATE_GRADIENT = [
  'rgba(0, 0, 0, 0.15)',
  'rgba(1, 1, 1, 0.15)',
  'rgba(1, 1, 1, 0.4)',
  'rgba(1, 1, 1, 0.8)',
] as const;

const FLOW_GRADIENT = [
  'rgba(0, 0, 0, 0.08)',
  'rgba(0, 0, 0, 0.16)',
  'rgba(0, 0, 0, 0.32)',
] as const;

export default function OnboardingScreen() {
  const flow = useOnboardingFlow();
  let gradientColors: LinearGradientProps["colors"] = GATE_GRADIENT;
  let content: React.ReactNode;

  if (flow.phase === "name") {
    content = (
      <FlowFrame
        scrollRef={flow.nameGateScrollRef}
        scrollBottomPadding={flow.scrollBottomPadding}
        progressFraction={0}
        footer={
          <FooterCta
            label="Continue"
            disabled={!flow.nameGateValid}
            paddingBottom={flow.floatingFooterPadBottom}
            onPress={() => {
              flow.scrollToTop();
              flow.completeNameGate();
            }}
          />
        }
      >
        <NameStep
          name={flow.name}
          nameValid={flow.nameGateValid}
          onChangeName={flow.handleNameChange}
          onSubmit={flow.completeNameGate}
        />
      </FlowFrame>
    );
  } else if (flow.phase === "intro") {
    content = (
      <IntroSplash
        main={flow.introSnippet.main}
        sub={flow.introSnippet.sub}
        canDismiss={flow.canDismissIntro}
        onDismiss={() => {
          flow.scrollToTop();
          flow.dismissIntro();
        }}
        textOpacity={flow.introTextFade}
        pulse={flow.introPulse}
      />
    );
  } else {
    gradientColors = FLOW_GRADIENT;
    content = (
      <FlowFrame
        scrollRef={flow.flowScrollRef}
        scrollBottomPadding={flow.scrollBottomPadding}
        progressFraction={flow.progressFraction}
        onBack={() => {
          flow.scrollToTop();
          flow.goBack();
        }}
        backDisabled={flow.flowStep <= 0}
        footer={
          <FooterCta
            label={flow.primaryLabel}
            disabled={flow.primaryDisabled}
            paddingBottom={flow.floatingFooterPadBottom}
            onPress={() => {
              flow.scrollToTop();
              flow.goNext();
            }}
            hint=""
          />
        }
      >
        {flow.isPrefStep && flow.currentNarrative && (
          <PreferenceStep
            step={flow.currentNarrative}
            opacity={flow.stepOpacity}
            slide={flow.stepSlide}
            hcp={flow.hcp}
            hcpValid={flow.hcpValid}
            onHcpChange={flow.handleHcpChange}
            preferences={flow.playPreferences}
            onSelectPreference={flow.setPlayPreference}
          />
        )}
        {flow.isOutroStep && (
          <OutroStep
            name={flow.name}
            hcp={flow.hcp}
            preferences={flow.playPreferences}
            opacity={flow.stepOpacity}
            slide={flow.stepSlide}
          />
        )}
      </FlowFrame>
    );
  }

  return (
    <View style={styles.screen}>
      <WayglimBackground layout="block" />
      <OnboardingBackdrop opacity={flow.contentFade} gradientColors={gradientColors}>
        {content}
      </OnboardingBackdrop>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
});
