import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AvisoIA, Boton, Etiqueta, Tarjeta, colores, tonoPorDias } from '@/components/ui';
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
    anadirProductos(leidos);
    router.replace('/nevera');
  }

  if (leidos) {
    return (
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
        {simulado && (
          <View style={styles.simulado}>
            <Text style={styles.simuladoTexto}>
              Modo de prueba: todavía no está conectada la IA, así que estos productos son de un ticket de ejemplo, no de
              tu foto.
            </Text>
          </View>
        )}
        <Text style={styles.titulo}>Hemos encontrado {leidos.length} productos</Text>
        <Text style={styles.suave}>Quita lo que no quieras guardar. Las fechas podrás corregirlas luego en tu nevera.</Text>

        <Tarjeta style={{ gap: 0, paddingVertical: 4 }}>
          {leidos.map((p, i) => {
            const dias = diasHasta(p.fechaCaducidad);
            return (
              <View key={p.id} style={[styles.fila, i > 0 && styles.separador]}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.nombre}>{p.nombre}</Text>
                  <Text style={styles.detalle}>
                    {p.cantidad} · {p.conservacion}
                  </Text>
                </View>
                <Etiqueta texto={`≈ ${textoDias(dias)}`} tono={tonoPorDias(dias)} />
                <Pressable
                  accessibilityLabel={`Quitar ${p.nombre}`}
                  hitSlop={10}
                  onPress={() => setLeidos(leidos.filter((x) => x.id !== p.id))}>
                  <Text style={styles.quitar}>✕</Text>
                </Pressable>
              </View>
            );
          })}
        </Tarjeta>

        <AvisoIA />
        <Boton titulo={`Guardar ${leidos.length} en mi nevera`} onPress={guardar} desactivado={leidos.length === 0} />
        <Boton titulo="Volver a escanear" variante="secundario" onPress={() => setLeidos(null)} />
      </ScrollView>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <Tarjeta>
        <Text style={styles.titulo}>Haz una foto al ticket</Text>
        <Text style={styles.suave}>
          Estíralo bien, con buena luz y que se vea entero. Leeremos cada producto y estimaremos cuándo caduca.
        </Text>
      </Tarjeta>

      <Boton titulo="📸  Hacer foto" onPress={() => hacerFoto(false)} cargando={leyendo} />
      <Boton titulo="Elegir de la galería" variante="secundario" onPress={() => hacerFoto(true)} desactivado={leyendo} />

      {!lecturaConIADisponible() && (
        <View style={styles.simulado}>
          <Text style={styles.simuladoTexto}>
            La IA todavía no está conectada: cualquier foto cargará un ticket de ejemplo para que puedas probar el resto de
            la app.
          </Text>
        </View>
      )}
      <Boton titulo="Probar con un ticket de ejemplo" variante="secundario" onPress={() => procesar()} desactivado={leyendo} />

      <Text style={styles.legal}>
        La foto se analiza con un modelo de IA de un proveedor externo, que puede procesarla fuera de la UE, solo para leer los productos. No la guardamos.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 16, gap: 14 },
  titulo: { fontSize: 20, fontWeight: '700', color: colores.texto },
  suave: { fontSize: 14, color: colores.suave, lineHeight: 20 },
  fila: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  separador: { borderTopWidth: 1, borderTopColor: colores.borde },
  nombre: { fontSize: 16, color: colores.texto, fontWeight: '500' },
  detalle: { fontSize: 13, color: colores.suave },
  quitar: { fontSize: 18, color: colores.suave, paddingHorizontal: 4 },
  simulado: { backgroundColor: '#E0ECFF', borderRadius: 12, padding: 12 },
  simuladoTexto: { color: '#1E3A8A', fontSize: 13, lineHeight: 18 },
  legal: { fontSize: 12, color: colores.suave, textAlign: 'center', marginTop: 8 },
});
