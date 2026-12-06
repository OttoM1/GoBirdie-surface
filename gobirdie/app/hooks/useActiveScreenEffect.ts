import { useCallback } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from 'expo-router';

export function useActiveScreenEffect(effect: () => void | (() => void)) {
  useFocusEffect(useCallback(() => {
    let active = false;
    let cleanup: void | (() => void);
    function onState(state: typeof AppState.currentState) {
      const next = state === 'active';
      if (next === active) return;
      active = next;
      if (active) {
        cleanup = effect();
      } else {
        cleanup?.();
        cleanup = undefined;
      }
    }
    const subscription = AppState.addEventListener('change', onState);
    onState(AppState.currentState);
    return () => {
      subscription.remove();
      cleanup?.();
    };
  }, [effect]));
}
