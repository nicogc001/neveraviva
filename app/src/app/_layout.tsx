import { Gluten_600SemiBold, Gluten_700Bold } from '@expo-google-fonts/gluten';
import { Nunito_500Medium, Nunito_700Bold, Nunito_800ExtraBold } from '@expo-google-fonts/nunito';
import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import { Stack, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { colores, fuentes } from '@/components/ui';
import { avisosDisponibles, configurarAvisos } from '@/features/avisos/avisos';
import { medir } from '@/features/medicion/medicion';
import { NeveraProvider } from '@/features/nevera/NeveraProvider';

SplashScreen.preventAutoHideAsync();
configurarAvisos();

export default function RootLayout() {
  const [cargadas, error] = useFonts({
    Gluten_600SemiBold,
    Gluten_700Bold,
    Nunito_500Medium,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  useEffect(() => {
    if (cargadas || error) SplashScreen.hideAsync();
  }, [cargadas, error]);

  // Tocar un aviso de caducidad abre las ideas de platos.
  useEffect(() => {
    if (!avisosDisponibles) return;
    const sub = Notifications.addNotificationResponseReceivedListener(() => {
      medir('aviso_tocado');
      router.push('/platos');
    });
    return () => sub.remove();
  }, []);

  // Medición de la beta: cuenta cada vez que se abre la app o se vuelve a ella.
  useEffect(() => {
    medir('app_abierta', { motivo: 'arranque' });
    let anterior = AppState.currentState;
    const sub = AppState.addEventListener('change', (estado) => {
      if (estado === 'active' && anterior !== 'active') medir('app_abierta', { motivo: 'vuelta' });
      anterior = estado;
    });
    return () => sub.remove();
  }, []);

  if (!cargadas && !error) return null;

  return (
    <NeveraProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colores.fondo },
          headerShadowVisible: false,
          headerTintColor: colores.verde,
          headerTitleStyle: { color: colores.acento, fontFamily: fuentes.rotulo, fontSize: 19 },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colores.fondo },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false, title: 'NeveraViva' }} />
        <Stack.Screen name="ticket" options={{ title: 'Nuevo ticket' }} />
        <Stack.Screen name="anadir" options={{ title: 'Añadir a mano' }} />
        <Stack.Screen name="nevera" options={{ title: 'Mi nevera' }} />
        <Stack.Screen name="platos" options={{ title: 'Ideas para hoy' }} />
        <Stack.Screen name="compra" options={{ title: 'Lista de la compra' }} />
      </Stack>
    </NeveraProvider>
  );
}
