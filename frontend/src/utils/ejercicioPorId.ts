import exercises from '../data/exercises';
import type { Exercise } from '../types/exercise';

export const ejercicioPorId = (id: number): Exercise | undefined => {
  return exercises.find((e) => e.id === id);
};
