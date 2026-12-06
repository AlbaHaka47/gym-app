import { calcularResumen } from '../../utils/resumenRutina';
import type { GrupoMuscular } from '../../types/exercise';
import type { DiaRutina } from '../../types/routine';
import '../../assets/RoutineSummary.css';

const ABREVIATURAS: Partial<Record<string, string>> = {
  lunes: 'L',
  martes: 'M',
  miercoles: 'X',
  jueves: 'J',
  viernes: 'V',
  sabado: 'S',
  domingo: 'D',
};

const COLORES: Record<GrupoMuscular, string> = {
  'Tren superior': 'var(--turquesa)',
  'Tren inferior': 'var(--rosa)',
  Core: 'var(--amarillo)',
  'Cuerpo completo': 'rgba(255, 255, 255, 0.55)',
};

// "lunes" -> "L", "Día 2" -> "D2"
const etiquetaCorta = (id: string, nombre: string) =>
  ABREVIATURAS[id] ?? nombre.replace('Día ', 'D');

interface RoutineSummaryProps {
  dias: DiaRutina[];
}

function RoutineSummary({ dias }: RoutineSummaryProps) {
  const resumen = calcularResumen(dias);

  if (resumen.totalEjercicios === 0) {
    return (
      <section className="summary summary-empty">
        <i className="pi pi-chart-bar" aria-hidden="true"></i>
        <p>Añade ejercicios a tu rutina para ver aquí el resumen.</p>
      </section>
    );
  }

  const kpis = [
    { icono: 'pi-list', etiqueta: 'Ejercicios', valor: String(resumen.totalEjercicios) },
    { icono: 'pi-replay', etiqueta: 'Series totales', valor: String(resumen.totalSeries) },
    { icono: 'pi-calendar', etiqueta: 'Días de entrenamiento', valor: String(resumen.diasActivos) },
    { icono: 'pi-clock', etiqueta: 'Duración por sesión', valor: `~${resumen.minutosPorSesion} min` },
  ];

  const maximo = Math.max(...resumen.ejerciciosPorDia.map((dia) => dia.total), 1);

  // La rosquilla es un degradado cónico: un tramo de color por cada grupo
  let acumulado = 0;
  const tramos = resumen.porGrupo
    .filter((grupo) => grupo.total > 0)
    .map((grupo) => {
      const inicio = acumulado;
      acumulado += grupo.porcentaje;
      return `${COLORES[grupo.grupo]} ${inicio}% ${acumulado}%`;
    });
  const fondoRosquilla = `conic-gradient(${tramos.join(', ')})`;

  const sinTrabajar = resumen.porGrupo.filter(
    (grupo) => grupo.total === 0 && grupo.grupo !== 'Cuerpo completo'
  );

  return (
    <section className="summary">
      <h2>Resumen de tu rutina</h2>

      <div className="summary-kpis">
        {kpis.map((kpi) => (
          <div key={kpi.etiqueta} className="kpi">
            <span className="kpi-icon">
              <i className={`pi ${kpi.icono}`} aria-hidden="true"></i>
            </span>
            <div>
              <span className="kpi-label">{kpi.etiqueta}</span>
              <span className="kpi-value">{kpi.valor}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="summary-note">
        Duración estimada: 3 segundos por repetición más el descanso entre series.
      </p>

      <div className="summary-charts">
        {resumen.ejerciciosPorDia.length > 1 && (
          <div className="summary-card">
            <h3>Ejercicios por día</h3>

            <ul className="bars">
              {resumen.ejerciciosPorDia.map((dia) => (
                <li key={dia.id} aria-label={`${dia.nombre}: ${dia.total} ejercicios`}>
                  <span className="bar-value">{dia.total}</span>
                  <span className="bar-track">
                    <span
                      className={`bar ${dia.total > 0 ? 'on' : ''}`}
                      style={{ height: `${(dia.total / maximo) * 100}%` }}
                    ></span>
                  </span>
                  <span className="bar-label">{etiquetaCorta(dia.id, dia.nombre)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="summary-card">
          <h3>Reparto por grupo muscular</h3>

          <div className="breakdown">
            <div
              className="donut"
              style={{ background: fondoRosquilla }}
              role="img"
              aria-label="Gráfico del reparto de ejercicios por grupo muscular"
            >
              <div className="donut-center">
                <strong>{resumen.totalEjercicios}</strong>
                <span>ejercicios</span>
              </div>
            </div>

            <ul className="legend">
              {resumen.porGrupo.map((grupo) => (
                <li key={grupo.grupo}>
                  <div className="legend-row">
                    <span
                      className="legend-dot"
                      style={{ backgroundColor: COLORES[grupo.grupo] }}
                    ></span>
                    <span>{grupo.grupo}</span>
                    <span className="legend-pct">{Math.round(grupo.porcentaje)}%</span>
                  </div>
                  <div className="legend-track">
                    <div
                      className="legend-fill"
                      style={{
                        width: `${grupo.porcentaje}%`,
                        backgroundColor: COLORES[grupo.grupo],
                      }}
                    ></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {sinTrabajar.length > 0 && (
        <p className="summary-tip">
          <i className="pi pi-info-circle" aria-hidden="true"></i>
          Tu rutina no incluye ejercicios de{' '}
          {sinTrabajar.map((grupo) => grupo.grupo.toLowerCase()).join(' ni ')}.
        </p>
      )}
    </section>
  );
}

export default RoutineSummary;