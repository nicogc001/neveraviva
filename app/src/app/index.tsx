import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Antetitulo,
  BarraFrescura,
  Boton,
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
import { diasHasta, textoDias } from '@/features/nevera/fechas';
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
      contentContainerStyle={[styles.contenido, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 28 }]}>
      <View style={styles.cabecera}>
        <Text accessibilityRole="header" style={styles.marca}>
          Nevera<Text style={{ color: colores.acento }}>viva</Text>
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={pendientesCompra ? `Lista de la compra, ${pendientesCompra} pendientes` : 'Lista de la compra'}
          onPress={() => router.push('/compra')}
          style={({ pressed }) => [styles.botonCompra, pressed && { opacity: 0.6 }]}>
          <Icono nombre="cesta" />
          {pendientesCompra > 0 && (
            <View style={styles.insignia}>
              <Text style={styles.insigniaTexto}>{pendientesCompra}</Text>
            </View>
          )}
        </Pressable>
      </View>

      <View style={{ gap: 10 }}>
        <Antetitulo>
          {hoy}
          {vacia ? '' : ` · ${productos.length} productos`}
        </Antetitulo>
        {vacia ? (
          <Titular antes="Tu nevera, " destacado="sin desperdicio" despues="." />
        ) : urgentes.length > 0 ? (
          <Titular antes="Lo primero que caduca: " destacado={urgentes[0].nombre.toLowerCase()} despues="." />
        ) : (
          <Titular antes="Nada corre prisa. " destacado="Cocina tranquilo" despues="." />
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
        <Boton
          titulo={vacia ? 'Escanear mi primer ticket' : 'Escanear ticket nuevo'}
          variante={vacia ? 'primario' : 'secundario'}
          icono="camara"
          onPress={() => router.push('/ticket')}
        />
      </View>

      <TarjetaConsejo titulo={sobre ? `Consejo · ${sobre.nombre}` : 'Consejo del día'} consejo={consejo} />
      <TarjetaCuriosidad texto={curiosidadDelDia()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 22, gap: 24 },
  cabecera: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  marca: { fontFamily: fuentes.cursiva, fontSize: 26, color: colores.texto },
  botonCompra: {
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
