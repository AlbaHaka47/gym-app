import type {
  Exercise,
  Lugar,
  Dificultad,
  Musculo,
  Equipamiento,
} from '../types/exercise';

export interface FiltrosEjercicio {
  lugar: Lugar | 'todos';
  dificultad: Dificultad | 'todas';
  musculos: Musculo[];
  equipamiento: Equipamiento[];
  busqueda: string;
}

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function filtrarEjercicios(ejercicios: Exercise[], filtros: FiltrosEjercicio): Exercise[] {
  return ejercicios.filter((e) => {
    const lugarOk =
      filtros.lugar === "todos" || e.lugar === filtros.lugar;

    const dificultadOk =
      filtros.dificultad === "todas" || e.dificultad === filtros.dificultad;

    const musculosOk =
      filtros.musculos.length === 0 ||
      filtros.musculos.some((m) => e.musculos.includes(m));

    const equipamientoOk =
      filtros.equipamiento.length === 0 ||
      filtros.equipamiento.some((q) => e.equipamiento.includes(q));

    const busquedaOk =
      !filtros.busqueda ||
      normalizar(e.nombre).includes(normalizar(filtros.busqueda.trim()));

    const grupoOk =
      filtros.grupo === 'todos' || e.grupoMuscular === filtros.grupo;

    return lugarOk && dificultadOk && grupoOk && musculosOk && equipamientoOk && busquedaOk;
  });
}