import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

export const colores = {
  fondo: '#F6F8F5',
  tarjeta: '#FFFFFF',
  texto: '#1C2B22',
  suave: '#5F6F65',
  borde: '#E1E7E2',
  primario: '#2E7D4F',
  primarioSuave: '#E3F1E8',
  urgente: '#C2410C',
  urgenteSuave: '#FDEBDD',
  aviso: '#92400E',
  avisoSuave: '#FEF3C7',
  caducado: '#9F1239',
};

export function Boton({
  titulo,
  onPress,
  variante = 'primario',
  cargando = false,
  desactivado = false,
  style,
}: {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario';
  cargando?: boolean;
  desactivado?: boolean;
  style?: ViewStyle;
}) {
  const primario = variante === 'primario';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={desactivado || cargando}
      style={({ pressed }) => [
        styles.boton,
        primario ? styles.botonPrimario : styles.botonSecundario,
        (pressed || desactivado) && { opacity: 0.6 },
        style,
      ]}>
      {cargando ? (
        <ActivityIndicator color={primario ? '#fff' : colores.primario} />
      ) : (
        <Text style={[styles.botonTexto, { color: primario ? '#fff' : colores.primario }]}>{titulo}</Text>
      )}
    </Pressable>
  );
}

export function Tarjeta({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[styles.tarjeta, style]}>{children}</View>;
}

/** Aviso obligatorio: las fechas y sugerencias son estimaciones hechas por IA (art. 50 Reglamento IA). */
export function AvisoIA({ texto }: { texto?: string }) {
  return (
    <View style={styles.aviso}>
      <Text style={styles.avisoTexto}>
        {texto ??
          'Las fechas de caducidad son estimaciones automáticas hechas con IA. Revisa siempre el producto y su etiqueta antes de consumirlo.'}
      </Text>
    </View>
  );
}

export function Etiqueta({ texto, tono = 'normal' }: { texto: string; tono?: 'normal' | 'urgente' | 'caducado' | 'ok' }) {
  const estilo = {
    normal: { backgroundColor: colores.borde, color: colores.suave },
    urgente: { backgroundColor: colores.urgenteSuave, color: colores.urgente },
    caducado: { backgroundColor: '#FCE7EC', color: colores.caducado },
    ok: { backgroundColor: colores.primarioSuave, color: colores.primario },
  }[tono];
  return (
    <View style={[styles.etiqueta, { backgroundColor: estilo.backgroundColor }]}>
      <Text style={[styles.etiquetaTexto, { color: estilo.color }]}>{texto}</Text>
    </View>
  );
}

export function tonoPorDias(dias: number): 'urgente' | 'caducado' | 'ok' | 'normal' {
  if (dias < 0) return 'caducado';
  if (dias <= 2) return 'urgente';
  if (dias <= 5) return 'normal';
  return 'ok';
}

const styles = StyleSheet.create({
  boton: {
    minHeight: 50,
    borderRadius: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonPrimario: { backgroundColor: colores.primario },
  botonSecundario: { backgroundColor: colores.primarioSuave },
  botonTexto: { fontSize: 16, fontWeight: '600' },
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colores.borde,
    gap: 8,
  },
  aviso: { backgroundColor: colores.avisoSuave, borderRadius: 12, padding: 12 },
  avisoTexto: { color: colores.aviso, fontSize: 13, lineHeight: 18 },
  etiqueta: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' },
  etiquetaTexto: { fontSize: 12, fontWeight: '600' },
});
