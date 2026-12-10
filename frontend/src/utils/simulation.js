// Velocidades da simulação em dias terrestres por segundo
export const SPEEDS = [
  { value: 1, label: '1 dia/s' },
  { value: 5, label: '5 dias/s' },
  { value: 20, label: '20 dias/s' },
  { value: 60, label: '60 dias/s' }
];
export const DEFAULT_SPEED_INDEX = 1;

// A data simulada é guardada em dias desde a época J2000 (01/01/2000 12:00 UTC)
const J2000 = Date.UTC(2000, 0, 1, 12);
const DAY_MS = 86400000;
export const daysSinceJ2000 = (date = Date.now()) => (date - J2000) / DAY_MS;
export const dateFromJ2000Days = (days) => new Date(J2000 + days * DAY_MS);

// Posição inicial da câmera na visão geral
export const OVERVIEW_POSITION = [0, 34, 70];
