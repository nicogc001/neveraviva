import { StyleSheet, Text, View } from 'react-native';

import { Antetitulo, Icono, colores, fuentes, type NombreIcono } from '@/components/ui';
import type { Consejo, TipoConsejo } from './consejos';

const ICONO: Record<TipoConsejo, NombreIcono> = {
  conservar: 'nevera',
  aprovechar: 'chispa',
  cocinar: 'bombilla',
  seguridad: 'aviso',
};

/** Consejo destacado, con titular en cursiva (estilo «Cocina de noche»). */
export function TarjetaConsejo({ titulo, consejo }: { titulo: string; consejo: Consejo }) {
  return (
    <View style={styles.caja}>
      <View style={styles.cabecera}>
        <Icono nombre={ICONO[consejo.tipo]} tamano={16} color={colores.acento} />
        <Antetitulo style={styles.antetitulo}>{titulo}</Antetitulo>
      </View>
      <Text style={styles.texto}>{consejo.texto}</Text>
    </View>
  );
}

export function TarjetaCuriosidad({ texto }: { texto: string }) {
  return (
    <View style={styles.caja}>
      <View style={styles.cabecera}>
        <Icono nombre="chispa" tamano={16} color={colores.acento} />
        <Antetitulo style={styles.antetitulo}>¿Sabías que…?</Antetitulo>
      </View>
      <Text style={styles.texto}>{texto}</Text>
    </View>
  );
}

/** Línea corta de consejo para meter dentro de otra tarjeta. */
export function LineaConsejo({ consejo }: { consejo: Consejo }) {
  return (
    <View style={styles.linea}>
      <View style={{ paddingTop: 2 }}>
        <Icono nombre={ICONO[consejo.tipo]} tamano={15} color={colores.acento} />
      </View>
      <Text style={styles.lineaTexto}>{consejo.texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: colores.linea, paddingVertical: 18, gap: 10 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  antetitulo: { color: colores.acento, flexShrink: 1 },
  texto: { fontFamily: fuentes.cursivaLigera, fontSize: 19, lineHeight: 27, color: colores.texto },
  linea: { flexDirection: 'row', gap: 8 },
  lineaTexto: { flex: 1, fontFamily: fuentes.texto, fontSize: 13, lineHeight: 19, color: colores.claro },
});
