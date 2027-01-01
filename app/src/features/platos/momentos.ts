import { normalizar } from '../nevera/texto';
import type { Receta } from './recetas';

export type Momento = 'desayuno' | 'comida' | 'cena';

export const MOMENTOS: { id: Momento; nombre: string }[] = [
  { id: 'desayuno', nombre: 'Desayuno' },
  { id: 'comida', nombre: 'Comida' },
  { id: 'cena', nombre: 'Cena' },
];

/** Postres de sobremesa (solo entre los dulces): no se proponen como desayuno, comida ni cena. */
const POSTRE =
  /\b(tarta|flan|natillas|arroz con leche|crema catalana|leche frita|mousse|tiramisu|panna cotta|sorbete|helado|polos|trufas|coulant|leche merengada|gelatina|peras al vino|bunuelos|crumble|clafoutis|brownie|pastel|fresas con nata|galletas rellenas|fruta con chocolate|bolitas|rosquillas|crema de yogur|mug cake|tocino de cielo|filloas|quesada|sobao|ensaimada|carquinyolis|panellets|turron|polvorones|mantecados|pestinos|leche con|churros)\b/;

/** Lo que solo tiene sentido por la mañana (o de merienda). */
const SOLO_DESAYUNO =
  /\b(batido|smoothie|zumo|gachas|porridge|overnight|pudin de chia|tortitas|crepes|gofres|bizcocho|magdalenas|muffins|galletas|granola|acai|pan con chocolate|mantequilla y mermelada|cuajada|requeson|bol de yogur|yogur con|tostadas francesas|torrijas|pan de platano|macedonia|compota|manzanas asadas|platano a la plancha|pina asada|mango con yogur|melocoton asado|fresas con zumo|queso fresco y mermelada|crema de cacahuete|crema de cacao|sandwich de queso fresco y fruta)\b/;

/** Platos salados que también valen para desayunar o un brunch. */
const TAMBIEN_DESAYUNO =
  /^(tostadas?|huevos revueltos|revuelto|tortilla francesa|huevos benedict|huevos rotos|huevos fritos|huevos a la flamenca|shakshuka|molletes|pan con tomate|pan tumaca|bocadillo|sandwich|mixto|tortilla de patatas|huevos poche|huevo poche|aguacate)/;

/** Platos contundentes o de cocción larga: comida, no cena. */
const CONTUNDENTE =
  /\b(guiso|guisad|estofad|cocido|fabada|potaje|callos|paella|arroz|fideua|lentejas|garbanzos|alubias|judiones|fabes|olla|caldereta|marmitako|rabo|carrillada|lasana|canelones|cachopo|cochinillo|chuleton|cordero asado|pierna|codillo|escudella|michirones|pote|caldo gallego|migas|patatas a la riojana|rancho|pisto con|cuscus|mole|feijoada|goulash|moussaka|ossobuco|ternera en salsa|carne en salsa|albondigas|rabo de toro|pollo en pepitoria|pollo al chilindron)\b/;
const LIGERO = /\b(ensalada|crema|sopa|hummus|humus|salteado|tacos|wrap|bowl|bol)\b/;

const SALADO_ENTRE_DULCES = /\b(melon con jamon|higos con queso|uvas con queso)\b/;
/** Fuera de los dulces, solo esto es claramente de desayuno (las «gachas manchegas» son saladas). */
const DESAYUNO_EN_SALADOS = /\b(batido|smoothie|porridge|overnight|tortitas|crepes|gofres|granola|mermelada|bol de yogur|yogur con|zumo)\b/;
const TOSTADA = /^(tostadas?|pan con tomate|pan tumaca|molletes)/;

const cache = new Map<string, Momento[]>();

function calcular(receta: Receta): Momento[] {
  const nombre = normalizar(receta.nombre);
  const grupo = receta.familia ?? receta.id;
  if (grupo.startsWith('dulces-')) {
    if (SALADO_ENTRE_DULCES.test(nombre)) return ['comida', 'cena'];
    if (TOSTADA.test(nombre) && !SOLO_DESAYUNO.test(nombre)) return ['desayuno', 'cena'];
    return POSTRE.test(nombre) ? [] : ['desayuno'];
  }
  if (/\bcenar\b/.test(nombre)) return ['cena'];
  if (DESAYUNO_EN_SALADOS.test(nombre)) return ['desayuno'];
  if (TOSTADA.test(nombre)) return ['desayuno', 'cena'];
  const momentos: Momento[] = TAMBIEN_DESAYUNO.test(nombre) ? ['desayuno', 'comida'] : ['comida'];
  const pesado = (CONTUNDENTE.test(nombre) || receta.minutos >= 75) && !LIGERO.test(nombre);
  if (!pesado) momentos.push('cena');
  return momentos;
}

/** En qué momentos del día tiene sentido proponer la receta (ninguno para los postres). */
export function momentosDe(receta: Receta): Momento[] {
  let momentos = cache.get(receta.id);
  if (!momentos) {
    momentos = calcular(receta);
    cache.set(receta.id, momentos);
  }
  return momentos;
}

/** Lo que hace ligera una cena: verdura, pescado, huevo, cremas, ensaladas, plancha o vapor. */
const CENA_LIGERA =
  /\b(ensalada|crema|sopa|caldo|verduras?|plancha|vapor|papillote|salteado|revuelto|tortilla|huevos?|pescado|merluza|bacalao|lubina|dorada|rape|salmon|sardinas|gambas|langostinos|calabacin|berenjena|espinacas|brocoli|esparragos|alcachofas|setas|champinones|tostadas?|carpaccio|tartar|ceviche|gazpacho|salmorejo|pisto|hummus|wok|yogur)\b/;
/** Lo que pesa por la noche aunque se pueda cenar. */
const CENA_PESADA =
  /\b(frit[oa]s?|rebozad|empanad|nata|carbonara|cuatro quesos|gratinad|bechamel|hamburguesa|pizza|patatas|macarrones|espaguetis|pasta|lasana|canelones|barbacoa|chorizo|bacon|beicon|morcilla|torreznos|cachopo|flamenquin|san jacobo|croquetas|churrasco|costillas|secreto|panceta|pure)\b/;
/** Lo que pide una comida de mediodía. */
const COMIDA_FUERTE =
  /\b(guiso|guisad|estofad|cocido|potaje|lentejas|garbanzos|alubias|fabada|arroz|paella|fideua|pasta|macarrones|espaguetis|lasana|canelones|asad[oa]|horno|carne|ternera|cerdo|cordero|pollo|albondigas|patatas)\b/;

/**
 * Cuánto encaja la receta en ese momento, para ordenar: por la noche sube lo ligero y baja lo pesado;
 * a mediodía sube lo de cuchara, los arroces, la pasta y la carne.
 */
export function ajustePorMomento(receta: Receta, momento: Momento): number {
  const nombre = normalizar(receta.nombre);
  if (momento === 'cena') return (CENA_LIGERA.test(nombre) ? 5 : 0) - (CENA_PESADA.test(nombre) ? 6 : 0);
  if (momento === 'comida') return (COMIDA_FUERTE.test(nombre) ? 4 : 0) - (/\b(tostadas?|yogur|sandwich)\b/.test(nombre) ? 4 : 0);
  return 0;
}

/** El momento que toca según la hora: desayuno hasta las 11:30, comida hasta las 17:00, luego cena. */
export function momentoPorHora(fecha: Date = new Date()): Momento {
  const minutos = fecha.getHours() * 60 + fecha.getMinutes();
  if (minutos >= 5 * 60 && minutos < 11 * 60 + 30) return 'desayuno';
  if (minutos >= 11 * 60 + 30 && minutos < 17 * 60) return 'comida';
  return 'cena';
}
