import type { ChangeEvent } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Exercise } from '../../types/exercise';
import type {
  CampoEjercicioRutina,
  Direccion,
  EjercicioRutina,
} from '../../types/routine';
import '../../assets/RoutineExercise.css';

interface RoutineExerciseProps {
  item: EjercicioRutina;
  diaId: string;
  ejercicio: Exercise;
  onChange: (campo: CampoEjercicioRutina, valor: EjercicioRutina['series']) => void;
  onDelete: () => void;
  onMove: (direccion: Direccion) => void;
  isFirst: boolean;
  isLast: boolean;
}

interface ConfigChip {
  campo: CampoEjercicioRutina;
  etiqueta: string;
  nombreAccesible: string;
  min: number;
  max: number;
  paso: number;
}

function RoutineExercise({
  item,
  diaId,
  ejercicio,
  onChange,
  onDelete,
  onMove,
  isFirst,
  isLast,
}: RoutineExerciseProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.uid,
    data: { type: 'item', diaId, ejercicioId: item.ejercicioId },
    attributes: { roleDescription: 'ejercicio ordenable' },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const esTiempo = ejercicio.tipo === 'tiempo';

  const chips: ConfigChip[] = [
    {
      campo: 'series',
      etiqueta: 'series',
      nombreAccesible: 'Series',
      min: 1,
      max: 10,
      paso: 1,
    },
    {
      campo: 'reps',
      etiqueta: esTiempo ? 'seg.' : 'reps',
      nombreAccesible: esTiempo ? 'Segundos' : 'Repeticiones',
      min: 1,
      max: esTiempo ? 300 : 50,
      paso: esTiempo ? 5 : 1,
    },
    {
      campo: 'descanso',
      etiqueta: 's desc.',
      nombreAccesible: 'Descanso en segundos',
      min: 0,
      max: 300,
      paso: 5,
    },
  ];

  const handleChange = (campo: CampoEjercicioRutina) => (e: ChangeEvent<HTMLInputElement>) => {
    const texto = e.target.value;
    onChange(campo, texto === '' ? '' : Number(texto));
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`routine-exercise ${isDragging ? 'dragging' : ''}`}
    >
      <div className="routine-exercise-header">
        <div className="routine-exercise-title">
          <button
            type="button"
            ref={setActivatorNodeRef}
            className="drag-handle"
            aria-label={`Arrastrar ${ejercicio.nombre}`}
            {...attributes}
            {...listeners}
          >
            <i className="pi pi-arrows-alt" aria-hidden="true"></i>
          </button>
          <span className="routine-exercise-name">{ejercicio.nombre}</span>
        </div>

        <div
          className="routine-exercise-actions"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            aria-label={`Subir ${ejercicio.nombre}`}
            disabled={isFirst}
            onClick={() => onMove(-1)}
          >
            <i className="pi pi-arrow-up" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            aria-label={`Bajar ${ejercicio.nombre}`}
            disabled={isLast}
            onClick={() => onMove(1)}
          >
            <i className="pi pi-arrow-down" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className="btn-delete"
            aria-label={`Eliminar ${ejercicio.nombre}`}
            onClick={onDelete}
          >
            <i className="pi pi-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <div className="routine-exercise-chips">
        {chips.map((chip) => (
          <label key={chip.campo} className="chip-field">
            <input
              type="number"
              min={chip.min}
              max={chip.max}
              step={chip.paso}
              value={item[chip.campo]}
              aria-label={`${chip.nombreAccesible} de ${ejercicio.nombre}`}
              onChange={handleChange(chip.campo)}
              onWheel={(e) => e.currentTarget.blur()}
            />
            <span>{chip.etiqueta}</span>
          </label>
        ))}
      </div>
    </li>
  );
}

export default RoutineExercise;