import type { ReactNode } from 'react';
import Svg, { G, Path } from 'react-native-svg';

/**
 * Ilustraciones propias de comida, estilo dibujo a mano: relleno plano, trazo marrón suelto
 * y un halo blanco alrededor, como pegatinas de recetario.
 */
const TINTA = '#3A2A20';

type Trazo = { d: string; relleno?: string; grosor?: number };

function Dibujo({ trazos, tamano, giro = 0, extra }: { trazos: Trazo[]; tamano: number; giro?: number; extra?: ReactNode }) {
  return (
    <Svg width={tamano} height={tamano} viewBox="0 0 64 64" style={{ transform: [{ rotate: `${giro}deg` }] }}>
      <G>
        {trazos.map((t, i) => (
          <Path key={`h${i}`} d={t.d} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {trazos.map((t, i) => (
          <Path
            key={`t${i}`}
            d={t.d}
            fill={t.relleno ?? 'none'}
            stroke={TINTA}
            strokeWidth={t.grosor ?? 2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
        {extra}
      </G>
    </Svg>
  );
}

export type NombreDibujo = 'tomate' | 'huevo' | 'pez' | 'limon' | 'hoja' | 'zanahoria' | 'cebolla';

const DIBUJOS: Record<NombreDibujo, Trazo[]> = {
  tomate: [
    { d: 'M32 18c-12 0-21 8-21 20s9 19 21 19 21-8 21-19-9-20-21-20z', relleno: '#D9483B' },
    { d: 'M32 18c-3-4-8-5-12-3 4 1 6 3 7 5M32 18c3-4 8-5 12-3-4 1-6 3-7 5M32 18c0-4 1-7 3-9', relleno: '#5E9C4F' },
    { d: 'M19 34c1-4 4-7 8-8', grosor: 1.6 },
  ],
  huevo: [
    { d: 'M12 34c-2-10 6-18 15-17 5-6 16-6 21 1 8 2 11 10 7 17-2 7-10 11-18 10-8 3-19 1-23-5-3-1-3-4-2-6z', relleno: '#FFFDF6' },
    { d: 'M33 28c-6 0-10 4-10 8s4 8 10 8 10-4 10-8-4-8-10-8z', relleno: '#F3B731' },
    { d: 'M28 33c1-2 3-3 5-3', grosor: 1.6 },
  ],
  pez: [
    { d: 'M8 32c6-9 17-14 29-12 7 1 12 6 15 12-3 6-8 11-15 12-12 2-23-3-29-12z', relleno: '#F08A6C' },
    { d: 'M52 32l8-8v16z', relleno: '#F08A6C' },
    { d: 'M18 27c0 1-1 2-2 2s-2-1-2-2 1-2 2-2 2 1 2 2zM24 22c3 4 3 16 0 20M33 21c3 5 3 17 0 22', grosor: 1.6 },
  ],
  limon: [
    { d: 'M32 10c12 0 22 10 22 22S44 54 32 54 10 44 10 32 20 10 32 10z', relleno: '#F6D24A' },
    { d: 'M32 15c9 0 17 8 17 17s-8 17-17 17-17-8-17-17 8-17 17-17z', relleno: '#FBEA9A', grosor: 1.6 },
    { d: 'M32 15v34M15 32h34M20 20l24 24M44 20L20 44', grosor: 1.4 },
  ],
  hoja: [
    { d: 'M12 54C20 38 32 24 52 12', grosor: 2 },
    { d: 'M24 40c-8-2-12-8-12-14 7 0 12 5 12 14zM24 40c2-8 8-12 14-12 0 7-6 12-14 12z', relleno: '#6FAE5E' },
    { d: 'M36 26c-6-3-8-9-7-14 6 1 9 7 7 14zM36 26c3-7 9-9 14-8-1 6-7 9-14 8z', relleno: '#6FAE5E' },
  ],
  zanahoria: [
    { d: 'M44 18c4 2 6 6 4 10L22 56c-2 2-5 0-4-2l16-32c2-4 6-6 10-4z', relleno: '#EE8A2E' },
    { d: 'M44 18c0-6 3-10 7-12M46 20c4-4 9-5 13-3M42 17c-3-5-2-10 1-13', relleno: 'none', grosor: 2 },
    { d: 'M30 34l5 2M26 43l4 2', grosor: 1.4 },
  ],
  cebolla: [
    { d: 'M32 14c-10 8-20 14-20 26 0 9 9 16 20 16s20-7 20-16c0-12-10-18-20-26z', relleno: '#9C3C6E' },
    { d: 'M32 14c-4 10-8 18-8 28 0 6 3 11 8 14M32 14c4 10 8 18 8 28 0 6-3 11-8 14M32 14V6', grosor: 1.6 },
  ],
};

export function DibujoComida({ nombre, tamano = 56, giro = 0 }: { nombre: NombreDibujo; tamano?: number; giro?: number }) {
  return <Dibujo trazos={DIBUJOS[nombre]} tamano={tamano} giro={giro} />;
}
