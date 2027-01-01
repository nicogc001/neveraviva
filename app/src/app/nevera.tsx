import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AvisoIA, Boton, Etiqueta, Tarjeta, colores, tonoPorDias } from '@/components/ui';
import { consejosDe } from '@/features/consejos/consejos';
import { LineaConsejo } from '@/features/consejos/TarjetaConsejo';
import { desdeISO, diasHasta, textoDias } from '@/features/nevera/fechas';
import { useNevera } from '@/features/nevera/NeveraProvider';
import type { Producto } from '@/features/nevera/tipos';

const formatoFecha = new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });

export default function Nevera() {
  const { productos, moverCaducidad, quitarProducto, borrarTodo } = useNevera();
  const [abierto, setAbierto] = useState<string | null>(null);
  const ordenados = [...productos].sort((a, b) => a.fechaCaducidad.localeCompare(b.fechaCaducidad));

  function confirmarQuitar(p: Producto) {
    Alert.alert(p.nombre, '¿Qué ha pasado con este producto?', [
      { text: 'Me lo he comido 😋', onPress: () => quitarProducto(p.id) },
      { text: 'Se ha estropeado', onPress: () => quitarProducto(p.id) },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  }

  if (productos.length === 0) {
    return (
      <View style={styles.contenido}>
        <Tarjeta>
          <Text style={styles.titulo}>No hay nada guardado</Text>
          <Text style={styles.suave}>Escanea un ticket para llenar tu nevera.</Text>
        </Tarjeta>
        <Boton titulo="📸  Escanear ticket" onPress={() => router.push('/ticket')} />
      </View>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <AvisoIA texto="Fechas estimadas con IA según el tipo de producto. Usa − y + para ajustarlas a la etiqueta real." />

      <Boton titulo="Ver 3 platos con lo que caduca antes" onPress={() => router.push('/platos')} />

      <Tarjeta style={{ gap: 0, paddingVertical: 4 }}>
        {ordenados.map((p, i) => {
          const dias = diasHasta(p.fechaCaducidad);
          return (
            <View key={p.id} style={[styles.fila, i > 0 && styles.separador]}>
              <Pressable
                style={{ flex: 1, gap: 4 }}
                onPress={() => setAbierto(abierto === p.id ? null : p.id)}
                onLongPress={() => confirmarQuitar(p)}>
                <Text style={styles.nombre}>{p.nombre}</Text>
                <View style={styles.lineaFecha}>
                  <Etiqueta texto={textoDias(dias)} tono={tonoPorDias(dias)} />
                  <Text style={styles.detalle}>
                    {p.estimada ? '≈ ' : ''}
                    {formatoFecha.format(desdeISO(p.fechaCaducidad))}
                    {p.estimada ? ' (estimada)' : ' (corregida)'}
                  </Text>
                </View>
                {abierto === p.id &&
                  consejosDe(p).map((c) => <LineaConsejo key={c.texto} consejo={c} />)}
              </Pressable>
              <View style={styles.ajuste}>
                <Pressable accessibilityLabel="Un día menos" hitSlop={6} onPress={() => moverCaducidad(p.id, -1)}>
                  <Text style={styles.botonAjuste}>−</Text>
                </Pressable>
                <Pressable accessibilityLabel="Un día más" hitSlop={6} onPress={() => moverCaducidad(p.id, 1)}>
                  <Text style={styles.botonAjuste}>+</Text>
                </Pressable>
                <Pressable accessibilityLabel={`Quitar ${p.nombre}`} hitSlop={6} onPress={() => confirmarQuitar(p)}>
                  <Text style={[styles.botonAjuste, { color: colores.suave }]}>✓</Text>
                </Pressable>
              </View>
            </View>
          );
        })}
      </Tarjeta>

      <Text style={styles.ayuda}>Toca un producto para ver consejos. Pulsa ✓ cuando te lo comas o lo tires.</Text>

      <Pressable
        onPress={() =>
          Alert.alert('¿Vaciar la nevera?', 'Se borrarán todos los productos y la lista de la compra.', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Vaciar', style: 'destructive', onPress: borrarTodo },
          ])
        }>
        <Text style={styles.vaciar}>Vaciar todo</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 16, gap: 14 },
  titulo: { fontSize: 18, fontWeight: '700', color: colores.texto },
  suave: { fontSize: 14, color: colores.suave },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12 },
  separador: { borderTopWidth: 1, borderTopColor: colores.borde },
  nombre: { fontSize: 16, fontWeight: '500', color: colores.texto },
  lineaFecha: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  detalle: { fontSize: 12, color: colores.suave },
  ajuste: { flexDirection: 'row', gap: 4 },
  botonAjuste: {
    fontSize: 20,
    fontWeight: '600',
    color: colores.primario,
    width: 34,
    height: 34,
    textAlign: 'center',
    lineHeight: 34,
    backgroundColor: colores.primarioSuave,
    borderRadius: 10,
    overflow: 'hidden',
  },
  ayuda: { fontSize: 13, color: colores.suave, textAlign: 'center' },
  vaciar: { fontSize: 14, color: colores.caducado, textAlign: 'center', padding: 8 },
});
