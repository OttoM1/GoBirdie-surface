import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SPACING } from "../../constants/theme";
import FlowHeader from "./FlowHeader";
import ProgressBar from "./ProgressBar";

type Props = {
  scrollRef: React.RefObject<ScrollViewInstance | null>;
  scrollBottomPadding: number;
  progressFraction: number;
  onBack?: () => void;
  backDisabled?: boolean;
  /** Floating CTA rendered over the scroll content. */
  footer: React.ReactNode;
  children: React.ReactNode;
};

/** Header, progress bar, keyboard-aware scroll body and floating footer. */
export default function FlowFrame({
  scrollRef,
  scrollBottomPadding,
  progressFraction,
  onBack,
  backDisabled,
  footer,
  children,
}: Props) {
  return (
    <SafeAreaView style={styles.fill} edges={["top", "left", "right"]}>
      <View style={styles.fill}>
        <FlowHeader onBack={onBack} backDisabled={backDisabled} />

        <ProgressBar fraction={progressFraction} />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.flowKeyboardSection}
        >
          <ScrollView
            ref={scrollRef}
            style={styles.flowScroll}
            contentContainerStyle={[
              styles.flowScrollContent,
              { paddingBottom: scrollBottomPadding },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
            keyboardDismissMode="on-drag"
          >
            {children}
          </ScrollView>
        </KeyboardAvoidingView>

        {footer}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, },
  flowScroll: { flex: 1 },
  /** Middle column only — keyboard padding lifts scroll content, not the footer CTA */
  flowKeyboardSection: { flex: 1 },
  flowScrollContent: {
    paddingHorizontal: SPACING.sm + 4,
    paddingTop: SPACING.xl,
    flexGrow: 1,
  },
});
