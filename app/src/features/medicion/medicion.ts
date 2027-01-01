import AsyncStorage from '@react-native-async-storage/async-storage';
import PostHog from 'posthog-react-native';
import { useEffect, useState } from 'react';

/**
 * Medición anónima de uso para la beta (PostHog, servidor en la UE).
 *
 * - No mide nada hasta que la persona acepta en la tarjeta de consentimiento.
 * - Cada móvil tiene un identificador anónimo: sin nombre, sin correo y sin
 *   enviar qué alimentos hay en la nevera.
 * - Si falta la clave EXPO_PUBLIC_POSTHOG_KEY, todo esto no hace nada.
 */

const clave = process.env.EXPO_PUBLIC_POSTHOG_KEY;
const host = process.env.EXPO_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com';
const CLAVE_DECISION = 'neveraviva.medicion.decision';

export const medicionDisponible = Boolean(clave);

export type Evento =
  | 'app_abierta'
  | 'alimentos_guardados'
  | 'codigo_escaneado'
  | 'platos_vistos'
  | 'pasos_receta_abiertos'
  | 'faltan_a_compra'
  | 'aviso_tocado'
  | 'lista_compra_abierta'
  | 'comentarios_abiertos';

type Propiedades = Record<string, string | number | boolean>;

let cliente: PostHog | null = null;

function obtener(): PostHog | null {
  if (!clave) return null;
  if (!cliente) {
    cliente = new PostHog(clave, {
      host,
      defaultOptIn: false,
      personProfiles: 'always',
      captureAppLifecycleEvents: false,
      enableSessionReplay: false,
    });
    cliente.register({ entorno: __DEV__ ? 'desarrollo' : 'beta' });
  }
  return cliente;
}

/** Registra un evento. Si la persona no ha aceptado, PostHog lo descarta. */
export function medir(evento: Evento, propiedades?: Propiedades) {
  obtener()?.capture(evento, propiedades);
}

export type Decision = 'pendiente' | 'si' | 'no';

const oyentes = new Set<(d: Decision) => void>();
let decisionActual: Decision | null = null;

async function leerDecision(): Promise<Decision> {
  if (decisionActual) return decisionActual;
  const guardada = await AsyncStorage.getItem(CLAVE_DECISION);
  decisionActual = guardada === 'si' || guardada === 'no' ? guardada : 'pendiente';
  return decisionActual;
}

export async function decidirMedicion(acepta: boolean) {
  const ph = obtener();
  if (ph) await (acepta ? ph.optIn() : ph.optOut());
  decisionActual = acepta ? 'si' : 'no';
  await AsyncStorage.setItem(CLAVE_DECISION, decisionActual);
  oyentes.forEach((o) => o(decisionActual!));
  if (acepta) medir('app_abierta', { motivo: 'consentimiento' });
}

/** Estado del consentimiento, compartido entre pantallas. `null` mientras carga. */
export function useDecisionMedicion(): Decision | null {
  const [decision, setDecision] = useState<Decision | null>(decisionActual);
  useEffect(() => {
    let vivo = true;
    leerDecision().then((d) => vivo && setDecision(d));
    oyentes.add(setDecision);
    return () => {
      vivo = false;
      oyentes.delete(setDecision);
    };
  }, []);
  return decision;
}
