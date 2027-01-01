import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Boton, Tarjeta, colores, estilosTexto, fuentes } from '@/components/ui';

import { abrirComentarios, comentariosDisponibles } from './comentarios';
import { decidirMedicion, medicionDisponible, useDecisionMedicion } from './medicion';

/** Pregunta, una sola vez, si la persona acepta la medición anónima de la beta. */
export function TarjetaMedicion() {
  const decision = useDecisionMedicion();
  if (!medicionDisponible || decision !== 'pendiente') return null;

  return (
    <Tarjeta style={{ gap: 12 }}>
      <Text accessibilityRole="header" style={estilosTexto.tituloPlato}>
        ¿Nos ayudas a mejorar NeveraViva?
      </Text>
      <Text style={estilosTexto.cuerpo}>
        Durante la beta queremos saber qué partes de la app usas: por ejemplo, cuántas veces la abres o si miras las recetas.
      </Text>
      <Text style={estilosTexto.suave}>
        Es anónimo: no guardamos tu nombre, tu correo ni lo que hay en tu nevera. Los datos se guardan en la Unión Europea y
        puedes cambiar de opinión cuando quieras al final de esta pantalla.
      </Text>
      <Boton titulo="Sí, contad conmigo" onPress={() => decidirMedicion(true)} />
      <Boton titulo="Prefiero que no" variante="texto" onPress={() => decidirMedicion(false)} />
    </Tarjeta>
  );
}

/** Pie de la pantalla de inicio: botón de comentarios y medición activada o no. */
export function PieBeta() {
  const decision = useDecisionMedicion();
  const verMedicion = medicionDisponible && (decision === 'si' || decision === 'no');
  if (!comentariosDisponibles && !verMedicion) return null;

  return (
    <View style={styles.pie}>
      {comentariosDisponibles && (
        <Boton titulo="Cuéntanos qué te parece" variante="secundario" icono="lapiz" onPress={abrirComentarios} />
      )}
      {verMedicion && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={decision === 'si' ? 'Desactivar la medición anónima de uso' : 'Activar la medición anónima de uso'}
          onPress={() => decidirMedicion(decision !== 'si')}
          style={({ pressed }) => pressed && { opacity: 0.6 }}>
          <Text style={styles.texto}>
            Medición anónima de uso: {decision === 'si' ? 'activada' : 'desactivada'} ·{' '}
            <Text style={styles.enlace}>{decision === 'si' ? 'Desactivar' : 'Activar'}</Text>
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pie: { gap: 14, alignItems: 'stretch' },
  texto: { ...estilosTexto.detalle, textAlign: 'center' },
  enlace: { fontFamily: fuentes.negrita, color: colores.verde, textDecorationLine: 'underline' },
});
