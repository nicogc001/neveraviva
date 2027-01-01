import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { programarAvisos } from '../avisos/avisos';
import type { ArticuloCompra } from '../compra/tipos';
import { sumarDias } from './fechas';
import type { Producto } from './tipos';

const CLAVE = 'neveraviva:estado:v1';

type Estado = {
  productos: Producto[];
  compra: ArticuloCompra[];
};

type NeveraApi = Estado & {
  cargando: boolean;
  anadirProductos: (nuevos: Producto[]) => void;
  moverCaducidad: (id: string, dias: number) => void;
  quitarProducto: (id: string) => void;
  anadirACompra: (articulos: Omit<ArticuloCompra, 'id' | 'comprado'>[]) => void;
  marcarComprado: (id: string) => void;
  vaciarComprados: () => void;
  borrarTodo: () => void;
};

const NeveraContext = createContext<NeveraApi | null>(null);

const VACIO: Estado = { productos: [], compra: [] };

export function NeveraProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>(VACIO);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(CLAVE)
      .then((guardado) => {
        if (guardado) setEstado({ ...VACIO, ...(JSON.parse(guardado) as Partial<Estado>) });
      })
      .catch(() => {})
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    if (cargando) return;
    AsyncStorage.setItem(CLAVE, JSON.stringify(estado)).catch(() => {});
  }, [estado, cargando]);

  // Los avisos de caducidad siguen a la nevera: cada cambio los vuelve a programar.
  useEffect(() => {
    if (cargando) return;
    programarAvisos(estado.productos).catch(() => {});
  }, [estado.productos, cargando]);

  const api: NeveraApi = {
    ...estado,
    cargando,
    anadirProductos: (nuevos) =>
      setEstado((e) => ({ ...e, productos: [...e.productos, ...nuevos] })),
    moverCaducidad: (id, dias) =>
      setEstado((e) => ({
        ...e,
        productos: e.productos.map((p) =>
          p.id === id ? { ...p, fechaCaducidad: sumarDias(p.fechaCaducidad, dias), estimada: false } : p,
        ),
      })),
    quitarProducto: (id) =>
      setEstado((e) => ({ ...e, productos: e.productos.filter((p) => p.id !== id) })),
    anadirACompra: (articulos) =>
      setEstado((e) => {
        const existentes = new Set(e.compra.filter((a) => !a.comprado).map((a) => a.nombre.toLowerCase()));
        const nuevos = articulos
          .filter((a) => !existentes.has(a.nombre.toLowerCase()))
          .map((a, i) => ({ ...a, id: `${Date.now().toString(36)}-${i}`, comprado: false }));
        return { ...e, compra: [...e.compra, ...nuevos] };
      }),
    marcarComprado: (id) =>
      setEstado((e) => ({
        ...e,
        compra: e.compra.map((a) => (a.id === id ? { ...a, comprado: !a.comprado } : a)),
      })),
    vaciarComprados: () => setEstado((e) => ({ ...e, compra: e.compra.filter((a) => !a.comprado) })),
    borrarTodo: () => setEstado(VACIO),
  };

  return <NeveraContext.Provider value={api}>{children}</NeveraContext.Provider>;
}

export function useNevera(): NeveraApi {
  const api = useContext(NeveraContext);
  if (!api) throw new Error('useNevera debe usarse dentro de <NeveraProvider>');
  return api;
}
