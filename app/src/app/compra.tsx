import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Boton, Tarjeta, colores } from '@/components/ui';
import { useNevera } from '@/features/nevera/NeveraProvider';

export default function Compra() {
  const { compra, marcarComprado, vaciarComprados } = useNevera();
  const pendientes = compra.filter((a) => !a.comprado);
  const comprados = compra.filter((a) => a.comprado);

  if (compra.length === 0) {
    return (
      <View style={styles.contenido}>
        <Tarjeta>
          <Text style={styles.titulo}>La lista está vacía</Text>
          <Text style={styles.suave}>
            En cada plato puedes pulsar «Comprar los que faltan» y aparecerán aquí, con la cantidad para tus raciones.
          </Text>
        </Tarjeta>
        <Boton titulo="Ver platos" onPress={() => router.push('/platos')} />
      </View>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <Tarjeta style={{ gap: 0, paddingVertical: 4 }}>
        {[...pendientes, ...comprados].map((a, i) => (
          <Pressable
            key={a.id}
            onPress={() => marcarComprado(a.id)}
            style={[styles.fila, i > 0 && styles.separador]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: a.comprado }}>
            <Text style={styles.check}>{a.comprado ? '☑︎' : '☐'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.nombre, a.comprado && styles.tachado]}>
                {a.nombre} <Text style={styles.cantidad}>· {a.cantidad}</Text>
              </Text>
              {a.paraPlato && <Text style={styles.detalle}>Para: {a.paraPlato}</Text>}
            </View>
          </Pressable>
        ))}
      </Tarjeta>

      {comprados.length > 0 && (
        <Boton titulo={`Quitar ${comprados.length} comprados`} variante="secundario" onPress={vaciarComprados} />
      )}

      <Text style={styles.proximamente}>Pronto: comprar esta lista online en tu supermercado con un toque.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 16, gap: 14 },
  titulo: { fontSize: 18, fontWeight: '700', color: colores.texto },
  suave: { fontSize: 14, color: colores.suave, lineHeight: 20 },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  separador: { borderTopWidth: 1, borderTopColor: colores.borde },
  check: { fontSize: 22, color: colores.primario },
  nombre: { fontSize: 16, color: colores.texto },
  cantidad: { color: colores.suave },
  tachado: { textDecorationLine: 'line-through', color: colores.suave },
  detalle: { fontSize: 12, color: colores.suave, marginTop: 2 },
  proximamente: { fontSize: 12, color: colores.suave, textAlign: 'center' },
});
