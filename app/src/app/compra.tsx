import { router } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Antetitulo, Boton, Icono, Titular, colores, estilosTexto, fuentes } from '@/components/ui';
import { medir } from '@/features/medicion/medicion';
import { useNevera } from '@/features/nevera/NeveraProvider';

export default function Compra() {
  const { compra, marcarComprado, vaciarComprados } = useNevera();
  const pendientes = compra.filter((a) => !a.comprado);
  const comprados = compra.filter((a) => a.comprado);

  useEffect(() => {
    medir('lista_compra_abierta');
  }, []);

  if (compra.length === 0) {
    return (
      <View style={styles.contenido}>
        <Titular antes="La lista está " destacado="vacía" despues="." tamano={32} />
        <Text style={estilosTexto.suave}>
          En cada plato puedes añadir lo que te falta y aparecerá aquí, con la cantidad para tus raciones.
        </Text>
        <Boton titulo="Ver platos" onPress={() => router.push('/platos')} />
      </View>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <Antetitulo>
        {pendientes.length} por comprar{comprados.length ? ` · ${comprados.length} en la cesta` : ''}
      </Antetitulo>
      <View>
        {[...pendientes, ...comprados].map((a) => (
          <Pressable
            key={a.id}
            onPress={() => marcarComprado(a.id)}
            style={({ pressed }) => [styles.fila, pressed && { opacity: 0.7 }]}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: a.comprado }}>
            <View style={[styles.check, a.comprado && styles.checkMarcado]}>
              {a.comprado && <Icono nombre="check" tamano={16} color={colores.sobreAcento} />}
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[estilosTexto.nombre, a.comprado && styles.tachado]}>
                {a.nombre} <Text style={styles.cantidad}>· {a.cantidad}</Text>
              </Text>
              {a.paraPlato && <Text style={estilosTexto.detalle}>Para: {a.paraPlato}</Text>}
            </View>
          </Pressable>
        ))}
      </View>

      {comprados.length > 0 && (
        <Boton titulo={`Quitar ${comprados.length} comprados`} variante="secundario" onPress={vaciarComprados} />
      )}

      <Text style={[estilosTexto.detalle, { textAlign: 'center' }]}>
        Pronto: comprar esta lista online en tu supermercado con un toque.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 40, gap: 18 },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: colores.linea,
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: colores.borde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMarcado: { backgroundColor: colores.acento, borderColor: colores.acento },
  cantidad: { fontFamily: fuentes.texto, color: colores.suave },
  tachado: { textDecorationLine: 'line-through', color: colores.suave },
});
