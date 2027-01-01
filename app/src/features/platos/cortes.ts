import { normalizar } from '../nevera/texto';
import type { Ingrediente, Receta } from './recetas';

type Corte = { palabra: string; nombre: (animal: string) => string };

const PESCADO: Corte[] = [
  { palabra: 'lomos?', nombre: (a) => `Lomos de ${a}` },
  { palabra: 'rodajas?', nombre: (a) => `${a} en rodajas` },
  { palabra: 'supremas?', nombre: (a) => `Supremas de ${a}` },
  { palabra: 'filetes?', nombre: (a) => `Filetes de ${a}` },
  { palabra: 'colas?', nombre: (a) => `Cola de ${a}` },
];
const AVE: Corte[] = [
  { palabra: 'contramuslos?', nombre: (a) => `Contramuslos de ${a}` },
  { palabra: 'muslos?|muslitos?', nombre: (a) => `Muslos de ${a}` },
  { palabra: 'alitas?', nombre: (a) => `Alitas de ${a}` },
  { palabra: 'solomillos?', nombre: (a) => `Solomillos de ${a}` },
  { palabra: 'pechugas?', nombre: (a) => `Pechuga de ${a}` },
];
const CORDERO: Corte[] = [
  { palabra: 'chuletillas?|chuletas?', nombre: () => 'Chuletillas de cordero' },
  { palabra: 'paletillas?', nombre: () => 'Paletilla de cordero' },
  { palabra: 'pierna', nombre: () => 'Pierna de cordero' },
  { palabra: 'costillar', nombre: () => 'Costillar de cordero' },
];

/** Ingredientes genéricos a los que se les puede poner el corte, con la palabra que los nombra. */
const GENERICOS: Record<string, { animal: string; cortes: Corte[] }> = {
  Merluza: { animal: 'merluza', cortes: PESCADO },
  Bacalao: { animal: 'bacalao', cortes: PESCADO },
  Salmón: { animal: 'salmón', cortes: PESCADO },
  Lubina: { animal: 'lubina', cortes: PESCADO },
  Dorada: { animal: 'dorada', cortes: PESCADO },
  Rape: { animal: 'rape', cortes: PESCADO },
  Emperador: { animal: 'emperador', cortes: PESCADO },
  'Atún fresco': { animal: 'atún', cortes: PESCADO },
  'Pescado blanco': { animal: 'pescado blanco', cortes: PESCADO },
  Pollo: { animal: 'pollo', cortes: AVE },
  'Pollo troceado': { animal: 'pollo', cortes: AVE },
  'Pechuga de pollo': { animal: 'pollo', cortes: AVE },
  Pavo: { animal: 'pavo', cortes: AVE },
  Cordero: { animal: 'cordero', cortes: CORDERO },
};

/** Sin corte en los pasos, el pescado se elige por cómo se cocina. */
const EN_RODAJAS = /\b(gallega|vasca|salsa verde|almejas|sidra|cazuela|caldereta|guiso|guisad|tomate|koskera|patatas|cava)\b/;
const EN_LOMOS = /\b(plancha|papillote|vapor|horno|salsa|costra|confitad|brasa|parrilla|pil pil|miel|mostaza|ajillo|limon|naranja)\b/;
const EN_FILETES = /\b(romana|rebozad|empanad|fish and chips|tacos|orly|frito|fritos|fritura)\b/;
const SIN_CORTE = /\b(pescaito|patatas con|albondigas|croquetas|pastel|bunuelos|hamburguesa|salpicon|ensalada|brandada|tortilla|revuelto|empanada|pate|crema|sopa|arroz|paella|fideua|pasta|rellen|ceviche|tartar|carpaccio|tataki|pimientos del piquillo)\b/;

function corteDePescado(nombreReceta: string, animal: string): string | undefined {
  if (SIN_CORTE.test(nombreReceta)) return undefined;
  if (EN_FILETES.test(nombreReceta)) return mayuscula(`filetes de ${animal}`);
  if (EN_RODAJAS.test(nombreReceta)) return mayuscula(`${animal} en rodajas`);
  if (EN_LOMOS.test(nombreReceta)) return mayuscula(`lomos de ${animal}`);
  return undefined;
}

const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/**
 * Si los pasos hablan de un corte («los lomos», «las rodajas», «los muslos»), el ingrediente lo dice:
 * «Lomos de merluza» en vez de «Merluza». No toca «rodajas de limón» ni «filetes de anchoa».
 */
export function conCorte(receta: Receta): Receta {
  const genericos = receta.ingredientes.filter((i) => GENERICOS[i.nombre]);
  if (genericos.length !== 1) return receta;
  const objetivo = genericos[0];
  const { animal, cortes } = GENERICOS[objetivo.nombre];
  // Si la unidad ya es el corte («2 lomos», «2 filetes»), no hace falta repetirlo.
  if (objetivo.unidad !== 'g') return receta;
  const pasos = normalizar(`${receta.nombre}. ${receta.pasos.join(' ')}`);
  const animalNorm = normalizar(animal);
  let mejor: { pos: number; nombre: string } | undefined;
  for (const c of cortes) {
    const re = new RegExp(`\\b(${c.palabra})\\b(?: de ([a-z]+))?`, 'g');
    for (const m of pasos.matchAll(re)) {
      // «rodajas de limón»: el corte es de otra cosa.
      if (m[2] && !animalNorm.startsWith(m[2]) && m[2] !== 'pescado') continue;
      // «corta las patatas en rodajas»: es cómo se corta otra cosa.
      if (/\ben $/.test(pasos.slice(Math.max(0, m.index - 3), m.index))) continue;
      if (!mejor || m.index < mejor.pos) mejor = { pos: m.index, nombre: mayuscula(c.nombre(animal)) };
      break;
    }
  }
  const nombre = mejor?.nombre ?? (cortes === PESCADO ? corteDePescado(normalizar(receta.nombre), animal) : undefined);
  if (!nombre || nombre === objetivo.nombre) return receta;
  const ingredientes = receta.ingredientes.map((i): Ingrediente => (i === objetivo ? { ...i, nombre } : i));
  return { ...receta, ingredientes };
}
