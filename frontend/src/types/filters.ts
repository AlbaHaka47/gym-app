import type {
  Lugar,
  Dificultad,
  GrupoMuscular,
  Musculo,
  Equipamiento,
} from './exercise';

export interface FiltrosEjercicios {
  lugar: Lugar | 'todos';
  dificultad: Dificultad | 'todas';
  grupo: GrupoMuscular | 'todos';
  musculos: Musculo[];
  equipamiento: Equipamiento[];
  busqueda: string;
}