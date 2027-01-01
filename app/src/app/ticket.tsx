import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  AvisoIA,
  Boton,
  BotonIcono,
  Etiqueta,
  Icono,
  SelloPremium,
  Titular,
  colores,
  estilosTexto,
  fuentes,
  tonoPorDias,
} from '@/components/ui';
import { DibujoComida } from '@/components/dibujos';
import { medir } from '@/features/medicion/medicion';
import { aProductos } from '@/features/nevera/caducidad';
import { diasHasta, textoDias } from '@/features/nevera/fechas';
import { useNevera } from '@/features/nevera/NeveraProvider';
import type { Producto } from '@/features/nevera/tipos';
import { leerTicket, lecturaConIADisponible } from '@/features/tickets/leerTicket';

const OPCIONES: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  quality: 0.5,
  base64: true,
  allowsEditing: true,
};

export default function Ticket() {
  const { anadirProductos } = useNevera();
  const [leyendo, setLeyendo] = useState(false);
  const [leidos, setLeidos] = useState<Producto[] | null>(null);
  const [simulado, setSimulado] = useState(false);

  async function procesar(foto?: { base64: string; mimeType: string }) {
    setLeyendo(true);
    try {
      const resultado = await leerTicket(foto);
      setSimulado(resultado.simulado);
      setLeidos(aProductos(resultado.productos));
      if (resultado.productos.length === 0) {
        Alert.alert('No hemos encontrado productos', 'Prueba con una foto más cerca y con buena luz.');
      }
    } catch (e) {
      Alert.alert('No se ha podido leer el ticket', e instanceof Error ? e.message : 'Inténtalo de nuevo.');
    } finally {
      setLeyendo(false);
    }
  }

  async function hacerFoto(desdeGaleria: boolean) {
    const permiso = desdeGaleria
      ? await ImagePicker.requestMediaLibraryPermissionsAsync()
      : await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert(
        'Sin permiso',
        desdeGaleria
          ? 'Necesitamos acceso a tus fotos para leer el ticket.'
          : 'Necesitamos la cámara para fotografiar el ticket. Puedes activarla en Ajustes.',
      );
      return;
    }
    const resultado = desdeGaleria
      ? await ImagePicker.launchImageLibraryAsync(OPCIONES)
      : await ImagePicker.launchCameraAsync(OPCIONES);
    if (resultado.canceled) return;
    const asset = resultado.assets[0];
    if (!asset.base64) {
      Alert.alert('No se ha podido usar la foto', 'Inténtalo de nuevo.');
      return;
    }
    await procesar({ base64: asset.base64, mimeType: asset.mimeType ?? 'image/jpeg' });
  }

  function guardar() {
    if (!leidos?.length) return;
    medir('alimentos_guardados', { origen: 'ticket', cantidad: leidos.length, ejemplo: simulado });
    anadirProductos(leidos);
    router.replace('/nevera');
  }

  if (leidos) {
    return (
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
        {simulado && (
          <Text style={styles.simulado}>
            Modo de prueba: todavía no está conectada la IA, así que estos productos son de un ticket de ejemplo, no de tu
            foto.
          </Text>
        )}
        <Titular antes="Hemos encontrado " destacado={`${leidos.length} productos`} despues="." tamano={32} />
        <Text style={estilosTexto.suave}>Quita lo que no quieras guardar. Las fechas podrás corregirlas luego en tu nevera.</Text>

        <View>
          {leidos.map((p) => {
            const dias = diasHasta(p.fechaCaducidad);
            return (
              <View key={p.id} style={styles.fila}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={estilosTexto.nombre}>{p.nombre}</Text>
                  <Text style={estilosTexto.detalle}>
                    {p.cantidad} · {p.conservacion}
                  </Text>
                </View>
                <Etiqueta texto={`≈ ${textoDias(dias)}`} tono={tonoPorDias(dias)} />
                <BotonIcono
                  icono="cerrar"
                  etiqueta={`Quitar ${p.nombre}`}
                  tamano={36}
                  onPress={() => setLeidos(leidos.filter((x) => x.id !== p.id))}
                />
              </View>
            );
          })}
        </View>

        <AvisoIA texto="Productos leídos y fechas de caducidad estimadas con IA. Revisa siempre el producto y su etiqueta antes de consumirlo." />
        <Boton titulo={`Guardar ${leidos.length} en mi nevera`} onPress={guardar} desactivado={leidos.length === 0} />
        <Boton titulo="Volver a escanear" variante="secundario" icono="camara" onPress={() => setLeidos(null)} />
      </ScrollView>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <SelloPremium nota="Función de la versión premium. En la beta, gratis." />
      <Titular antes="Haz una foto " destacado="al ticket" despues="." tamano={34} />

      <View style={styles.visor}>
        <View style={styles.ticket} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {[50, 90, 78, 86, 70, 92, 64].map((ancho, i) => (
            <View key={i} style={[styles.rayaTicket, { width: `${ancho}%` }, i === 0 && { alignSelf: 'center' }]} />
          ))}
        </View>
        <View style={styles.marco} pointerEvents="none" />
        <View style={{ position: 'absolute', left: 6, bottom: 8 }} pointerEvents="none">
          <DibujoComida nombre="pez" tamano={66} giro={-10} />
        </View>
        <View style={{ position: 'absolute', right: 8, top: 10 }} pointerEvents="none">
          <DibujoComida nombre="cebolla" tamano={54} giro={14} />
        </View>
      </View>

      <View style={{ gap: 6 }}>
        <Text style={styles.pista}>Estíralo bien y que se vea entero.</Text>
        <Text style={styles.pista}>Mejor con buena luz y sin sombras.</Text>
      </View>

      <View style={styles.controles}>
        <Boton titulo="Galería" variante="secundario" onPress={() => hacerFoto(true)} desactivado={leyendo} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Hacer foto al ticket"
          accessibilityState={{ disabled: leyendo, busy: leyendo }}
          disabled={leyendo}
          onPress={() => hacerFoto(false)}
          style={({ pressed }) => [styles.disparador, pressed && { opacity: 0.7 }]}>
          {leyendo ? <ActivityIndicator color={colores.sobreAcento} /> : <Icono nombre="camara" tamano={28} color={colores.sobreAcento} />}
        </Pressable>
        <Boton titulo="Ejemplo" variante="texto" onPress={() => procesar()} desactivado={leyendo} />
      </View>

      {!lecturaConIADisponible() && (
        <Text style={styles.simulado}>
          La IA todavía no está conectada: cualquier foto cargará un ticket de ejemplo para que puedas probar el resto de la
          app. También puedes pulsar «Ejemplo».
        </Text>
      )}

      <AvisoIA texto="La foto se analiza con un modelo de IA de un proveedor externo, que puede procesarla fuera de la UE, solo para leer los productos. No la guardamos." />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 40, gap: 20 },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colores.linea },
  visor: {
    height: 340,
    borderRadius: 28,
    backgroundColor: colores.menta,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ticket: {
    width: 160,
    height: 260,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    paddingVertical: 18,
    paddingHorizontal: 14,
    gap: 10,
    transform: [{ rotate: '-3deg' }],
  },
  rayaTicket: { height: 7, borderRadius: 4, backgroundColor: colores.tenue },
  marco: {
    position: 'absolute',
    top: 22,
    left: 22,
    right: 22,
    bottom: 22,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colores.verde,
    borderRadius: 18,
  },
  pista: { fontFamily: fuentes.texto, fontSize: 14, color: colores.claro },
  controles: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  disparador: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: colores.acento,
    borderWidth: 5,
    borderColor: colores.fondo,
    outlineWidth: 2,
    outlineColor: colores.acento,
    outlineStyle: 'solid',
    alignItems: 'center',
    justifyContent: 'center',
  },
  simulado: { fontFamily: fuentes.medio, fontSize: 13, lineHeight: 19, color: colores.acento },
});
