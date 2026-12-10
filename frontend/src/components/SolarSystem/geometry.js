import { SphereGeometry } from 'three';

// Uma única esfera unitária compartilhada por todos os corpos (escalada por `radius`)
export const sphereGeometry = new SphereGeometry(1, 64, 32);

const DEG = Math.PI / 180;
export const toRadians = (degrees) => degrees * DEG;

// Ângulo orbital (rad) para uma data em dias desde J2000, assumindo órbita circular
export const orbitalAngle = ({ longitudeJ2000 = 0, orbitalPeriod }, days) =>
  toRadians(longitudeJ2000) + (2 * Math.PI * days) / orbitalPeriod;

// Posição no plano da eclíptica (sentido anti-horário visto de cima)
export const setOrbitalPosition = (object, radius, angle) => {
  object.position.set(Math.cos(angle) * radius, 0, -Math.sin(angle) * radius);
};

/*
 * Velocidade de rotação visual (rad/s). Os períodos reais variam de 10 horas a 243 dias,
 * então a raiz quadrada comprime a diferença: Júpiter ainda gira mais rápido que a Terra
 * e Vênus continua lento, mas todos permanecem perceptíveis.
 */
export const spinSpeed = (rotationHours, daysPerSecond) =>
  ((2 * Math.PI) / 20) * Math.sqrt(24 / rotationHours) * Math.sqrt(daysPerSecond / 5);
