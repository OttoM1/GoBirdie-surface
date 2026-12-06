import React, { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Animated, Easing, StyleSheet, View } from "react-native";
import { Href, useNavigationContainerRef, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import GlobalBg from "@/components/backgrounds/GlobalBg";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UserContext";
import { clubDataRouteForSource } from "../lib/clubProfileEditor";
import { openFromRoot } from "../lib/openMenuDestination";
import { SPACING } from "../constants/theme";
import { StorageService } from "../lib/storageService";
import { FloatingParticles } from "@/components/backgrounds/FloatingParticles";
import GlobalHeader from "@/components/GlobalHeader";
import { LinearGradient } from "expo-linear-gradient";

import MenuList from "../components/menuOverlay/MenuList";
import MenuFooter from "../components/menuOverlay/MenuFooter";
import {
  APP_VERSION,
  FOOTER_FADE_DELAY_MS,
  FOOTER_FADE_MS,
  MENU_DRAWER_WIDTH,
  MENU_ITEMS,
  NAV_DELAY_MS,
  ROW_ANIM_DURATION,
  ROW_SLIDE_OFFSET,
  ROW_STAGGER_MS,
  type MenuItem,
} from "../components/menuOverlay/menuOverlayTheme";
import Video from "@/components/backgrounds/Video";

export { default as MenuButton } from "../components/menuOverlay/MenuButton";

interface MenuOverlayProps {
  visible: boolean;
  onClose: () => void;
  /** True while the overlay is mounted, including the close animation. */
  onPresentedChange?: (presented: boolean) => void;
}

function createRowAnims() {
  return MENU_ITEMS.map(() => ({
    translateX: new Animated.Value(ROW_SLIDE_OFFSET),
    opacity: new Animated.Value(0),
  }));
}

function animateRowsIn(rowAnims: ReturnType<typeof createRowAnims>) {
  rowAnims.forEach(({ translateX, opacity }) => {
    translateX.setValue(ROW_SLIDE_OFFSET);
    opacity.setValue(0);
  });

  return Animated.stagger(
    ROW_STAGGER_MS,
    rowAnims.map(({ translateX, opacity }) =>
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: ROW_ANIM_DURATION,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: ROW_ANIM_DURATION * 0.85,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ),
  );
}

export function MenuOverlay({ visible, onClose, onPresentedChange }: MenuOverlayProps) {
  const router = useRouter();
  const navigationRef = useNavigationContainerRef();
  const insets = useSafeAreaInsets();
  const { clubProfileSource, clubProfileSetupComplete } = useUser();
  const { signOut } = useAuth();
  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [fadeAnim2] = useState(() => new Animated.Value(0));
  const [rowAnims] = useState(createRowAnims);
  const [shouldRender, setShouldRender] = useState(visible);
  if (visible && !shouldRender) {
    setShouldRender(true);
  }

  // Track pending navigation timers so they can be cleared if the overlay unmounts.
  const pendingTimers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    let cancelled = false;

    if (visible) {
      fadeAnim.setValue(0);
      fadeAnim2.setValue(0);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 440,
          useNativeDriver: true,
        }),
        animateRowsIn(rowAnims),
        Animated.sequence([
          Animated.delay(FOOTER_FADE_DELAY_MS),
          Animated.timing(fadeAnim2, {
            toValue: 1,
            duration: FOOTER_FADE_MS,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    } else {
      rowAnims.forEach(({ translateX, opacity }) => {
        translateX.stopAnimation();
        opacity.stopAnimation();
      });
      fadeAnim2.stopAnimation();
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim2, {
          toValue: 0,
          duration: 320,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished && !cancelled) setShouldRender(false);
      });
    }

    return () => {
      cancelled = true;
      fadeAnim.stopAnimation();
      fadeAnim2.stopAnimation();
      rowAnims.forEach(({ translateX, opacity }) => {
        translateX.stopAnimation();
        opacity.stopAnimation();
      });
    };
  }, [visible, fadeAnim, fadeAnim2, rowAnims]);

  useEffect(() => {
    onPresentedChange?.(shouldRender);
  }, [onPresentedChange, shouldRender]);

  useEffect(
    () => () => {
      onPresentedChange?.(false);
    },
    [onPresentedChange],
  );

  useEffect(
    () => () => {
      pendingTimers.current.forEach(clearTimeout);
      pendingTimers.current = [];
    },
    [],
  );

  const scheduleAfterClose = useCallback((fn: () => void) => {
    const id = setTimeout(() => {
      pendingTimers.current = pendingTimers.current.filter((t) => t !== id);
      fn();
    }, NAV_DELAY_MS);
    pendingTimers.current.push(id);
  }, []);

  const handleNavigate = useCallback(
    (route: Href) => {
      onClose();
      scheduleAfterClose(() => {
        openFromRoot(navigationRef.getRootState(), route, router);
      });
    },
    [navigationRef, onClose, router, scheduleAfterClose],
  );

  const performLogout = useCallback(async () => {
    onClose();
    try {
      await signOut();
      await StorageService.clearAll();
    } catch (err) {
      console.warn("[MenuOverlay] logout failed", err);
    } finally {
      scheduleAfterClose(() => router.replace("/"));
    }
  }, [onClose, router, scheduleAfterClose, signOut]);

  const confirmLogout = useCallback(() => {
    Alert.alert(
      "Log out?",
      "You will need to sign in again to access your bag and club data.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log Out",
          style: "destructive",
          onPress: () => {
            void performLogout();
          },
        },
      ],
    );
  }, [performLogout]);

  const handleItemPress = useCallback(
    (item: MenuItem) => {
      if (item.danger) {
        confirmLogout();
        return;
      }

      if (item.id === "trackman") {
        handleNavigate(
          clubDataRouteForSource(clubProfileSource, clubProfileSetupComplete),
        );
        return;
      }

      if (item.route) handleNavigate(item.route);
    },
    [clubProfileSetupComplete, clubProfileSource, confirmLogout, handleNavigate],
  );

  if (!shouldRender) return null;

  return (
    <View style={styles.overlay}>
      {/**
      <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
  <Pressable
          waterPress={false}
          style={styles.backdropPress}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close menu"
        />
      </Animated.View>
 */}
      <Animated.View
        style={[
          styles.menuPanel,
          {
            width: MENU_DRAWER_WIDTH,
            opacity: fadeAnim,
          },
        ]}
      >
        <View
          style={styles.videoWrap}>
          
          <View style={[styles.menuContent, { paddingTop: insets.top + 32 }]}>

            <GlobalHeader style={{ marginHorizontal: SPACING.sm, marginTop: 0 }} label="App Menu"
            onClose={onClose}
            />

            {/** 
          
           

            <View style={styles.profileRow}>
            <CloseBtn onPress={onClose} />

              <Pressable
                style={styles.profileCopy}
                waterPress={false}
                onPress={() => handleNavigate('/screens/EditProfileScreen')}
                accessibilityRole="button"
                accessibilityLabel={`View profile for ${displayName}`}
              >
                <Text style={styles.profileName} numberOfLines={1}>
                  {displayName}
                </Text>
                <View style={styles.profileLink}>
                  <Text style={styles.profileLinkText}>View profile {'→'}</Text>
                </View>
              </Pressable>
            </View>
             */}

            <MenuList
              items={MENU_ITEMS}
              rowAnims={rowAnims}
              onItemPress={handleItemPress}
            />

            <MenuFooter opacity={fadeAnim2} appVersion={APP_VERSION} />
            </View>
            
            </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 1000,
    elevation: 1000,
    overflow: "hidden",
  },
  menuPanel: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 2,
    overflow: "hidden",
    backgroundColor: "rgb(5,9,10)",
  },
  menuContent: {
    flex: 1,
    overflow: "hidden",
  },
  videoWrap: {
    backgroundColor: 'black',
    flex: 1,
  }
});
