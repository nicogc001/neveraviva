export type ArticuloCompra = {
  id: string;
  nombre: string;
  cantidad: string;
  /** Plato para el que hace falta. */
  paraPlato?: string;
  comprado: boolean;
};
