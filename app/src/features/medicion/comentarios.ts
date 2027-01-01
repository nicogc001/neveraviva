import * as WebBrowser from 'expo-web-browser';
import { Linking } from 'react-native';

import { medir } from './medicion';

/**
 * Enlace del botón «Cuéntanos»: la encuesta de la beta (Tally, Google Forms...)
 * o un `mailto:`. Si no está puesto, el botón no aparece.
 */
const enlace = process.env.EXPO_PUBLIC_COMENTARIOS_URL;

export const comentariosDisponibles = Boolean(enlace);

export async function abrirComentarios() {
  if (!enlace) return;
  medir('comentarios_abiertos');
  if (enlace.startsWith('mailto:')) await Linking.openURL(enlace);
  else await WebBrowser.openBrowserAsync(enlace);
}
