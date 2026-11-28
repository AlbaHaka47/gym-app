
export type Lugar =
  | 'casa'
  | 'gimnasio'
  | 'aire-libre';

export type Dificultad =
  | 'principiante'
  | 'intermedio'
  | 'avanzado';

export type GrupoMuscular =
  | 'Tren superior'
  | 'Tren inferior'
  | 'Core'
  | 'Cuerpo completo';

export type Musculo =
  | 'pecho'
  | 'espalda'
  | 'hombros'
  | 'brazos'
  | 'cuadriceps'
  | 'isquiotibiales'
  | 'gluteos'
  | 'gemelos'
  | 'abdominales';

export type Equipamiento =
  | 'sin-equipamiento'
  | 'mancuernas'
  | 'barra'
  | 'banco'
  | 'paralelas'
  | 'gomas'
  | 'otros';

export interface Exercise {
  id: number;
  nombre: string;
  lugar: Lugar;
  dificultad: Dificultad;
  grupoMuscular: GrupoMuscular;
  musculos: Musculo[];
  equipamiento: Equipamiento[];
  tipo?: 'tiempo';
  color: 'white' | 'pink';
}
