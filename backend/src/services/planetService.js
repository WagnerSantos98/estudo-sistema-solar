const axios = require('axios');
const config = require('../config/config');
const { getFrenchName } = require('../utils/planetNames');
const { transformPlanetData } = require('../utils/dataTransformer');
const { transformSkyPositions, transformKnownCount } = require('../utils/skyTransformer');

const PLANETS = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
const SKY_CACHE_TTL = 5 * 60 * 1000;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const describeUpstreamError = (error) => {
  const status = error.response?.status;
  if (status === 401) return 'chave da API ausente ou inválida (configure API_SYSTEM_SOLAR)';
  if (status === 404) {
    // Mostra a URL chamada (sem a chave) para facilitar o diagnóstico de API_BASE_URL
    const url = `${error.config?.baseURL || ''}${error.config?.url || ''}`;
    return `endereço não encontrado na API externa (${url}); verifique API_BASE_URL`;
  }
  return error.message;
};

class PlanetService {
  constructor() {
    this.apiClient = axios.create({
      baseURL: config.apiBaseUrl,
      timeout: config.requestTimeout,
      headers: config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}
    });
    this.cache = new Map();
  }

  // Busca na API com cache em memória por chave
  async cachedGet(key, ttl, request) {
    const cached = this.cache.get(key);
    if (cached && cached.expiresAt > Date.now()) return cached.data;

    const data = await request();
    this.cache.set(key, { data, expiresAt: Date.now() + ttl });
    return data;
  }

  async getPlanetInfo(planetName) {
    const frenchName = getFrenchName(planetName);
    if (!frenchName) {
      throw new HttpError(404, `Corpo celeste "${planetName}" não encontrado`);
    }

    try {
      return await this.cachedGet(`body:${frenchName}`, config.cacheTtl, async () => {
        const response = await this.apiClient.get(`/bodies/${frenchName}`);
        return transformPlanetData(response.data);
      });
    } catch (error) {
      throw new HttpError(502, `Erro ao buscar informações de ${planetName}: ${describeUpstreamError(error)}`);
    }
  }

  async getAllPlanets() {
    return Promise.all(PLANETS.map((planet) => this.getPlanetInfo(planet)));
  }

  async getSunInfo() {
    return this.getPlanetInfo('soleil');
  }

  // Posição dos corpos no céu de um observador (altitude/azimute) no momento atual
  async getSkyPositions({ lat, lon, elev = 0 }) {
    const latitude = Number(lat);
    const longitude = Number(lon);
    const elevation = Number(elev) || 0;

    if (!Number.isFinite(latitude) || Math.abs(latitude) > 90 ||
        !Number.isFinite(longitude) || Math.abs(longitude) > 180) {
      throw new HttpError(400, 'Informe lat (-90 a 90) e lon (-180 a 180) válidos');
    }

    // Arredonda local (~10 km) e horário (5 min) para reaproveitar o cache
    const roundedLat = Number(latitude.toFixed(1)) || 0.01; // a API ignora lat/lon iguais a 0
    const roundedLon = Number(longitude.toFixed(1)) || 0.01;
    const bucket = Math.floor(Date.now() / SKY_CACHE_TTL) * SKY_CACHE_TTL;
    const datetime = new Date(bucket).toISOString().slice(0, 19); // a API espera UTC sem milissegundos

    try {
      return await this.cachedGet(`sky:${roundedLat}:${roundedLon}:${bucket}`, SKY_CACHE_TTL, async () => {
        const response = await this.apiClient.get('/positions', {
          params: { lat: roundedLat, lon: roundedLon, elev: Math.round(elevation), datetime, zone: 0 }
        });
        return transformSkyPositions(response.data, {
          latitude: roundedLat,
          longitude: roundedLon,
          dataHoraUtc: `${datetime}Z`
        });
      });
    } catch (error) {
      throw new HttpError(502, `Erro ao calcular posições no céu: ${describeUpstreamError(error)}`);
    }
  }

  // Quantidade de corpos conhecidos (planetas, luas, asteroides, cometas)
  async getKnownCount() {
    try {
      return await this.cachedGet('knowncount', config.cacheTtl, async () => {
        const response = await this.apiClient.get('/knowncount');
        return transformKnownCount(response.data);
      });
    } catch (error) {
      throw new HttpError(502, `Erro ao buscar contagem de corpos: ${describeUpstreamError(error)}`);
    }
  }
}

module.exports = new PlanetService();
