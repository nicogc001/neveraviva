import { identificar, seccion, type Alimento } from './catalogo';
import type { Categoria, Conservacion } from '../nevera/tipos';

/**
 * Consulta de productos envasados por código de barras en Open Food Facts
 * (https://openfoodfacts.org), base de datos abierta con licencia ODbL.
 *
 * Condiciones que cumplimos:
 * - Solo lecturas de producto por código (límite 15 por minuto e IP); nunca su búsqueda para sugerir mientras se escribe.
 * - User-Agent propio con un contacto (EXPO_PUBLIC_OFF_CONTACTO).
 * - Atribución visible «Datos de Open Food Facts (ODbL)» donde se muestran.
 * - No guardamos su base de datos ni la mezclamos con la nuestra: solo el nombre del producto que el usuario añade a su nevera.
 * - No usamos sus fotos (licencia CC BY-SA aparte).
 */

const CONTACTO = process.env.EXPO_PUBLIC_OFF_CONTACTO;
const USER_AGENT = `NeveraViva/1.0 (${CONTACTO || 'app en desarrollo'})`;
const CAMPOS = 'code,product_name,product_name_es,generic_name_es,brands,quantity,categories_tags';

export const ATRIBUCION_OFF = 'Datos de productos de Open Food Facts, con licencia ODbL.';

export type ProductoEscaneado = {
  codigo: string;
  nombre: string;
  marca?: string;
  cantidad?: string;
  categoria: Categoria;
  dias: number;
  conservacion: Conservacion;
  /** Alimento del catálogo con el que se ha estimado la caducidad, si lo hay. */
  referencia?: string;
};

/** Etiquetas de categoría de Open Food Facts → alimento de nuestro catálogo que da los días. */
const POR_ETIQUETA: [string, string][] = [
  ['en:frozen', 'Comida casera congelada'],
  ['en:ice-creams', 'Helado de vainilla'],
  ['en:greek-style-yogurts', 'Yogur griego'],
  ['en:yogurts', 'Yogur natural'],
  ['en:fermented-milk', 'Kéfir'],
  ['en:desserts', 'Natillas'],
  ['en:fresh-cream', 'Nata para cocinar'],
  ['en:creams', 'Nata para cocinar'],
  ['en:butters', 'Mantequilla'],
  ['en:margarines', 'Margarina'],
  ['en:fresh-cheeses', 'Queso fresco'],
  ['en:cheeses', 'Queso semicurado'],
  ['en:plant-based-milk-alternatives', 'Bebida de avena'],
  ['en:milks', 'Leche entera'],
  ['en:eggs', 'Huevos'],
  ['en:hams', 'Jamón cocido'],
  ['en:cured-hams', 'Jamón serrano'],
  ['en:sausages', 'Salchichas Frankfurt'],
  ['en:chorizos', 'Chorizo'],
  ['en:prepared-meats', 'Jamón cocido'],
  ['en:smoked-fishes', 'Salmón ahumado'],
  ['en:canned-fishes', 'Atún en lata'],
  ['en:fishes', 'Pescado limpio'],
  ['en:seafood', 'Gambas'],
  ['en:poultries', 'Pechuga de pollo'],
  ['en:meats', 'Filete de ternera'],
  ['en:salads', 'Ensalada preparada'],
  ['en:meals', 'Lasaña refrigerada'],
  ['en:pizzas', 'Pizza fresca'],
  ['en:fresh-pastas', 'Pasta fresca'],
  ['en:pastas', 'Macarrones'],
  ['en:rices', 'Arroz'],
  ['en:legumes', 'Lentejas'],
  ['en:canned-vegetables', 'Maíz dulce en lata'],
  ['en:canned-foods', 'Tomate triturado'],
  ['en:soups', 'Caldo en brick'],
  ['en:sauces', 'Salsa boloñesa'],
  ['en:condiments', 'Mostaza'],
  ['en:jams', 'Mermelada'],
  ['en:honeys', 'Miel'],
  ['en:spreads', 'Crema de cacao'],
  ['en:breakfast-cereals', 'Cereales'],
  ['en:biscuits', 'Galletas'],
  ['en:cakes', 'Bizcocho envasado'],
  ['en:viennoiseries', 'Croissants envasados'],
  ['en:sliced-breads', 'Pan de molde'],
  ['en:breads', 'Pan'],
  ['en:chocolates', 'Chocolate'],
  ['en:candies', 'Caramelos'],
  ['en:confectioneries', 'Gominolas'],
  ['en:chips-and-fries', 'Patatas fritas'],
  ['en:salty-snacks', 'Snacks variados'],
  ['en:nuts', 'Cóctel de frutos secos'],
  ['en:dried-fruits', 'Fruta deshidratada'],
  ['en:olive-oils', 'Aceite de oliva'],
  ['en:vegetable-oils', 'Aceite de girasol'],
  ['en:vinegars', 'Vinagre'],
  ['en:spices', 'Pimienta negra'],
  ['en:coffees', 'Café molido'],
  ['en:teas', 'Té'],
  ['en:fruit-juices', 'Zumo de naranja'],
  ['en:beers', 'Cerveza'],
  ['en:wines', 'Vino tinto'],
  ['en:spirits', 'Ginebra'],
  ['en:sodas', 'Refresco de cola'],
  ['en:waters', 'Agua'],
  ['en:beverages', 'Refresco de cola'],
  ['en:baby-foods', 'Comida de bebé'],
  ['en:fresh-vegetables', 'Verduras troceadas'],
  ['en:fresh-fruits', 'Fruta troceada'],
];

// Límite propio, un poco por debajo del de Open Food Facts (15 lecturas por minuto).
const consultas: number[] = [];
const cache = new Map<string, ProductoEscaneado | null>();

export class LimiteConsultas extends Error {}

/** Busca un producto por su código de barras. Devuelve null si Open Food Facts no lo tiene. */
export async function buscarPorCodigo(codigo: string): Promise<ProductoEscaneado | null> {
  if (cache.has(codigo)) return cache.get(codigo)!;

  const ahora = Date.now();
  while (consultas.length && ahora - consultas[0] > 60_000) consultas.shift();
  if (consultas.length >= 12) {
    throw new LimiteConsultas('Has escaneado muchos productos seguidos. Espera un minuto o escribe el nombre.');
  }
  consultas.push(ahora);

  const respuesta = await fetch(
    `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(codigo)}?fields=${CAMPOS}&lc=es`,
    { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } },
  );
  if (respuesta.status === 404) {
    cache.set(codigo, null);
    return null;
  }
  if (!respuesta.ok) throw new Error(`Open Food Facts no responde (${respuesta.status}). Inténtalo en un rato.`);

  const datos = (await respuesta.json()) as { status?: number | string; product?: Record<string, unknown> };
  const p = datos.product;
  const encontrado = datos.status === 1 || datos.status === 'success' || datos.status === 'success_with_warnings';
  if (!p || !encontrado) {
    cache.set(codigo, null);
    return null;
  }

  const texto = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
  const nombre = texto(p.product_name_es) ?? texto(p.product_name) ?? texto(p.generic_name_es);
  if (!nombre) {
    cache.set(codigo, null);
    return null;
  }
  const marca = texto(p.brands)?.split(',')[0]?.trim();
  const etiquetas = Array.isArray(p.categories_tags) ? (p.categories_tags as unknown[]).map(String) : [];

  const referencia = estimar(nombre, texto(p.generic_name_es), etiquetas);
  const resultado: ProductoEscaneado = {
    codigo,
    nombre,
    marca,
    cantidad: texto(p.quantity),
    categoria: referencia?.categoria ?? 'otros',
    dias: referencia?.dias ?? seccion('otros')!.dias,
    conservacion: referencia?.conservacion ?? 'despensa',
    referencia: referencia?.nombre,
  };
  cache.set(codigo, resultado);
  return resultado;
}

function estimar(nombre: string, generico: string | undefined, etiquetas: string[]): Alimento | undefined {
  const porNombre = identificar(nombre) ?? (generico ? identificar(generico) : undefined);
  // Lo congelado manda sobre el nombre: «Merluza» congelada no dura un día.
  const congelado = etiquetas.includes('en:frozen-foods') || etiquetas.includes('en:frozen');
  if (porNombre && (!congelado || porNombre.conservacion === 'congelador')) return porNombre;
  // Las etiquetas vienen de la más general a la más concreta: miramos de la más concreta hacia atrás.
  for (const etiqueta of [...etiquetas].reverse()) {
    const par = POR_ETIQUETA.find(([e]) => etiqueta === e || (e === 'en:frozen' && etiqueta === 'en:frozen-foods'));
    if (par) return identificar(par[1]);
  }
  return porNombre;
}
