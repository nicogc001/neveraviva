import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colores } from '@/components/ui';
import { NeveraProvider } from '@/features/nevera/NeveraProvider';

export default function RootLayout() {
  return (
    <NeveraProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colores.primario,
          headerTitleStyle: { color: colores.texto },
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colores.fondo },
        }}>
        <Stack.Screen name="index" options={{ title: 'NeveraViva', headerLargeTitle: true }} />
        <Stack.Screen name="ticket" options={{ title: 'Escanear ticket' }} />
        <Stack.Screen name="nevera" options={{ title: 'Mi nevera' }} />
        <Stack.Screen name="platos" options={{ title: 'Qué cocinar' }} />
        <Stack.Screen name="compra" options={{ title: 'Lista de la compra' }} />
      </Stack>
    </NeveraProvider>
  );
}
