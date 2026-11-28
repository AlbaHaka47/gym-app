import exercises from '../../data/exercises';
import { filtrarEjercicios } from '../../utils/filtrarEjercicios';
import ExerciseCard from './ExerciseCard';
import type { FiltrosEjercicios } from '../../types/filters';

interface ExerciseListProps {
  filtros: FiltrosEjercicios;
}

function ExerciseList({ filtros }: ExerciseListProps) {
  const ejerciciosFiltrados = filtrarEjercicios(exercises, filtros);

  if (ejerciciosFiltrados.length === 0) {
    return <p>No hay ejercicios con esos filtros.</p>;
  }

  return (
    <div className="exercise-grid">
      {ejerciciosFiltrados.map((exercise) => (
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
        />
      ))}
    </div>
  );
}

export default ExerciseList;