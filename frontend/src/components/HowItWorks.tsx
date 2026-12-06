import '../assets/Section.css';
import '../assets/HowItWorks.css';

interface Paso {
  numero: string;
  titulo: string;
  descripcion: string;
  icono: string;
}

const PASOS: Paso[] = [
  {
    numero: '01',
    titulo: 'Elige tu entorno y tu objetivo',
    descripcion:
      'Casa, gimnasio o aire libre. Fuerza, hipertrofia o pérdida de grasa. Tú decides dónde y para qué entrenas.',
    icono: 'pi-sliders-h',
  },
  {
    numero: '02',
    titulo: 'Genera o monta tu rutina',
    descripcion:
      'Deja que el generador proponga una semana completa, o arrastra los ejercicios a los días que prefieras.',
    icono: 'pi-bolt',
  },
  {
    numero: '03',
    titulo: 'Guárdala y llévala contigo',
    descripcion:
      'Guarda varias rutinas, ajústalas cuando quieras y descárgalas en PDF para tenerlas en el gimnasio.',
    icono: 'pi-file-pdf',
  },
];

function HowItWorks() {
  return (
    <section className="how">
      <div className="section-heading">
        <span className="section-tag">CÓMO FUNCIONA</span>
        <h2>De cero a tu rutina en tres pasos</h2>
      </div>

      <ol className="steps">
        {PASOS.map((paso) => (
          <li key={paso.numero} className="step">
            <span className="step-number" aria-hidden="true">
              {paso.numero}
            </span>

            <span className="step-icon">
              <i className={`pi ${paso.icono}`} aria-hidden="true"></i>
            </span>

            <h3>{paso.titulo}</h3>
            <p>{paso.descripcion}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default HowItWorks;