import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  type PressableProps,
  type StyleProp,
  type TextInputProps,
  type TouchableOpacityProps,
  type ViewStyle,
} from 'react-native';
import { useWaterPressAnim } from './water-press';

function triggerPressInHaptic(): void {
  if (Platform.OS === 'ios') {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }
}

function bindPressHandlers(
  haptic: boolean,
  onPressIn: PressableProps['onPressIn'],
  onPressOut: PressableProps['onPressOut'],
  waterHandlers?: { onPressIn: () => void; onPressOut: () => void },
): {
  onPressIn: NonNullable<PressableProps['onPressIn']>;
  onPressOut: NonNullable<PressableProps['onPressOut']>;
} {
  return {
    onPressIn: (ev) => {
      waterHandlers?.onPressIn();
      if (haptic) triggerPressInHaptic();
      onPressIn?.(ev);
    },
    onPressOut: (ev) => {
      waterHandlers?.onPressOut();
      onPressOut?.(ev);
    },
  };
}

function styleFillsParent(style: TouchableOpacityProps['style']): boolean {
  if (style == null || typeof style === 'function') return false;
  const flattened = StyleSheet.flatten(style);
  return flattened != null && 'flex' in flattened && flattened.flex === 1;
}

/** Outer shell expands when needed; inner target fills the shell for hit testing. */
function splitPressShellStyles(
  containerStyle: StyleProp<ViewStyle> | undefined,
  style: PressableProps['style'],
): { shellStyle: StyleProp<ViewStyle>; innerStyle: PressableProps['style'] } {
  if (containerStyle != null) {
    return { shellStyle: containerStyle, innerStyle: style };
  }
  if (typeof style === 'function') {
    // Function styles are usually content-sized; flex:1 here collapses inside
    // auto-height parents (e.g. CTA frames with overflow: hidden).
    return { shellStyle: undefined, innerStyle: style };
  }
  if (styleFillsParent(style)) {
    return {
      shellStyle: { flex: 1 },
      innerStyle: [StyleSheet.absoluteFill, style],
    };
  }
  if (style == null) {
    return { shellStyle: undefined, innerStyle: undefined };
  }
  return { shellStyle: style, innerStyle: StyleSheet.absoluteFill };
}

function splitTouchableShellStyles(
  containerStyle: StyleProp<ViewStyle> | undefined,
  style: TouchableOpacityProps['style'],
) {
  if (containerStyle != null) {
    return { shellStyle: containerStyle, innerStyle: style };
  }
  if (styleFillsParent(style)) {
    return {
      shellStyle: { flex: 1 },
      innerStyle: [StyleSheet.absoluteFill, style],
    };
  }
  return { shellStyle: style, innerStyle: StyleSheet.absoluteFill };
}

export type HapticPressableProps = PressableProps & {
  /** Blur shells, shadows, border radius — the animated outer wrapper. */
  containerStyle?: StyleProp<ViewStyle>;
  /** When false, no water-droplet squash. */
  waterPress?: boolean;
  /** When false, no light impact on press-in. */
  haptic?: boolean;
};

/** Light haptic + water-droplet squash on the outer container (blur shell, gradient, etc.). */
export function HapticPressable({
  onPressIn,
  onPressOut,
  disabled,
  style,
  containerStyle,
  waterPress = true,
  haptic = true,
  children,
  ...props
}: HapticPressableProps) {
  const { animatedStyle, handlers } = useWaterPressAnim(
    Boolean(disabled) || !waterPress,
  );

  if (!waterPress) {
    const pressHandlers = bindPressHandlers(haptic, onPressIn, onPressOut);
    return (
      <Pressable

        {...props}
        disabled={disabled}
        style={style}
        onPressIn={pressHandlers.onPressIn}
        onPressOut={pressHandlers.onPressOut}
      >
        {children}
      </Pressable>
    );
  }

  const pressHandlers = bindPressHandlers(haptic, onPressIn, onPressOut, handlers);
  const { shellStyle, innerStyle } = splitPressShellStyles(containerStyle, style);

  return (
    <Animated.View style={[shellStyle, animatedStyle]}>
      <Pressable
        {...props}
        disabled={disabled}

        style={innerStyle}
        onPressIn={pressHandlers.onPressIn}
        onPressOut={pressHandlers.onPressOut}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}

export type HapticTouchableOpacityProps = TouchableOpacityProps & {
  containerStyle?: StyleProp<ViewStyle>;
  waterPress?: boolean;
  haptic?: boolean;
};

/** Light haptic + water-droplet squash on the outer container. */
export function HapticTouchableOpacity({
  onPressIn,
  onPressOut,
  disabled,
  style,
  containerStyle,
  waterPress = true,
  haptic = true,
  children,
  ...props
}: HapticTouchableOpacityProps) {
  const { animatedStyle, handlers } = useWaterPressAnim(
    Boolean(disabled) || !waterPress,
  );

  if (!waterPress) {
    const pressHandlers = bindPressHandlers(haptic, onPressIn, onPressOut);
    return (
      <TouchableOpacity
        {...props}
        disabled={disabled}
        activeOpacity={1}
        style={style}
        onPressIn={pressHandlers.onPressIn}
        onPressOut={pressHandlers.onPressOut}
      >
        {children}
      </TouchableOpacity>
    );
  }

  const pressHandlers = bindPressHandlers(haptic, onPressIn, onPressOut, handlers);
  const { shellStyle, innerStyle } = splitTouchableShellStyles(containerStyle, style);

  return (
    <Animated.View style={[shellStyle, animatedStyle]}>
      <TouchableOpacity
        {...props}
        disabled={disabled}
        activeOpacity={1}
        style={innerStyle}
        onPressIn={pressHandlers.onPressIn}
        onPressOut={pressHandlers.onPressOut}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
}

export type HapticTextInputProps = TextInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
  /** When false, no water-droplet squash on focus. */
  waterPress?: boolean;
  /** When false, no light impact on focus. */
  haptic?: boolean;
  /** Rendered inside the animated shell before the field (e.g. blur). */
  children?: ReactNode;
  /** Rendered inside the animated shell before the text field (e.g. leading icon). */
  prefix?: ReactNode;
  /** Rendered inside the animated shell after the field (e.g. unit label). */
  suffix?: ReactNode;
};

function isIosNumberPad(type: TextInputProps['keyboardType']): boolean {
  return (
    type === 'number-pad' ||
    type === 'decimal-pad' ||
    type === 'phone-pad' ||
    type === 'numeric'
  );
}

/** Light haptic on focus; water-droplet squash on the whole field shell. */
export function HapticTextInput({
  onFocus,
  onBlur,
  style,
  containerStyle,
  waterPress = true,
  haptic = true,
  children,
  prefix,
  suffix,
  keyboardType,
  returnKeyType,
  ...props
}: HapticTextInputProps) {
  const { animatedStyle, handlers } = useWaterPressAnim(!waterPress);
  const hideIosNumberPadDoneBar = isIosNumberPad(keyboardType);
  const hasAffixes = prefix != null || suffix != null;

  return (
    <Animated.View
      style={[
        containerStyle,
        hasAffixes && hapticInputStyles.affixRow,
        waterPress ? animatedStyle : undefined,
      ]}
    >
      {children}
      {prefix}
      <TextInput
        {...props}
        keyboardType={keyboardType}
        returnKeyType={hideIosNumberPadDoneBar ? undefined : returnKeyType}
        style={[hasAffixes && hapticInputStyles.inputFlex, style]}
        onFocus={(e) => {
          if (waterPress) handlers.onPressIn();
          if (haptic) triggerPressInHaptic();
          onFocus?.(e);
        }}
        onBlur={(e) => {
          if (waterPress) handlers.onPressOut();
          onBlur?.(e);
        }}
      />
      {suffix}
    </Animated.View>
  );
}

const hapticInputStyles = StyleSheet.create({
  affixRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputFlex: {
    flex: 1,
  },
});
