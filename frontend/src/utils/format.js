export const formatNumber = (value, maximumFractionDigits = 2) =>
  Number(value).toLocaleString('pt-BR', { maximumFractionDigits });

export const formatDate = (date) =>
  date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/\./g, '').replace(/ de /g, ' ');

export const formatTime = (date) =>
  date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

// Período em horas -> "23,9 horas" ou "58,6 dias"
export const formatHours = (hours) => {
  const abs = Math.abs(hours);
  const suffix = hours < 0 ? ' (retrógrada)' : '';
  if (abs >= 48) return `${formatNumber(abs / 24, 1)} dias${suffix}`;
  return `${formatNumber(abs, 1)} horas${suffix}`;
};

const DIRECTIONS = ['Norte', 'Nordeste', 'Leste', 'Sudeste', 'Sul', 'Sudoeste', 'Oeste', 'Noroeste'];

// Azimute (graus a partir do norte) -> ponto cardeal/colateral
export const compassDirection = (azimuth) => DIRECTIONS[Math.round((((azimuth % 360) + 360) % 360) / 45) % 8];

// "5,97 × 10^24 kg" -> partes para renderizar o expoente sobrescrito
export const splitExponent = (text) => {
  const match = /^(.*?)10\^(-?\d+)(.*)$/.exec(String(text));
  return match ? { before: `${match[1]}10`, exponent: match[2], after: match[3] } : null;
};
