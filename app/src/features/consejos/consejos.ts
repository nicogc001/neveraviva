import { contienePalabra, normalizar } from '../nevera/caducidad';
import type { Categoria, Producto } from '../nevera/tipos';

export type TipoConsejo = 'conservar' | 'aprovechar' | 'cocinar' | 'seguridad';

export type Consejo = {
  tipo: TipoConsejo;
  texto: string;
};

export const ICONO_CONSEJO: Record<TipoConsejo, string> = {
  conservar: '🧊',
  aprovechar: '♻️',
  cocinar: '👩‍🍳',
  seguridad: '⚠️',
};

/**
 * Consejos por producto (palabra clave sin tildes). Los de conservación y seguridad siguen las
 * recomendaciones de la AESAN (Agencia Española de Seguridad Alimentaria y Nutrición) y la EFSA.
 * Revisar con un experto antes de la salida pública.
 */
const POR_PRODUCTO: Record<string, Consejo[]> = {
  pollo: [
    { tipo: 'seguridad', texto: 'No laves el pollo crudo: el agua salpica las bacterias por la cocina. Cocinarlo bien ya las elimina.' },
    { tipo: 'cocinar', texto: 'Para que la pechuga no quede seca, aplánala un poco y no la pases de punto: está lista cuando el centro deja de estar rosado.' },
    { tipo: 'conservar', texto: 'Si no lo vas a cocinar en un par de días, congélalo hoy en porciones: luego lo descongelas en la nevera la noche antes.' },
  ],
  salmon: [
    { tipo: 'seguridad', texto: 'Si lo vas a comer crudo o poco hecho (tartar, sushi, marinado), congélalo antes al menos 5 días a −20 °C para evitar el anisakis.' },
    { tipo: 'cocinar', texto: 'Empieza el salmón por el lado de la piel y no lo muevas: se despega solo cuando está crujiente.' },
  ],
  pescado: [
    { tipo: 'conservar', texto: 'El pescado fresco aguanta muy poco: guárdalo en la parte más fría de la nevera y cocínalo en uno o dos días.' },
  ],
  huevo: [
    { tipo: 'seguridad', texto: 'No laves los huevos antes de guardarlos: la cáscara pierde su capa protectora. Guárdalos en la nevera, en su caja.' },
    { tipo: 'cocinar', texto: 'Huevo cocido perfecto: 10 minutos desde que el agua hierve y luego a agua fría para que se pele fácil.' },
    { tipo: 'aprovechar', texto: '¿Dudas si un huevo está bien? Mira la fecha de consumo preferente de la caja; si ya pasó, úsalo solo bien cocinado.' },
  ],
  tomate: [
    { tipo: 'conservar', texto: 'Los tomates saben más fuera de la nevera. Mételos solo cuando estén ya muy maduros para que aguanten unos días más.' },
    { tipo: 'aprovechar', texto: 'Tomates blandos = sofrito o salmorejo perfectos. Rállalos y congela la pulpa en cubitos.' },
  ],
  lechuga: [
    { tipo: 'conservar', texto: 'Guarda la lechuga seca, envuelta en papel de cocina dentro de una bolsa o táper: el exceso de humedad es lo que la pudre.' },
    { tipo: 'aprovechar', texto: 'Si se ha puesto mustia, déjala 10 minutos en agua muy fría y recupera la textura.' },
  ],
  calabacin: [
    { tipo: 'aprovechar', texto: 'Un calabacín algo blando sigue siendo perfecto para crema, tortilla o bizcocho.' },
    { tipo: 'cocinar', texto: 'Para que el calabacín a la plancha no suelte agua, sálalo al final y con el fuego bien fuerte.' },
  ],
  cebolla: [
    { tipo: 'conservar', texto: 'Guarda cebollas y patatas por separado: juntas se estropean antes. Las dos, en un sitio fresco, seco y oscuro.' },
    { tipo: 'cocinar', texto: 'Para no llorar, enfría la cebolla 10 minutos en la nevera y usa un cuchillo bien afilado.' },
  ],
  patata: [
    { tipo: 'seguridad', texto: 'Si una patata tiene zonas verdes o brotes, quítalos bien: contienen solanina. Si está muy verde, mejor desecharla.' },
  ],
  leche: [
    { tipo: 'conservar', texto: 'Una vez abierta, la leche se guarda en la nevera y se toma en unos 3 días, aunque la fecha del envase sea más larga.' },
    { tipo: 'aprovechar', texto: '¿Leche a punto de caducar? Bechamel, natillas, tortitas o un batido.' },
  ],
  yogur: [
    { tipo: 'aprovechar', texto: 'El yogur natural sustituye a la nata en salsas frías y a parte del aceite en bizcochos.' },
    { tipo: 'conservar', texto: 'Muchos yogures llevan «consumo preferente»: pasada la fecha pueden estar bien si el envase está intacto y huelen y saben normal.' },
  ],
  queso: [
    { tipo: 'conservar', texto: 'Envuelve el queso en papel de horno o encerado, no en film: así respira y no se humedece.' },
    { tipo: 'aprovechar', texto: 'Los restos de quesos distintos hacen una salsa estupenda para pasta.' },
  ],
  pan: [
    { tipo: 'conservar', texto: 'El pan se pone duro antes en la nevera. Si no te lo vas a acabar, córtalo y congélalo: se tuesta directamente del congelador.' },
    { tipo: 'aprovechar', texto: 'Pan duro = torrijas, migas, picatostes, pan rallado o salmorejo.' },
  ],
  platano: [
    { tipo: 'conservar', texto: 'Los plátanos, fuera de la nevera y separados del resto de fruta: desprenden etileno y hacen madurar lo que tienen al lado.' },
    { tipo: 'aprovechar', texto: 'Plátano con motas negras = más dulce. Perfecto para batidos, bizcocho o pelado y congelado para un «helado» instantáneo.' },
  ],
  arroz: [
    { tipo: 'seguridad', texto: 'El arroz cocido sobrante, a la nevera cuanto antes (no lo dejes horas a temperatura ambiente) y tómalo en un día.' },
    { tipo: 'aprovechar', texto: 'El arroz del día anterior es el mejor para arroz frito: está más seco y no se apelmaza.' },
  ],
  pasta: [
    { tipo: 'cocinar', texto: 'Guarda un vaso del agua de cocer la pasta: con su almidón la salsa liga y queda cremosa.' },
  ],
  macarron: [
    { tipo: 'cocinar', texto: 'Guarda un vaso del agua de cocer la pasta: con su almidón la salsa liga y queda cremosa.' },
  ],
};

const POR_CATEGORIA: Partial<Record<Categoria, Consejo[]>> = {
  carne: [
    { tipo: 'seguridad', texto: 'Descongela la carne en la nevera, nunca en la encimera, y no la vuelvas a congelar cruda una vez descongelada.' },
  ],
  verdura: [
    { tipo: 'aprovechar', texto: 'Las verduras que se están poniendo feas son perfectas para una crema o un caldo. Las peladuras limpias, también.' },
  ],
  fruta: [
    { tipo: 'aprovechar', texto: 'Fruta muy madura: córtala y congélala para batidos, o hazla compota en 10 minutos.' },
  ],
  congelado: [
    { tipo: 'conservar', texto: 'Apunta la fecha en lo que congelas. En casa, lo ideal es consumirlo en unos meses aunque siga siendo seguro más tiempo.' },
  ],
};

/** Consejos generales que valen siempre. */
const GENERALES: Consejo[] = [
  { tipo: 'conservar', texto: 'Coloca delante lo que caduca antes y detrás lo nuevo: en hostelería lo llaman «primero en entrar, primero en salir».' },
  { tipo: 'seguridad', texto: '«Fecha de caducidad» es límite de seguridad: no lo consumas después. «Consumo preferente» es calidad: suele estar bien unos días más.' },
  { tipo: 'conservar', texto: 'La nevera debe estar a unos 4 °C o menos. La puerta es la zona más templada: mejor para bebidas y salsas que para leche o carne.' },
  { tipo: 'seguridad', texto: 'Las sobras, a la nevera en menos de 2 horas y en recipientes cerrados. Tómalas en unos 2–3 días.' },
  { tipo: 'aprovechar', texto: 'Un día a la semana de «limpia-nevera» (tortilla, arroz, wok o pizza con lo que quede) ahorra mucha comida.' },
];

export const CURIOSIDADES: string[] = [
  'En España se tiran más de 1.000 millones de kilos de comida al año en los hogares, según el Ministerio de Agricultura.',
  'La miel bien cerrada prácticamente no caduca: se han encontrado tarros comestibles en tumbas del antiguo Egipto.',
  'Los plátanos son ligeramente radiactivos por su potasio, aunque haría falta comer millones a la vez para notarlo.',
  'El tomate llegó a Europa desde América en el siglo XVI y durante años se cultivó solo como planta ornamental.',
  'Las zanahorias eran moradas o amarillas: las naranjas se popularizaron en los Países Bajos en el siglo XVII.',
  'Un huevo fresco se hunde en agua; uno viejo flota, porque la cámara de aire crece con el tiempo.',
  'El arroz es el alimento básico de más de la mitad de la población mundial.',
  'La sal fue tan valiosa en la antigua Roma que, según la tradición, de ella viene la palabra «salario».',
  'El aguacate madura fuera del árbol, no en él: por eso se cosecha duro.',
  'El salmorejo nació para aprovechar el pan duro: es una receta de aprovechamiento de toda la vida.',
];

function claveDe(producto: Producto): string | undefined {
  const nombre = normalizar(producto.nombre);
  return Object.keys(POR_PRODUCTO).find((clave) => contienePalabra(nombre, clave));
}

/** Consejos que aplican a un producto: primero los suyos propios, después los de su categoría. */
export function consejosDe(producto: Producto): Consejo[] {
  const clave = claveDe(producto);
  return [...(clave ? POR_PRODUCTO[clave] : []), ...(POR_CATEGORIA[producto.categoria] ?? [])];
}

/** Número que cambia cada día, para rotar consejos y curiosidades sin aleatoriedad. */
export function semillaDelDia(fecha: Date = new Date()): number {
  return Math.floor((fecha.getTime() - fecha.getTimezoneOffset() * 60_000) / 86_400_000);
}

function elegir<T>(lista: T[], semilla: number): T | undefined {
  return lista.length ? lista[((semilla % lista.length) + lista.length) % lista.length] : undefined;
}

/**
 * Consejo del día: si hay algo a punto de caducar, un consejo sobre eso; si no, uno general.
 * `productos` debe venir ordenado por fecha de caducidad.
 */
export function consejoDelDia(productos: Producto[], semilla: number = semillaDelDia()): { consejo: Consejo; producto?: Producto } {
  for (const producto of productos.slice(0, 3)) {
    const consejo = elegir(consejosDe(producto), semilla);
    if (consejo) return { consejo, producto };
  }
  return { consejo: elegir(GENERALES, semilla)! };
}

export function curiosidadDelDia(semilla: number = semillaDelDia()): string {
  return elegir(CURIOSIDADES, semilla)!;
}

/** Un consejo para un producto concreto, que rota cada día. */
export function consejoPara(producto: Producto, semilla: number = semillaDelDia()): Consejo | undefined {
  return elegir(consejosDe(producto), semilla);
}
