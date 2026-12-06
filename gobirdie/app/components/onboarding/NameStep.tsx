import React from "react";
import FrozenInput from "@/components/FrozenInput";
import StepHeading from "./StepHeading";

type Props = {
  name: string;
  nameValid: boolean;
  onChangeName: (value: string) => void;
  onSubmit: () => void;
};

/** Name gate body — shown before the intro snippets. */
export default function NameStep({
  name,
  nameValid,
  onChangeName,
  onSubmit,
}: Props) {
  return (
    <>
      <StepHeading
        kicker="Introduce yourself"
        title="What should I call you?"
        subtitle=""
      />
      <FrozenInput
        haptic={false}
        kind="name"
        variant="onboarding"
        valid={!!name?.trim() && nameValid}
        value={name}
        onChangeText={onChangeName}
        onSubmitEditing={onSubmit}
      />
    </>
  );
}
