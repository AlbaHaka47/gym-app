import '../../assets/ExerciseCard.css';

import type { Dificultad, Exercise, Lugar } from '../../types/exercise';

interface ExerciseCardProps {
  exercise: Exercise;
}

const NIVELES: Record<Dificultad, number> = {
  principiante: 1,
  intermedio: 2,
  avanzado: 3,
};

const ICONOS_LUGAR: Record<Lugar, string> = {
  casa: 'pi-home',
  gimnasio: 'pi-bolt',
  'aire-libre': 'pi-sun',
};

const ETIQUETAS: Partial<Record<string, string>> = {
  cuadriceps: 'Cuádriceps',
  gluteos: 'Glúteos',
};

function etiqueta(valor: string): string {
  const especial = ETIQUETAS[valor];
  if (especial) return especial;
  const texto = valor.replace(/-/g, ' ');
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function ExerciseCard({ exercise }: ExerciseCardProps) {
  const nivel = NIVELES[exercise.dificultad];

  return (
    <article className={`exercise-card ${exercise.color}`}>
      <div className="exercise-top">
        <span className="exercise-group">{exercise.grupoMuscular}</span>

        <span className="exercise-level">
          <span className="level-bars" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`level-bar ${n <= nivel ? 'active' : ''}`}
              ></span>
            ))}
          </span>
          {etiqueta(exercise.dificultad)}
        </span>
      </div>

      <h3>{exercise.nombre}</h3>

      <div className="exercise-meta">
        <span className="exercise-place">
          <i className={`pi ${ICONOS_LUGAR[exercise.lugar]}`} aria-hidden="true"></i>
          {etiqueta(exercise.lugar)}
        </span>

        {exercise.tipo === 'tiempo' && (
          <span className="exercise-badge">
            <i className="pi pi-clock" aria-hidden="true"></i>
            Tiempo
          </span>
        )}
      </div>

      <ul className="exercise-chips" aria-label="Músculos trabajados">
        {exercise.musculos.map((musculo, indice) => (
          <li
            key={musculo}
            className={`exercise-chip ${indice === 0 ? 'main' : ''}`}
          >
            {etiqueta(musculo)}
          </li>
        ))}
      </ul>

      <ul className="exercise-chips" aria-label="Equipamiento">
        {exercise.equipamiento.map((equipo) => (
          <li key={equipo} className="exercise-chip equipment">
            {etiqueta(equipo)}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default ExerciseCard;