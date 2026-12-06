import { ejercicioPorId } from '../utils/ejercicioPorId';
import type { Exercise } from '../types/exercise';
import '../assets/HeroPreview.css';

const DIAS = [
  { letra: 'L', activo: true },
  { letra: 'M', activo: false },
  { letra: 'X', activo: true },
  { letra: 'J', activo: false },
  { letra: 'V', activo: true },
  { letra: 'S', activo: false },
  { letra: 'D', activo: false },
];

// Tres ejercicios reales del catálogo; si alguno ya no existe, se descarta
const EJEMPLO = [1, 37, 39]
  .map((id) => ejercicioPorId(id))
  .filter((ejercicio): ejercicio is Exercise => ejercicio !== undefined);

function HeroPreview() {
  return (
    <div className="preview" aria-hidden="true">
      <div className="preview-top">
        <span className="preview-title">Tu semana</span>
        <span className="preview-badge">Hipertrofia</span>
      </div>

      <div className="preview-week">
        {DIAS.map((dia) => (
          <span key={dia.letra} className={`preview-day ${dia.activo ? 'on' : ''}`}>
            {dia.letra}
          </span>
        ))}
      </div>

      <div className="preview-block">
        <h4>Lunes · Torso</h4>
        {EJEMPLO.map((ejercicio) => (
          <div key={ejercicio.id} className="preview-row">
            <span>{ejercicio.nombre}</span>
            <span>3 × 10 · 75 s</span>
          </div>
        ))}
      </div>

      <span className="preview-float pdf">
        <i className="pi pi-file-pdf"></i> PDF listo
      </span>
      <span className="preview-float drag">
        <i className="pi pi-arrows-alt"></i> Arrastra para ordenar
      </span>
    </div>
  );
}

export default HeroPreview;