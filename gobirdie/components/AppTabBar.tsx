import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigationContainerRef, usePathname, useRouter } from 'expo-router';
import { openFromRoot } from '@/app/lib/openMenuDestination';
import * as Haptics from 'expo-haptics';
import React, { useCallback, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBumpPlayGolfReveal } from '../app/(tabs)/tabMenuContext';
import { C, TM, UI, f } from '../app/constants/theme';
import { SafeBlurFill } from './SafeBlur';
//import { LinearGradient } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import InsetShadowPill from './InsetShadowPill';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { HapticPressable as Pressable } from './haptic-tab';

const NAV_ICON_SIZE = 28;
const NAV_ICON_COLOR = 'rgba(42, 249, 183, 0.95)';

function isTrackmanRoute(pathname: string): boolean {
  return pathname.includes('TrackmanScreen');
}

type AppTabBarProps = {
  onOpenMenu: () => void;
  onCloseMenu: () => void;
};

export function AppTabBar({ onOpenMenu, onCloseMenu }: AppTabBarProps) {
  const router = useRouter();
  const navigationRef = useNavigationContainerRef();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const bumpPlayGolfReveal = useBumpPlayGolfReveal();

  const isTrackman = isTrackmanRoute(pathname);
  const accentColor = useMemo(
    () => (isTrackman ? TM.orange : NAV_ICON_COLOR),
    [isTrackman],
  );
  const centralCircleShadow = useMemo(
    () =>
      isTrackman
        ? `inset 0 0 5px ${TM.orange}`
        : 'inset 0 0 6px rgba(47, 255, 196, 0.94)',
    [isTrackman],
  );

  const centralIconColor = useMemo(
    () =>
      isTrackman
        ? `${TM.orange}`
        : `${NAV_ICON_COLOR}`,
    [isTrackman],
  );

  const navBorderColor = useMemo(
    () => (isTrackman ? 'rgba(227, 75, 15, 0.5)' : 'rgba(73, 177, 141, 0.86)'),
    [isTrackman],
  );
  const navBoxShadow = useMemo(
    () => isTrackman ? 'inset 0 0 10px rgba(255, 98, 20, 0.62)' : 'inset 0 0 10px rgba(46, 211, 156, 0.82)',
    [isTrackman]

  )

  const haptic = useCallback(() => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const goHome = useCallback(() => {
  //  haptic();
    onCloseMenu();
    openFromRoot(navigationRef.getRootState(), '/home', router);
  }, [haptic, navigationRef, onCloseMenu, router]);

  const goCaddie = useCallback(() => {
   // haptic();
    onCloseMenu();
    bumpPlayGolfReveal();
    openFromRoot(navigationRef.getRootState(), '/caddie', router);
  }, [bumpPlayGolfReveal, haptic, navigationRef, onCloseMenu, router]);

  const openMenu = useCallback(() => {
   // haptic();
    onOpenMenu();
  }, [haptic, onOpenMenu]);

  return (
    <View
      style={[styles.barOuter, { paddingBottom: 0 }]}
      pointerEvents="box-none"
    >
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.3)', 'rgb(5, 10, 8)', 'rgba(0, 0, 0, 0.3)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.navGradient}
      />
      <SafeBlurFill intensity={12} tint='dark' />
      <View style={[styles.floatingNav, {
        borderColor: 'black',
      
        //         boxShadow: navBoxShadow
      }]}>
        <Pressable
                haptic={false}

          accessibilityRole="button"
          accessibilityLabel="Home"
          onPress={goHome}
          style={styles.navItem}
        >
          <View style={styles.navItemInner} pointerEvents="none">
            <Ionicons
              name="home-outline"
              size={NAV_ICON_SIZE}
              color={accentColor}
            />
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Play Golf"
                haptic={false}

          onPress={goCaddie}
          style={styles.navItemCentral}
        >
          <View style={styles.navItemInner} pointerEvents="none">
            <View
            //  style={[styles.navCentralCircle, { boxShadow: centralCircleShadow }]}
            >
             
             
              
              <Text style={{
                color: centralIconColor, fontFamily: 'System', fontWeight: '600', fontSize: 36, marginTop: 8
              }}>GO</Text>
            </View>

            {/** 
            <Text
              style={[styles.navText, { color: accentColor }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              GO
            </Text>
            */}
          </View>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Menu"
                haptic={false}

          onPress={openMenu}
          style={styles.navItem}
        >
          <View style={styles.navItemInner} pointerEvents="none">
            <Ionicons
              name="grid-outline"
              size={NAV_ICON_SIZE}
              color={accentColor}
            />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barOuter: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    position: 'absolute',
    left: '0%',
    right: 0,
    width: '100%',
    borderRadius: 0,
    overflow: 'hidden',
    bottom: 0,
    paddingBottom: 10,
    zIndex: 999,
  },
  navGradient: {
    ...StyleSheet.absoluteFill,
    position: 'absolute',
    left: 0,
    top: 0,
  },

  floatingNav: {

   borderRadius: 999,
    height: 72,
    width: '100%',
        paddingBottom: 6,

    backgroundColor: 'transparent',
   //borderWidth: StyleSheet.hairlineWidth * 2,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  navItem: {
    flex: 1,
    flexBasis: 0,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navItemCentral: {
    flex: 1,
    flexBasis: 0,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -5,
  },
  navItemInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navCentralCircle: {
    width: 56,
    height: 56,
    //borderRadius: 28,
    //backgroundColor: 'rgba(0, 34, 29, 0.28)',
    marginBottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: UI.type.nav.fontSize + 1.5,
    color: C.h.mint,
    fontFamily: UI.type.nav.fontFamily,
    letterSpacing: UI.type.nav.letterSpacing,
    textAlign: 'center',
  },
});
