export const CATEGORIAS = [
  'carne',
  'pescado',
  'embutido',
  'lacteos',
  'huevos',
  'verdura',
  'fruta',
  'pan',
  'congelado',
  'despensa',
  'bebida',
  'otros',
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export type Conservacion = 'nevera' | 'congelador' | 'despensa';

/** Lo que devuelve la lectura del ticket, antes de calcular fechas. */
export type ProductoLeido = {
  nombre: string;
  categoria: Categoria;
  cantidad: string;
};

export type Producto = ProductoLeido & {
  id: string;
  conservacion: Conservacion;
  /** Fecha de compra, AAAA-MM-DD. */
  fechaCompra: string;
  /** Fecha de caducidad, AAAA-MM-DD. */
  fechaCaducidad: string;
  /** true mientras la fecha sea la estimada por la app; false si el usuario la ha corregido. */
  estimada: boolean;
};
