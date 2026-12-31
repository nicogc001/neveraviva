import type { Categoria, Conservacion } from '../nevera/tipos';

/** Una sección del catálogo tal como se escribe en los ficheros de datos. */
export type SeccionDatos = {
  id: string;
  nombre: string;
  /** Categoría de la app (para recetas y consejos). */
  categoria: Categoria;
  /** Días por defecto de la sección, si la entrada no dice otros. */
  dias: number;
  conservacion: Conservacion;
  /** Entradas «Nombre[=días[n|c|d]] [(sinónimos)]» separadas por «;» o salto de línea. */
  datos: string;
};

export type Alimento = {
  nombre: string;
  seccion: string;
  categoria: Categoria;
  dias: number;
  conservacion: Conservacion;
  sinonimos: string[];
};

const LETRA: Record<string, Conservacion> = { n: 'nevera', c: 'congelador', d: 'despensa' };
const ENTRADA = /^(.+?)(?:=(\d+)([ncd])?)?\s*(?:\((.*)\))?$/;

export function leerSeccion(s: SeccionDatos): Alimento[] {
  return s.datos
    .split(/[;\n]/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((texto) => {
      const m = ENTRADA.exec(texto);
      if (!m) throw new Error(`Entrada de catálogo mal escrita: «${texto}»`);
      const [, nombre, dias, letra, sinonimos] = m;
      return {
        nombre: nombre.trim(),
        seccion: s.id,
        categoria: s.categoria,
        dias: dias ? Number(dias) : s.dias,
        conservacion: letra ? LETRA[letra] : s.conservacion,
        sinonimos: sinonimos ? sinonimos.split(',').map((x) => x.trim()).filter(Boolean) : [],
      };
    });
}
