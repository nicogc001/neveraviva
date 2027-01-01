import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

/**
 * Estilo «recetario de la abuela»: crema de mantequilla, verde agua, granate,
 * rotulación redonda (Gluten) y texto amable (Nunito). Ilustraciones propias en dibujos.tsx.
 */
export const colores = {
  fondo: '#FBF3DC',
  superficie: '#FFFDF6',
  menta: '#A8D8CC',
  mentaSuave: '#DCEFE9',
  verde: '#1F7266',
  linea: '#EADFC2',
  borde: '#D9C9A0',
  texto: '#3A2A20',
  claro: '#5C4A3C',
  suave: '#76624F',
  tenue: '#C9B98F',
  mostaza: '#D9A323',
  acento: '#7D1D3F',
  sobreAcento: '#FFF6E0',
  caducado: '#B3261E',
};

export const fuentes = {
  titulo: 'Gluten_700Bold',
  rotulo: 'Gluten_600SemiBold',
  texto: 'Nunito_500Medium',
  medio: 'Nunito_700Bold',
  negrita: 'Nunito_800ExtraBold',
};

// ---------- Iconos (trazo fino, sin emoji) ----------

export type NombreIcono =
  | 'camara'
  | 'galeria'
  | 'flecha'
  | 'cesta'
  | 'mas'
  | 'menos'
  | 'check'
  | 'cerrar'
  | 'nevera'
  | 'bombilla'
  | 'chispa'
  | 'aviso'
  | 'buscar'
  | 'codigo'
  | 'lapiz'
  | 'campana'
  | 'estrella';

export function Icono({ nombre, tamano = 20, color = colores.texto }: { nombre: NombreIcono; tamano?: number; color?: string }) {
  const p = { stroke: color, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <Svg width={tamano} height={tamano} viewBox="0 0 24 24">
      {nombre === 'camara' && (
        <>
          <Path d="M4 8h3l2-3h6l2 3h3v11H4z" {...p} />
          <Circle cx={12} cy={13} r={3.5} {...p} />
        </>
      )}
      {nombre === 'galeria' && (
        <>
          <Rect x={3} y={4} width={18} height={16} rx={2} {...p} />
          <Path d="M3 16l5-5 4 4 3-3 6 6" {...p} />
        </>
      )}
      {nombre === 'flecha' && <Path d="M5 12h14M13 6l6 6-6 6" {...p} strokeWidth={2} />}
      {nombre === 'cesta' && <Path d="M4 9h16l-1.5 10h-13zM8 9l3-5M16 9l-3-5" {...p} />}
      {nombre === 'mas' && <Path d="M12 5v14M5 12h14" {...p} />}
      {nombre === 'menos' && <Path d="M5 12h14" {...p} />}
      {nombre === 'check' && <Path d="M5 12.5l4.5 4.5L19 7" {...p} strokeWidth={2} />}
      {nombre === 'cerrar' && <Path d="M6 6l12 12M18 6L6 18" {...p} />}
      {nombre === 'nevera' && (
        <>
          <Rect x={6} y={2.5} width={12} height={19} rx={2.5} {...p} />
          <Path d="M6 10h12M9 6v1.5M9 13v3" {...p} />
        </>
      )}
      {nombre === 'bombilla' && <Path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" {...p} />}
      {nombre === 'aviso' && <Path d="M12 4l9 16H3zM12 10v4M12 17v.5" {...p} />}
      {nombre === 'buscar' && (
        <>
          <Circle cx={10.5} cy={10.5} r={6} {...p} />
          <Path d="M15 15l5 5" {...p} />
        </>
      )}
      {nombre === 'codigo' && <Path d="M4 6v12M7 6v12M10 6v12M14 6v12M16.5 6v12M20 6v12" {...p} strokeWidth={1.6} />}
      {nombre === 'lapiz' && <Path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" {...p} />}
      {nombre === 'campana' && <Path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4" {...p} />}
      {nombre === 'estrella' && <Path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" {...p} />}
      {nombre === 'chispa' && <Path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z" {...p} />}
    </Svg>
  );
}

// ---------- Texto ----------

/** Etiqueta pequeña en mayúsculas, encima de los titulares. */
export function Antetitulo({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.antetitulo, style]}>{children}</Text>;
}

/** Titular rotulado en granate. `destacado` sale en verde. */
export function Titular({
  antes,
  destacado,
  despues,
  tamano = 38,
}: {
  antes?: string;
  destacado?: string;
  despues?: string;
  tamano?: number;
}) {
  return (
    <Text accessibilityRole="header" style={[styles.titular, { fontSize: tamano, lineHeight: tamano * 1.15 }]}>
      {antes}
      {destacado ? <Text style={styles.titularDestacado}>{destacado}</Text> : null}
      {despues}
    </Text>
  );
}

// ---------- Botones ----------

export function Boton({
  titulo,
  onPress,
  variante = 'primario',
  icono,
  cargando = false,
  desactivado = false,
  style,
}: {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario' | 'texto';
  icono?: NombreIcono;
  cargando?: boolean;
  desactivado?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const primario = variante === 'primario';
  const colorTexto = primario ? colores.sobreAcento : colores.verde;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: desactivado || cargando, busy: cargando }}
      onPress={onPress}
      disabled={desactivado || cargando}
      style={({ pressed }) => [
        styles.boton,
        primario && styles.botonPrimario,
        variante === 'secundario' && styles.botonSecundario,
        variante === 'texto' && styles.botonTexto,
        (pressed || desactivado) && { opacity: 0.6 },
        style,
      ]}>
      {cargando ? (
        <ActivityIndicator color={colorTexto} />
      ) : primario ? (
        <>
          <Text style={styles.botonPrimarioTexto}>{titulo}</Text>
          <View style={styles.botonPrimarioIcono}>
            <Icono nombre={icono ?? 'flecha'} color={colorTexto} tamano={22} />
          </View>
        </>
      ) : (
        <View style={styles.botonFila}>
          {icono && <Icono nombre={icono} color={colorTexto} tamano={18} />}
          <Text style={[styles.botonSecundarioTexto, { color: colorTexto }]}>{titulo}</Text>
        </View>
      )}
    </Pressable>
  );
}

/** Botón redondo de 44 pt con un icono (−, +, ✓, ✕…). */
export function BotonIcono({
  icono,
  etiqueta,
  onPress,
  relleno = false,
  tamano = 44,
}: {
  icono: NombreIcono;
  etiqueta: string;
  onPress: () => void;
  relleno?: boolean;
  tamano?: number;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      hitSlop={tamano < 44 ? (44 - tamano) / 2 : 0}
      onPress={onPress}
      style={({ pressed }) => [
        styles.botonIcono,
        { width: tamano, height: tamano, borderRadius: tamano / 2 },
        relleno && { backgroundColor: colores.verde },
        pressed && { opacity: 0.6 },
      ]}>
      <Icono nombre={icono} tamano={tamano < 40 ? 16 : 20} color={relleno ? colores.superficie : colores.verde} />
    </Pressable>
  );
}

// ---------- Bloques ----------

export function Tarjeta({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.tarjeta, style]}>{children}</View>;
}

/** Sello de lo que será de pago, con una nota corta al lado. */
export function SelloPremium({ nota }: { nota?: string }) {
  return (
    <View style={styles.premiumFila}>
      <View style={styles.premium}>
        <Icono nombre="estrella" color={colores.acento} tamano={14} />
        <Text style={styles.premiumTexto}>Premium</Text>
      </View>
      {nota ? <Text style={[styles.aviso, { flex: 1 }]}>{nota}</Text> : null}
    </View>
  );
}

/**
 * Aviso de que las fechas son estimaciones. Si vienen de la IA (ticket), hay que decirlo (art. 50 Reglamento IA);
 * las del catálogo propio son una tabla, no IA.
 */
export function AvisoIA({ texto }: { texto?: string }) {
  return (
    <Text style={styles.aviso}>
      {texto ??
        'Las fechas de caducidad son estimaciones orientativas. Revisa siempre el producto y su etiqueta antes de consumirlo.'}
    </Text>
  );
}

export type Tono = 'normal' | 'urgente' | 'caducado' | 'ok';

const colorTono: Record<Tono, string> = {
  urgente: colores.acento,
  caducado: colores.caducado,
  normal: colores.texto,
  ok: colores.verde,
};

/** Texto de días que quedan, coloreado según la urgencia. */
export function Etiqueta({ texto, tono = 'normal' }: { texto: string; tono?: Tono }) {
  const fuerte = tono === 'urgente' || tono === 'caducado';
  return (
    <Text style={[styles.etiqueta, { color: colorTono[tono], fontFamily: fuerte ? fuentes.negrita : fuentes.texto }]}>
      {texto}
    </Text>
  );
}

/** Barra fina que se vacía a medida que se acerca la caducidad (llena = 14 días o más). */
export function BarraFrescura({ dias }: { dias: number }) {
  const tono = tonoPorDias(dias);
  const ancho = Math.max(4, Math.min(100, (Math.max(dias, 0) / 14) * 100));
  const color =
    tono === 'urgente' ? colores.acento : tono === 'caducado' ? colores.caducado : tono === 'normal' ? colores.mostaza : colores.verde;
  return (
    <View style={styles.barra}>
      <View style={{ width: `${ancho}%`, height: '100%', backgroundColor: color }} />
    </View>
  );
}

export function tonoPorDias(dias: number): Tono {
  if (dias < 0) return 'caducado';
  if (dias <= 2) return 'urgente';
  if (dias <= 5) return 'normal';
  return 'ok';
}

export const estilosTexto = StyleSheet.create({
  cuerpo: { fontFamily: fuentes.texto, fontSize: 15, lineHeight: 22, color: colores.texto },
  suave: { fontFamily: fuentes.texto, fontSize: 14, lineHeight: 20, color: colores.suave },
  nombre: { fontFamily: fuentes.medio, fontSize: 16, color: colores.texto },
  detalle: { fontFamily: fuentes.texto, fontSize: 13, color: colores.suave },
  tituloPlato: { fontFamily: fuentes.titulo, fontSize: 28, lineHeight: 32, color: colores.acento },
});

const styles = StyleSheet.create({
  antetitulo: {
    fontFamily: fuentes.negrita,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colores.verde,
  },
  titular: { fontFamily: fuentes.titulo, color: colores.acento },
  titularDestacado: { color: colores.verde },
  boton: {
    minHeight: 54,
    borderRadius: 999,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botonPrimario: { backgroundColor: colores.acento, flexDirection: 'row', justifyContent: 'space-between', minHeight: 58, gap: 14, paddingLeft: 24, paddingRight: 26 },
  botonPrimarioIcono: { flexShrink: 0, paddingLeft: 2 },
  botonSecundario: { backgroundColor: colores.mentaSuave, borderWidth: 1.5, borderColor: colores.verde },
  botonTexto: { minHeight: 44, paddingHorizontal: 8 },
  botonFila: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  botonPrimarioTexto: { flex: 1, fontFamily: fuentes.rotulo, fontSize: 20, color: colores.sobreAcento },
  botonSecundarioTexto: { fontFamily: fuentes.medio, fontSize: 16 },
  premiumFila: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  premium: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colores.acento,
  },
  premiumTexto: { fontFamily: fuentes.negrita, fontSize: 12, letterSpacing: 0.6, color: colores.acento, textTransform: 'uppercase' },
  botonIcono: {
    borderWidth: 1.5,
    borderColor: colores.verde,
    backgroundColor: colores.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tarjeta: {
    backgroundColor: colores.superficie,
    borderRadius: 22,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: colores.linea,
  },
  aviso: { fontFamily: fuentes.texto, fontSize: 12, lineHeight: 18, color: colores.suave },
  etiqueta: { fontSize: 14 },
  barra: { height: 6, borderRadius: 3, backgroundColor: colores.linea, overflow: 'hidden' },
});
