import { DMSans_400Regular, DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';
import {
  Fraunces_400Regular_Italic,
  Fraunces_500Medium,
  Fraunces_600SemiBold_Italic,
} from '@expo-google-fonts/fraunces';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { colores, fuentes } from '@/components/ui';
import { NeveraProvider } from '@/features/nevera/NeveraProvider';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [cargadas, error] = useFonts({
    Fraunces_400Regular_Italic,
    Fraunces_500Medium,
    Fraunces_600SemiBold_Italic,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  useEffect(() => {
    if (cargadas || error) SplashScreen.hideAsync();
  }, [cargadas, error]);

  if (!cargadas && !error) return null;

  return (
    <NeveraProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colores.fondo },
          headerShadowVisible: false,
          headerTintColor: colores.texto,
          headerTitleStyle: { color: colores.texto, fontFamily: fuentes.medio, fontSize: 16 },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colores.fondo },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false, title: 'NeveraViva' }} />
        <Stack.Screen name="ticket" options={{ title: 'Nuevo ticket' }} />
        <Stack.Screen name="nevera" options={{ title: 'Mi nevera' }} />
        <Stack.Screen name="platos" options={{ title: 'Ideas para hoy' }} />
        <Stack.Screen name="compra" options={{ title: 'Lista de la compra' }} />
      </Stack>
    </NeveraProvider>
  );
}
