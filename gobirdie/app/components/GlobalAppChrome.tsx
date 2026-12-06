import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { usePathname } from 'expo-router';
import { AppTabBar } from '../../components/AppTabBar';
import { useAuth } from '../context/AuthContext';
import { useDevUiAccess } from '../context/DevUiAccessContext';
import { MenuOverlay } from '../screens/MenuOverlay';
import { TabMenuContext } from '../(tabs)/tabMenuContext';

const CHROME_HIDDEN_PATHS = new Set([
  '/',
  '/index',
  '/AuthScreen',
  '/OnboardingScreen',
  '/login-callback',
  '/screens/auth_gates/ClubProfileValidation',
 // '/screens/GoBirdieClubProfile',
]);

function shouldShowAppChrome(
  pathname: string,
  isAuthenticated: boolean,
  devUiAccess: boolean,
): boolean {
  if (!isAuthenticated && !devUiAccess) return false;
  if (CHROME_HIDDEN_PATHS.has(pathname)) return false;
  if (pathname.startsWith('/VerifyEmail')) return false;
  if (pathname.startsWith('/screens_components/AboutGobirdie')) return false;
  if (pathname.startsWith('/screens_components/EngineInfo')) return false;
  if (pathname.startsWith('/screens_components/ActiveClubs')) return false;
  if (pathname.startsWith('/screens_components/ClubProfileControls')) return false;
  if (pathname.startsWith('/screens_components/AboutCarryOnly')) return false;
  if (pathname.startsWith('/screens_components/AboutTrackmanRange')) return false;

  if (pathname.startsWith('/screens/Caddie/About')) return false;
  return true;
}

export function GlobalAppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { devUiAccess, ready: devAccessReady } = useDevUiAccess();
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPresented, setMenuPresented] = useState(false);
  const [tabBarHidden, setTabBarHidden] = useState(false);
  const [playGolfReveal, setPlayGolfReveal] = useState(0);
  const openMenu = useCallback(() => setMenuVisible(true), []);
  const closeMenu = useCallback(() => setMenuVisible(false), []);
  const bumpPlayGolfReveal = useCallback(() => {
    setPlayGolfReveal((n) => n + 1);
  }, []);

  const [previousPath, setPreviousPath] = useState(pathname);
  if (previousPath !== pathname) {
    setPreviousPath(pathname);
    setMenuVisible(false);
    setTabBarHidden(false);
  }

  const showChrome = useMemo(() => {
    if (!devAccessReady || authLoading) return false;
    return shouldShowAppChrome(pathname, isAuthenticated, devUiAccess);
  }, [authLoading, devAccessReady, devUiAccess, isAuthenticated, pathname]);

  const tabMenuValue = useMemo(
    () => ({ openMenu, setTabBarHidden, playGolfReveal, bumpPlayGolfReveal }),
    [bumpPlayGolfReveal, openMenu, playGolfReveal],
  );

  return (
    <TabMenuContext.Provider value={tabMenuValue}>
      <View style={{ flex: 1 }}>
        {children}
        {showChrome && !tabBarHidden && !menuVisible && !menuPresented ? (
          <AppTabBar onOpenMenu={openMenu} onCloseMenu={closeMenu} />
        ) : null}
        {showChrome ? (
          <MenuOverlay
            visible={menuVisible}
            onClose={closeMenu}
            onPresentedChange={setMenuPresented}
          />
        ) : null}
      </View>
    </TabMenuContext.Provider>
  );
}
