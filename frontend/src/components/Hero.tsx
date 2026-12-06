import { Link } from 'react-router-dom';
import exercises from '../data/exercises';
import { OBJETIVOS } from '../data/objetivos';
import HeroPreview from './HeroPreview';
import '../assets/Hero.css';
import '../assets/Buttons.css';

const ESTADISTICAS = [
  { valor: exercises.length, etiqueta: 'ejercicios' },
  { valor: new Set(exercises.map((e) => e.lugar)).size, etiqueta: 'lugares para entrenar' },
  { valor: OBJETIVOS.length, etiqueta: 'objetivos' },
];

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          <span className="hero-dot" aria-hidden="true"></span>
          ENTRENA. PLANIFICA. SUPÉRATE.
        </span>

        <h1>
          Entrena a tu ritmo, <span className="hero-accent">donde quieras.</span>
        </h1>

        <p>
          Encuentra ejercicios, genera tu rutina automáticamente o móntala
          arrastrando, y descárgala en PDF.
        </p>

        <div className="hero-buttons">
          <Link to="/generar-rutina" className="btn-primary">
            <i className="pi pi-sliders-h" aria-hidden="true"></i> Crear mi rutina
          </Link>
          <Link to="/entrenamientos" className="btn-secondary">
            Explorar ejercicios
          </Link>
        </div>

        <ul className="hero-stats">
          {ESTADISTICAS.map((estadistica) => (
            <li key={estadistica.etiqueta}>
              <strong>{estadistica.valor}</strong>
              <span>{estadistica.etiqueta}</span>
            </li>
          ))}
        </ul>
      </div>

      <HeroPreview />
    </section>
  );
}

export default Hero;