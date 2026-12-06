import { Link } from 'react-router-dom';
import '../assets/Buttons.css';
import '../assets/CallToAction.css';

function CallToAction() {
  return (
    <section className="cta">
      <div className="cta-card">
        <h2>Empieza tu primera rutina</h2>
        <p>Genera una rutina en unos segundos y descárgala en PDF.</p>

        <div className="cta-buttons">
          <Link to="/generar-rutina" className="btn-primary">
            <i className="pi pi-sliders-h" aria-hidden="true"></i> Crear mi rutina
          </Link>
          <Link to="/entrenamientos" className="btn-secondary">
            Ver ejercicios
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;