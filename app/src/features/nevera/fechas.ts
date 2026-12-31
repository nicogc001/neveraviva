/** Utilidades de fechas en formato AAAA-MM-DD, siempre en hora local. */

export function hoyISO(): string {
  return aISO(new Date());
}

export function aISO(fecha: Date): string {
  const a = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${a}-${m}-${d}`;
}

export function desdeISO(iso: string): Date {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(a, m - 1, d);
}

export function sumarDias(iso: string, dias: number): string {
  const fecha = desdeISO(iso);
  fecha.setDate(fecha.getDate() + dias);
  return aISO(fecha);
}

/** Días que faltan desde hoy hasta la fecha (negativo si ya pasó). */
export function diasHasta(iso: string, hoy: string = hoyISO()): number {
  const ms = desdeISO(iso).getTime() - desdeISO(hoy).getTime();
  return Math.round(ms / 86_400_000);
}

export function textoDias(dias: number): string {
  if (dias < 0) return dias === -1 ? 'caducó ayer' : `caducó hace ${-dias} días`;
  if (dias === 0) return 'caduca hoy';
  if (dias === 1) return 'caduca mañana';
  return `caduca en ${dias} días`;
}
