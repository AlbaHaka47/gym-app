import type {
  Lugar,
  Dificultad,
  Musculo,
  Equipamiento,
} from './exercise';

export interface FiltrosEjercicios {
  lugar: Lugar | 'todos';
  dificultad: Dificultad | 'todas';
  musculos: Musculo[];
  equipamiento: Equipamiento[];
  busqueda: string;
}
