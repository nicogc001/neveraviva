import { normalizar } from '../nevera/texto';
import type { Categoria, Conservacion } from '../nevera/tipos';
import { ENVASADOS } from './datosEnvasados';
import { FRESCOS } from './datosFrescos';
import { MAS } from './datosMas';
import { leerSeccion, type Alimento } from './formato';

export type { Alimento } from './formato';

/**
 * Catálogo propio de alimentos que se compran en España, con su conservación estimada.
 * Funciona sin internet. Lo que no esté aquí se añade como texto libre eligiendo sección.
 */
const TODAS = [...FRESCOS, ...ENVASADOS, ...MAS];

/** Secciones en orden, sin repetir (datosMas.ts añade entradas a secciones que ya existen). */
export const SECCIONES = TODAS.filter((s, i) => TODAS.findIndex((t) => t.id === s.id) === i).map(
  ({ id, nombre, categoria, dias, conservacion }) => ({ id, nombre, categoria, dias, conservacion }),
);

export type Seccion = (typeof SECCIONES)[number];

export const ALIMENTOS: Alimento[] = deduplicar(TODAS.flatMap(leerSeccion));

function deduplicar(lista: Alimento[]): Alimento[] {
  const vistos = new Set<string>();
  return lista.filter((a) => {
    const clave = normalizar(a.nombre);
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}

type Indice = { alimento: Alimento; nombre: string; sinonimos: string[] };
const INDICE: Indice[] = ALIMENTOS.map((alimento) => ({
  alimento,
  nombre: normalizar(alimento.nombre),
  sinonimos: alimento.sinonimos.map(normalizar),
}));

/** Quita el plural para comparar: «tomates» → «tomate», «limones» → «limon». */
function singular(palabra: string): string {
  if (palabra.length > 4 && /(ones|ales|eles|ores|enes)$/.test(palabra)) return palabra.slice(0, -2);
  if (palabra.length > 3 && palabra.endsWith('s')) return palabra.slice(0, -1);
  return palabra;
}

function palabras(texto: string): string[] {
  return texto.split(/[^a-z0-9ñ]+/).filter(Boolean);
}

/** Puntos de un texto (nombre o sinónimo) para la búsqueda; 0 si no casa. */
function puntuar(texto: string, consulta: string, trozos: string[]): number {
  if (texto === consulta) return 100;
  if (texto.startsWith(consulta)) return 80 - Math.min(texto.length - consulta.length, 30) / 2;
  const suyas = palabras(texto).map(singular);
  const todas = trozos.every((t) => suyas.some((p) => p.startsWith(t)));
  if (todas) return 50 - Math.min(suyas.length, 10);
  if (consulta.length >= 4 && texto.includes(consulta)) return 20;
  return 0;
}

/** Busca alimentos por nombre o sinónimo, del más parecido al menos. */
export function buscarAlimentos(texto: string, limite = 40): Alimento[] {
  const consulta = normalizar(texto).trim().replace(/\s+/g, ' ');
  if (consulta.length < 2) return [];
  const trozos = palabras(consulta).map(singular);
  if (trozos.length === 0) return [];
  const singularConsulta = trozos.join(' ');

  const resultados: { alimento: Alimento; puntos: number }[] = [];
  for (const { alimento, nombre, sinonimos } of INDICE) {
    let puntos = Math.max(puntuar(nombre, consulta, trozos), puntuar(nombre, singularConsulta, trozos));
    for (const s of sinonimos) {
      puntos = Math.max(puntos, puntuar(s, consulta, trozos) - 5, puntuar(s, singularConsulta, trozos) - 5);
    }
    if (puntos > 0) resultados.push({ alimento, puntos });
  }
  resultados.sort((a, b) => b.puntos - a.puntos || a.alimento.nombre.length - b.alimento.nombre.length);
  return resultados.slice(0, limite).map((r) => r.alimento);
}

/** Alimentos de una sección, en orden alfabético. */
export function alimentosDeSeccion(id: string): Alimento[] {
  return ALIMENTOS.filter((a) => a.seccion === id).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

export function seccion(id: string): Seccion | undefined {
  return SECCIONES.find((s) => s.id === id);
}

/**
 * Busca el alimento del catálogo que mejor encaja con un nombre libre
 * (del ticket, de un código de barras o escrito a mano). Solo acepta coincidencias claras.
 */
export function identificar(nombreLibre: string): Alimento | undefined {
  const consulta = normalizar(nombreLibre).trim();
  if (!consulta) return undefined;
  const exacto = INDICE.find((i) => i.nombre === consulta || i.sinonimos.includes(consulta));
  if (exacto) return exacto.alimento;
  // El nombre más largo del catálogo contenido entero en el texto: «Pechuga de pollo fileteada 500 g» → «Pechuga de pollo fileteada».
  const texto = ` ${palabras(consulta).map(singular).join(' ')} `;
  let mejor: { alimento: Alimento; largo: number } | undefined;
  for (const { alimento, nombre, sinonimos } of INDICE) {
    for (const candidato of [nombre, ...sinonimos]) {
      const forma = palabras(candidato).map(singular).join(' ');
      if (forma.length >= 3 && texto.includes(` ${forma} `) && (!mejor || forma.length > mejor.largo)) {
        mejor = { alimento, largo: forma.length };
      }
    }
  }
  return mejor?.alimento;
}

export function datosDeConservacion(a: Alimento): { categoria: Categoria; dias: number; conservacion: Conservacion } {
  return { categoria: a.categoria, dias: a.dias, conservacion: a.conservacion };
}
