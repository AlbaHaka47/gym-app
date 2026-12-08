import type { Exercise } from '../types/exercise';
import type { FiltrosEjercicios } from '../types/filters';

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function filtrarEjercicios(ejercicios: Exercise[], filtros: FiltrosEjercicios): Exercise[] {
  return ejercicios.filter((e) => {
    const lugarOk =
      filtros.lugar === "todos" || e.lugar === filtros.lugar;

    const dificultadOk =
      filtros.dificultad === "todas" || e.dificultad === filtros.dificultad;

    const grupoOk =
      filtros.grupo === 'todos' || e.grupoMuscular === filtros.grupo;

    const musculosOk =
      filtros.musculos.length === 0 ||
      filtros.musculos.some((m) => e.musculos.includes(m));

    const equipamientoOk =
      filtros.equipamiento.length === 0 ||
      filtros.equipamiento.some((q) => e.equipamiento.includes(q));

    const busquedaOk =
      !filtros.busqueda ||
      normalizar(e.nombre).includes(normalizar(filtros.busqueda.trim()));

    return lugarOk && dificultadOk && grupoOk && musculosOk && equipamientoOk && busquedaOk;
  });
}