import { useState } from 'react';
import { LUGARES } from '../../data/filterOptions';
import { NIVELES } from '../../data/generadorConfig';
import { OBJETIVOS } from '../../data/objetivos';
import '../../assets/GeneratorPanel.css';

import type { FormEvent } from 'react';
import type { ModoRutina, ObjetivoId, OpcionesGenerador } from '../../types/routine';

const LUGARES_GENERADOR = LUGARES.filter((l) => l.value !== 'todos');
const OPCIONES_DIAS = [2, 3, 4, 5] as const;

interface GeneratorPanelProps {
  objetivo: ObjetivoId;
  modo: ModoRutina;
  onGenerate: (opciones: OpcionesGenerador) => void;
  onClose: () => void;
}

type OpcionesPanel = Omit<OpcionesGenerador, 'objetivo'>;

function GeneratorPanel({ objetivo, modo, onGenerate, onClose }: GeneratorPanelProps) {
  const [opciones, setOpciones] = useState<OpcionesPanel>({
    lugar: 'gimnasio',
    nivel: 'intermedio',
    diasPorSemana: 3,
  });

  const cambiar = <K extends keyof OpcionesPanel>(campo: K, valor: OpcionesPanel[K]) => {
    setOpciones((prev) => ({ ...prev, [campo]: valor }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onGenerate({ ...opciones, objetivo });
  };

  const objetivoLabel = OBJETIVOS.find((o) => o.id === objetivo)?.label;

  return (
    <form
      id="generator-panel"
      className="generator"
      aria-label="Opciones del generador"
      onSubmit={handleSubmit}
    >
      <p className="generator-summary">
        Objetivo: <strong>{objetivoLabel}</strong> (puedes cambiarlo arriba)
      </p>

      <div className="generator-fields">
        <div className="field">
          <label htmlFor="gen-lugar">Lugar</label>
          <select
            id="gen-lugar"
            value={opciones.lugar}
            onChange={(e) => cambiar('lugar', e.target.value as OpcionesPanel['lugar'])}
          >
            {LUGARES_GENERADOR.map((lugar) => (
              <option key={lugar.value} value={lugar.value}>
                {lugar.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="gen-nivel">Nivel</label>
          <select
            id="gen-nivel"
            value={opciones.nivel}
            onChange={(e) => cambiar('nivel', e.target.value as OpcionesPanel['nivel'])}
          >
            {NIVELES.map((nivel) => (
              <option key={nivel.id} value={nivel.id}>
                {nivel.label}
              </option>
            ))}
          </select>
        </div>

        {modo !== 'lista' && (
          <div className="field">
            <label htmlFor="gen-dias">Días de entrenamiento</label>
            <select
              id="gen-dias"
              value={opciones.diasPorSemana}
              onChange={(e) =>
                cambiar('diasPorSemana', Number(e.target.value) as OpcionesPanel['diasPorSemana'])
              }
            >
              {OPCIONES_DIAS.map((dias) => (
                <option key={dias} value={dias}>
                  {dias} días
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {modo === 'lista' && (
        <p className="generator-hint">
          En el modo Lista se genera un único bloque de cuerpo completo.
        </p>
      )}

      <p className="generator-disclaimer">
        <i className="pi pi-info-circle" aria-hidden="true"></i>
        Las rutinas generadas son orientativas y no sustituyen el consejo de un
        profesional del ejercicio o de la salud. Ajusta el peso y la intensidad a tu
        nivel y consulta antes de empezar si tienes alguna lesión o problema de salud.
      </p>

      <div className="generator-actions">
        <button type="submit">
          <i className="pi pi-bolt" aria-hidden="true"></i> Generar
        </button>
        <button type="button" onClick={onClose}>
          <i className="pi pi-times" aria-hidden="true"></i> Cerrar
        </button>
      </div>
    </form>
  );
}

export default GeneratorPanel;