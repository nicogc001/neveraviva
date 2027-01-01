import { useEffect, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';

import { Boton, Icono, colores, estilosTexto, fuentes } from '@/components/ui';
import type { Producto } from '@/features/nevera/tipos';

import { avisosDisponibles, pedirPermisoAvisos, programarAvisos } from './avisos';

type Estado = 'cargando' | 'activos' | 'pedir' | 'denegados';

/** Tarjeta para activar los avisos del día antes de que caduque algo. Desaparece cuando están activos. */
export function ActivarAvisos({ productos }: { productos: Producto[] }) {
  const [estado, setEstado] = useState<Estado>('cargando');

  useEffect(() => {
    if (!avisosDisponibles) return;
    Notifications.getPermissionsAsync()
      .then((p) => setEstado(p.granted ? 'activos' : p.canAskAgain ? 'pedir' : 'denegados'))
      .catch(() => setEstado('pedir'));
  }, []);

  if (!avisosDisponibles || estado === 'cargando' || estado === 'activos') return null;

  async function activar() {
    const ok = await pedirPermisoAvisos();
    setEstado(ok ? 'activos' : 'denegados');
    if (ok) await programarAvisos(productos);
  }

  return (
    <View style={styles.caja}>
      <View style={styles.fila}>
        <Icono nombre="campana" color={colores.verde} tamano={22} />
        <Text style={styles.titulo}>Te aviso antes de que caduque</Text>
      </View>
      <Text style={estilosTexto.suave}>
        {estado === 'pedir'
          ? 'El día antes, a las 10:00, te digo qué va a caducar y qué puedes cocinar con ello.'
          : 'Tienes los avisos desactivados para NeveraViva. Puedes activarlos en los ajustes del móvil.'}
      </Text>
      {estado === 'pedir' ? (
        <Boton titulo="Activar avisos" variante="secundario" icono="campana" onPress={activar} />
      ) : (
        <Boton titulo="Abrir ajustes" variante="secundario" onPress={() => Linking.openSettings()} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    gap: 10,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colores.verde,
    borderStyle: 'dashed',
    backgroundColor: colores.superficie,
  },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  titulo: { fontFamily: fuentes.rotulo, fontSize: 19, color: colores.acento },
});
