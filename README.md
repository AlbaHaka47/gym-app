# AnyWhereFit

> **Entrena a tu ritmo. Donde quieras.**

AnyWhereFit es una aplicación web para quienes entrenan en casa, en el gimnasio o al aire libre. Permite explorar un catálogo de ejercicios con filtros, montar una rutina arrastrando ejercicios a los días de la semana, generarla automáticamente según el objetivo y el nivel, guardarla y exportarla a PDF.

Es un proyecto de aprendizaje pensado para resolver una necesidad real: organizar mis propios entrenamientos de gimnasio de forma rápida y clara.

## Funcionalidades

### Catálogo de ejercicios

- 62 ejercicios para tres lugares (casa, gimnasio y aire libre) y tres niveles (principiante, intermedio y avanzado).
- Filtros combinables por grupo muscular, lugar, dificultad, músculos y equipamiento.
- Buscador por nombre que ignora mayúsculas y tildes ("gluteos" encuentra "Puente de glúteos").
- Acceso directo desde la portada a los ejercicios de cada lugar (`/entrenamientos?lugar=casa`).

### Constructor de rutinas

- Tres formas de organizar la rutina: una lista, la semana completa (lunes a domingo) o días de entrenamiento personalizados (Día 1, Día 2...). Cada modo conserva su propio plan, así que se puede cambiar entre ellos sin perder nada.
- Arrastrar y soltar:
  - Desde el catálogo a cualquier día.
  - Reordenar ejercicios dentro de un día.
  - Mover ejercicios entre días.
  - Funciona con ratón, pantalla táctil y teclado.
- Series, repeticiones y descanso editables en cada ejercicio. Los ejercicios que se miden en tiempo (plancha, sprints...) trabajan en segundos.
- Botones alternativos para añadir, subir, bajar y eliminar, para quien no quiera o no pueda arrastrar.
- Añadir y quitar días en el modo personalizado.
- Panel de resumen: número de ejercicios, series y días, duración estimada por sesión, barras por día y gráfico por grupo muscular, con un aviso si falta tren superior, tren inferior o core.

### Generador automático

Crea una rutina completa a partir de cuatro datos: objetivo (fuerza, hipertrofia o pérdida de grasa), nivel, lugar y días de entrenamiento (de 2 a 5). Se puede regenerar para obtener otra variante, y avisa antes de reemplazar una rutina que se haya editado a mano. Si el catálogo no tiene ejercicios suficientes para un hueco, lo indica en lugar de fallar. Más abajo se explica cómo funciona.

### Guardado y exportación

- Borrador automático: la rutina se recupera al recargar la página.
- Mis rutinas: guardar varias rutinas con nombre, abrirlas, actualizarlas, guardar una copia o eliminarlas.
- Exportar a PDF con cabecera, tabla por días y pie de página con numeración. Las librerías del PDF solo se descargan cuando se pulsa el botón.

### Accesibilidad y diseño adaptable

- Diseño responsive, con menú desplegable en pantallas pequeñas.
- Botones con icono con etiqueta accesible y estados indicados con `aria-pressed` y `aria-expanded`.
- Arrastrar y soltar con teclado y mensajes en español para lectores de pantalla.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Interfaz | React, React Router |
| Lenguaje | TypeScript (modo estricto) |
| Herramientas de desarrollo | Vite |
| Arrastrar y soltar | @dnd-kit (core, sortable y utilities) |
| PDF | jsPDF y jspdf-autotable |
| Iconos | PrimeIcons |
| Estilos | CSS propio, un archivo por componente |
| Persistencia | localStorage |

## Cómo funciona el generador

El generador es una función pura (`src/utils/generarRutina.ts`), sin dependencias de React, y todas sus reglas viven en archivos de datos (`src/data/`), no dentro del algoritmo.

1. **Filtra el catálogo** por nivel (el nivel elegido incluye los anteriores) y por lugar. En el gimnasio vale todo; en casa, solo los ejercicios de casa; al aire libre, los del aire libre y los de casa que solo necesitan el cuerpo o gomas.
2. **Reparte los días** según la frecuencia:

   | Días por semana | Reparto |
   | --- | --- |
   | 2 y 3 | Cuerpo completo en cada día |
   | 4 | Torso, pierna, torso, pierna |
   | 5 | Torso, pierna, torso, pierna, cuerpo completo |

3. **Rellena huecos.** Cada tipo de día es una plantilla de huecos ("pecho", "espalda", "cuádriceps", "core"...). Para cada hueco elige un ejercicio al azar entre los que encajan según su músculo principal y su grupo muscular.
4. **Evita repeticiones:** nunca repite un ejercicio dentro del mismo día y prefiere los que aún no han salido en la rutina.
5. **Ordena el día:** primero los ejercicios que trabajan más músculos y el core al final.
6. **Asigna series, repeticiones y descanso** según el objetivo:

   | Objetivo | Series × repeticiones | Descanso |
   | --- | --- | --- |
   | Fuerza | 4 × 5 | 150 s |
   | Hipertrofia | 3 × 10 | 75 s |
   | Pérdida de grasa | 3 × 15 | 40 s |

   El nivel principiante hace una serie menos (con un mínimo de dos). Los ejercicios medidos en tiempo usan 30, 40 o 45 segundos según el objetivo.

## Decisiones técnicas

- **Estado inmutable.** Cualquier cambio en la rutina crea copias en lugar de modificar el estado. Gracias a eso se detecta si una rutina generada se ha editado comparando referencias, sin necesidad de contadores ni banderas.
- **Lógica fuera de los componentes.** El estado de la rutina vive en un hook propio (`useRutina`), el de las rutinas guardadas en otro (`useRutinasGuardadas`), y el generador, el filtrado y el PDF son funciones puras que se pueden probar de forma aislada.
- **Datos guardados no fiables.** Lo que se lee de `localStorage` se valida con guardias de tipo de TypeScript (`normalizarRutina`) antes de usarlo, y se descartan los ejercicios que ya no existan en el catálogo, para que un dato corrupto no rompa la aplicación.
- **Carga bajo demanda.** jsPDF se importa de forma dinámica solo al exportar, para que la aplicación arranque sin cargar esas librerías.
- **Un único origen de verdad para las reglas.** Objetivos, niveles, plantillas de día y reparto semanal están en archivos de configuración, no repartidos por el código.

## Estructura del proyecto

```text
src/
├── assets/          # CSS, un archivo por componente
├── components/
│   ├── training/    # Filters, ExerciseList, ExerciseCard, GroupPills
│   ├── routine/     # ExercisePicker, RoutineBoard, DayColumn,
│   │                # RoutineExercise, GeneratorPanel, SavedRoutines,
│   │                # RoutineSummary...
│   └── ...          # Header, Footer, Hero, SearchBar
├── data/            # Catálogo de ejercicios y configuración del generador
├── hooks/           # useRutina, useRutinasGuardadas
├── pages/           # Home, Entrenamientos, GenerarRutina, Calculadoras
├── types/           # Tipos compartidos: Exercise, filtros, Rutina...
└── utils/           # generarRutina, filtrarEjercicios, normalizarRutina,
                     # exportarRutinaPdf, resumenRutina
```

## Cómo ejecutarlo

Necesitas Node.js 18 o superior.

```bash
git clone https://github.com/AlbaHaka47/gym-app.git
cd gym-app/frontend
npm install
npm run dev
```

La aplicación se abre en `http://localhost:5173`.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run typecheck` | Comprueba los tipos de TypeScript |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Sirve la versión de producción en local |

## Próximos pasos

- [x] Catálogo de ejercicios con filtros y buscador
- [x] Constructor de rutinas con arrastrar y soltar
- [x] Generador automático por objetivo, nivel y lugar
- [x] Guardado de rutinas y exportación a PDF
- [x] Migración completa a TypeScript
- [x] Rediseño visual y panel de resumen de la rutina
- [ ] Calculadoras (IMC, gasto calórico y 1RM estimado)
- [ ] Backend con Node.js, Express y MySQL
- [ ] Registro e inicio de sesión, con las rutinas guardadas en la base de datos
- [ ] Tests de las funciones puras (generador y validación)
- [ ] Despliegue

## Aviso

Las rutinas generadas son orientativas y no sustituyen el consejo de un profesional del ejercicio o de la salud. Ajusta el peso y la intensidad a tu nivel y consulta antes de empezar si tienes alguna lesión o problema de salud.

## Autora

**Alba Hernández Carmona**

- LinkedIn: [alba-hernández-carmona](https://www.linkedin.com/in/alba-hernández-carmona)
- GitHub: [AlbaHaka47](https://github.com/AlbaHaka47)
