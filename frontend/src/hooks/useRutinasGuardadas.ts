import { useState, useEffect } from 'react';
import { normalizarRutina } from '../utils/normalizarRutina';
import type { Rutina } from '../types/routine';

const CLAVE = 'anywherefit:rutinas';

const esRutinaGuardada = (rutina: Rutina | null): rutina is RutinaGuardada =>
  rutina !== null && typeof rutina.id === 'string';

type RutinaGuardada = Rutina & {
  id: string;
  guardadaEn: string;
};

const cargar = (): RutinaGuardada[] => {
  try {
    const texto = localStorage.getItem(CLAVE);
    const lista = texto ? JSON.parse(texto) : [];
    if (!Array.isArray(lista)) return [];

    return lista.map(normalizarRutina).filter(esRutinaGuardada);
  } catch {
    return [];
  }
};

export function useRutinasGuardadas() {
  const [rutinas, setRutinas] = useState<RutinaGuardada[]>(cargar);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(rutinas));
    } catch {
      // Sin espacio o almacenamiento bloqueado: seguimos sin guardar
    }
  }, [rutinas]);

  const guardarRutina = (rutina: Rutina): string => {
    const id = rutina.id ?? crypto.randomUUID();
    const copia: RutinaGuardada = { ...rutina, id, guardadaEn: new Date().toISOString() };

    setRutinas((prev) =>
      prev.some((r) => r.id === id)
        ? prev.map((r) => (r.id === id ? copia : r))
        : [copia, ...prev]
    );

    return id;
  };

  const eliminarRutina = (id: string) => {
    setRutinas((prev) => prev.filter((r) => r.id !== id));
  };

  return { rutinas, guardarRutina, eliminarRutina };
}