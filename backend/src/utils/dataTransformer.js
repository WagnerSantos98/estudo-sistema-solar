const { getPortugueseName } = require('./planetNames');

const BODY_TYPES = {
  Star: 'Estrela',
  Planet: 'Planeta',
  'Dwarf Planet': 'Planeta anão',
  Moon: 'Satélite natural'
};

// A API usa 0 para valores desconhecidos; tratamos 0/null/undefined como ausentes
const has = (value) => typeof value === 'number' && Number.isFinite(value) && value !== 0;

const formatNumber = (value, maximumFractionDigits = 2) =>
  value.toLocaleString('pt-BR', { maximumFractionDigits });

function formatScientificNotation(value, exponent) {
  if (!has(value) || exponent === null || exponent === undefined) return null;
  return `${formatNumber(value, 3)} × 10^${exponent}`;
}

function formatDistance(km) {
  if (!has(km)) return null;
  if (km >= 1e6) return `${formatNumber(km / 1e6, 1)} milhões de km`;
  return `${formatNumber(km, 0)} km`;
}

function formatTemperature(kelvin) {
  if (!has(kelvin)) return null;
  return `${formatNumber(kelvin - 273.15, 0)} °C (${formatNumber(kelvin, 0)} K)`;
}

function formatDuration(hours) {
  if (!has(hours)) return null;
  const abs = Math.abs(hours);
  const suffix = hours < 0 ? ' (retrógrada)' : '';
  if (abs >= 48) return `${formatNumber(abs / 24, 1)} dias${suffix}`;
  return `${formatNumber(abs, 1)} horas${suffix}`;
}

function transformPlanetData(data) {
  return {
    id: data.id,
    nome: getPortugueseName(data.id),
    nomeIngles: data.englishName || null,
    tipo: BODY_TYPES[data.bodyType] || (data.isPlanet ? 'Planeta' : 'Outro corpo celeste'),
    caracteristicasFisicas: {
      massa: data.mass ? `${formatScientificNotation(data.mass.massValue, data.mass.massExponent)} kg` : null,
      volume: data.vol ? `${formatScientificNotation(data.vol.volValue, data.vol.volExponent)} km³` : null,
      densidade: has(data.density) ? `${formatNumber(data.density)} g/cm³` : null,
      raioMedio: has(data.meanRadius) ? `${formatNumber(data.meanRadius, 0)} km` : null,
      raioEquatorial: has(data.equaRadius) ? `${formatNumber(data.equaRadius, 0)} km` : null,
      raioPolar: has(data.polarRadius) ? `${formatNumber(data.polarRadius, 0)} km` : null
    },
    gravidade: {
      superficial: has(data.gravity) ? `${formatNumber(data.gravity)} m/s²` : null,
      velocidadeEscape: has(data.escape) ? `${formatNumber(data.escape / 1000)} km/s` : null
    },
    temperatura: {
      media: formatTemperature(data.avgTemp)
    },
    orbita: {
      distanciaMedia: formatDistance(data.semimajorAxis),
      periodoOrbital: has(data.sideralOrbit) ? `${formatNumber(data.sideralOrbit, 1)} dias` : null,
      periodoRotacao: formatDuration(data.sideralRotation),
      inclinacaoAxial: has(data.axialTilt) ? `${formatNumber(data.axialTilt)}°` : null,
      excentricidade: has(data.eccentricity) ? formatNumber(data.eccentricity, 4) : null,
      orbitaAoRedorDe: data.aroundPlanet ? getPortugueseName(data.aroundPlanet.planet) : null
    },
    luas: {
      quantidade: Array.isArray(data.moons) ? data.moons.length : 0
    },
    descoberta: {
      por: data.discoveredBy || null,
      data: data.discoveryDate || null
    }
  };
}

module.exports = {
  transformPlanetData
};
