import { useIsFocused } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType, Ref } from 'react';
import {
  Animated,
  useAnimatedValue,
  AppState,
  Easing,
  StyleSheet,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import WebView from 'react-native-webview';
import { LinearGradient } from 'expo-linear-gradient';

import { WAYGLIM_HTML } from './wayglimHtml';
import { SafeBlurFill } from '@/components/SafeBlur';

const REVEAL_MS = 1500;

type EmbeddedWebViewProps = { ref?: Ref<WebView>; [prop: string]: unknown };
const EmbeddedWebView = WebView as unknown as ComponentType<EmbeddedWebViewProps>;

type WayglimBackgroundProps = {
  style?: StyleProp<ViewStyle>;
  /** "fill" covers the nearest positioned parent. "block" keeps the studio aspect ratio. */
  layout?: 'fill' | 'block';
  paused?: boolean;
  label?: string;
};

/**
 * Studio Wayglim background for iOS and Android.
 * The shader is WebGL2, so it runs inside a WebView. The view does not take touches.
 */
export default function WayglimBackground({
  style,
  layout = 'fill',
  paused = false,
  label,
}: WayglimBackgroundProps) {
  const isFocused = useIsFocused();
  const webRef = useRef<WebView>(null);
  const [appActive, setAppActive] = useState(AppState.currentState === 'active');
  const hold = paused || !isFocused || !appActive;
  const opacity = useAnimatedValue(0);
  const hasSizeRef = useRef(false);
  const revealedRef = useRef(false);

  const reveal = useCallback(() => {
    if (revealedRef.current || !hasSizeRef.current || paused || !isFocused) return;
    revealedRef.current = true;
    Animated.timing(opacity, {
      toValue: 1,
      duration: REVEAL_MS,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [isFocused, opacity, paused]);

  useEffect(() => {
    reveal();
  }, [reveal]);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    if (width <= 0 || height <= 0) return;
    hasSizeRef.current = true;
    reveal();
  }, [reveal]);

  const source = useMemo(
    () => ({ html: WAYGLIM_HTML, baseUrl: 'https://localhost' }),
    [],
  );
  const [pauseBeforeLoad] = useState(
    `window.__wayglimPaused=${hold};true;`,
  );

  const syncPause = useCallback(() => {
    webRef.current?.injectJavaScript(
      `window.__wayglimSetPaused&&window.__wayglimSetPaused(${hold});true;`,
    );
  }, [hold]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (next) => {
      setAppActive(next === 'active');
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    syncPause();
  }, [syncPause]);

  return (
    <Animated.View
      pointerEvents="none"
      collapsable={false}
      accessible={!!label}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      accessibilityElementsHidden={!label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
      onLayout={onLayout}
      style={[layout === 'block' ? styles.block : styles.fill, style, { opacity }]}
    >
      <EmbeddedWebView
        ref={webRef}
        pointerEvents="none"
        source={source}
        style={styles.web}
        containerStyle={styles.web}
        originWhitelist={['*']}
        javaScriptEnabled
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        androidLayerType="hardware"
        setBuiltInZoomControls={false}
        setDisplayZoomControls={false}
        setSupportMultipleWindows={false}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        allowsLinkPreview={false}
        textInteractionEnabled={false}
        injectedJavaScriptBeforeContentLoaded={pauseBeforeLoad}
        onLoadEnd={syncPause}
      />
      <LinearGradient
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
        colors={['rgba(0, 0, 0, 0.92)', 'rgba(0, 0, 0, 0.58)','rgba(0, 0, 0, 0.56)', 'rgba(0, 0, 0, 0.94)']}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
        zIndex: -1,

    backgroundColor: '#000',
  },
  block: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
    position: 'absolute',
    top: 0,
left: 0,
    backgroundColor: 'transparent',
        zIndex: 0,

  },
  web: {
    flex: 1,
    backgroundColor: '#000',
  },
});
