export const LUGARES = [
  { value: "todos", label: "Todos" },
  { value: "casa", label: "Casa" },
  { value: "gimnasio", label: "Gimnasio" },
  { value: "aire-libre", label: "Aire libre" },
] as const;

export const DIFICULTADES = [
  { value: "todas", label: "Todas" },
  { value: "principiante", label: "Principiante" },
  { value: "intermedio", label: "Intermedio" },
  { value: "avanzado", label: "Avanzado" },
] as const;

export const GRUPOS_MUSCULARES = [
  {
    titulo: "Tren Superior",
    opciones: [
      { value: "pecho", label: "Pecho" },
      { value: "espalda", label: "Espalda" },
      { value: "hombros", label: "Hombros" },
      { value: "brazos", label: "Brazos" },
    ],
  },
  {
    titulo: "Tren Inferior",
    opciones: [
      { value: "cuadriceps", label: "Cuádriceps" },
      { value: "isquiotibiales", label: "Isquiotibiales" },
      { value: "gluteos", label: "Glúteos" },
      { value: "gemelos", label: "Gemelos" },
    ],
  },
  {
    titulo: "Core/Abdomen",
    opciones: [
      { value: "abdominales", label: "Abdominales" },
    ],
  },
] as const;

export const EQUIPAMIENTO = [
  { value: "sin-equipamiento", label: "Sin equipamiento" },
  { value: "mancuernas", label: "Mancuernas" },
  { value: "barra", label: "Barra" },
  { value: "banco", label: "Banco" },
  { value: "paralelas", label: "Paralelas" },
  { value: "gomas", label: "Gomas" },
  { value: "otros", label: "Otros" },
] as const;