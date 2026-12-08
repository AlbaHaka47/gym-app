import { useState } from 'react';
import exercises from '../../data/exercises';
import { LUGARES, DIFICULTADES } from '../../data/filterOptions';
import { filtrarEjercicios } from '../../utils/filtrarEjercicios';
import SearchBar from '../SearchBar';
import GroupPills from '../training/GroupPills';
import DraggableExercise from './DraggableExercise';

import type { FiltrosEjercicios } from '../../types/filters';

import '../../assets/ExercisePicker.css';

interface ExercisePickerProps {
  diaActivoNombre: string;
  onAdd: (ejercicioId: number) => void;
}

function ExercisePicker({ diaActivoNombre, onAdd }: ExercisePickerProps) {
  const [filtros, setFiltros] = useState<FiltrosEjercicios>({
    lugar: "todos",
    dificultad: "todas",
    grupo: "todos",
    musculos: [],
    equipamiento: [],
    busqueda: ""
  });

  const cambiarFiltro = <K extends keyof FiltrosEjercicios>(
    campo: K,
    valor: FiltrosEjercicios[K]
  ) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }));
  };

  const ejerciciosFiltrados = filtrarEjercicios(exercises, filtros);

  return (
    <section className="picker">
      <h2>Ejercicios</h2>

      <div className="picker-filters">
        <div className="field">
          <label htmlFor="picker-lugar">Lugar</label>
          <select
            id="picker-lugar"
            value={filtros.lugar}
            onChange={(e) => cambiarFiltro('lugar', e.target.value as FiltrosEjercicios['lugar'])}
          >
            {LUGARES.map((opcion) => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="picker-dificultad">Dificultad</label>
          <select
            id="picker-dificultad"
            value={filtros.dificultad}
            onChange={(e) =>
              cambiarFiltro('dificultad', e.target.value as FiltrosEjercicios['dificultad'])
            }
          >
            {DIFICULTADES.map((opcion) => (
              <option key={opcion.value} value={opcion.value}>
                {opcion.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <SearchBar
        value={filtros.busqueda}
        onChange={(texto) => cambiarFiltro("busqueda", texto)}
      />

      <div className="training-toolbar">
        <GroupPills
          value={filtros.grupo}
          onChange={(grupo) => setFiltros((prev) => ({ ...prev, grupo }))}
        />
      </div>

      <p className="picker-target">
        Añadiendo a: <strong>{diaActivoNombre}</strong>
      </p>

      <div className="picker-grid">
        {ejerciciosFiltrados.length === 0 ? (
          <p className="picker-empty">No hay ejercicios con esos filtros.</p>
        ) : (
          ejerciciosFiltrados.map((exercise) => (
            <DraggableExercise
              key={exercise.id}
              exercise={exercise}
              onAdd={onAdd}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default ExercisePicker;