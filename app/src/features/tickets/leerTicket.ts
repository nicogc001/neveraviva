import { CATEGORIAS, type Categoria, type ProductoLeido } from '../nevera/tipos';
import { TICKET_EJEMPLO } from './ticketEjemplo';

export type ResultadoLectura = {
  productos: ProductoLeido[];
  /** true si no se ha llamado a la IA y se devuelven datos de ejemplo. */
  simulado: boolean;
};

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export function lecturaConIADisponible(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

/**
 * Lee un ticket. Si el backend está configurado, envía la foto a la función `leer-ticket`
 * de Supabase (que llama a la IA desde el servidor). Si no, devuelve el ticket de ejemplo.
 */
export async function leerTicket(foto?: { base64: string; mimeType: string }): Promise<ResultadoLectura> {
  if (!foto || !lecturaConIADisponible()) {
    await new Promise((r) => setTimeout(r, 900));
    return { productos: TICKET_EJEMPLO, simulado: true };
  }

  const respuesta = await fetch(`${SUPABASE_URL}/functions/v1/leer-ticket`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      apikey: SUPABASE_ANON_KEY!,
    },
    body: JSON.stringify({ imagen: foto.base64, mimeType: foto.mimeType }),
  });

  if (!respuesta.ok) {
    throw new Error(`No se ha podido leer el ticket (${respuesta.status}). Prueba con otra foto.`);
  }

  const datos = (await respuesta.json()) as { productos?: unknown };
  return { productos: validar(datos.productos), simulado: false };
}

function validar(entrada: unknown): ProductoLeido[] {
  if (!Array.isArray(entrada)) return [];
  return entrada
    .filter((p): p is Record<string, unknown> => typeof p === 'object' && p !== null)
    .map((p) => ({
      nombre: String(p.nombre ?? '').trim(),
      cantidad: String(p.cantidad ?? '1').trim(),
      categoria: (CATEGORIAS as readonly string[]).includes(String(p.categoria))
        ? (p.categoria as Categoria)
        : 'otros',
    }))
    .filter((p) => p.nombre.length > 0);
}
