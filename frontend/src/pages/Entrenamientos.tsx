import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import exercises from '../data/exercises';
import GroupPills from '../components/training/GroupPills';
import { filtrarEjercicios } from '../utils/filtrarEjercicios';
import Filters from '../components/training/Filters';
import ExerciseList from '../components/training/ExerciseList';
import SearchBar from '../components/SearchBar';
import type { FiltrosEjercicios } from '../types/filters';
import '../assets/Entrenamientos.css';

const FILTROS_INICIALES: FiltrosEjercicios = {
  lugar: 'todos',
  dificultad: 'todas',
  grupo: 'todos',
  musculos: [],
  equipamiento: [],
  busqueda: '',
};

const LUGARES_VALIDOS = ['casa', 'gimnasio', 'aire-libre'] as const;

// Si el valor de la URL no es un lugar válido, se usa "todos"
const lugarInicial = (valor: string | null): FiltrosEjercicios['lugar'] =>
  LUGARES_VALIDOS.find((lugar) => lugar === valor) ?? 'todos';

// Cuántos filtros del panel plegable están activos
const contarFiltrosAvanzados = (filtros: FiltrosEjercicios) =>
  (filtros.lugar !== 'todos' ? 1 : 0) +
  (filtros.dificultad !== 'todas' ? 1 : 0) +
  filtros.musculos.length +
  filtros.equipamiento.length;

function Entrenamientos() {
  const [searchParams] = useSearchParams();

  const [filtros, setFiltros] = useState<FiltrosEjercicios>({
    ...FILTROS_INICIALES,
    lugar: lugarInicial(searchParams.get('lugar')),
  });

  const avanzados = contarFiltrosAvanzados(filtros);
  const [panelAbierto, setPanelAbierto] = useState(avanzados > 0);

  const ejerciciosFiltrados = filtrarEjercicios(exercises, filtros);
  const total = ejerciciosFiltrados.length;
  const hayFiltros =
    avanzados > 0 || filtros.grupo !== 'todos' || filtros.busqueda !== '';

  return (
    <main className="training-page">

      <div className="training-header">
        <div>
          <h1>Encuentra el  <span className="training-accent">ejercicio que necesitas</span></h1>
          <p>Explora ejercicios según tu lugar, nivel y equipamiento.</p>
        </div>

        <div className="training-search">
          <SearchBar
            value={filtros.busqueda}
            onChange={(texto) => setFiltros((prev) => ({ ...prev, busqueda: texto }))}
          />
        </div>
      </div>

      <div className="training-toolbar">
        <GroupPills
          value={filtros.grupo}
          onChange={(grupo) => setFiltros((prev) => ({ ...prev, grupo }))}
        />
      </div>

      {panelAbierto && <Filters filtros={filtros} setFiltros={setFiltros} />}

      <div className="training-results">
        <p aria-live="polite">
          {total} {total === 1 ? 'ejercicio' : 'ejercicios'}
        </p>

        {hayFiltros && (
          <button
            type="button"
            className="btn-clear"
            onClick={() => setFiltros(FILTROS_INICIALES)}
          >
            Limpiar filtros
          </button>
        )}

        <button
          type="button"
          className="btn-filters"
          aria-expanded={panelAbierto}
          aria-controls="panel-filtros"
          onClick={() => setPanelAbierto((abierto) => !abierto)}
        >
          <i className="pi pi-sliders-h" aria-hidden="true"></i>
          <span className="btn-filters-text">Más filtros</span>
          {avanzados > 0 && <span className="badge">{avanzados}</span>}
        </button>
      </div>

      <ExerciseList ejercicios={ejerciciosFiltrados} />
    </main>
  );
}

export default Entrenamientos;