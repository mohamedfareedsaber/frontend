import '@/global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { AuthProvider } from '@/context/AuthContext';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Alexandria_400Regular: require('../../assets/fonts/Alexandria-Regular.ttf'),
    Alexandria_500Medium: require('../../assets/fonts/Alexandria-Medium.ttf'),
    Alexandria_600SemiBold: require('../../assets/fonts/Alexandria-SemiBold.ttf'),
    Alexandria_700Bold: require('../../assets/fonts/Alexandria-Bold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_left',
          animationDuration: 260,
          contentStyle: { backgroundColor: '#F5F8F8' },
        }}
      >
        <Stack.Screen name="index" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="request/[id]" />
        <Stack.Screen name="coverage" />
        <Stack.Screen name="family/index" />
        <Stack.Screen name="family/[id]" />
        <Stack.Screen name="catalog" />
        <Stack.Screen name="network" />
        <Stack.Screen name="provider/[id]" />
        <Stack.Screen name="complaints/index" />
        <Stack.Screen name="complaints/new" />
        <Stack.Screen name="complaints/[id]" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="payment/[id]" />
        <Stack.Screen name="checkout" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="support" />
        <Stack.Screen name="privacy" />
      </Stack>
    </AuthProvider>
  );
}
