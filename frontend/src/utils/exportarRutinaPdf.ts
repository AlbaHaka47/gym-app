import { ejercicioPorId } from './ejercicioPorId';
import { OBJETIVOS } from '../data/objetivos';

import type { Rutina, DiaRutina } from '../types/routine';

import type { CellDef } from 'jspdf-autotable';

const MARGEN = 15;

// Convierte un texto en un nombre de archivo: "Mi rutina Fuerte" -> "mi-rutina-fuerte"
const aSlug = (texto: string): string =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// 75 -> "75 s", 150 -> "2 min 30 s", 120 -> "2 min"
const formatearDescanso = (segundos: number | ''): string => {
  if (segundos === '' || segundos == null) return '-';
  if (segundos < 60) return `${segundos} s`;

  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;

  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto} s`;
};

const valorOGuion = (valor: number | ''): string => (valor === '' || valor == null ? '-' : String(valor));

const centrado = (texto: string): CellDef => ({
  content: texto,
  styles: { halign: 'center' },
});

export async function exportarRutinaPdf(rutina: Rutina, dias: DiaRutina[],): Promise<void> {
  // Las librerías pesan bastante: solo se descargan cuando se pulsa el botón
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ]);

  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  // --- Cabecera ---
  const titulo = rutina.nombre.trim() || 'Mi rutina';
  const objetivoLabel =
    OBJETIVOS.find((o) => o.id === rutina.objetivo)?.label ?? rutina.objetivo;
  const diasConEjercicios = dias.filter((d) => d.ejercicios.length > 0).length;

  const partes = [`Objetivo: ${objetivoLabel}`];
  if (rutina.modo !== 'lista') {
    partes.push(
      `${diasConEjercicios} ${diasConEjercicios === 1 ? 'día' : 'días'} de entrenamiento`
    );
  }
  partes.push(new Date().toLocaleDateString('es-ES'));

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(30, 30, 36);
  doc.text(doc.splitTextToSize(titulo, 180), MARGEN, 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(90);
  doc.text(partes.join(' · '), MARGEN, 30);

  // --- Filas de la tabla ---
  const filas: (string | object)[][] = [];

  dias.forEach((dia) => {
    if (dia.ejercicios.length === 0) return;

    if (rutina.modo !== 'lista') {
      filas.push([
        {
          content: dia.nombre,
          colSpan: 4,
          styles: { fillColor: [254, 228, 64], textColor: 0, fontStyle: 'bold' },
        },
      ]);
    }

    dia.ejercicios.forEach((item) => {
      const ejercicio = ejercicioPorId(item.ejercicioId);
      if (!ejercicio) return;
      const esTiempo = ejercicio.tipo === 'tiempo';
      const reps = valorOGuion(item.reps);

      filas.push([
        ejercicio.nombre,
        centrado(valorOGuion(item.series)),
        centrado(esTiempo && reps !== '-' ? `${reps} s` : reps),
        centrado(formatearDescanso(item.descanso)),
      ]);
    });
  });

  autoTable(doc, {
    startY: 36,
    head: [['Ejercicio', centrado('Series'), centrado('Reps / Tiempo'), centrado('Descanso'),]],
    body: filas as never[][],
    theme: 'grid',
    margin: { left: MARGEN, right: MARGEN, bottom: 20 },
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [30, 30, 36], textColor: [0, 245, 212] },
  });

  // --- Pie de página en todas las páginas ---
  const paginas = doc.getNumberOfPages();

  for (let i = 1; i <= paginas; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text(
      'AnyWhereFit · Rutina orientativa: no sustituye el consejo de un profesional.',
      MARGEN,
      287
    );
    doc.text(`Página ${i} de ${paginas}`, 195, 287, { align: 'right' });
  }

  doc.save(`${aSlug(titulo) || 'rutina'}.pdf`);
}