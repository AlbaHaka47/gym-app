import { useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useRutina } from '../hooks/useRutina';
import { ejercicioPorId } from '../utils/ejercicioPorId';
import ExercisePicker from '../components/routine/ExercisePicker';
import RoutineBoard from '../components/routine/RoutineBoard';
import ExerciseCard from '../components/training/ExerciseCard';
import { useRutinasGuardadas } from '../hooks/useRutinasGuardadas';
import SavedRoutines from '../components/routine/SavedRoutines';
import { OBJETIVOS } from '../data/objetivos';
import GeneratorPanel from '../components/routine/GeneratorPanel';
import { generarRutina } from '../utils/generarRutina';
import '../assets/RoutinePage.css';
import '../assets/RoutineSetup.css';
import '../assets/RoutineButtons.css';
import { exportarRutinaPdf } from '../utils/exportarRutinaPdf';
import RoutineSummary from '../components/routine/RoutineSummary';

import type {
  Active,
  Announcements,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  Over,
} from '@dnd-kit/core';
import type { Exercise } from '../types/exercise';
import type {
  DiaRutina,
  ModoRutina,
  OpcionesGenerador,
  ResultadoGenerador,
  RutinaGuardada,
} from '../types/routine';

const MODOS: { id: ModoRutina; label: string; icon: string }[] = [
  { id: 'lista', label: 'Lista', icon: 'pi-list' },
  { id: 'semana', label: 'Semana', icon: 'pi-calendar' },
  { id: 'dias', label: 'Por días', icon: 'pi-table' },
];

interface ElementoArrastrado {
  tipo: 'catalogo' | 'item';
  ejercicio: Exercise;
}

const nombreAutomatico = (opciones: OpcionesGenerador, modo: ModoRutina): string => {
  const objetivo =
    OBJETIVOS.find((o) => o.id === opciones.objetivo)?.label.toLowerCase() ??
    opciones.objetivo;

  return modo === 'lista'
    ? `Rutina de ${objetivo}`
    : `Rutina de ${objetivo} · ${opciones.diasPorSemana} días`;
};

// A partir del elemento sobre el que está el cursor, devuelve el id del día
const diaDeDestino = (over: Over | null): string | null => {
  const datos = over?.data.current;
  if (!over || !datos) return null;
  
  return datos.type === 'dia' ? String(over.id) : datos.diaId;
};

const nombreDe = (elemento: Active): string => {
  const id: number | undefined = elemento.data.current?.ejercicioId;
  if (id === undefined) return 'ejercicio';

  return ejercicioPorId(id)?.nombre ?? 'ejercicio';
};

const INSTRUCCIONES = {
  draggable:
    'Para coger un ejercicio pulsa espacio o intro. Muévelo con las flechas, suéltalo con espacio o intro y cancela con escape.',
};

function GenerarRutina() {
  const {
    rutina,
    dias,
    diaActivo,
    setDiaActivo,
    cambiarModo,
    cambiarDato,
    agregarDia,
    eliminarDia,
    agregarEjercicio,
    actualizarEjercicio,
    eliminarEjercicio,
    moverEjercicio,
    reubicarEjercicio,
    vaciarRutina,
    cargarRutina,
    reemplazarPlan,
  } = useRutina();

  const [ultimaGenerada, setUltimaGenerada] = useState<DiaRutina[] | null>(null);
  const [resultadoGenerador, setResultadoGenerador] =
    useState<Pick<ResultadoGenerador, 'avisos'> | null>(null);
  const [arrastrado, setArrastrado] = useState<ElementoArrastrado | null>(null);
  const [diaSobre, setDiaSobre] = useState<string | null>(null);

  const [exportando, setExportando] = useState(false);

  const diaActivoNombre = dias.find((d) => d.id === diaActivo)?.nombre ?? '';

  const hayEjercicios = Object.values(rutina.planes).some((plan: DiaRutina[]) =>
    plan.some((dia) => dia.ejercicios.length > 0)
  );

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const { rutinas, guardarRutina, eliminarRutina } = useRutinasGuardadas();
  const [aviso, setAviso] = useState('');
  const [panelAbierto, setPanelAbierto] = useState(false);

  useEffect(() => {
    if (!aviso) return;

    const temporizador = setTimeout(() => setAviso(''), 4000);
    return () => clearTimeout(temporizador);
  }, [aviso]);

  const hayContenido = rutina.nombre !== '' || hayEjercicios;

  const handleGuardar = () => {
    const nombre = rutina.nombre.trim();

    if (nombre === '') {
      setAviso('Ponle un nombre a la rutina antes de guardarla.');
      return;
    }

    const id = guardarRutina({ ...rutina, nombre });
    cambiarDato('id', id);
    setAviso(`Rutina «${nombre}» guardada en Mis rutinas.`);
  };

  const handleGuardarCopia = () => {
    const nombre = `${rutina.nombre.trim()} (copia)`;
    const id = guardarRutina({ ...rutina, id: null, nombre });

    cambiarDato('nombre', nombre);
    cambiarDato('id', id);
    setAviso(`Copia guardada como «${nombre}».`);
  };

  const handleAbrir = (guardada: RutinaGuardada) => {
    cargarRutina(guardada);
    setAviso('');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (hayContenido) {
      const confirmado = window.confirm(
        'Al abrir esta rutina se reemplazará la que tienes en pantalla. Si no la has guardado, se perderá. ¿Continuar?'
      );
      if (!confirmado) return;
    }

    cargarRutina(guardada);
    setResultadoGenerador(null);
    setAviso('');
  };

  const handleEliminar = (guardada: RutinaGuardada) => {
    if (!window.confirm(`¿Eliminar «${guardada.nombre}» de Mis rutinas?`)) return;

    eliminarRutina(guardada.id);
    if (guardada.id === rutina.id) cambiarDato('id', null);
  };

  const handleVaciar = () => {
    const confirmado = window.confirm(
      '¿Vaciar la rutina? Se borrarán el nombre y los ejercicios de los tres modos.'
    );

    if (confirmado) {
      vaciarRutina();
      setResultadoGenerador(null);
      setAviso('');
    }
  };

  const handleGenerar = (opciones: OpcionesGenerador) => {
    const planTieneEjercicios = dias.some((dia) => dia.ejercicios.length > 0);
    const sinCambios = dias === ultimaGenerada;

    if (planTieneEjercicios && !sinCambios) {
      const confirmado = window.confirm(
        'Se reemplazarán los ejercicios del modo actual por una rutina nueva. ¿Continuar?'
      );
      if (!confirmado) return;
    }

    const resultado = generarRutina({ ...opciones, modo: rutina.modo });

    reemplazarPlan(resultado.dias, nombreAutomatico(opciones, rutina.modo));
    setUltimaGenerada(resultado.dias);
    setResultadoGenerador({ avisos: resultado.avisos });
    setAviso('');
  };

  const nombreDia = (over: Over) =>
    dias.find((d) => d.id === diaDeDestino(over))?.nombre ?? 'un día';

  const anuncios: Announcements = {
    onDragStart({ active }) {
      return `Has cogido ${nombreDe(active)}.`;
    },
    onDragOver({ active, over }) {
      if (!over) return `${nombreDe(active)} no está sobre ningún día.`;
      return `${nombreDe(active)} está sobre ${nombreDia(over)}.`;
    },
    onDragEnd({ active, over }) {
      if (!over) {
        return `Has soltado ${nombreDe(active)} fuera de los días. No se ha añadido.`;
      }
      return `Has soltado ${nombreDe(active)} en ${nombreDia(over)}.`;
    },
    onDragCancel({ active }) {
      return `Arrastre cancelado. ${nombreDe(active)} vuelve a su sitio.`;
    },
  };

  const handleDragStart = (event: DragStartEvent) => {
    const datos = event.active.data.current;
    if (!datos) return;

    const ejercicio = ejercicioPorId(datos.ejercicioId);
    if (!ejercicio) return;

    setArrastrado({ tipo: datos.type, ejercicio });
  };

  const handleDragOver = (event: DragOverEvent) => {
    setDiaSobre(diaDeDestino(event.over));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setArrastrado(null);
    setDiaSobre(null);

    if (!over) return;

    const origen = active.data.current;
    const destino = over.data.current;
    const diaDestinoId = diaDeDestino(over);

    if (!origen || !destino || !diaDestinoId) return;

    const sobreUid = destino.type === 'item' ? String(over.id) : null;

    // Tarjeta del catálogo: se añade en el día de destino
    if (origen.type === 'catalogo') {
      agregarEjercicio(origen.ejercicioId, diaDestinoId, sobreUid);
      return;
    }

    // Ejercicio de la rutina: se reordena o cambia de día
    if (active.id === over.id) return;

    const trasladado = active.rect.current.translated;
    const debajo = trasladado
      ? trasladado.top > over.rect.top + over.rect.height / 2
      : false;

    reubicarEjercicio(String(active.id), diaDestinoId, sobreUid, debajo);
  };

  const handleDragCancel = () => {
    setArrastrado(null);
    setDiaSobre(null);
  };

  const handleExportar = async () => {
    setExportando(true);

    try {
      await exportarRutinaPdf(rutina, dias);
    } catch (error) {
      console.error(error);
      setAviso('No se ha podido crear el PDF. Inténtalo de nuevo.');
    } finally {
      setExportando(false);
    }
  };

  return (
    <main className="routine-page">

      <div className="routine-header">
        <h1>Generar rutina</h1>
        <p>Elige ejercicios y organízalos por días.</p>
      </div>

      <DndContext
        sensors={sensors}
        accessibility={{
          announcements: anuncios,
          screenReaderInstructions: INSTRUCCIONES,
        }}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >

        <SavedRoutines
          rutinas={rutinas}
          idActual={rutina.id}
          onOpen={handleAbrir}
          onDelete={handleEliminar}
        />
        
        <RoutineSummary dias={dias} />
        
        <div className="routine-layout">

          <ExercisePicker
            diaActivoNombre={diaActivoNombre}
            onAdd={agregarEjercicio}
          />

          <section className="routine">
            <h2>Tu rutina</h2>

            <div className="routine-setup">
              <div className="field">
                <label htmlFor="rutina-nombre">Nombre</label>
                <input
                  id="rutina-nombre"
                  type="text"
                  placeholder="Mi rutina"
                  maxLength={40}
                  value={rutina.nombre}
                  onChange={(e) => cambiarDato("nombre", e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="rutina-objetivo">Objetivo</label>
                <select
                  id="rutina-objetivo"
                  value={rutina.objetivo}
                  onChange={(e) => cambiarDato("objetivo", e.target.value)}
                >
                  {OBJETIVOS.map((objetivo) => (
                    <option key={objetivo.id} value={objetivo.id}>
                      {objetivo.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mode-buttons">
              {MODOS.map((modo) => (
                <button
                  key={modo.id}
                  type="button"
                  className={rutina.modo === modo.id ? 'activo' : ''}
                  aria-pressed={rutina.modo === modo.id}
                  onClick={() => {
                    cambiarModo(modo.id);
                    setResultadoGenerador(null);
                  }}
                >
                  <i className={`pi ${modo.icon}`} aria-hidden="true"></i> {modo.label}
                </button>
              ))}
            </div>

            <div className="routine-actions">
              <button
                type="button"
                className="btn-generate"
                aria-expanded={panelAbierto}
                aria-controls="generator-panel"
                onClick={() => setPanelAbierto((abierto) => !abierto)}
              >
                <i className="pi pi-bolt" aria-hidden="true"></i> Generar automáticamente
              </button>

              {panelAbierto && (
                <GeneratorPanel
                  objetivo={rutina.objetivo}
                  modo={rutina.modo}
                  onGenerate={handleGenerar}
                  onClose={() => setPanelAbierto(false)}
                />
              )}

              {resultadoGenerador && (
                <div className="generator-result" role="status">
                  <p>
                    <i className="pi pi-check-circle" aria-hidden="true"></i> Rutina generada.
                    Es una propuesta orientativa: ajústala a tu nivel. Pulsa Generar otra vez
                    para obtener otra variante.
                  </p>

                  {resultadoGenerador.avisos.length > 0 && (
                    <ul>
                      {resultadoGenerador.avisos.map((texto) => (
                        <li key={texto}>
                          <i className="pi pi-exclamation-triangle" aria-hidden="true"></i> {texto}
                        </li>
                      ))}
                    </ul>
                  )}

                  <button
                    type="button"
                    className="btn-dismiss"
                    aria-label="Cerrar mensaje"
                    onClick={() => setResultadoGenerador(null)}
                  >
                    <i className="pi pi-times" aria-hidden="true"></i>
                  </button>
                </div>
              )}

              {rutina.modo === 'dias' && (
                <button
                  type="button"
                  className="btn-add-day"
                  onClick={agregarDia}
                  disabled={dias.length >= 7}
                >
                  <i className="pi pi-plus" aria-hidden="true"></i> Añadir día
                </button>
              )}
            
              <button type="button" onClick={handleGuardar} disabled={!hayEjercicios}>
                <i className="pi pi-save" aria-hidden="true"></i> Guardar
              </button>
              {rutina.id && (
                <button type="button" onClick={handleGuardarCopia}>
                  <i className="pi pi-copy" aria-hidden="true"></i> Guardar como copia
                </button>
              )}

              <button
                type="button"
                onClick={handleExportar}
                disabled={!hayEjercicios || exportando}
              >
                <i className="pi pi-file-pdf" aria-hidden="true"></i>{' '}
                {exportando ? 'Creando PDF...' : 'Exportar PDF'}
              </button>
              <button type="button" onClick={handleVaciar} disabled={!hayContenido}>
                <i className="pi pi-eraser" aria-hidden="true"></i> Vaciar
              </button>
            </div>

            <RoutineBoard
              dias={dias}
              diaActivo={diaActivo}
              diaSobre={diaSobre}
              onSelectDay={setDiaActivo}
              onUpdate={actualizarEjercicio}
              onDelete={eliminarEjercicio}
              onMove={moverEjercicio}
              onRemoveDay={rutina.modo === 'dias' && dias.length > 1 ? eliminarDia : null}
            />

            

            {aviso && (
              <p className="routine-notice" role="status">
                {aviso}
              </p>
            )}
          </section>

        </div>

        <DragOverlay>
          {arrastrado ? (
            arrastrado.tipo === 'catalogo' ? (
              <div className="drag-overlay">
                <ExerciseCard exercise={arrastrado.ejercicio} />
              </div>
            ) : (
              <div className="drag-overlay-item">
                {arrastrado.ejercicio.nombre}
              </div>
            )
          ) : null}
        </DragOverlay>
      </DndContext>
    </main>
  );
}

export default GenerarRutina;