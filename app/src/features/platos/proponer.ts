import { contienePalabra, normalizar } from '../nevera/caducidad';
import { diasHasta, hoyISO } from '../nevera/fechas';
import type { Producto } from '../nevera/tipos';
import { ajustePorMomento, momentosDe, type Momento } from './momentos';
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
/**
 * Palabras que marcan un producto elaborado: «yogur de fresa» no cuenta como fresas
 * ni «caldo de pollo» como pollo, salvo que el ingrediente sea justo eso.
 */
const ELABORADOS = [
  'yogur',
  'batido',
  'mermelada',
  'helado',
  'zumo',
  'refresco',
  'gominola',
  'galleta',
  'caramelo',
  'caldo',
  'sopa',
  'pate',
  'salsa',
  'croqueta',
  'nugget',
  'crema de',
  'sabor',
  'aroma',
  'harina',
  'pizza',
  'lasana',
  'canelon',
  'empanada',
  'precocinad',
  'preparad',
];

function cuenta(nombre: string, clave: string, ingrediente: Ingrediente): boolean {
  if (!contienePalabra(nombre, clave)) return false;
  if (ingrediente.excluir?.some((x) => nombre.includes(x) && !clave.includes(x))) return false;
  const propio = normalizar(`${ingrediente.nombre} ${ingrediente.claves.join(' ')}`);
  return !ELABORADOS.some((x) => nombre.includes(x) && !propio.includes(x));
}

function buscador(productos: Producto[]) {
  const nombres = productos.map((p) => ({
    producto: p,
    nombre: normalizar(p.nombre),
  }));
  const cache = new Map<Ingrediente, Producto | null>();
  return (ingrediente: Ingrediente): Producto | undefined => {
    let encontrado = cache.get(ingrediente);
    if (encontrado === undefined) {
      encontrado = null;
      for (const clave of ingrediente.claves) {
        const n = nombres.find((x) => cuenta(x.nombre, clave, ingrediente));
        if (n) {
          encontrado = n.producto;
          break;
        }
      }
      cache.set(ingrediente, encontrado);
    }
    return encontrado ?? undefined;
  };
}

/** Peso de un producto según lo que le queda: lo que caduca antes pesa mucho más. */
function urgencia(dias: number): number {
  if (dias < 0) return 0; // ya caducado: no lo proponemos para cocinar
  return 1 + Math.max(0, 7 - dias) * 2;
}

/** Formas de pasta que se pueden cambiar entre sí sin tocar la receta. */
const FORMAS: { palabra: string; nombre: string; femenino: boolean }[] = [
  { palabra: 'macarron', nombre: 'Macarrones', femenino: false },
  { palabra: 'espagueti', nombre: 'Espaguetis', femenino: false },
  { palabra: 'spaghetti', nombre: 'Espaguetis', femenino: false },
  { palabra: 'tallarin', nombre: 'Tallarines', femenino: false },
  { palabra: 'pluma', nombre: 'Plumas', femenino: true },
  { palabra: 'penne', nombre: 'Penne', femenino: false },
  { palabra: 'helice', nombre: 'Hélices', femenino: true },
  { palabra: 'espiral', nombre: 'Espirales', femenino: true },
  { palabra: 'fusilli', nombre: 'Fusilli', femenino: false },
  { palabra: 'lazo', nombre: 'Lazos', femenino: false },
  { palabra: 'rigatoni', nombre: 'Rigatoni', femenino: false },
  { palabra: 'linguine', nombre: 'Linguine', femenino: false },
  { palabra: 'tagliatelle', nombre: 'Tagliatelle', femenino: false },
  { palabra: 'farfalle', nombre: 'Farfalle', femenino: false },
  { palabra: 'pajarita', nombre: 'Pajaritas', femenino: true },
  { palabra: 'bucatini', nombre: 'Bucatini', femenino: false },
  { palabra: 'fettuccine', nombre: 'Fettuccine', femenino: false },
];
const ARRANQUE_PASTA = /^(Macarrones|Espaguetis|Pasta)( (?:con|a la|al|a los|aglio)\b.*)$/;

/**
 * Si la receta pide pasta y en la nevera hay una forma concreta, el plato se llama como lo que tienes:
 * con macarrones, «Macarrones a la boloñesa» en vez de «Espaguetis a la boloñesa».
 * Los pasos hablan de «la pasta», así que no cambian.
 */
function conTuPasta(receta: Receta, ingredientes: IngredienteEnPlato[]): Receta {
  const pasta = ingredientes.find((i) => i.claves.includes('macarron') && !!i.producto);
  const m = pasta?.producto && receta.nombre.match(ARRANQUE_PASTA);
  if (!pasta?.producto || !m) return receta;
  const producto = normalizar(pasta.producto.nombre);
  const forma = FORMAS.find((f) => contienePalabra(producto, f.palabra));
  if (!forma || normalizar(m[1]).startsWith(forma.palabra)) return receta;
  return { ...receta, nombre: `${forma.nombre}${m[2]}` };
}

/**
 * Elige los `cuantos` platos que mejor aprovechan lo que caduca antes.
 * Evita repetir el mismo producto más urgente en todas las tarjetas.
 */
export function proponerPlatos(
  productos: Producto[],
  cuantos = 3,
  hoy: string = hoyISO(),
  momento?: Momento,
): PlatoPropuesto[] {
  const vigentes = [...productos]
    .filter((p) => diasHasta(p.fechaCaducidad, hoy) >= 0)
    .sort((a, b) => a.fechaCaducidad.localeCompare(b.fechaCaducidad));

  if (vigentes.length === 0) return [];
  const buscarProducto = buscador(vigentes);

  const candidatos: PlatoPropuesto[] = [];
  for (const receta of RECETAS) {
    if (momento && !momentosDe(receta).includes(momento)) continue;
    // Descarte rápido: si no usa nada de la nevera, no es candidata.
    if (!receta.ingredientes.some((ing) => !ing.basico && buscarProducto(ing))) continue;
    const ingredientes: IngredienteEnPlato[] = receta.ingredientes.map((ing) => {
      if (ing.basico) return ing;
      const producto = buscarProducto(ing);
      // Si lo tienes, la línea dice lo que tienes: «Lomo de merluza», «Macarrones», «Pimiento verde».
      return producto
        ? {
            ...ing,
            nombre: producto.nombre,
            producto,
            diasRestantes: diasHasta(producto.fechaCaducidad, hoy),
          }
        : ing;
    });
    const aprovecha = ingredientes
      .filter(
        (
          i,
        ): i is IngredienteEnPlato & {
          producto: Producto;
          diasRestantes: number;
        } => !!i.producto,
      )
      .map((i) => ({ producto: i.producto, diasRestantes: i.diasRestantes }))
      .sort((a, b) => a.diasRestantes - b.diasRestantes);
    const faltan = ingredientes.filter((i) => !i.basico && !i.producto).length;
    // Un mismo producto puede cubrir dos ingredientes (p. ej. «tomate» y «tomate cherry»): cuenta una vez.
    const unicos = aprovecha.filter((a, i) => aprovecha.findIndex((b) => b.producto.id === a.producto.id) === i);
    // Premia usar juntos varios productos de la nevera y castiga lo que hay que comprar.
    const puntuacion =
      unicos.reduce((s, a) => s + urgencia(a.diasRestantes), 0) +
      (unicos.length - 1) * 5 -
      faltan * 2 +
      (momento ? ajustePorMomento(receta, momento) : 0);
    if (unicos.length > 0)
      candidatos.push({
        receta: conTuPasta(receta, ingredientes),
        ingredientes,
        aprovecha: unicos,
        puntuacion,
      });
  }

  candidatos.sort((a, b) => b.puntuacion - a.puntuacion);

  // La cena no repite los platos que ya salen para la comida.
  if (momento === 'cena') {
    const deComida = new Set(
      proponerPlatos(productos, cuantos, hoy, 'comida').map((p) => p.receta.familia ?? p.receta.id),
    );
    for (const c of candidatos) if (deComida.has(c.receta.familia ?? c.receta.id)) c.puntuacion -= 100;
    candidatos.sort((a, b) => b.puntuacion - a.puntuacion);
  }

  const elegidos: PlatoPropuesto[] = [];
  const usados = new Map<string, number>();
  const familias = new Set<string>();
  const firmas = new Set<string>();
  while (elegidos.length < cuantos && candidatos.length > 0) {
    // Penaliza platos cuyos productos ya salen en otras tarjetas, para repartir.
    let mejor = 0;
    let mejorValor = -Infinity;
    candidatos.forEach((c, i) => {
      const repetidos = c.aprovecha.reduce((s, a) => s + (usados.get(a.producto.id) ?? 0), 0);
      // No proponer a la vez una receta y su variante (pollo al curry y pavo al curry).
      const mismaFamilia = familias.has(c.receta.familia ?? c.receta.id) ? 100 : 0;
      // Dos platos con exactamente los mismos productos (boloñesa y macarrones con carne) se parecen demasiado.
      const firma = c.aprovecha
        .map((a) => a.producto.id)
        .sort()
        .join();
      const mismaCombinacion = firmas.has(firma) ? 40 : 0;
      const valor = c.puntuacion - repetidos * 4 - mismaFamilia - mismaCombinacion;
      if (valor > mejorValor) {
        mejorValor = valor;
        mejor = i;
      }
    });
    const [elegido] = candidatos.splice(mejor, 1);
    elegido.aprovecha.forEach((a) => usados.set(a.producto.id, (usados.get(a.producto.id) ?? 0) + 1));
    familias.add(elegido.receta.familia ?? elegido.receta.id);
    firmas.add(
      elegido.aprovecha
        .map((a) => a.producto.id)
        .sort()
        .join(),
    );
    elegidos.push(elegido);
  }
  return elegidos;
}

export function cantidadParaRaciones(ing: Ingrediente, raciones: number): string {
  const total = ing.porRacion * raciones;
  const redondeado = total >= 10 ? Math.round(total) : Math.round(total * 4) / 4;
  return `${String(redondeado).replace('.', ',')} ${unidadPara(ing.unidad, redondeado)}`;
}

const SIN_PLURAL = new Set(['g', 'kg', 'ml', 'l']);

/** «1 pizca», «2 pizcas», «1 cda», «3 cdas», «0,5 ud». */
export function unidadPara(unidad: string, cantidad: number): string {
  if (SIN_PLURAL.has(unidad)) return unidad;
  const singular = unidad.endsWith('des') ? unidad.slice(0, -2) : unidad.endsWith('s') ? unidad.slice(0, -1) : unidad;
  if (cantidad <= 1) return singular;
  return /[aeiou]$/.test(singular)
    ? `${singular}s`
    : `${singular}${singular.endsWith('d') && singular.length > 2 ? 'es' : 's'}`;
}
