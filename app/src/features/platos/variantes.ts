import { ing } from './ingredientes';
import type { Ingrediente, Receta } from './recetas';

/**
 * Variantes de las recetas escritas: cambia un ingrediente por otro equivalente
 * (pollo por pavo, merluza por bacalao, calabacín por berenjena…) y ajusta nombre y pasos.
 * Solo se hace cuando el ingrediente sale en el nombre del plato, para que el título no mienta.
 */
type Genero = 'm' | 'f';
type Miembro = { clave: string; palabra: string; genero: Genero; plural?: boolean; corta?: string };
type Grupo = Miembro[] & { solo?: RegExp };

const SOLO_FRUTA_FRESCA = /(batido|smoothie|yogur|bol|tostada|crepe|tortita|macedonia|ensalada|polo|helado|con nata|con zumo|gofre)/;

function solo(grupo: Miembro[], re: RegExp): Grupo {
  return Object.assign(grupo, { solo: re });
}

const m = (clave: string, palabra: string, genero: Genero, plural = false, corta?: string): Miembro => ({ clave, palabra, genero, plural, corta });

const GRUPOS: Grupo[] = [
  [m('pollo', 'pollo', 'm'), m('pechuga-pavo', 'pavo', 'm')],
  [m('pavo', 'pavo', 'm'), m('pollo', 'pollo', 'm')],
  [m('ternera', 'ternera', 'f'), m('cerdo', 'cerdo', 'm')],
  [m('ternera-guiso', 'ternera', 'f'), m('cordero', 'cordero', 'm'), m('cerdo', 'cerdo', 'm')],
  [m('merluza', 'merluza', 'f'), m('bacalao', 'bacalao', 'm'), m('lubina', 'lubina', 'f'), m('dorada', 'dorada', 'f'), m('rape', 'rape', 'm')],
  [m('bacalao', 'bacalao', 'm'), m('merluza', 'merluza', 'f')],
  [m('lubina', 'lubina', 'f'), m('dorada', 'dorada', 'f'), m('trucha', 'trucha', 'f')],
  [m('dorada', 'dorada', 'f'), m('lubina', 'lubina', 'f')],
  [m('salmon', 'salmón', 'm'), m('trucha', 'trucha', 'f'), m('atun-fresco', 'atún', 'm')],
  [m('emperador', 'emperador', 'm'), m('atun-fresco', 'atún', 'm'), m('salmon', 'salmón', 'm')],
  [m('gambas', 'gambas', 'f', true), m('langostinos', 'langostinos', 'm', true)],
  [m('langostinos', 'langostinos', 'm', true), m('gambas', 'gambas', 'f', true)],
  [m('calamar', 'calamar', 'm'), m('sepia', 'sepia', 'f')],
  [m('calamar', 'calamares', 'm', true), m('sepia', 'sepia', 'f')],
  [m('mejillones', 'mejillones', 'm', true), m('almejas', 'almejas', 'f', true)],
  [m('calabacin', 'calabacín', 'm'), m('berenjena', 'berenjena', 'f'), m('calabaza', 'calabaza', 'f')],
  [m('berenjena', 'berenjena', 'f'), m('calabacin', 'calabacín', 'm')],
  [m('espinacas', 'espinacas', 'f', true), m('acelgas', 'acelgas', 'f', true), m('kale', 'kale', 'm')],
  [m('acelgas', 'acelgas', 'f', true), m('espinacas', 'espinacas', 'f', true)],
  [m('brocoli', 'brócoli', 'm'), m('coliflor', 'coliflor', 'f')],
  [m('coliflor', 'coliflor', 'f'), m('brocoli', 'brócoli', 'm')],
  [m('calabaza', 'calabaza', 'f'), m('boniato', 'boniato', 'm'), m('zanahoria', 'zanahoria', 'f')],
  [m('champinones', 'champiñones', 'm', true), m('setas', 'setas', 'f', true)],
  [m('setas', 'setas', 'f', true), m('champinones', 'champiñones', 'm', true)],
  [m('judias-verdes', 'judías verdes', 'f', true, 'judías'), m('esparragos', 'espárragos', 'm', true)],
  [m('esparragos', 'espárragos trigueros', 'm', true, 'espárragos'), m('judias-verdes', 'judías verdes', 'f', true)],
  [m('puerro', 'puerro', 'm'), m('cebolleta', 'cebolleta', 'f')],
  [m('garbanzos', 'garbanzos', 'm', true), m('alubias', 'alubias', 'f', true), m('lentejas', 'lentejas', 'f', true)],
  [m('lentejas', 'lentejas', 'f', true), m('garbanzos', 'garbanzos', 'm', true)],
  [m('alubias', 'alubias', 'f', true), m('garbanzos', 'garbanzos', 'm', true)],
  [m('queso-cabra', 'queso de cabra', 'm'), m('feta', 'feta', 'm'), m('queso-azul', 'queso azul', 'm')],
  [m('feta', 'feta', 'm'), m('queso-cabra', 'queso de cabra', 'm')],
  [m('jamon', 'jamón', 'm'), m('bacon', 'beicon', 'm')],
  [m('chorizo', 'chorizo', 'm'), m('bacon', 'beicon', 'm')],
  [m('atun', 'atún', 'm'), m('caballa-lata', 'caballa', 'f'), m('salmon-ahumado', 'salmón ahumado', 'm')],
  solo([m('fresas', 'fresa', 'f'), m('mango', 'mango', 'm'), m('melocoton', 'melocotón', 'm'), m('frambuesas', 'frambuesa', 'f')], SOLO_FRUTA_FRESCA),
  solo([m('fresas', 'fresas', 'f', true), m('frambuesas', 'frambuesas', 'f', true), m('arandanos', 'arándanos', 'm', true)], SOLO_FRUTA_FRESCA),
  solo([m('platano', 'plátano', 'm'), m('mango', 'mango', 'm'), m('pera', 'pera', 'f')], SOLO_FRUTA_FRESCA),
  solo([m('manzana', 'manzana', 'f'), m('pera', 'pera', 'f')], /(asad|ensalada|compota|crumble|tarta|bizcocho|lomo|chuleta|smoothie|batido)/),
  [m('manzana', 'manzanas', 'f', true), m('pera', 'peras', 'f', true)],
  solo([m('naranja', 'naranja', 'f'), m('mandarina', 'mandarina', 'f')], /(bizcocho|ensalada|zumo|batido)/),
  [m('pasta', 'macarrones', 'm', true), m('pasta', 'plumas', 'f', true)],
  [m('pasta', 'espaguetis', 'm', true), m('pasta', 'tallarines', 'm', true)],
  solo([m('arroz', 'arroz', 'm'), m('quinoa', 'quinoa', 'f'), m('cuscus', 'cuscús', 'm')], /^(bol|ensalada|poke|buddha)/),
  [m('tofu', 'tofu', 'm'), m('tempeh', 'tempeh', 'm'), m('pollo', 'pollo', 'm')],
  [m('pimiento', 'pimientos', 'm', true, 'pimiento'), m('pimiento-verde', 'pimientos verdes', 'm', true)],
  [m('tortilla-trigo', 'fajitas', 'f', true), m('tortitas-maiz', 'tacos', 'm', true)],
];

/** Recetas donde el cambio no tiene sentido aunque el nombre encaje. */
const NO_VARIAR = /(paella valenciana|cocido|fabada|pote|escudella|olla|bacalao al pil pil|bacalao a la vizcaina|brandada|atascaburras|esqueixada|ajoarriero|tortilla de patatas$|gazpacho andaluz|salmorejo$|pulpo a la gallega|marmitako$)/;

const PRONOMBRES = /(^|[^\p{L}])(\p{L}*[áéíóú]\p{L}*l[ao]s?|pon(l[ao]s?))(?![\p{L}])/iu;

const ADJETIVO = '(madur|fresc|cocid|picad|trocead|limpi|enter|asad|frit|rallad|cortad|crud|sec|congelad|desmigad|laminad|pelad|dorad|tiern|escurrid|marinad)[oa]s?';

/** true si en el paso la palabra lleva un adjetivo detrás («la pera madura»), que no concordaría al cambiarla. */
function adjetivoDetras(paso: string, de: Miembro): boolean {
  return new RegExp(`${escapar(normal(de.corta ?? de.palabra))}\\s+${ADJETIVO}(?![\\p{L}])`, 'u').test(normal(paso));
}

function normal(t: string): string {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function escapar(t: string): string {
  return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function articulo(genero: Genero, plural: boolean) {
  if (plural) return genero === 'm' ? { el: 'los', del: 'de los', al: 'a los', un: 'unos' } : { el: 'las', del: 'de las', al: 'a las', un: 'unas' };
  return genero === 'm' ? { el: 'el', del: 'del', al: 'al', un: 'un' } : { el: 'la', del: 'de la', al: 'a la', un: 'una' };
}

const ARTICULOS = '(el|la|los|las|del|de la|de los|de las|al|a la|a los|a las|un|una|unos|unas)';
const TIPO: Record<string, 'el' | 'del' | 'al' | 'un'> = {
  el: 'el', la: 'el', los: 'el', las: 'el', del: 'del', 'de la': 'del', 'de los': 'del', 'de las': 'del',
  al: 'al', 'a la': 'al', 'a los': 'al', 'a las': 'al', un: 'un', una: 'un', unos: 'un', unas: 'un',
};

/** Sustituye la palabra (con su artículo, si lo lleva) respetando mayúscula inicial. */
function sustituir(texto: string, de: Miembro, a: Miembro): string {
  const art = articulo(a.genero, !!a.plural);
  const re = new RegExp(`(^|[^\\p{L}])(?:${ARTICULOS}\\s+)?(${escapar(de.palabra)})(?![\\p{L}])`, 'giu');
  return texto.replace(re, (_t, antes: string, articuloViejo: string | undefined, palabra: string) => {
    let nueva = a.palabra;
    if (palabra[0] === palabra[0].toUpperCase()) nueva = nueva[0].toUpperCase() + nueva.slice(1);
    if (!articuloViejo) return `${antes}${nueva}`;
    let nuevoArticulo: string = art[TIPO[articuloViejo.toLowerCase()]];
    if (articuloViejo[0] === articuloViejo[0].toUpperCase()) nuevoArticulo = nuevoArticulo[0].toUpperCase() + nuevoArticulo.slice(1);
    return `${antes}${nuevoArticulo} ${nueva}`;
  });
}

function contiene(texto: string, palabra: string): boolean {
  return new RegExp(`(^|[^\\p{L}])${escapar(normal(palabra))}(?![\\p{L}])`, 'u').test(normal(texto));
}

export function generarVariantes(recetas: Receta[]): Receta[] {
  const nombres = new Set(recetas.map((r) => normal(r.nombre)));
  const variantes: Receta[] = [];
  for (const receta of recetas) {
    if (NO_VARIAR.test(normal(receta.nombre))) continue;
    for (const grupo of GRUPOS) {
      const [origen, ...destinos] = grupo;
      if (!contiene(receta.nombre, origen.palabra)) continue;
      if (grupo.solo && !grupo.solo.test(normal(receta.nombre))) continue;
      const indice = receta.ingredientes.findIndex((i) => !i.basico && i.nombre === ing(origen.clave).nombre);
      if (indice < 0) continue;
      for (const destino of destinos) {
        const nuevo = ing(destino.clave);
        // Si cambia el género o el número, los pronombres de los pasos («fríelas», «ponlos») dejarían de concordar.
        const mismoGenero = origen.genero === destino.genero && !!origen.plural === !!destino.plural;
        if (!mismoGenero && (adjetivoDetras(receta.nombre, origen) || receta.pasos.some((p) => PRONOMBRES.test(p) || adjetivoDetras(p, origen)))) continue;
        if (receta.ingredientes.some((i) => i.nombre === nuevo.nombre)) continue;
        const nombre = sustituir(receta.nombre, origen, destino);
        if (nombres.has(normal(nombre))) continue;
        nombres.add(normal(nombre));
        const viejo = receta.ingredientes[indice];
        const cambiado: Ingrediente = viejo.unidad === nuevo.unidad ? { ...nuevo, porRacion: viejo.porRacion } : nuevo;
        const pasos = receta.pasos.map((p) => {
          const paso = sustituir(p, origen, destino);
          return origen.corta ? sustituir(paso, { ...origen, palabra: origen.corta }, destino) : paso;
        });
        // Si los pasos aún nombran el ingrediente original (otra forma, como un plural), la variante no es fiable.
        const raiz = normal(origen.corta ?? origen.palabra).slice(0, 5);
        if (!normal(destino.palabra).startsWith(raiz) && pasos.some((p) => normal(p).includes(raiz))) continue;
        variantes.push({
          ...receta,
          id: `${receta.id}~${destino.clave}-${normal(destino.palabra).replace(/\W+/g, '-')}`,
          nombre,
          familia: receta.familia ?? receta.id,
          ingredientes: receta.ingredientes.map((i, n) => (n === indice ? cambiado : i)),
          pasos,
        });
      }
    }
  }
  return variantes;
}
