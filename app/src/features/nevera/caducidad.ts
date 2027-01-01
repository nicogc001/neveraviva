import { identificar } from '../alimentos/catalogo';
import { hoyISO, sumarDias } from './fechas';
import { normalizar } from './texto';
import type { Categoria, Conservacion, Producto, ProductoLeido } from './tipos';

/**
 * Tabla propia de días de conservación por categoría (producto fresco, recién comprado).
 * Es una estimación orientativa: la app siempre la muestra como tal y el usuario puede corregirla.
 */
const POR_CATEGORIA: Record<Categoria, { dias: number; conservacion: Conservacion }> = {
  carne: { dias: 2, conservacion: 'nevera' },
  pescado: { dias: 1, conservacion: 'nevera' },
  embutido: { dias: 7, conservacion: 'nevera' },
  lacteos: { dias: 7, conservacion: 'nevera' },
  huevos: { dias: 21, conservacion: 'nevera' },
  verdura: { dias: 5, conservacion: 'nevera' },
  fruta: { dias: 6, conservacion: 'nevera' },
  pan: { dias: 2, conservacion: 'despensa' },
  congelado: { dias: 90, conservacion: 'congelador' },
  despensa: { dias: 180, conservacion: 'despensa' },
  bebida: { dias: 120, conservacion: 'despensa' },
  otros: { dias: 7, conservacion: 'nevera' },
};

/** Ajustes por palabra clave del nombre, que ganan a la categoría. */
const POR_PALABRA: { palabra: string; dias: number; conservacion?: Conservacion }[] = [
  { palabra: 'carne picada', dias: 1 },
  { palabra: 'yogur', dias: 14 },
  { palabra: 'queso', dias: 21 },
  { palabra: 'leche', dias: 5 },
  { palabra: 'lechuga', dias: 4 },
  { palabra: 'espinaca', dias: 3 },
  { palabra: 'tomate', dias: 6 },
  { palabra: 'zanahoria', dias: 14 },
  { palabra: 'cebolla', dias: 21, conservacion: 'despensa' },
  { palabra: 'patata', dias: 21, conservacion: 'despensa' },
  { palabra: 'ajo', dias: 30, conservacion: 'despensa' },
  { palabra: 'platano', dias: 5, conservacion: 'despensa' },
  { palabra: 'manzana', dias: 20 },
  { palabra: 'naranja', dias: 14, conservacion: 'despensa' },
  { palabra: 'pan de molde', dias: 7 },
];

export { normalizar };

/** true si `palabra` aparece como palabra entera (admite plural) en `texto` ya normalizado: «leche» no casa con «lechuga». */
export function contienePalabra(texto: string, palabra: string): boolean {
  return new RegExp(`\\b${palabra}(s|es)?\\b`).test(texto);
}

/**
 * Días y lugar de conservación estimados. Primero busca el alimento en el catálogo propio;
 * si no lo encuentra, usa la categoría con ajustes por palabra clave.
 */
export function estimarConservacion(producto: ProductoLeido): { dias: number; conservacion: Conservacion } {
  const delCatalogo = identificar(producto.nombre);
  if (delCatalogo) return { dias: delCatalogo.dias, conservacion: delCatalogo.conservacion };
  return estimarPorCategoria(producto);
}

export function estimarPorCategoria(producto: ProductoLeido): { dias: number; conservacion: Conservacion } {
  const base = POR_CATEGORIA[producto.categoria] ?? POR_CATEGORIA.otros;
  const nombre = normalizar(producto.nombre);
  const ajuste = POR_PALABRA.find((a) => contienePalabra(nombre, a.palabra));
  if (!ajuste) return base;
  return { dias: ajuste.dias, conservacion: ajuste.conservacion ?? base.conservacion };
}

let contador = 0;
function nuevoId(): string {
  contador += 1;
  return `${Date.now().toString(36)}-${contador}`;
}

/** Crea un producto con días ya conocidos (p. ej. elegido del catálogo). */
export function aProducto(
  leido: ProductoLeido,
  conservacionConocida?: { dias: number; conservacion: Conservacion },
  fechaCompra: string = hoyISO(),
): Producto {
  const { dias, conservacion } = conservacionConocida ?? estimarConservacion(leido);
  return {
    ...leido,
    id: nuevoId(),
    conservacion,
    fechaCompra,
    fechaCaducidad: sumarDias(fechaCompra, dias),
    estimada: true,
  };
}

/** Convierte lo leído del ticket en productos con fecha de caducidad estimada. */
export function aProductos(leidos: ProductoLeido[], fechaCompra: string = hoyISO()): Producto[] {
  return leidos.map((leido) => aProducto(leido, undefined, fechaCompra));
}
