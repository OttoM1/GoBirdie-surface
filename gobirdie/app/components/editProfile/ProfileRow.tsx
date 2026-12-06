import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { SafeBlurFill } from "@/components/SafeBlur";
import { C, f } from "../../constants/theme";
import { NEON } from "./editProfileTheme";

export type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

type Props = {
  //iconName?: IconName;
  //iconText?: string;
  //label: string;
  value: string;
  onChangeText: (value: string) => void;
  textInputProps?: React.ComponentProps<typeof TextInput>;
};

/** Glass row with a round icon badge and an inline editable text field. */
export default function ProfileRow({
  //iconName,
  //iconText,
  // label,
  value,
  onChangeText,
  textInputProps,
}: Props) {
  return (
    <View style={styles.profileRow}>
      <SafeBlurFill intensity={0} tint="dark" fallbackColor="rgba(10, 14, 14, 0.74)" />
      {/** 
      <View style={styles.rowIcon}>
       {iconName ? (
          <MaterialCommunityIcons name={iconName} size={24} color={NEON} />
        ) : (
          <Text style={styles.rowIconText}>{iconText}</Text>
        )}
       
      </View>
       */}

      <View style={styles.rowCopy}>
    {/**   <Text style={styles.fieldLabel}>{label}</Text> */}  
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor={C.h.graphite + "90"}
          keyboardAppearance="dark"
          underlineColorAndroid="transparent"
          style={styles.inlineInput}
          {...textInputProps}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  fieldLabel: {
    color: C.h.graphite,
    fontSize: 16,
    fontFamily: f.m,
    marginBottom: 4,
    letterSpacing: 0.2,
  },
/**
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingTop: 4,
    minHeight: 88,
    paddingHorizontal: 20,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: "rgba(168, 173, 174, 0.53)",
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    overflow: "hidden",
    borderRadius: 16,
    boxShadow: "0 3px 14px rgba(0, 0, 0, 0.7), inset 0 0 6px rgba(223, 229, 234, 0.5)",
  },

   */

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingTop: 4,
    minHeight: 80,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(168, 173, 174, 0.6)",
    backgroundColor: "rgba(0, 0, 0, 0)",
    overflow: "hidden",
    borderRadius: 0,
  },


  rowIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 18,
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: "rgba(29, 255, 187, 0.62)",
    boxShadow: "inset 0 0 6px rgba(76, 242, 189, 0.59)",
  },
  rowIconText: {
    color: NEON,
    fontSize: 14,
    fontFamily: f.x,
    fontWeight: '600',
    letterSpacing: -0.6,
  },
  rowCopy: {
    flex: 1,
    marginBottom: 8,
  },
  inlineInput: {
    color: "#F5F2F2",
    fontSize: 20,
    fontFamily: f.x,
    fontWeight: '300',

    margin: 0,
    padding: 0,
  },
});
