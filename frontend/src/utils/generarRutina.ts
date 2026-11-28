import exercises from '../data/exercises';
import { LUGARES } from '../data/filterOptions';
import { OBJETIVOS } from '../data/objetivos';
import { DIAS_SEMANA } from '../data/diasSemana';

import {
  NIVELES,
  HUECOS,
  PLANTILLAS_DIA,
  REPARTO_POR_DIAS,
  DIAS_SEMANA_POR_FRECUENCIA,
  PLANTILLA_LISTA,
  EQUIPAMIENTO_PORTATIL,
} from '../data/generadorConfig';

import type { Exercise } from '../types/exercise';
import type {
  ModoRutina,
  ObjetivoId,
  DiaRutina,
  EjercicioRutina,
  ResultadoGenerador,
  OpcionesGenerador,
} from '../types/routine';

import type {
  Nivel,
  TipoHueco,
  TipoPlantillaDia,
} from '../data/generadorConfig';

const PORTATIL: readonly string[] = EQUIPAMIENTO_PORTATIL;

type NivelId = Nivel['id'];

// El nivel elegido y todos los anteriores
const nivelesPermitidos = (nivel: NivelId): NivelId[] => {
  const indice = NIVELES.findIndex((n) => n.id === nivel);
  return NIVELES.slice(0, indice + 1).map((n) => n.id);
};

// ¿Se puede hacer este ejercicio en el lugar elegido?
const esCompatibleConLugar = (ejercicio: Exercise, lugar: OpcionesGenerador['lugar']): boolean => {
  if (ejercicio.lugar === lugar) return true;
  if (lugar === 'gimnasio') return true;

  if (lugar === 'aire-libre') {
    return (
      ejercicio.lugar === 'casa' &&
      ejercicio.equipamiento.every((q) => PORTATIL.includes(q))
    );
  }

  return false;
};

// ¿Encaja este ejercicio en el hueco? El músculo principal es el primero de su lista
const cumpleHueco = (ejercicio: Exercise, hueco: (typeof HUECOS)[TipoHueco],): boolean =>
  ejercicio.grupoMuscular === hueco.grupo &&
  (hueco.principal === null || hueco.principal.includes(ejercicio.musculos[0]));

const elegirAlAzar = <T,>(lista: T[]): T => lista[Math.floor(Math.random() * lista.length)];

// Prefiere ejercicios que aún no estén en la rutina. Dentro del mismo día nunca repite
const elegirEjercicio = (candidatos: Exercise[], usadosRutina: Set<number>, usadosDia: Set<number>) => {
  const delDia = candidatos.filter((e) => !usadosDia.has(e.id));
  const nuevos = delDia.filter((e) => !usadosRutina.has(e.id));
  const opciones = nuevos.length > 0 ? nuevos : delDia;

  return opciones.length > 0 ? elegirAlAzar(opciones) : null;
};

// Los que trabajan más músculos primero, y el core siempre al final
const ordenarDia = (ejercicios: Exercise[]): Exercise[] =>
  [...ejercicios].sort((a, b) => {
    const aEsCore = a.grupoMuscular === 'Core';
    const bEsCore = b.grupoMuscular === 'Core';

    if (aEsCore !== bEsCore) return aEsCore ? 1 : -1;
    return b.musculos.length - a.musculos.length;
  });

const parametrosDe = (objetivoId: ObjetivoId, nivelId: NivelId) => {
  const objetivo = OBJETIVOS.find((o) => o.id === objetivoId);
  const nivel = NIVELES.find((n) => n.id === nivelId);

  if (!objetivo || !nivel) {
    throw new Error(`Objetivo o nivel no válido: ${objetivoId}, ${nivelId}`);
  }

  return {
    series: Math.max(2, objetivo.series + nivel.ajusteSeries),
    reps: objetivo.reps,
    segundos: objetivo.segundos,
    descanso: objetivo.descanso,
  };
}; 

// Devuelve los días que tendrá el plan, cada uno con su tipo (o null si es descanso)
const planificarDias = (modo: ModoRutina, diasPorSemana: OpcionesGenerador['diasPorSemana']) => {
  if (modo === 'lista') {
    return [{ id: 'lista', nombre: 'Mi lista', tipo: PLANTILLA_LISTA }];
  }

  const tipos = REPARTO_POR_DIAS[diasPorSemana];

  if (modo === 'dias') {
    return tipos.map((tipo, indice) => ({
      id: `dia-${crypto.randomUUID()}`,
      nombre: `Día ${indice + 1}`,
      tipo,
    }));
  }

  // Semana: siempre los 7 días; solo los elegidos llevan ejercicios
  const elegidos: readonly string[] = DIAS_SEMANA_POR_FRECUENCIA[diasPorSemana];

  return DIAS_SEMANA.map((dia) => {
    const posicion = elegidos.indexOf(dia.id);
    return { ...dia, tipo: posicion === -1 ? null : tipos[posicion] };
  });
};

export function generarRutina({ objetivo, nivel, lugar, diasPorSemana, modo, }: OpcionesGenerador & { modo: ModoRutina }): ResultadoGenerador {
  if (modo !== 'lista' && !REPARTO_POR_DIAS[diasPorSemana]) {
    throw new Error(`Número de días no válido: ${diasPorSemana}`);
  }

  const niveles = nivelesPermitidos(nivel);
  const catalogo = exercises.filter(
    (e) => niveles.includes(e.dificultad) && esCompatibleConLugar(e, lugar)
  );

  const parametros = parametrosDe(objetivo, nivel);
  const lugarTexto = LUGARES.find((l) => l.value === lugar)?.label.toLowerCase();
  const nivelTexto = NIVELES.find((n) => n.id === nivel)?.label.toLowerCase();

  const usadosRutina = new Set<number>();
  const avisos = new Set<string>();

  const dias: DiaRutina[] = planificarDias(modo, diasPorSemana).map(({ tipo, ...dia }) => {
    if (!tipo) return { ...dia, ejercicios: [] };

    const usadosDia = new Set<number>();
    const elegidos: Exercise[] = [];

    PLANTILLAS_DIA[tipo as TipoPlantillaDia].huecos.forEach((idHueco) => {
      const hueco = HUECOS[idHueco];
      const candidatos = catalogo.filter((e) => cumpleHueco(e, hueco));
      const elegido = elegirEjercicio(candidatos, usadosRutina, usadosDia);

      if (!elegido) {
        avisos.add(
          `No hay ejercicios de ${hueco.etiqueta.toLowerCase()} para ${lugarTexto} y nivel ${nivelTexto}.`
        );
        return;
      }

      usadosRutina.add(elegido.id);
      usadosDia.add(elegido.id);
      elegidos.push(elegido);
    });

    const ejercicios: EjercicioRutina[] = ordenarDia(elegidos).map(
      (e) => ({
        uid: crypto.randomUUID(),
        ejercicioId: e.id,
        series: parametros.series,
        reps: e.tipo === 'tiempo' ? parametros.segundos : parametros.reps,
        descanso: parametros.descanso,
      }),
    );

    return { ...dia, ejercicios };
  });

  return { dias, avisos: Array.from(avisos), };
}