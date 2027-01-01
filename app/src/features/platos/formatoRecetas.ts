import { BASICOS, ing } from './ingredientes';
import type { Ingrediente, Receta } from './recetas';

/**
 * Recetas escritas en una línea cada una, para que quepan mil sin ficheros enormes:
 *   Nombre|minutos|ingredientes|paso / paso / paso
 * Ingredientes separados por espacios: `clave` (cantidad por ración por defecto), `clave:150`
 * o `clave:150:g`; los básicos de despensa llevan `~` delante (`~aceite ~sal`).
 * Para mostrar otro nombre (un corte concreto), `@Nombre_visible` al final: `ternera:250@Entrecot`.
 * Las claves son las de ingredientes.ts. Todas las recetas son para 2 raciones.
 */
export function leerRecetas(texto: string, grupo: string): Receta[] {
  return texto
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((linea) => {
      const [nombre, minutos, ingredientes, pasos] = linea.split('|');
      if (!nombre || !minutos || !ingredientes || !pasos) throw new Error(`Receta mal escrita: «${linea}»`);
      return {
        id: `${grupo}-${slug(nombre)}`,
        nombre: nombre.trim(),
        minutos: Number(minutos),
        racionesBase: 2,
        ingredientes: ingredientes.trim().split(/\s+/).map(leerIngrediente),
        pasos: pasos.split(' / ').map((p) => p.trim()).filter(Boolean),
      };
    });
}

function leerIngrediente(token: string): Ingrediente {
  const [cuerpo, visible] = token.split('@');
  const [clave, cantidad, unidad] = cuerpo.replace(/^~/, '').split(':');
  if (token.startsWith('~')) {
    const basico = BASICOS[clave];
    if (!basico) throw new Error(`Básico desconocido: ${token}`);
    return cantidad ? { ...basico, porRacion: Number(cantidad), unidad: unidad ?? basico.unidad } : basico;
  }
  const ingrediente = ing(clave, cantidad ? Number(cantidad) : undefined, unidad);
  return visible ? { ...ingrediente, nombre: visible.replace(/_/g, ' ') } : ingrediente;
}

export function slug(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
