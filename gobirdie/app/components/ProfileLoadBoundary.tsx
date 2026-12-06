import type { ReactNode } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';
import { useUser } from '../context/UserContext';

export function ProfileLoadBoundary({ children }: { children: ReactNode }) {
  const { isHydrated, syncStatus, retrySync } = useUser();
  if (isHydrated) return children;
  const failed = syncStatus === 'failed';
  return (
    <View style={styles.center}>
      {failed ? (
        <>
          <Text style={styles.message}>Couldn’t load your profile. Check your connection.</Text>
          <Button title="Retry" onPress={retrySync} />
        </>
      ) : <ActivityIndicator accessibilityLabel="Loading your profile" color="white" />}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#080808', padding: 24 },
  message: { color: 'white', textAlign: 'center', marginBottom: 12 },
});
