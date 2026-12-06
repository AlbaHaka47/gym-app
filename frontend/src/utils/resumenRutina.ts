import { ejercicioPorId } from './ejercicioPorId';
import type { GrupoMuscular } from '../types/exercise';
import type { DiaRutina } from '../types/routine';

const SEGUNDOS_POR_REPETICION = 3;

const GRUPOS: readonly GrupoMuscular[] = [
  'Tren superior',
  'Tren inferior',
  'Core',
  'Cuerpo completo',
];

export interface ResumenDia {
  id: string;
  nombre: string;
  total: number;
}

export interface ResumenGrupo {
  grupo: GrupoMuscular;
  total: number;
  porcentaje: number;
}

export interface ResumenRutina {
  totalEjercicios: number;
  totalSeries: number;
  diasActivos: number;
  minutosPorSesion: number;
  ejerciciosPorDia: ResumenDia[];
  porGrupo: ResumenGrupo[];
}

// Un campo vacío ('') cuenta como 0
const aNumero = (valor: number | ''): number => (valor === '' ? 0 : valor);

export function calcularResumen(dias: DiaRutina[]): ResumenRutina {
  const conteoGrupos: Record<GrupoMuscular, number> = {
    'Tren superior': 0,
    'Tren inferior': 0,
    Core: 0,
    'Cuerpo completo': 0,
  };

  let totalEjercicios = 0;
  let totalSeries = 0;
  let segundos = 0;

  dias.forEach((dia) => {
    dia.ejercicios.forEach((item) => {
      const ejercicio = ejercicioPorId(item.ejercicioId);
      if (!ejercicio) return;

      const series = aNumero(item.series);
      const reps = aNumero(item.reps);
      const descanso = aNumero(item.descanso);

      // En los ejercicios de tiempo, "reps" son segundos
      const trabajo =
        ejercicio.tipo === 'tiempo' ? reps : reps * SEGUNDOS_POR_REPETICION;

      totalEjercicios += 1;
      totalSeries += series;
      segundos += series * (trabajo + descanso);
      conteoGrupos[ejercicio.grupoMuscular] += 1;
    });
  });

  const diasActivos = dias.filter((dia) => dia.ejercicios.length > 0).length;

  return {
    totalEjercicios,
    totalSeries,
    diasActivos,
    minutosPorSesion:
      diasActivos > 0 ? Math.round(segundos / 60 / diasActivos) : 0,
    ejerciciosPorDia: dias.map((dia) => ({
      id: dia.id,
      nombre: dia.nombre,
      total: dia.ejercicios.length,
    })),
    porGrupo: GRUPOS.map((grupo) => ({
      grupo,
      total: conteoGrupos[grupo],
      porcentaje:
        totalEjercicios > 0 ? (conteoGrupos[grupo] / totalEjercicios) * 100 : 0,
    })),
  };
}