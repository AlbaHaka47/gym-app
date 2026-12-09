import type { FiltrosEjercicios } from '../../types/filters';
import '../../assets/GroupPills.css';

type Grupo = FiltrosEjercicios['grupo'];

const GRUPOS: { value: Grupo; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'Tren superior', label: 'Tren superior' },
  { value: 'Tren inferior', label: 'Tren inferior' },
  { value: 'Core', label: 'Core' },
  { value: 'Cuerpo completo', label: 'Cuerpo completo' },
];

interface GroupPillsProps {
  value: Grupo;
  onChange: (grupo: Grupo) => void;
}

function GroupPills({ value, onChange }: GroupPillsProps) {
  return (
    <div className="pills" role="group" aria-label="Grupo muscular">
      {GRUPOS.map((grupo) => (
        <button
          key={grupo.value}
          type="button"
          className={`pill ${value === grupo.value ? 'activo' : ''}`}
          aria-pressed={value === grupo.value}
          onClick={() => onChange(grupo.value)}
        >
          {grupo.label}
        </button>
      ))}
    </div>
  );
}

export default GroupPills;