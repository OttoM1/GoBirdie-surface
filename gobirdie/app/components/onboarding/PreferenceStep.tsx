import React from "react";
import { Animated, StyleSheet, View } from "react-native";
import FrozenInput from "@/components/FrozenInput";
import { SPACING } from "../../constants/theme";
import ChoiceCard from "./ChoiceCard";
import StepBody from "./StepBody";
import StepHeading from "./StepHeading";
import type { NarrativeStep } from "./onboardingTheme";

interface ChoiceOption {
  id: string;
  hint: string;
}

const ATTITUDE_OPTIONS: ChoiceOption[] = [

  { id: "Instagram", hint: "" },
   { id: "Friends", hint: "" },

  { id: "LinkedIn", hint: "" },
  { id: "Other?", hint: "" },

];

const UNIT_OPTIONS: ChoiceOption[] = [
  {
    id: "yards",
    hint: "Fairway yardages, bag setup, and carry labels use yards.",
  },
  {
    id: "meters",
    hint: "Fairway distances, bag setup, and carry labels use meters.",
  },
];

const BALL_OPTIONS: ChoiceOption[] = [
  {
    id: "hard",
    hint: "Firm tour balls for high swing speeds and maximum control (e.g. Pro V1x, TP5x).",
  },
  {
    id: "medium",
    hint: "Mid-soft balls that balance distance, feel, and forgiveness (e.g. Tour Soft, Q-Star Tour).",
  },
  {
    id: "soft",
    hint: "Ultra-soft balls with smooth feel and easier compression (e.g. Chrome Soft, Supersoft).",
  },
];

const SIDE_OPTIONS: ChoiceOption[] = [
  {
    id: "left",
    hint: "Right hand placed above the left on the grip.",
  },
  {
    id: "right",
    hint: "Left hand placed above the right on the grip.",
  },
];

/** Distinct glass-style fills per option so attitude cards read as individual tiles. */
const CHOICE_CARD_BG_ATTITUDE: Record<string, string> = {
  Serious: "rgba(14, 109, 234, 0.89)",
  Growth: "rgba(26, 82, 74, 0.52)",
  Social: "rgba(82, 64, 48, 0.5)",
};

export function prefChoiceTitleLabel(stepId: string, optId: string): string {
  if (stepId === "units") return optId === "yards" ? "Yards & Fahrenheit" : "Meters & Celsius";
  if (stepId === "ball") {
    if (optId === "hard") return "Hard";
    if (optId === "medium") return "Medium";
    if (optId === "soft") return "Soft";
  }
  if (stepId === "side") {
    if (optId === "left") return "Left-handed";
    if (optId === "right") return "Right-handed";
  }
  return optId;
}

type PreferenceKey = "intensity" | "distanceUnit" | "ballType" | "handedSide";

type Props = {
  step: NarrativeStep;
  opacity: Animated.Value;
  slide: Animated.Value;
  hcp: string;
  hcpValid: boolean;
  onHcpChange: (value: string) => void;
  preferences: Record<PreferenceKey, string>;
  onSelectPreference: (key: PreferenceKey, value: string) => void;
};

/** One preference step: HCP numeric input or a stack of choice tiles. */
export default function PreferenceStep({
  step,
  opacity,
  slide,
  hcp,
  hcpValid,
  onHcpChange,
  preferences,
  onSelectPreference,
}: Props) {
  const { id, kicker, title, subtitle } = step;
  const hcpFilled = !!hcp?.trim();

  const choiceForStep =
    id === "attitude"
      ? ATTITUDE_OPTIONS
      : id === "units"
        ? UNIT_OPTIONS
        : id === "ball"
          ? BALL_OPTIONS
          : id === "side"
            ? SIDE_OPTIONS
            : null;

  return (
    <StepBody opacity={opacity} slide={slide}>
      <StepHeading kicker={kicker} title={title} subtitle={subtitle} />

      {id === "hcp" ? (
        <FrozenInput
          kind="hcp"
          haptic={false}
          variant="onboarding"
          valid={hcpFilled && hcpValid}
          value={hcp}
          onChangeText={onHcpChange}
        />
      ) : choiceForStep ? (
        <View
          style={[
            styles.choiceStack,
            id === "attitude" && styles.choiceStackAttitude,
          ]}
        >
          {choiceForStep.map((opt) => {
            const selected =
              id === "attitude"
                ? preferences.intensity === opt.id
                : id === "units"
                  ? preferences.distanceUnit === opt.id
                  : id === "ball"
                    ? preferences.ballType === opt.id
                    : preferences.handedSide === opt.id;
            const cardBg =
              id === "attitude"
                ? CHOICE_CARD_BG_ATTITUDE[opt.id]
                : undefined;
            const titleLabel = prefChoiceTitleLabel(id, opt.id);
            return (
              <ChoiceCard
                key={opt.id}
                label={titleLabel}
                hint={opt.hint}
                selected={selected}
                backgroundColor={cardBg}
                attitude={id === "attitude"}
                onPress={() => {
                  if (id === "attitude") {
                    onSelectPreference("intensity", opt.id);
                  } else if (id === "units") {
                    onSelectPreference("distanceUnit", opt.id);
                  } else if (id === "ball") {
                    onSelectPreference("ballType", opt.id);
                  } else if (id === "side") {
                    onSelectPreference("handedSide", opt.id);
                  }
                }}
              />
            );
          })}
        </View>
      ) : null}
    </StepBody>
  );
}

const styles = StyleSheet.create({
  choiceStack: { gap: SPACING.xl * 2, marginBottom: SPACING.xxl * 1.8 },
  choiceStackAttitude: { gap: SPACING.xl * 2, },
});
