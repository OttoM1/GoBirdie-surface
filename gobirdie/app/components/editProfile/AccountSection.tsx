import React from "react";
import Animated, { FadeInDown } from "react-native-reanimated";
import ProfileRow from "./ProfileRow";
import { sectionStyles } from "./editProfileTheme";

type Props = {
  name: string;
  email: string;
  hcp: string;
  onChangeName: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangeHcp: (value: string) => void;
};

/** Name, email and handicap inputs. */
export default function AccountSection({
  name,
  email,
  hcp,
  onChangeName,
  onChangeEmail,
  onChangeHcp,
}: Props) {
  return (
    <Animated.View
      entering={FadeInDown.delay(200).duration(800)}
      style={sectionStyles.section}
    >
      <ProfileRow
      //  iconName="account-outline"
       // label="Name"
        value={name}
        onChangeText={onChangeName}
        textInputProps={{
          maxLength: 18,
          autoComplete: "name",
          autoCorrect: false,
          returnKeyType: "next",
          placeholder: "Your name",
        }}
      />

      <ProfileRow
     //   iconName="email-outline"
      //  label="Email"
        value={email}
        onChangeText={onChangeEmail}
        textInputProps={{
          keyboardType: "email-address",
          autoCapitalize: "none",
          autoComplete: "email",
          autoCorrect: false,
          returnKeyType: "done",
          accessibilityLabel: "Email address",
          placeholder: "Email address",
        }}
      />

      <ProfileRow
        //iconText="HCP"
      //  label="Handicap (HCP)"
        value={hcp}
        onChangeText={onChangeHcp}
        textInputProps={{
          keyboardType: "number-pad",
          maxLength: 2,
          placeholder: "Your HCP",
          accessibilityLabel: "Handicap index",
        }}
      />
    </Animated.View>
  );
}
