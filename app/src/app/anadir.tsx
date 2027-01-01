import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { DibujoComida } from '@/components/dibujos';
import { Antetitulo, AvisoIA, Boton, BotonIcono, Icono, Titular, colores, estilosTexto, fuentes } from '@/components/ui';
import {
  ALIMENTOS,
  SECCIONES,
  alimentosDeSeccion,
  buscarAlimentos,
  seccion,
  type Alimento,
} from '@/features/alimentos/catalogo';
import { Escaner } from '@/features/alimentos/Escaner';
import type { ProductoEscaneado } from '@/features/alimentos/openFoodFacts';
import { medir } from '@/features/medicion/medicion';
import { aProducto } from '@/features/nevera/caducidad';
import { useNevera } from '@/features/nevera/NeveraProvider';
import type { Categoria, Conservacion } from '@/features/nevera/tipos';

type Pendiente = {
  clave: string;
  nombre: string;
  categoria: Categoria;
  dias: number;
  conservacion: Conservacion;
  cantidad: string;
  detalle?: string;
};

const LUGAR: Record<Conservacion, string> = { nevera: 'nevera', congelador: 'congelador', despensa: 'despensa' };

function textoDuracion(dias: number): string {
  if (dias >= 365) {
    const anos = Math.round(dias / 365);
    return anos === 1 ? '≈ 1 año' : `≈ ${anos} años`;
  }
  if (dias >= 60) return `≈ ${Math.round(dias / 30)} meses`;
  return dias === 1 ? '≈ 1 día' : `≈ ${dias} días`;
}

let siguiente = 0;
const nuevaClave = () => `p${(siguiente += 1)}`;

export default function Anadir() {
  const { anadirProductos } = useNevera();
  const [consulta, setConsulta] = useState('');
  const [seccionAbierta, setSeccionAbierta] = useState<string | null>(null);
  const [eligiendoSeccion, setEligiendoSeccion] = useState(false);
  const [escaneando, setEscaneando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const [pendientes, setPendientes] = useState<Pendiente[]>([]);

  const resultados = useMemo(() => buscarAlimentos(consulta), [consulta]);
  const listaSeccion = useMemo(() => (seccionAbierta ? alimentosDeSeccion(seccionAbierta) : []), [seccionAbierta]);
  const buscando = consulta.trim().length >= 2;
  const yaAnadidos = new Set(pendientes.map((p) => p.nombre.toLowerCase()));

  function anadir(p: Omit<Pendiente, 'clave'>) {
    setPendientes((lista) => [{ ...p, clave: nuevaClave() }, ...lista]);
  }

  function anadirAlimento(a: Alimento) {
    anadir({ nombre: a.nombre, categoria: a.categoria, dias: a.dias, conservacion: a.conservacion, cantidad: '1' });
    setAviso(`Añadido: ${a.nombre}`);
  }

  function anadirLibre(idSeccion: string) {
    const s = seccion(idSeccion);
    const nombre = consulta.trim();
    if (!s || !nombre) return;
    anadir({
      nombre: nombre.charAt(0).toUpperCase() + nombre.slice(1),
      categoria: s.categoria,
      dias: s.dias,
      conservacion: s.conservacion,
      cantidad: '1',
      detalle: s.nombre,
    });
    setAviso(`Añadido: ${nombre}`);
    setConsulta('');
    setEligiendoSeccion(false);
  }

  function escaneado(p: ProductoEscaneado) {
    medir('codigo_escaneado');
    const nombre = p.marca && !p.nombre.toLowerCase().includes(p.marca.toLowerCase()) ? `${p.nombre} · ${p.marca}` : p.nombre;
    anadir({
      nombre,
      categoria: p.categoria,
      dias: p.dias,
      conservacion: p.conservacion,
      cantidad: p.cantidad ?? '1',
      detalle: p.referencia ? `fecha estimada como «${p.referencia}»` : 'fecha estimada por tipo de producto',
    });
    setAviso(`Añadido: ${nombre}`);
  }

  function guardar() {
    if (pendientes.length === 0) return;
    medir('alimentos_guardados', { origen: 'a_mano', cantidad: pendientes.length });
    anadirProductos(
      [...pendientes]
        .reverse()
        .map((p) =>
          aProducto({ nombre: p.nombre, categoria: p.categoria, cantidad: p.cantidad }, { dias: p.dias, conservacion: p.conservacion }),
        ),
    );
    router.replace('/nevera');
  }

  function filaAlimento(a: Alimento, mostrarSeccion = false) {
    const anadido = yaAnadidos.has(a.nombre.toLowerCase());
    return (
      <Pressable
        key={a.nombre}
        accessibilityRole="button"
        accessibilityLabel={`Añadir ${a.nombre}, ${textoDuracion(a.dias)} en ${LUGAR[a.conservacion]}`}
        onPress={() => anadirAlimento(a)}
        style={({ pressed }) => [styles.fila, pressed && { opacity: 0.6 }]}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={estilosTexto.nombre}>{a.nombre}</Text>
          <Text style={estilosTexto.detalle}>
            {mostrarSeccion ? `${seccion(a.seccion)?.nombre} · ` : ''}
            {textoDuracion(a.dias)} en {LUGAR[a.conservacion]}
          </Text>
        </View>
        <View style={[styles.mas, anadido && { backgroundColor: colores.verde }]}>
          <Icono nombre={anadido ? 'check' : 'mas'} tamano={18} color={anadido ? colores.superficie : colores.verde} />
        </View>
      </Pressable>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.contenido}>
        <View style={styles.cabecera}>
          <View style={{ flex: 1 }}>
            <Titular antes="¿Qué has " destacado="comprado" despues="?" tamano={32} />
          </View>
          <DibujoComida nombre="zanahoria" tamano={54} giro={18} />
        </View>
        <Text style={estilosTexto.suave}>
          Busca entre {ALIMENTOS.length.toLocaleString('es-ES')} alimentos, escanea el código de barras o escribe lo que sea.
        </Text>

        <View style={styles.buscador}>
          <Icono nombre="buscar" color={colores.verde} />
          <TextInput
            value={consulta}
            onChangeText={(t) => {
              setConsulta(t);
              setEligiendoSeccion(false);
              setAviso(null);
            }}
            placeholder="Tomate, merluza, yogur griego…"
            placeholderTextColor={colores.tenue}
            style={styles.entrada}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Buscar alimento"
          />
          {consulta.length > 0 && <BotonIcono icono="cerrar" etiqueta="Borrar búsqueda" tamano={32} onPress={() => setConsulta('')} />}
        </View>

        <Boton
          titulo={escaneando ? 'Cerrar el escáner' : 'Escanear código de barras'}
          variante="secundario"
          icono={escaneando ? 'cerrar' : 'codigo'}
          onPress={() => {
            setEscaneando(!escaneando);
            setAviso(null);
          }}
        />
        {escaneando && (
          <Escaner
            alEncontrar={escaneado}
            alNoEncontrar={(_, motivo) => setAviso(motivo)}
          />
        )}

        {aviso && <Text style={styles.aviso}>{aviso}</Text>}

        {pendientes.length > 0 && (
          <View style={styles.cesta}>
            <Antetitulo>Para guardar · {pendientes.length}</Antetitulo>
            {pendientes.map((p) => (
              <View key={p.clave} style={styles.filaCesta}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={estilosTexto.nombre} numberOfLines={2}>
                    {p.nombre}
                  </Text>
                  <Text style={estilosTexto.detalle}>
                    {textoDuracion(p.dias)} en {LUGAR[p.conservacion]}
                    {p.detalle ? ` · ${p.detalle}` : ''}
                  </Text>
                </View>
                <BotonIcono
                  icono="cerrar"
                  etiqueta={`Quitar ${p.nombre}`}
                  tamano={34}
                  onPress={() => setPendientes((l) => l.filter((x) => x.clave !== p.clave))}
                />
              </View>
            ))}
          </View>
        )}

        {buscando ? (
          <View>
            {resultados.map((a) => filaAlimento(a, true))}
            {!eligiendoSeccion ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => setEligiendoSeccion(true)}
                style={({ pressed }) => [styles.fila, pressed && { opacity: 0.6 }]}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[estilosTexto.nombre, { color: colores.acento }]}>
                    {resultados.length ? '¿No es ninguno? ' : ''}Añadir «{consulta.trim()}»
                  </Text>
                  <Text style={estilosTexto.detalle}>Elige de qué tipo es y calculamos una fecha aproximada.</Text>
                </View>
                <Icono nombre="lapiz" color={colores.acento} />
              </Pressable>
            ) : (
              <View style={{ gap: 10, paddingTop: 14 }}>
                <Antetitulo>¿De qué tipo es «{consulta.trim()}»?</Antetitulo>
                <View style={styles.chips}>
                  {SECCIONES.map((s) => (
                    <Pressable
                      key={s.id}
                      accessibilityRole="button"
                      onPress={() => anadirLibre(s.id)}
                      style={({ pressed }) => [styles.chip, pressed && { opacity: 0.6 }]}>
                      <Text style={styles.chipTexto}>{s.nombre}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}
          </View>
        ) : seccionAbierta ? (
          <View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSeccionAbierta(null)}
              style={({ pressed }) => [styles.volver, pressed && { opacity: 0.6 }]}>
              <Text style={styles.volverTexto}>‹ Todas las secciones</Text>
            </Pressable>
            <Antetitulo>
              {seccion(seccionAbierta)?.nombre} · {listaSeccion.length}
            </Antetitulo>
            {listaSeccion.map((a) => filaAlimento(a))}
          </View>
        ) : (
          <View style={{ gap: 10 }}>
            <Antetitulo>O mira por secciones</Antetitulo>
            <View style={styles.chips}>
              {SECCIONES.map((s) => (
                <Pressable
                  key={s.id}
                  accessibilityRole="button"
                  onPress={() => setSeccionAbierta(s.id)}
                  style={({ pressed }) => [styles.chip, pressed && { opacity: 0.6 }]}>
                  <Text style={styles.chipTexto}>{s.nombre}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        <AvisoIA texto="Las fechas son estimaciones orientativas según el tipo de alimento, para producto recién comprado y sin abrir. Ajústalas a la etiqueta desde tu nevera." />
      </ScrollView>

      {pendientes.length > 0 && (
        <View style={styles.pie}>
          <Boton titulo={`Guardar ${pendientes.length} en mi nevera`} onPress={guardar} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 120, gap: 16 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  buscador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colores.superficie,
    borderWidth: 1.5,
    borderColor: colores.verde,
    borderRadius: 999,
    paddingLeft: 18,
    paddingRight: 8,
    minHeight: 54,
  },
  entrada: { flex: 1, fontFamily: fuentes.medio, fontSize: 17, color: colores.texto, paddingVertical: 12 },
  aviso: { fontFamily: fuentes.medio, fontSize: 14, lineHeight: 20, color: colores.acento },
  cesta: {
    backgroundColor: colores.mentaSuave,
    borderRadius: 22,
    padding: 16,
    gap: 4,
  },
  filaCesta: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colores.linea,
    minHeight: 56,
  },
  mas: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: colores.verde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    minHeight: 44,
    justifyContent: 'center',
  },
  chipTexto: { fontFamily: fuentes.medio, fontSize: 14, color: colores.verde },
  volver: { minHeight: 44, justifyContent: 'center' },
  volverTexto: { fontFamily: fuentes.medio, fontSize: 15, color: colores.verde },
  pie: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
    backgroundColor: colores.fondo,
    borderTopWidth: 1,
    borderTopColor: colores.linea,
  },
});
