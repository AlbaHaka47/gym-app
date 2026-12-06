import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../assets/Header.css';

const ENLACES = [
  { to: '/entrenamientos', label: 'Entrenamientos', icon: 'pi-bolt' },
  { to: '/generar-rutina', label: 'Generar rutina', icon: 'pi-sliders-h' },
  { to: '/calculadoras', label: 'Calculadoras', icon: 'pi-calculator' },
];

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={() => setMenuAbierto(false)}>
        AnyWhere<span>Fit</span>
      </Link>

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuAbierto}
        aria-controls="menu-principal"
        onClick={() => setMenuAbierto((abierto) => !abierto)}
      >
        <i className={menuAbierto ? 'pi pi-times' : 'pi pi-bars'} aria-hidden="true"></i>
      </button>

      <nav
        id="menu-principal"
        className={menuAbierto ? 'nav-menu abierto' : 'nav-menu'}
        aria-label="Principal"
      >
        <ul className="nav-links">
          {ENLACES.map((enlace) => (
            <li key={enlace.to}>
              <NavLink
                to={enlace.to}
                className={({ isActive }) => (isActive ? 'nav-link activo' : 'nav-link')}
                onClick={() => setMenuAbierto(false)}
              >
                <i className={`pi ${enlace.icon}`} aria-hidden="true"></i>
                {enlace.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;