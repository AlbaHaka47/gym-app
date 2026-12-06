import ExerciseCard from './ExerciseCard';
import type { Exercise } from '../../types/exercise';

interface ExerciseListProps {
  ejercicios: Exercise[];
}

function ExerciseList({ ejercicios }: ExerciseListProps) {
  if (ejercicios.length === 0) {
    return (
      <div className="exercise-empty">
        <i className="pi pi-search" aria-hidden="true"></i>
        <p>No hay ejercicios con esos filtros.</p>
      </div>
    );
  }

  return (
    <div className="exercise-grid">
      {ejercicios.map((exercise) => (
        <ExerciseCard key={exercise.id} exercise={exercise} />
      ))}
    </div>
  );
}

export default ExerciseList;