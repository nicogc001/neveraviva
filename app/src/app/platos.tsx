import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  AvisoIA,
  Boton,
  BotonIcono,
  Etiqueta,
  Tarjeta,
  Titular,
  colores,
  estilosTexto,
  fuentes,
  tonoPorDias,
} from '@/components/ui';
import { consejoPara, curiosidadDelDia, semillaDelDia } from '@/features/consejos/consejos';
import { LineaConsejo, TarjetaCuriosidad } from '@/features/consejos/TarjetaConsejo';
import { medir } from '@/features/medicion/medicion';
import { textoDias } from '@/features/nevera/fechas';
import { useNevera } from '@/features/nevera/NeveraProvider';
import { MOMENTOS, momentoPorHora, type Momento } from '@/features/platos/momentos';
import { cantidadParaRaciones, proponerPlatos, type PlatoPropuesto } from '@/features/platos/proponer';

const PARA: Record<Momento, string> = { desayuno: 'el desayuno', comida: 'la comida', cena: 'la cena' };

export default function Platos() {
  const { productos } = useNevera();
  const [momento, setMomento] = useState<Momento>(() => momentoPorHora());
  const platos = proponerPlatos(productos, 3, undefined, momento);
  const hayPlatos = platos.length > 0;

  useEffect(() => {
    medir('platos_vistos', { momento, hay_platos: hayPlatos });
  }, [momento, hayPlatos]);

  if (platos.length === 0 && proponerPlatos(productos, 1).length === 0) {
    return (
      <View style={styles.contenido}>
        <Titular antes="Aún no hay " destacado="platos" despues=" que proponer." tamano={32} />
        <Text style={estilosTexto.suave}>Escanea un ticket o añade alimentos a mano y te diremos qué cocinar con lo que caduca antes.</Text>
        <Boton titulo="Escanear ticket" icono="camara" onPress={() => router.push('/ticket')} />
      </View>
    );
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.contenido}>
      <View style={styles.momentos} accessibilityRole="tablist">
        {MOMENTOS.map((m) => {
          const activo = m.id === momento;
          return (
            <Pressable
              key={m.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: activo }}
              onPress={() => setMomento(m.id)}
              style={({ pressed }) => [styles.momento, activo && styles.momentoActivo, pressed && { opacity: 0.7 }]}>
              <Text style={[styles.momentoTexto, activo && styles.momentoTextoActivo]}>{m.nombre}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={estilosTexto.suave}>
        {platos.length > 0
          ? `Ideas para ${PARA[momento]} que aprovechan primero lo que caduca antes en tu nevera.`
          : `Con lo que tienes no encontramos nada para ${PARA[momento]}. Prueba con otro momento del día o añade algún alimento.`}
      </Text>
      {platos.map((plato, n) => (
        <TarjetaPlato key={plato.receta.id} plato={plato} numero={n + 1} />
      ))}
      <TarjetaCuriosidad texto={curiosidadDelDia(semillaDelDia() + 3)} />
      <AvisoIA texto="Sugerencias basadas en fechas de caducidad estimadas. Comprueba siempre el estado de los alimentos y revisa los ingredientes si tienes alguna alergia." />
    </ScrollView>
  );
}

function TarjetaPlato({ plato, numero }: { plato: PlatoPropuesto; numero: number }) {
  const { anadirACompra } = useNevera();
  const [raciones, setRaciones] = useState(plato.receta.racionesBase);
  const [abierta, setAbierta] = useState(false);

  const faltan = plato.ingredientes.filter((i) => !i.basico && !i.producto);
  const masUrgente = plato.aprovecha[0];
  // Un consejo del producto que aprovecha el plato, preferiblemente de cocina.
  const consejos = plato.aprovecha.map((a) => consejoPara(a.producto)).filter((c) => c !== undefined);
  const consejo = consejos.find((c) => c.tipo === 'cocinar') ?? consejos[0];

  function anadirFaltan() {
    medir('faltan_a_compra', { cantidad: faltan.length });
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
        <Text style={[estilosTexto.detalle, { flex: 1 }]} numberOfLines={1}>
          Nº {numero}
          {masUrgente ? ` · Aprovecha ${masUrgente.producto.nombre.toLowerCase()}` : ''}
        </Text>
        <Text style={estilosTexto.detalle}>{plato.receta.minutos} min</Text>
      </View>

      <Text accessibilityRole="header" style={estilosTexto.tituloPlato}>
        {plato.receta.nombre}
      </Text>

      {masUrgente && (
        <Text style={estilosTexto.detalle}>
          <Etiqueta texto={textoDias(masUrgente.diasRestantes)} tono={tonoPorDias(masUrgente.diasRestantes)} />
          {` · ${masUrgente.producto.nombre}`}
        </Text>
      )}

      <View style={styles.raciones}>
        <Text style={estilosTexto.cuerpo}>Para</Text>
        <View style={styles.stepper}>
          <BotonIcono icono="menos" etiqueta="Menos raciones" onPress={() => setRaciones(Math.max(1, raciones - 1))} />
          <Text style={styles.numero} accessibilityLiveRegion="polite">
            {raciones} pers.
          </Text>
          <BotonIcono icono="mas" etiqueta="Más raciones" onPress={() => setRaciones(Math.min(12, raciones + 1))} />
        </View>
      </View>

      <View style={styles.cajaIngredientes}>
        <Text style={styles.pestana}>Ingredientes</Text>
        {plato.ingredientes.map((i, n) => {
          const falta = !i.basico && !i.producto;
          return (
            <View key={`${n}-${i.nombre}`} style={styles.ingrediente}>
              <Text style={[estilosTexto.cuerpo, { flex: 1 }]}>
                {i.nombre} <Text style={{ color: colores.suave }}>· {cantidadParaRaciones(i, raciones)}</Text>
              </Text>
              <Text style={[styles.estado, falta && styles.estadoFalta]}>
                {i.producto ? 'en tu nevera' : i.basico ? 'básico' : 'te falta'}
              </Text>
            </View>
          );
        })}
      </View>

      {consejo && <LineaConsejo consejo={consejo} />}

      {abierta && (
        <View style={{ gap: 10 }}>
          {plato.receta.pasos.map((paso, n) => (
            <View key={n} style={styles.paso}>
              <Text style={styles.pasoNumero}>{n + 1}</Text>
              <Text style={[estilosTexto.cuerpo, { flex: 1 }]}>{paso}</Text>
            </View>
          ))}
        </View>
      )}

      {faltan.length > 0 && (
        <Boton
          titulo={faltan.length === 1 ? `Añadir ${faltan[0].nombre.toLowerCase()} a la compra` : `Añadir ${faltan.length} a la compra`}
          icono="cesta"
          onPress={anadirFaltan}
        />
      )}
      <Boton titulo={abierta ? 'Ocultar pasos' : 'Ver pasos'} variante="secundario" onPress={() => {
          if (!abierta) medir('pasos_receta_abiertos', { minutos: plato.receta.minutos });
          setAbierta(!abierta);
        }}
      />
    </Tarjeta>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 40, gap: 18 },
  momentos: {
    flexDirection: 'row',
    padding: 4,
    gap: 4,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colores.verde,
    backgroundColor: colores.superficie,
  },
  momento: { flex: 1, minHeight: 44, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  momentoActivo: { backgroundColor: colores.verde },
  momentoTexto: { fontFamily: fuentes.medio, fontSize: 15, color: colores.verde },
  momentoTextoActivo: { color: colores.superficie },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  raciones: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colores.linea,
  },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  numero: { fontFamily: fuentes.titulo, fontSize: 22, minWidth: 76, textAlign: 'center', color: colores.texto },
  cajaIngredientes: { backgroundColor: colores.mentaSuave, borderRadius: 18, padding: 14, paddingTop: 12, gap: 8 },
  pestana: {
    alignSelf: 'flex-start',
    fontFamily: fuentes.rotulo,
    fontSize: 15,
    color: colores.superficie,
    backgroundColor: colores.verde,
    borderRadius: 999,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 3,
    marginBottom: 2,
  },
  ingrediente: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  estado: { fontFamily: fuentes.texto, fontSize: 13, color: colores.verde },
  estadoFalta: { fontFamily: fuentes.negrita, color: colores.acento },
  paso: { flexDirection: 'row', gap: 12 },
  pasoNumero: { fontFamily: fuentes.titulo, fontSize: 20, color: colores.verde, width: 20 },
});
