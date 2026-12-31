import { StyleSheet, Text, View } from 'react-native';

import { colores } from '@/components/ui';
import { ICONO_CONSEJO, type Consejo } from './consejos';

export function TarjetaConsejo({ titulo, consejo }: { titulo: string; consejo: Consejo }) {
  return (
    <View style={styles.caja}>
      <Text style={styles.titulo}>
        {ICONO_CONSEJO[consejo.tipo]} {titulo}
      </Text>
      <Text style={styles.texto}>{consejo.texto}</Text>
    </View>
  );
}

export function TarjetaCuriosidad({ texto }: { texto: string }) {
  return (
    <View style={[styles.caja, styles.curiosidad]}>
      <Text style={styles.titulo}>💡 ¿Sabías que…?</Text>
      <Text style={styles.texto}>{texto}</Text>
    </View>
  );
}

/** Línea corta de consejo para meter dentro de otra tarjeta. */
export function LineaConsejo({ consejo }: { consejo: Consejo }) {
  return (
    <Text style={styles.linea}>
      {ICONO_CONSEJO[consejo.tipo]} {consejo.texto}
    </Text>
  );
}

const styles = StyleSheet.create({
  caja: { backgroundColor: colores.primarioSuave, borderRadius: 16, padding: 14, gap: 6 },
  curiosidad: { backgroundColor: '#EEF2FF' },
  titulo: { fontSize: 15, fontWeight: '700', color: colores.texto },
  texto: { fontSize: 14, lineHeight: 20, color: colores.texto },
  linea: { fontSize: 13, lineHeight: 19, color: colores.suave },
});
