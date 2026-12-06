import { Link } from 'react-router-dom';
import exercises from '../data/exercises';
import type { Lugar } from '../types/exercise';
import '../assets/TrainingPlaces.css';
import '../assets/Section.css';

interface LugarTarjeta {
  id: number;
  titulo: string;
  descripcion: string;
  icono: string;
  lugar: Lugar;
}

const LUGARES_TARJETAS: LugarTarjeta[] = [
  {
    id: 1,
    titulo: 'En casa',
    descripcion: 'Entrena con poco o ningún equipamiento.',
    icono: 'pi-home',
    lugar: 'casa',
  },
  {
    id: 2,
    titulo: 'Gimnasio',
    descripcion: 'Máquinas, pesas y todo el equipamiento.',
    icono: 'pi-building',
    lugar: 'gimnasio',
  },
  {
    id: 3,
    titulo: 'Aire libre',
    descripcion: 'Calistenia, running y entrenamiento exterior.',
    icono: 'pi-sun',
    lugar: 'aire-libre',
  },
];

const contarEjercicios = (lugar: Lugar) =>
  exercises.filter((ejercicio) => ejercicio.lugar === lugar).length;

function TrainingPlaces() {
  return (
    <section className="training-places">
      <div className="section-heading">
        <span className="section-tag">ELIGE TU ENTORNO</span>
        <h2>¿Dónde vas a entrenar hoy?</h2>
        <p>
          Encuentra ejercicios adaptados al lugar y al equipamiento que tienes
          disponible.
        </p>
      </div>

      <div className="places-grid">
        {LUGARES_TARJETAS.map((tarjeta) => (
          <Link
            key={tarjeta.id}
            to={`/entrenamientos?lugar=${tarjeta.lugar}`}
            className="place-card"
          >
            <span className="place-icon">
              <i className={`pi ${tarjeta.icono}`} aria-hidden="true"></i>
            </span>

            <h3>{tarjeta.titulo}</h3>
            <p>{tarjeta.descripcion}</p>

            <div className="place-footer">
              <span className="place-count">
                {contarEjercicios(tarjeta.lugar)} ejercicios
              </span>
              <i className="pi pi-arrow-right place-arrow" aria-hidden="true"></i>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default TrainingPlaces;