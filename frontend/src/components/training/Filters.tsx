import '../../assets/Filters.css';

import { Fragment } from 'react';
import type { ChangeEvent, Dispatch, SetStateAction } from 'react';

import {
  LUGARES,
  DIFICULTADES,
  GRUPOS_MUSCULARES,
  EQUIPAMIENTO,
} from '../../data/filterOptions';

import type { FiltrosEjercicios } from '../../types/filters';

interface FiltersProps {
  filtros: FiltrosEjercicios;
  setFiltros: Dispatch<SetStateAction<FiltrosEjercicios>>;
}

function Filters({ filtros, setFiltros }: FiltersProps) {

  const handleLugar = (e: ChangeEvent<HTMLInputElement>) => {
    const lugar = e.target.value as FiltrosEjercicios['lugar'];
    setFiltros((prev) => ({ ...prev, lugar }));
  };

  const handleDificultad = (e: ChangeEvent<HTMLInputElement>) => {
    const dificultad = e.target.value as FiltrosEjercicios['dificultad'];
    setFiltros((prev) => ({ ...prev, dificultad }));
  };

  const handleMusculo = (e: ChangeEvent<HTMLInputElement>) => {
    const musculo = e.target.value as FiltrosEjercicios['musculos'][number];

    setFiltros((prev) => ({
      ...prev,
      musculos: prev.musculos.includes(musculo)
        ? prev.musculos.filter((item) => item !== musculo)
        : [...prev.musculos, musculo],
    }));
  };

  const handleEquipamiento = (e: ChangeEvent<HTMLInputElement>) => {
    const equipamiento = e.target.value as FiltrosEjercicios['equipamiento'][number];

    setFiltros((prev) => ({
      ...prev,
      equipamiento: prev.equipamiento.includes(equipamiento)
        ? prev.equipamiento.filter((item) => item !== equipamiento)
        : [...prev.equipamiento, equipamiento],
    }));
  };

  return (
    <section id="panel-filtros" className="filters" aria-label="Filtros avanzados"> 

      <section className="filter-group">
        <h3>Lugar</h3>

        {LUGARES.map((opcion) => (
          <div className="places" key={opcion.value}>
            <input
              id={opcion.value}
              type="radio"
              name="lugar"
              value={opcion.value}
              checked={filtros.lugar === opcion.value}
              onChange={handleLugar}
            />
            <label htmlFor={opcion.value}>{opcion.label}</label>
          </div>
        ))}
      </section>

      <section className="filter-group">
        <h3>Dificultad</h3>

        {DIFICULTADES.map((opcion) => (
          <div className="difficulty" key={opcion.value}>
            <input
              id={opcion.value}
              type="radio"
              name="dificultad"
              value={opcion.value}
              checked={filtros.dificultad === opcion.value}
              onChange={handleDificultad}
            />
            <label htmlFor={opcion.value}>{opcion.label}</label>
          </div>
        ))}
      </section>

      <section className="filter-group">
        <h3>Músculos</h3>

        {GRUPOS_MUSCULARES.map((grupo) => (
          <Fragment key={grupo.titulo}>
            <h4>{grupo.titulo}</h4>

            {grupo.opciones.map((opcion) => (
              <div className="muscles" key={opcion.value}>
                <input
                  id={opcion.value}
                  type="checkbox"
                  value={opcion.value}
                  checked={filtros.musculos.includes(opcion.value)}
                  onChange={handleMusculo}
                />
                <label htmlFor={opcion.value}>{opcion.label}</label>
              </div>
            ))}
          </Fragment>
        ))}
      </section>

      <section className="filter-group">
        <h3>Equipamiento</h3>

        {EQUIPAMIENTO.map((opcion) => (
          <div className="equipment" key={opcion.value}>
            <input
              id={opcion.value}
              type="checkbox"
              value={opcion.value}
              checked={filtros.equipamiento.includes(opcion.value)}
              onChange={handleEquipamiento}
            />
            <label htmlFor={opcion.value}>{opcion.label}</label>
          </div>
        ))}
      </section>

    </section>
  );
}

export default Filters;