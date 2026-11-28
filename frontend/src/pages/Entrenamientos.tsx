import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import Filters from '../components/training/Filters';
import ExerciseList from '../components/training/ExerciseList';
import SearchBar from '../components/SearchBar'; 
import type { Lugar } from '../types/exercise';
import type { FiltrosEjercicio } from '../utils/filtrarEjercicios';
import '../assets/Entrenamientos.css';

const LUGARES_VALIDOS: Lugar[] = [
  'casa',
  'gimnasio',
  'aire-libre',
];

function Entrenamientos() {
  const [searchParams] = useSearchParams();
  const lugarParametro = searchParams.get('lugar');

  const lugarInicial: Lugar | 'todos' =
    lugarParametro && LUGARES_VALIDOS.includes(lugarParametro as Lugar)
      ? (lugarParametro as Lugar)
      : 'todos';

  const [filtros, setFiltros] = useState<FiltrosEjercicio>({
    lugar: lugarInicial,
    dificultad: "todas",
    musculos: [],
    equipamiento: [],
    busqueda: "" 
  });

  return (
    <main className="training-page">

      <div className="training-header">

        <h1>
          Encuentra el ejercicio que necesitas
        </h1>

        <p>
          Explora ejercicios según tu lugar,
          nivel y equipamiento.
        </p>
      </div>

      <div className="training-content">

        <Filters filtros={filtros} setFiltros={setFiltros} />

        <section className="exercise-section">
          <h2>Todos los ejercicios</h2>

          <SearchBar
            value={filtros.busqueda}
            onChange={(texto) =>
              setFiltros((prev) => ({ ...prev, busqueda: texto }))
            }
          />

          <ExerciseList filtros={filtros} />
          
        </section>

      </div>

    </main>
  );
}

export default Entrenamientos;