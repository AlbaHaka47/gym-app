import { ejercicioPorId } from './ejercicioPorId';
import type {
  DiaRutina,
  EjercicioRutina,
  ModoRutina,
  Rutina,
} from '../types/routine';

const MODOS: ModoRutina[] = ['lista', 'semana', 'dias'];

function esRegistro(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor);
}

function esEjercicioRutina(valor: unknown): valor is EjercicioRutina {
  if (!esRegistro(valor)) return false;

  return (
    typeof valor.uid === 'string' &&
    typeof valor.ejercicioId === 'number' &&
    (typeof valor.series === 'number' || valor.series === '') &&
    (typeof valor.reps === 'number' || valor.reps === '') &&
    (typeof valor.descanso === 'number' || valor.descanso === '')
  );
}

function esDiaRutina(valor: unknown): valor is DiaRutina {
  if (!esRegistro(valor)) return false;

  return (
    typeof valor.id === 'string' &&
    typeof valor.nombre === 'string' &&
    Array.isArray(valor.ejercicios) &&
    valor.ejercicios.every(esEjercicioRutina)
  );
}

function esModoRutina(valor: unknown): valor is ModoRutina {
  return typeof valor === 'string' && MODOS.includes(valor as ModoRutina);
}

export function normalizarRutina(valor: unknown): Rutina | null {
  try {
    if (!esRegistro(valor) || !esRegistro(valor.planes)) return null;

    const { planes, modo, id, nombre, objetivo } = valor;

    if (
      !esModoRutina(modo) ||
      typeof nombre !== 'string' ||
      (id !== null && typeof id !== 'string') ||
      !['fuerza', 'hipertrofia', 'perdida-grasa'].includes(String(objetivo))
    ) {
      return null;
    }

    const modosCompletos = MODOS.every((clave) => {
      const dias = planes[clave];
      return Array.isArray(dias) && dias.length > 0 && dias.every(esDiaRutina);
    });

    if (!modosCompletos) return null;

    const planesNormalizados: Rutina['planes'] = {
      lista: planes.lista.map((dia) => ({
        ...dia,
        ejercicios: dia.ejercicios.filter((item) =>
          ejercicioPorId(item.ejercicioId)
        ),
      })),
      semana: planes.semana.map((dia) => ({
        ...dia,
        ejercicios: dia.ejercicios.filter((item) =>
          ejercicioPorId(item.ejercicioId)
        ),
      })),
      dias: planes.dias.map((dia) => ({
        ...dia,
        ejercicios: dia.ejercicios.filter((item) =>
          ejercicioPorId(item.ejercicioId)
        ),
      })),
    };

    return {
      id,
      nombre,
      objetivo: objetivo as Rutina['objetivo'],
      modo,
      planes: planesNormalizados,
    };
  } catch {
    return null;
  }
}