import '../assets/Footer.css';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            AnyWhere<span>Fit</span>
          </Link>
          <p>Entrena a tu ritmo. Donde quieras.</p>
        </div>

        <nav className="footer-nav" aria-label="Enlaces del pie de página">
          <span className="footer-title">Explora</span>
          <ul>
            <li>
              <Link to="/entrenamientos">Entrenamientos</Link>
            </li>
            <li>
              <Link to="/generar-rutina">Generar rutina</Link>
            </li>
            <li>
              <Link to="/calculadoras">Calculadoras</Link>
            </li>
          </ul>
        </nav>

        <div className="footer-notice">
          <span className="footer-title">Importante</span>
          <p>
            Las rutinas de AnyWhereFit son orientativas. Si tienes dudas o
            alguna lesión, consulta con un profesional antes de entrenar.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <small>© 2026 AnyWhereFit</small>
      </div>
    </footer>
  );
}

export default Footer;