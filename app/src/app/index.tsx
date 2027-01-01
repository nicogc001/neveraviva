import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Antetitulo,
  BarraFrescura,
  Boton,
  SelloPremium,
  Etiqueta,
  Icono,
  Titular,
  colores,
  estilosTexto,
  fuentes,
  tonoPorDias,
} from '@/components/ui';
import { consejoDelDia, curiosidadDelDia } from '@/features/consejos/consejos';
import { TarjetaConsejo, TarjetaCuriosidad } from '@/features/consejos/TarjetaConsejo';
import { DibujoComida } from '@/components/dibujos';
import { diasHasta, textoDias } from '@/features/nevera/fechas';
import { PieBeta, TarjetaMedicion } from '@/features/medicion/TarjetaMedicion';
import { useNevera } from '@/features/nevera/NeveraProvider';

const formatoHoy = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric' });

export default function Inicio() {
  const { productos, compra, cargando } = useNevera();
  const insets = useSafeAreaInsets();

  const ordenados = [...productos].sort((a, b) => a.fechaCaducidad.localeCompare(b.fechaCaducidad));
  const urgentes = ordenados.filter((p) => diasHasta(p.fechaCaducidad) <= 2);
  const pendientesCompra = compra.filter((a) => !a.comprado).length;

  const { consejo, producto: sobre } = consejoDelDia(ordenados);

  if (cargando) return null;

  const vacia = productos.length === 0;
  const hoy = formatoHoy.format(new Date());

  return (
    <ScrollView
      style={{ backgroundColor: colores.fondo }}
      contentContainerStyle={[styles.contenido, { paddingBottom: insets.bottom + 28 }]}>
      <View style={[styles.portada, { paddingTop: insets.top + 16 }]}>
        <View style={styles.dibujos} pointerEvents="none">
          <View style={{ position: 'absolute', left: -6, top: insets.top + 4 }}><DibujoComida nombre="tomate" tamano={64} giro={-12} /></View>
          <View style={{ position: 'absolute', right: 58, top: insets.top - 6 }}><DibujoComida nombre="hoja" tamano={54} giro={20} /></View>
          <View style={{ position: 'absolute', left: 18, bottom: -6 }}><DibujoComida nombre="huevo" tamano={62} giro={8} /></View>
          <View style={{ position: 'absolute', right: -4, bottom: 6 }}><DibujoComida nombre="limon" tamano={60} giro={-18} /></View>
          <View style={{ position: 'absolute', right: 96, bottom: -14 }}><DibujoComida nombre="zanahoria" tamano={50} giro={30} /></View>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={pendientesCompra ? `Lista de la compra, ${pendientesCompra} pendientes` : 'Lista de la compra'}
          onPress={() => router.push('/compra')}
          style={({ pressed }) => [styles.botonCompra, { top: insets.top + 8 }, pressed && { opacity: 0.6 }]}>
          <Icono nombre="cesta" color={colores.verde} />
          {pendientesCompra > 0 && (
            <View style={styles.insignia}>
              <Text style={styles.insigniaTexto}>{pendientesCompra}</Text>
            </View>
          )}
        </Pressable>
        <View style={styles.plato}>
          <Text accessibilityRole="header" style={styles.marca}>
            Nevera{'\n'}viva
          </Text>
        </View>
      </View>

      <TarjetaMedicion />

      <View style={{ gap: 10 }}>
        <Antetitulo>
          {hoy}
          {vacia ? '' : ` · ${productos.length} productos`}
        </Antetitulo>
        {vacia ? (
          <Titular antes="Tu nevera, " destacado="sin desperdicio" despues="." tamano={32} />
        ) : urgentes.length > 0 ? (
          <Titular antes="Lo primero que caduca: " destacado={urgentes[0].nombre.toLowerCase()} despues="." tamano={32} />
        ) : (
          <Titular antes="Nada corre prisa. " destacado="Cocina tranquilo" despues="." tamano={32} />
        )}
      </View>

      {vacia ? (
        <Text style={estilosTexto.cuerpo}>
          Haz una foto al ticket de tu última compra y te diremos qué caduca antes y qué puedes cocinar con ello.
        </Text>
      ) : (
        <View>
          {ordenados.slice(0, 5).map((p) => {
            const dias = diasHasta(p.fechaCaducidad);
            return (
              <View key={p.id} style={styles.fila}>
                <View style={styles.filaTexto}>
                  <Text style={[estilosTexto.nombre, { flex: 1 }]} numberOfLines={1}>
                    {p.nombre}
                  </Text>
                  <Etiqueta texto={textoDias(dias)} tono={tonoPorDias(dias)} />
                </View>
                <BarraFrescura dias={dias} />
              </View>
            );
          })}
          <Boton
            titulo={`Ver toda la nevera (${productos.length})`}
            variante="texto"
            onPress={() => router.push('/nevera')}
            style={{ alignSelf: 'flex-start', paddingHorizontal: 0, marginTop: 4 }}
          />
        </View>
      )}

      <View style={{ gap: 10 }}>
        {!vacia && <Boton titulo="Qué cocino hoy" onPress={() => router.push('/platos')} />}
        <SelloPremium nota="Leer el ticket con IA será de pago. En la beta lo tienes gratis." />
        <Boton
          titulo={vacia ? 'Escanear mi primer ticket' : 'Escanear ticket nuevo'}
          variante={vacia ? 'primario' : 'secundario'}
          icono="camara"
          onPress={() => router.push('/ticket')}
        />
        <Boton titulo="Añadir a mano o con código de barras" variante="texto" icono="lapiz" onPress={() => router.push('/anadir')} />
      </View>

      <TarjetaConsejo titulo={sobre ? `Consejo · ${sobre.nombre}` : 'Consejo del día'} consejo={consejo} />
      <TarjetaCuriosidad texto={curiosidadDelDia()} />
      <PieBeta />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 22, gap: 24 },
  portada: {
    marginHorizontal: -22,
    backgroundColor: colores.menta,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    paddingBottom: 30,
    alignItems: 'center',
    overflow: 'hidden',
  },
  dibujos: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  plato: {
    width: 196,
    height: 196,
    borderRadius: 98,
    backgroundColor: '#F6E7B0',
    borderWidth: 6,
    borderColor: '#E3C77A',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  marca: { fontFamily: fuentes.titulo, fontSize: 44, lineHeight: 46, color: colores.acento, textAlign: 'center', transform: [{ rotate: '-4deg' }] },
  botonCompra: {
    position: 'absolute',
    right: 18,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colores.superficie,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insignia: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: colores.acento,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insigniaTexto: { fontFamily: fuentes.negrita, fontSize: 11, color: colores.sobreAcento },
  fila: { gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colores.linea },
  filaTexto: { flexDirection: 'row', alignItems: 'baseline', gap: 12 },
});
