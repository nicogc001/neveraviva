import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  Antetitulo,
  AvisoIA,
  BarraFrescura,
  Boton,
  BotonIcono,
  Etiqueta,
  Titular,
  colores,
  estilosTexto,
  tonoPorDias,
} from '@/components/ui';
import { ActivarAvisos } from '@/features/avisos/ActivarAvisos';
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
      { text: 'Me lo he comido', onPress: () => quitarProducto(p.id) },
      { text: 'Se ha estropeado', onPress: () => quitarProducto(p.id) },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  }

  if (productos.length === 0) {
    return (
      <View style={styles.contenido}>
        <Titular antes="Aquí no hay " destacado="nada" despues=" todavía." tamano={32} />
        <Text style={estilosTexto.suave}>Escanea un ticket o añade los alimentos a mano para llenar tu nevera.</Text>
        <Boton titulo="Escanear ticket" icono="camara" onPress={() => router.push('/ticket')} />
        <Boton titulo="Añadir a mano" variante="secundario" icono="lapiz" onPress={() => router.push('/anadir')} />
      </View>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <Antetitulo>{productos.length} productos · por fecha</Antetitulo>
      <AvisoIA texto="Fechas estimadas automáticamente según el tipo de producto. Usa − y + para ajustarlas a la etiqueta real. Toca un producto para ver consejos." />
      <ActivarAvisos productos={productos} />

      <View>
        {ordenados.map((p) => {
          const dias = diasHasta(p.fechaCaducidad);
          return (
            <View key={p.id} style={styles.fila}>
              <View style={styles.filaArriba}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityHint="Muestra consejos sobre este producto"
                  style={{ flex: 1, gap: 4 }}
                  onPress={() => setAbierto(abierto === p.id ? null : p.id)}
                  onLongPress={() => confirmarQuitar(p)}>
                  <Text style={estilosTexto.nombre}>{p.nombre}</Text>
                  <Text style={estilosTexto.detalle}>
                    <Etiqueta texto={textoDias(dias)} tono={tonoPorDias(dias)} />
                    {'  '}
                    {p.estimada ? '≈ ' : ''}
                    {formatoFecha.format(desdeISO(p.fechaCaducidad))}
                    {p.estimada ? '' : ' · corregida'}
                  </Text>
                </Pressable>
                <View style={styles.ajuste}>
                  <BotonIcono icono="menos" etiqueta={`${p.nombre}: un día menos`} tamano={36} onPress={() => moverCaducidad(p.id, -1)} />
                  <BotonIcono icono="mas" etiqueta={`${p.nombre}: un día más`} tamano={36} onPress={() => moverCaducidad(p.id, 1)} />
                  <BotonIcono icono="check" etiqueta={`Quitar ${p.nombre}`} tamano={36} relleno onPress={() => confirmarQuitar(p)} />
                </View>
              </View>
              <BarraFrescura dias={dias} />
              {abierto === p.id && (
                <View style={{ gap: 8, paddingTop: 4 }}>
                  {consejosDe(p).map((c) => (
                    <LineaConsejo key={c.texto} consejo={c} />
                  ))}
                </View>
              )}
            </View>
          );
        })}
      </View>

      <Boton titulo="Ver 3 platos con lo que caduca antes" onPress={() => router.push('/platos')} />
      <Boton titulo="Añadir más alimentos" variante="secundario" icono="mas" onPress={() => router.push('/anadir')} />

      <Boton
        titulo="Vaciar todo"
        variante="texto"
        style={{ alignSelf: 'center' }}
        onPress={() =>
          Alert.alert('¿Vaciar la nevera?', 'Se borrarán todos los productos y la lista de la compra.', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Vaciar', style: 'destructive', onPress: borrarTodo },
          ])
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 40, gap: 18 },
  fila: { gap: 10, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colores.linea },
  filaArriba: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  ajuste: { flexDirection: 'row', gap: 6 },
});
