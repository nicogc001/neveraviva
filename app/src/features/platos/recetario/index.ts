import { leerRecetas } from '../formatoRecetas';
import type { Receta } from '../recetas';
import { ARROCES_PASTA } from './arrocesPasta';
import { CARNES } from './carnes';
import { DIARIO } from './diario';
import { DULCES } from './dulces';
import { HUEVOS_ENSALADAS } from './huevosEnsaladas';
import { LEGUMBRES } from './legumbres';
import { MUNDO } from './mundo';
import { NUEVAS, NUEVAS_DESAYUNOS } from './nuevas';
import { PESCADOS } from './pescados';
import { REGIONAL } from './regional';
import { TAPAS } from './tapas';
import { VERDURAS } from './verduras';

/** Las recetas escritas a mano, una por línea, agrupadas por tipo. */
export const ESCRITAS: Receta[] = [
  ...leerRecetas(VERDURAS, 'verduras'),
  ...leerRecetas(CARNES, 'carnes'),
  ...leerRecetas(PESCADOS, 'pescados'),
  ...leerRecetas(LEGUMBRES, 'legumbres'),
  ...leerRecetas(ARROCES_PASTA, 'arroces'),
  ...leerRecetas(HUEVOS_ENSALADAS, 'huevos'),
  ...leerRecetas(DULCES, 'dulces'),
  ...leerRecetas(TAPAS, 'tapas'),
  ...leerRecetas(MUNDO, 'mundo'),
  ...leerRecetas(REGIONAL, 'regional'),
  ...leerRecetas(DIARIO, 'diario'),
  ...leerRecetas(NUEVAS_DESAYUNOS, 'dulces'),
  ...leerRecetas(NUEVAS, 'nuevas'),
];
