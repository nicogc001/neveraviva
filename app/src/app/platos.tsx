import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AvisoIA, Boton, Etiqueta, Tarjeta, colores, tonoPorDias } from '@/components/ui';
import { consejoPara, curiosidadDelDia, semillaDelDia } from '@/features/consejos/consejos';
import { LineaConsejo, TarjetaCuriosidad } from '@/features/consejos/TarjetaConsejo';
import { textoDias } from '@/features/nevera/fechas';
import { useNevera } from '@/features/nevera/NeveraProvider';
import { cantidadParaRaciones, proponerPlatos, type PlatoPropuesto } from '@/features/platos/proponer';

export default function Platos() {
  const { productos } = useNevera();
  const platos = proponerPlatos(productos, 3);

  if (platos.length === 0) {
    return (
      <View style={styles.contenido}>
        <Tarjeta>
          <Text style={styles.titulo}>Aún no hay platos que proponer</Text>
          <Text style={styles.suave}>Escanea un ticket y te diremos qué cocinar con lo que caduca antes.</Text>
        </Tarjeta>
        <Boton titulo="📸  Escanear ticket" onPress={() => router.push('/ticket')} />
      </View>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <Text style={styles.suave}>Tres ideas que aprovechan primero lo que caduca antes en tu nevera.</Text>
      {platos.map((plato) => (
        <TarjetaPlato key={plato.receta.id} plato={plato} />
      ))}
      <TarjetaCuriosidad texto={curiosidadDelDia(semillaDelDia() + 3)} />
      <AvisoIA texto="Sugerencias basadas en fechas de caducidad estimadas con IA. Comprueba siempre el estado de los alimentos y revisa los ingredientes si tienes alguna alergia." />
    </ScrollView>
  );
}

function TarjetaPlato({ plato }: { plato: PlatoPropuesto }) {
  const { anadirACompra } = useNevera();
  const [raciones, setRaciones] = useState(plato.receta.racionesBase);
  const [abierta, setAbierta] = useState(false);

  const faltan = plato.ingredientes.filter((i) => !i.basico && !i.producto);
  const masUrgente = plato.aprovecha[0];
  // Un consejo del producto que aprovecha el plato, preferiblemente de cocina.
  const consejos = plato.aprovecha.map((a) => consejoPara(a.producto)).filter((c) => c !== undefined);
  const consejo = consejos.find((c) => c.tipo === 'cocinar') ?? consejos[0];

  function anadirFaltan() {
    anadirACompra(
      faltan.map((i) => ({ nombre: i.nombre, cantidad: cantidadParaRaciones(i, raciones), paraPlato: plato.receta.nombre })),
    );
    Alert.alert('Añadido a la compra', faltan.map((i) => `• ${i.nombre}`).join('\n'), [
      { text: 'Seguir aquí', style: 'cancel' },
      { text: 'Ver lista', onPress: () => router.push('/compra') },
    ]);
  }

  return (
    <Tarjeta>
      <View style={styles.cabecera}>
        <Text style={[styles.titulo, { flex: 1 }]}>{plato.receta.nombre}</Text>
        <Text style={styles.suave}>{plato.receta.minutos} min</Text>
      </View>

      {masUrgente && (
        <Etiqueta
          texto={`Aprovecha: ${masUrgente.producto.nombre} (${textoDias(masUrgente.diasRestantes)})`}
          tono={tonoPorDias(masUrgente.diasRestantes)}
        />
      )}

      <View style={styles.raciones}>
        <Text style={styles.texto}>Raciones</Text>
        <View style={styles.stepper}>
          <Pressable accessibilityLabel="Menos raciones" hitSlop={6} onPress={() => setRaciones(Math.max(1, raciones - 1))}>
            <Text style={styles.botonStepper}>−</Text>
          </Pressable>
          <Text style={styles.numero}>{raciones}</Text>
          <Pressable accessibilityLabel="Más raciones" hitSlop={6} onPress={() => setRaciones(Math.min(12, raciones + 1))}>
            <Text style={styles.botonStepper}>+</Text>
          </Pressable>
        </View>
      </View>

      <View style={{ gap: 4 }}>
        {plato.ingredientes.map((i) => (
          <Text key={i.nombre} style={[styles.ingrediente, !i.basico && !i.producto && { color: colores.suave }]}>
            {i.producto ? '✅' : i.basico ? '🫙' : '🛒'} {i.nombre}: {cantidadParaRaciones(i, raciones)}
          </Text>
        ))}
      </View>

      {abierta && (
        <View style={{ gap: 4, marginTop: 4 }}>
          {plato.receta.pasos.map((paso, n) => (
            <Text key={n} style={styles.texto}>
              {n + 1}. {paso}
            </Text>
          ))}
        </View>
      )}

      {consejo && <LineaConsejo consejo={consejo} />}

      <View style={styles.acciones}>
        <Boton
          titulo={abierta ? 'Ocultar pasos' : 'Ver pasos'}
          variante="secundario"
          onPress={() => setAbierta(!abierta)}
          style={{ flex: 1 }}
        />
        {faltan.length > 0 && (
          <Boton titulo={`Comprar ${faltan.length} que faltan`} onPress={anadirFaltan} style={{ flex: 1 }} />
        )}
      </View>
    </Tarjeta>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 16, gap: 14 },
  titulo: { fontSize: 18, fontWeight: '700', color: colores.texto },
  suave: { fontSize: 14, color: colores.suave, lineHeight: 20 },
  texto: { fontSize: 15, color: colores.texto, lineHeight: 21 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  raciones: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  botonStepper: {
    fontSize: 20,
    fontWeight: '600',
    color: colores.primario,
    width: 34,
    height: 34,
    textAlign: 'center',
    lineHeight: 34,
    backgroundColor: colores.primarioSuave,
    borderRadius: 10,
    overflow: 'hidden',
  },
  numero: { fontSize: 18, fontWeight: '700', minWidth: 22, textAlign: 'center', color: colores.texto },
  ingrediente: { fontSize: 15, color: colores.texto },
  acciones: { flexDirection: 'row', gap: 8, marginTop: 8 },
});
