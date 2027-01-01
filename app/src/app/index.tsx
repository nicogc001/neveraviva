import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Boton, Etiqueta, Tarjeta, colores, tonoPorDias } from '@/components/ui';
import { diasHasta, textoDias } from '@/features/nevera/fechas';
import { consejoDelDia, curiosidadDelDia } from '@/features/consejos/consejos';
import { TarjetaConsejo, TarjetaCuriosidad } from '@/features/consejos/TarjetaConsejo';
import { useNevera } from '@/features/nevera/NeveraProvider';

export default function Inicio() {
  const { productos, compra, cargando } = useNevera();

  const ordenados = [...productos].sort((a, b) => a.fechaCaducidad.localeCompare(b.fechaCaducidad));
  const urgentes = ordenados.filter((p) => diasHasta(p.fechaCaducidad) <= 2);
  const pendientesCompra = compra.filter((a) => !a.comprado).length;

  const { consejo, producto: sobre } = consejoDelDia(ordenados);

  if (cargando) return null;

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <Text style={styles.lema}>Que no se te ponga nada malo en la nevera.</Text>

      <Boton titulo="📸  Escanear ticket de compra" onPress={() => router.push('/ticket')} />

      {productos.length === 0 ? (
        <Tarjeta>
          <Text style={styles.titulo}>Tu nevera está vacía</Text>
          <Text style={styles.suave}>
            Haz una foto al ticket de tu última compra y te diremos qué caduca antes y qué puedes cocinar con ello.
          </Text>
        </Tarjeta>
      ) : (
        <>
          <Tarjeta>
            <Text style={styles.titulo}>
              {urgentes.length > 0 ? `Úsalo ya (${urgentes.length})` : 'Nada urgente por ahora 👌'}
            </Text>
            {urgentes.slice(0, 5).map((p) => {
              const dias = diasHasta(p.fechaCaducidad);
              return (
                <View key={p.id} style={styles.fila}>
                  <Text style={styles.nombre} numberOfLines={1}>
                    {p.nombre}
                  </Text>
                  <Etiqueta texto={textoDias(dias)} tono={tonoPorDias(dias)} />
                </View>
              );
            })}
            {urgentes.length > 0 && (
              <Boton titulo="Ver 3 platos para aprovecharlo" onPress={() => router.push('/platos')} style={{ marginTop: 8 }} />
            )}
          </Tarjeta>

          <View style={styles.accesos}>
            <Acceso titulo="Mi nevera" detalle={`${productos.length} productos`} onPress={() => router.push('/nevera')} />
            <Acceso titulo="Qué cocinar" detalle="3 platos" onPress={() => router.push('/platos')} />
            <Acceso
              titulo="Compra"
              detalle={pendientesCompra ? `${pendientesCompra} pendientes` : 'Vacía'}
              onPress={() => router.push('/compra')}
            />
          </View>
        </>
      )}

      <TarjetaConsejo titulo={sobre ? `Consejo: ${sobre.nombre}` : 'Consejo del día'} consejo={consejo} />
      <TarjetaCuriosidad texto={curiosidadDelDia()} />
    </ScrollView>
  );
}

function Acceso({ titulo, detalle, onPress }: { titulo: string; detalle: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.acceso, pressed && { opacity: 0.7 }]}>
      <Text style={styles.accesoTitulo}>{titulo}</Text>
      <Text style={styles.suave}>{detalle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 16, gap: 16 },
  lema: { fontSize: 16, color: colores.suave },
  titulo: { fontSize: 18, fontWeight: '700', color: colores.texto },
  suave: { fontSize: 14, color: colores.suave, lineHeight: 20 },
  fila: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  nombre: { flex: 1, fontSize: 16, color: colores.texto },
  accesos: { flexDirection: 'row', gap: 10 },
  acceso: {
    flex: 1,
    backgroundColor: colores.tarjeta,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colores.borde,
    padding: 12,
    gap: 4,
  },
  accesoTitulo: { fontSize: 15, fontWeight: '600', color: colores.texto },
});
