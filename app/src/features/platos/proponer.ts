import { contienePalabra, normalizar } from '../nevera/caducidad';
import { diasHasta, hoyISO } from '../nevera/fechas';
import type { Producto } from '../nevera/tipos';
import { RECETAS, type Ingrediente, type Receta } from './recetas';

export type IngredienteEnPlato = Ingrediente & {
  /** Producto de la nevera que lo cubre, si lo hay. */
  producto?: Producto;
  diasRestantes?: number;
};

export type PlatoPropuesto = {
  receta: Receta;
  ingredientes: IngredienteEnPlato[];
  /** Productos de la nevera que aprovecha, ordenados por urgencia. */
  aprovecha: { producto: Producto; diasRestantes: number }[];
  puntuacion: number;
};

/**
 * Con más de mil recetas, buscar cada ingrediente en la nevera producto a producto es lento.
 * Calculamos una sola vez qué producto (el más urgente) cubre cada clave.
 */
function buscador(productos: Producto[]) {
  const nombres = productos.map((p) => ({ producto: p, nombre: normalizar(p.nombre) }));
  const porClave = new Map<string, Producto | null>();
  const deClave = (clave: string): Producto | null => {
    let encontrado = porClave.get(clave);
    if (encontrado === undefined) {
      encontrado = nombres.find((n) => contienePalabra(n.nombre, clave))?.producto ?? null;
      porClave.set(clave, encontrado);
    }
    return encontrado;
  };
  return (ingrediente: Ingrediente): Producto | undefined => {
    for (const clave of ingrediente.claves) {
      const p = deClave(clave);
      if (p) return p;
    }
    return undefined;
  };
}

/** Peso de un producto según lo que le queda: lo que caduca antes pesa mucho más. */
function urgencia(dias: number): number {
  if (dias < 0) return 0; // ya caducado: no lo proponemos para cocinar
  return 1 + Math.max(0, 7 - dias) * 2;
}

/**
 * Elige los `cuantos` platos que mejor aprovechan lo que caduca antes.
 * Evita repetir el mismo producto más urgente en todas las tarjetas.
 */
export function proponerPlatos(productos: Producto[], cuantos = 3, hoy: string = hoyISO()): PlatoPropuesto[] {
  const vigentes = [...productos]
    .filter((p) => diasHasta(p.fechaCaducidad, hoy) >= 0)
    .sort((a, b) => a.fechaCaducidad.localeCompare(b.fechaCaducidad));

  if (vigentes.length === 0) return [];
  const buscarProducto = buscador(vigentes);

  const candidatos: PlatoPropuesto[] = [];
  for (const receta of RECETAS) {
    // Descarte rápido: si no usa nada de la nevera, no es candidata.
    if (!receta.ingredientes.some((ing) => !ing.basico && buscarProducto(ing))) continue;
    const ingredientes: IngredienteEnPlato[] = receta.ingredientes.map((ing) => {
      if (ing.basico) return ing;
      const producto = buscarProducto(ing);
      return producto ? { ...ing, producto, diasRestantes: diasHasta(producto.fechaCaducidad, hoy) } : ing;
    });
    const aprovecha = ingredientes
      .filter((i): i is IngredienteEnPlato & { producto: Producto; diasRestantes: number } => !!i.producto)
      .map((i) => ({ producto: i.producto, diasRestantes: i.diasRestantes }))
      .sort((a, b) => a.diasRestantes - b.diasRestantes);
    const faltan = ingredientes.filter((i) => !i.basico && !i.producto).length;
    // Un mismo producto puede cubrir dos ingredientes (p. ej. «tomate» y «tomate cherry»): cuenta una vez.
    const unicos = aprovecha.filter((a, i) => aprovecha.findIndex((b) => b.producto.id === a.producto.id) === i);
    const puntuacion = unicos.reduce((s, a) => s + urgencia(a.diasRestantes), 0) - faltan * 1.5;
    if (unicos.length > 0) candidatos.push({ receta, ingredientes, aprovecha: unicos, puntuacion });
  }

  candidatos.sort((a, b) => b.puntuacion - a.puntuacion);

  const elegidos: PlatoPropuesto[] = [];
  const usados = new Map<string, number>();
  const familias = new Set<string>();
  while (elegidos.length < cuantos && candidatos.length > 0) {
    // Penaliza platos cuyos productos ya salen en otras tarjetas, para repartir.
    let mejor = 0;
    let mejorValor = -Infinity;
    candidatos.forEach((c, i) => {
      const repetidos = c.aprovecha.reduce((s, a) => s + (usados.get(a.producto.id) ?? 0), 0);
      // No proponer a la vez una receta y su variante (pollo al curry y pavo al curry).
      const mismaFamilia = familias.has(c.receta.familia ?? c.receta.id) ? 100 : 0;
      const valor = c.puntuacion - repetidos * 4 - mismaFamilia;
      if (valor > mejorValor) {
        mejorValor = valor;
        mejor = i;
      }
    });
    const [elegido] = candidatos.splice(mejor, 1);
    elegido.aprovecha.forEach((a) => usados.set(a.producto.id, (usados.get(a.producto.id) ?? 0) + 1));
    familias.add(elegido.receta.familia ?? elegido.receta.id);
    elegidos.push(elegido);
  }
  return elegidos;
}

export function cantidadParaRaciones(ing: Ingrediente, raciones: number): string {
  const total = ing.porRacion * raciones;
  const redondeado = total >= 10 ? Math.round(total) : Math.round(total * 4) / 4;
  return `${String(redondeado).replace('.', ',')} ${ing.unidad}`;
}
