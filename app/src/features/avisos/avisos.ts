import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { sumarDias } from '../nevera/fechas';
import type { Producto } from '../nevera/tipos';

/** iOS admite 64 avisos programados; con un aviso por día nos sobra. */
const MAX_DIAS = 40;
const HORA = 10;

export const avisosDisponibles = Platform.OS !== 'web';

/** Muestra los avisos aunque la app esté abierta. */
export function configurarAvisos() {
  if (!avisosDisponibles) return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

export async function avisosPermitidos(): Promise<boolean> {
  if (!avisosDisponibles) return false;
  const { granted } = await Notifications.getPermissionsAsync();
  return granted;
}

export async function pedirPermisoAvisos(): Promise<boolean> {
  if (!avisosDisponibles) return false;
  const { granted } = await Notifications.requestPermissionsAsync();
  return granted;
}

function lista(nombres: string[]): string {
  if (nombres.length <= 1) return nombres.join('');
  const visibles = nombres.slice(0, 3);
  const resto = nombres.length - visibles.length;
  if (resto > 0) return `${visibles.join(', ')} y ${resto} más`;
  return `${visibles.slice(0, -1).join(', ')} y ${visibles[visibles.length - 1]}`;
}

/** Texto del aviso del día antes de que caduquen estos productos. */
export function textoAviso(productos: Producto[]): { title: string; body: string } {
  const nombres = productos.map((p) => p.nombre);
  const title = productos.length === 1 ? `Mañana caduca: ${nombres[0]}` : `Mañana caducan ${productos.length} productos`;
  const body =
    productos.length === 1
      ? 'Toca para ver qué puedes cocinar con ello hoy.'
      : `${lista(nombres)}. Toca para ver qué cocinar con ellos.`;
  return { title, body };
}

/**
 * Vuelve a programar todos los avisos: uno a las 10:00 del día antes de cada fecha de caducidad,
 * agrupando lo que caduca el mismo día. Se llama cada vez que cambia la nevera.
 */
export async function programarAvisos(productos: Producto[], ahora: Date = new Date()): Promise<void> {
  if (!(await avisosPermitidos())) return;
  await Notifications.cancelAllScheduledNotificationsAsync();

  const porFecha = new Map<string, Producto[]>();
  for (const p of productos) porFecha.set(p.fechaCaducidad, [...(porFecha.get(p.fechaCaducidad) ?? []), p]);

  const fechas = [...porFecha.keys()].sort().slice(0, MAX_DIAS);
  for (const fecha of fechas) {
    const [a, m, d] = sumarDias(fecha, -1).split('-').map(Number);
    const cuando = new Date(a, m - 1, d, HORA, 0, 0);
    if (cuando <= ahora) continue;
    await Notifications.scheduleNotificationAsync({
      content: { ...textoAviso(porFecha.get(fecha) ?? []), data: { url: '/platos' } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: cuando },
    });
  }
}
