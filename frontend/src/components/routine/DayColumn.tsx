import type { MouseEvent } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import RoutineExercise from './RoutineExercise';
import { ejercicioPorId } from '../../utils/ejercicioPorId';
import '../../assets/DayColumn.css';

import type {
  CampoEjercicioRutina,
  DiaRutina,
  Direccion,
  EjercicioRutina,
} from '../../types/routine';

export interface DayColumnProps {
  dia: DiaRutina;
  activo: boolean;
  resaltado: boolean;
  onSelect: () => void;
  onUpdate: (
    diaId: string,
    uid: string,
    campo: CampoEjercicioRutina,
    valor: EjercicioRutina['series']
  ) => void;
  onDelete: (diaId: string, uid: string) => void;
  onMove: (diaId: string, uid: string, direccion: Direccion) => void;
  onRemove: (() => void) | null;
}

function DayColumn({
  dia,
  activo,
  resaltado,
  onSelect,
  onUpdate,
  onDelete,
  onMove,
  onRemove,
}: DayColumnProps) {
  const { setNodeRef } = useDroppable({
    id: dia.id,
    data: { type: 'dia' },
  });

  const handleRemove = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    const confirmado =
      dia.ejercicios.length === 0 ||
      window.confirm(`¿Eliminar ${dia.nombre} y sus ejercicios?`);

    if (confirmado) onRemove?.();
  };

  return (
    <div
      ref={setNodeRef}
      className={`day-column ${activo ? 'activo' : ''} ${resaltado ? 'over' : ''}`}
      onClick={onSelect}
    >
      <div className="day-header">
        <div className="day-title">
          <h3>{dia.nombre}</h3>
          {dia.ejercicios.length > 0 && (
            <span className="day-count" title={`${dia.ejercicios.length} ejercicios`}>
              {dia.ejercicios.length}
            </span>
          )}

          {onRemove && (
            <button
              type="button"
              className="btn-remove-day"
              aria-label={`Eliminar ${dia.nombre}`}
              onClick={handleRemove}
            >
              <i className="pi pi-times" aria-hidden="true"></i>
            </button>
          )}
        </div>

        <SortableContext
          items={dia.ejercicios.map((item) => item.uid)}
          strategy={verticalListSortingStrategy}
        >
          {dia.ejercicios.length === 0 ? (
            <p className="day-empty">Aún no hay ejercicios</p>
          ) : (
            <ul className="day-list">
              {dia.ejercicios.map((item, index) => {
                const ejercicio = ejercicioPorId(item.ejercicioId);
                if (!ejercicio) return null;

                return (
                  <RoutineExercise
                    key={item.uid}
                    item={item}
                    diaId={dia.id}
                    ejercicio={ejercicio}
                    onChange={(campo, valor) => onUpdate(dia.id, item.uid, campo, valor)}
                    onDelete={() => onDelete(dia.id, item.uid)}
                    onMove={(direccion) => onMove(dia.id, item.uid, direccion)}
                    isFirst={index === 0}
                    isLast={index === dia.ejercicios.length - 1}
                  />
                );
              })}
            </ul>
          )}
        </SortableContext>
      </div>
    </div>
  );
}

export default DayColumn;