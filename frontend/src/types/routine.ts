
import type { TipoPlantillaDia } from '../data/generadorConfig';

export type ModoRutina = 'lista' | 'semana' | 'dias';

export type ObjetivoId = 'fuerza' | 'hipertrofia' | 'perdida-grasa';

export interface EjercicioRutina {
  uid: string;
  ejercicioId: number;
  series: number | '';
  reps: number | '';
  descanso: number | '';
}

export interface DiaRutina {
  id: string;
  nombre: string;
  ejercicios: EjercicioRutina[];
}

export interface PlanesRutina {
  lista: DiaRutina[];
  semana: DiaRutina[];
  dias: DiaRutina[];
}

export interface Rutina {
  id: string | null;
  nombre: string;
  objetivo: ObjetivoId;
  modo: ModoRutina;
  planes: PlanesRutina;
  guardadaEn?: string;
}

export interface DiaPlanificado {
  id: string;
  nombre: string;
  tipo: TipoPlantillaDia | null;
}

export interface ResultadoGenerador {
  dias: DiaRutina[];
  avisos: string[];
}

export interface OpcionesGenerador {
  objetivo: ObjetivoId;
  nivel: 'principiante' | 'intermedio' | 'avanzado';
  lugar: 'casa' | 'gimnasio' | 'aire-libre';
  diasPorSemana: 2 | 3 | 4 | 5;
}

export interface RutinaGuardada extends Omit<Rutina, 'id'> {
  id: string;
  guardadaEn: string;
}

export type CampoEjercicioRutina = 'series' | 'reps' | 'descanso';

export type Direccion = -1 | 1;