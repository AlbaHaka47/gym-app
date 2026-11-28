import DayColumn from './DayColumn';
import type { DayColumnProps } from './DayColumn';
import type { DiaRutina } from '../../types/routine';
import '../../assets/RoutineBoard.css';

interface RoutineBoardProps
  extends Pick<DayColumnProps, 'onUpdate' | 'onDelete' | 'onMove'> {
  dias: DiaRutina[];
  diaActivo: string;
  diaSobre: string | null;
  onSelectDay: (diaId: string) => void;
  onRemoveDay: ((diaId: string) => void) | null;
}

function RoutineBoard({
  dias,
  diaActivo,
  diaSobre,
  onSelectDay,
  onUpdate,
  onDelete,
  onMove,
  onRemoveDay,
}: RoutineBoardProps) {
  return (
    <div className="week-board">
      {dias.map((dia) => (
        <DayColumn
          key={dia.id}
          dia={dia}
          activo={dia.id === diaActivo}
          resaltado={dia.id === diaSobre}
          onSelect={() => onSelectDay(dia.id)}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onMove={onMove}
          onRemove={onRemoveDay ? () => onRemoveDay(dia.id) : null}
        />
      ))}
    </div>
  );
}

export default RoutineBoard;