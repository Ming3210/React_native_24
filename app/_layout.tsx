import { useColorScheme } from '@/hooks/use-color-scheme';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

import '@/global.css';
import { GluestackUIProvider } from '@gluestack-ui/themed';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GluestackUIProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
    </GluestackUIProvider>
  );
}