import { ESCRITAS } from './recetario';
import { conCorte } from './cortes';
import { INGREDIENTES } from './ingredientes';
import { generarVariantes } from './variantes';

export type Ingrediente = {
  nombre: string;
  /** Palabras (sin tildes) que, si aparecen en el nombre de un producto de la nevera, lo cuentan como este ingrediente. */
  claves: string[];
  /** Cantidad por ración. */
  porRacion: number;
  unidad: string;
  /** Básicos que se dan por supuestos en casa (aceite, sal...): no van a la lista de la compra. */
  basico?: boolean;
  /** Palabras (sin tildes) que, si están en el nombre del producto, impiden contarlo: «picada» no es un filete. */
  excluir?: string[];
};

export type Receta = {
  id: string;
  nombre: string;
  minutos: number;
  racionesBase: number;
  ingredientes: Ingrediente[];
  pasos: string[];
  /** Receta de la que sale esta variante (para no proponer dos de la misma familia a la vez). */
  familia?: string;
};

const aceite: Ingrediente = { nombre: 'Aceite de oliva', claves: ['aceite'], porRacion: 1, unidad: 'cda', basico: true };
const sal: Ingrediente = { nombre: 'Sal', claves: ['sal'], porRacion: 1, unidad: 'pizca', basico: true };

/** Las 12 recetas de la primera versión. */
const INICIALES: Receta[] = [
  {
    id: 'pollo-plancha-ensalada',
    nombre: 'Pollo a la plancha con ensalada',
    minutos: 20,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Pechuga de pollo', claves: ['pollo'], porRacion: 150, unidad: 'g' },
      { nombre: 'Lechuga', claves: ['lechuga', 'canonigo', 'rucula'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Tomate', claves: ['tomate'], porRacion: 1, unidad: 'ud' },
      aceite,
      sal,
    ],
    pasos: ['Haz el pollo a la plancha 5 min por lado.', 'Corta lechuga y tomate y aliña.', 'Sirve el pollo en tiras sobre la ensalada.'],
  },
  {
    id: 'salmon-horno-calabacin',
    nombre: 'Salmón al horno con calabacín',
    minutos: 25,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Salmón', claves: ['salmon'], porRacion: 1, unidad: 'lomo' },
      { nombre: 'Calabacín', claves: ['calabacin'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Limón', claves: ['limon'], porRacion: 0.25, unidad: 'ud' },
      aceite,
      sal,
    ],
    pasos: ['Precalienta el horno a 200 °C.', 'Pon el calabacín en rodajas y el salmón encima, con aceite y sal.', 'Hornea 15 min y sirve con limón.'],
  },
  {
    id: 'tortilla-calabacin',
    nombre: 'Tortilla de calabacín y cebolla',
    minutos: 25,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Huevos', claves: ['huevo'], porRacion: 2, unidad: 'ud' },
      { nombre: 'Calabacín', claves: ['calabacin'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Cebolla', claves: ['cebolla'], porRacion: 0.5, unidad: 'ud' },
      aceite,
      sal,
    ],
    pasos: ['Pocha cebolla y calabacín a fuego lento 10 min.', 'Mézclalo con los huevos batidos.', 'Cuaja la tortilla por los dos lados.'],
  },
  {
    id: 'macarrones-tomate-queso',
    nombre: 'Macarrones con tomate y queso',
    minutos: 20,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Macarrones', claves: ['macarron', 'pasta', 'espagueti'], porRacion: 90, unidad: 'g' },
      { nombre: 'Tomate', claves: ['tomate'], porRacion: 1.5, unidad: 'ud' },
      { nombre: 'Cebolla', claves: ['cebolla'], porRacion: 0.25, unidad: 'ud' },
      { nombre: 'Queso rallado', claves: ['queso'], porRacion: 20, unidad: 'g' },
      aceite,
      sal,
    ],
    pasos: ['Cuece la pasta.', 'Sofríe cebolla y tomate picados 10 min.', 'Mezcla y gratina con el queso.'],
  },
  {
    id: 'arroz-pollo-verduras',
    nombre: 'Arroz con pollo y verduras',
    minutos: 35,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Arroz', claves: ['arroz'], porRacion: 80, unidad: 'g' },
      { nombre: 'Pollo', claves: ['pollo'], porRacion: 120, unidad: 'g' },
      { nombre: 'Calabacín', claves: ['calabacin'], porRacion: 0.25, unidad: 'ud' },
      { nombre: 'Tomate', claves: ['tomate'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Cebolla', claves: ['cebolla'], porRacion: 0.25, unidad: 'ud' },
      aceite,
      sal,
    ],
    pasos: ['Dora el pollo troceado.', 'Añade las verduras picadas y sofríe.', 'Agrega el arroz y el doble de agua; 18 min a fuego medio.'],
  },
  {
    id: 'ensalada-huevo-atun',
    nombre: 'Ensalada completa con huevo',
    minutos: 15,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Lechuga', claves: ['lechuga', 'canonigo', 'rucula'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Tomate', claves: ['tomate'], porRacion: 1, unidad: 'ud' },
      { nombre: 'Huevos', claves: ['huevo'], porRacion: 1, unidad: 'ud' },
      { nombre: 'Atún en lata', claves: ['atun'], porRacion: 1, unidad: 'lata' },
      aceite,
      sal,
    ],
    pasos: ['Cuece los huevos 10 min.', 'Corta lechuga y tomate.', 'Junta todo con el atún y aliña.'],
  },
  {
    id: 'tostadas-tomate-huevo',
    nombre: 'Tostadas con tomate y huevo',
    minutos: 10,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Pan', claves: ['pan'], porRacion: 0.5, unidad: 'barra' },
      { nombre: 'Tomate', claves: ['tomate'], porRacion: 1, unidad: 'ud' },
      { nombre: 'Huevos', claves: ['huevo'], porRacion: 1, unidad: 'ud' },
      aceite,
      sal,
    ],
    pasos: ['Tuesta el pan.', 'Ralla el tomate por encima con aceite y sal.', 'Corona con un huevo a la plancha.'],
  },
  {
    id: 'crema-calabacin',
    nombre: 'Crema de calabacín',
    minutos: 25,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Calabacín', claves: ['calabacin'], porRacion: 1, unidad: 'ud' },
      { nombre: 'Cebolla', claves: ['cebolla'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Patata', claves: ['patata'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Queso', claves: ['queso'], porRacion: 15, unidad: 'g' },
      aceite,
      sal,
    ],
    pasos: ['Rehoga cebolla, calabacín y patata.', 'Cubre con agua y cuece 15 min.', 'Tritura con el queso.'],
  },
  {
    id: 'yogur-platano',
    nombre: 'Bol de yogur con plátano',
    minutos: 5,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Yogur natural', claves: ['yogur'], porRacion: 1, unidad: 'ud' },
      { nombre: 'Plátano', claves: ['platano'], porRacion: 1, unidad: 'ud' },
      { nombre: 'Copos de avena', claves: ['avena'], porRacion: 30, unidad: 'g' },
    ],
    pasos: ['Corta el plátano en rodajas.', 'Mézclalo con el yogur y la avena.'],
  },
  {
    id: 'batido-platano',
    nombre: 'Batido de plátano',
    minutos: 5,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Leche', claves: ['leche'], porRacion: 250, unidad: 'ml' },
      { nombre: 'Plátano', claves: ['platano'], porRacion: 1, unidad: 'ud' },
    ],
    pasos: ['Tritura la leche con el plátano maduro.', 'Sirve frío.'],
  },
  {
    id: 'pollo-salsa-yogur',
    nombre: 'Pollo con salsa de yogur y arroz',
    minutos: 30,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Pollo', claves: ['pollo'], porRacion: 150, unidad: 'g' },
      { nombre: 'Yogur natural', claves: ['yogur'], porRacion: 0.5, unidad: 'ud' },
      { nombre: 'Arroz', claves: ['arroz'], porRacion: 70, unidad: 'g' },
      { nombre: 'Cebolla', claves: ['cebolla'], porRacion: 0.25, unidad: 'ud' },
      aceite,
      sal,
    ],
    pasos: ['Cuece el arroz.', 'Dora el pollo con la cebolla.', 'Apaga el fuego y añade el yogur; sirve con el arroz.'],
  },
  {
    id: 'salmon-arroz',
    nombre: 'Bol de arroz con salmón',
    minutos: 25,
    racionesBase: 2,
    ingredientes: [
      { nombre: 'Salmón', claves: ['salmon'], porRacion: 1, unidad: 'lomo' },
      { nombre: 'Arroz', claves: ['arroz'], porRacion: 70, unidad: 'g' },
      { nombre: 'Lechuga', claves: ['lechuga'], porRacion: 0.25, unidad: 'ud' },
      { nombre: 'Salsa de soja', claves: ['soja'], porRacion: 1, unidad: 'cda' },
    ],
    pasos: ['Cuece el arroz.', 'Marca el salmón en la sartén.', 'Monta el bol con arroz, salmón y lechuga; aliña con soja.'],
  },
];

function normalNombre(t: string): string {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function sinRepetir(lista: Receta[]): Receta[] {
  const vistos = new Set<string>();
  return lista.filter((r) => {
    const clave = normalNombre(r.nombre);
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}

/** Recetas escritas a mano (las iniciales y el recetario). */
/** Las recetas iniciales llevan sus ingredientes a mano: toman las exclusiones del ingrediente equivalente. */
function conExclusiones(receta: Receta): Receta {
  const ingredientes = receta.ingredientes.map((ing) => {
    if (ing.basico || ing.excluir) return ing;
    const base =
      INGREDIENTES.find((b) => b.nombre === ing.nombre) ?? INGREDIENTES.find((b) => b.claves[0] === ing.claves[0]);
    return base?.excluir ? { ...ing, excluir: base.excluir } : ing;
  });
  return { ...receta, ingredientes };
}

export const RECETAS_ESCRITAS: Receta[] = sinRepetir([...INICIALES.map(conExclusiones), ...ESCRITAS]);

/** Todas: las escritas y sus variantes con ingredientes equivalentes. */
export const RECETAS: Receta[] = [...RECETAS_ESCRITAS, ...generarVariantes(RECETAS_ESCRITAS)].map(conCorte);
