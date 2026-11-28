import { ejercicioPorId } from './ejercicioPorId';
import { OBJETIVOS } from '../data/objetivos';
import type {
  DiaRutina,
  EjercicioRutina,
  ModoRutina,
  ObjetivoId,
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

function esObjetivoId(valor: unknown): valor is ObjetivoId {
  return OBJETIVOS.some((objetivo) => objetivo.id === valor);
}

function esListaDeDias(valor: unknown): valor is DiaRutina[] {
  return Array.isArray(valor) && valor.length > 0 && valor.every(esDiaRutina);
}

// Quita los ejercicios que ya no existen en el catálogo
function limpiarDias(dias: DiaRutina[]): DiaRutina[] {
  return dias.map((dia) => ({
    ...dia,
    ejercicios: dia.ejercicios.filter((item) =>
      ejercicioPorId(item.ejercicioId)
    ),
  }));
}

export function normalizarRutina(valor: unknown): Rutina | null {
  try {
    if (!esRegistro(valor) || !esRegistro(valor.planes)) return null;

    const { planes, modo, id, nombre, objetivo, guardadaEn } = valor;
    const { lista, semana, dias } = planes;

    if (
      !esModoRutina(modo) ||
      !esObjetivoId(objetivo) ||
      typeof nombre !== 'string' ||
      (id !== null && typeof id !== 'string') ||
      !esListaDeDias(lista) ||
      !esListaDeDias(semana) ||
      !esListaDeDias(dias)
    ) {
      return null;
    }

    if (
      !esModoRutina(modo) ||
      typeof nombre !== 'string' ||
      (id !== null && typeof id !== 'string') ||
      !['fuerza', 'hipertrofia', 'perdida-grasa'].includes(String(objetivo))
    ) {
      return null;
    }

    return {
      id,
      nombre,
      objetivo,
      modo,
      planes: {
        lista: limpiarDias(lista),
        semana: limpiarDias(semana),
        dias: limpiarDias(dias),
      },
      ...(typeof guardadaEn === 'string' ? { guardadaEn } : {}),
    };
  } catch {
    return null;
  }
}