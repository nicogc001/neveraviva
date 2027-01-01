import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { Boton, colores, fuentes } from '@/components/ui';
import { ATRIBUCION_OFF, buscarPorCodigo, type ProductoEscaneado } from './openFoodFacts';

/**
 * Lector de códigos de barras de productos envasados (EAN/UPC). Al leer uno lo busca
 * en Open Food Facts y devuelve el producto, o avisa de que no lo conoce.
 */
export function Escaner({
  alEncontrar,
  alNoEncontrar,
}: {
  alEncontrar: (p: ProductoEscaneado) => void;
  alNoEncontrar: (codigo: string, motivo: string) => void;
}) {
  const [permiso, pedirPermiso] = useCameraPermissions();
  const [buscando, setBuscando] = useState(false);
  const ultimo = useRef<{ codigo: string; cuando: number } | null>(null);
  const ocupado = useRef(false);

  async function leido({ data }: BarcodeScanningResult) {
    const codigo = data.trim();
    const ahora = Date.now();
    // La cámara lee el mismo código muchas veces por segundo: ignoramos repeticiones durante 4 s.
    if (ocupado.current || (ultimo.current?.codigo === codigo && ahora - ultimo.current.cuando < 4000)) return;
    if (!/^\d{8,14}$/.test(codigo)) return;
    ultimo.current = { codigo, cuando: ahora };
    ocupado.current = true;
    setBuscando(true);
    try {
      const producto = await buscarPorCodigo(codigo);
      if (producto) alEncontrar(producto);
      else alNoEncontrar(codigo, 'Este producto no está en Open Food Facts. Escribe su nombre y lo añadimos igual.');
    } catch (e) {
      alNoEncontrar(codigo, e instanceof Error ? e.message : 'No se ha podido consultar el producto.');
    } finally {
      ocupado.current = false;
      setBuscando(false);
    }
  }

  if (!permiso) return <View style={styles.marco} />;

  if (!permiso.granted) {
    return (
      <View style={[styles.marco, styles.sinPermiso]}>
        <Text style={styles.texto}>Para leer el código de barras necesitamos la cámara. No guardamos ninguna imagen.</Text>
        <Boton titulo="Permitir la cámara" variante="secundario" icono="camara" onPress={pedirPermiso} />
      </View>
    );
  }

  return (
    <View style={{ gap: 8 }}>
      <View style={styles.marco}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'] }}
          onBarcodeScanned={leido}
        />
        <View style={styles.guia} pointerEvents="none" />
        {buscando && (
          <View style={styles.buscando}>
            <ActivityIndicator color={colores.sobreAcento} />
            <Text style={styles.buscandoTexto}>Buscando el producto…</Text>
          </View>
        )}
      </View>
      <Text style={styles.atribucion}>Apunta al código de barras del envase. {ATRIBUCION_OFF}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  marco: { height: 230, borderRadius: 22, overflow: 'hidden', backgroundColor: colores.texto },
  sinPermiso: { backgroundColor: colores.mentaSuave, padding: 18, gap: 14, justifyContent: 'center' },
  texto: { fontFamily: fuentes.texto, fontSize: 15, lineHeight: 22, color: colores.texto },
  guia: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    top: '32%',
    bottom: '32%',
    borderWidth: 2,
    borderColor: colores.menta,
    borderRadius: 12,
  },
  buscando: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: 'rgba(125,29,63,0.9)',
  },
  buscandoTexto: { fontFamily: fuentes.medio, fontSize: 14, color: colores.sobreAcento },
  atribucion: { fontFamily: fuentes.texto, fontSize: 12, lineHeight: 17, color: colores.suave },
});
