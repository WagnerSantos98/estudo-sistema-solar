const BASE_URL = (import.meta.env.VITE_API_URL || 'https://estudo-sistema-solar-backend.vercel.app/api').replace(/\/$/, '');
const TIMEOUT_MS = 10000;

const cache = new Map();

async function request(path, { signal, cacheKey = path } = {}) {
  if (cacheKey && cache.has(cacheKey)) return cache.get(cacheKey);

  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, TIMEOUT_MS);
  signal?.addEventListener('abort', abort);

  try {
    const response = await fetch(`${BASE_URL}${path}`, { signal: controller.signal });
    const body = await response.json().catch(() => null);
    if (!response.ok) {
      throw new Error(body?.error || `Falha na requisição (${response.status})`);
    }
    if (cacheKey) cache.set(cacheKey, body);
    return body;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

// Informações de um corpo celeste (aceita "sol" e "lua" além dos planetas)
export const getPlanetInfo = (planetName, options) =>
  request(`/planet/${encodeURIComponent(planetName)}`, options);

export const getAllPlanets = (options) => request('/planets', options);

export const getSunInfo = (options) => request('/sun', options);

// Contagem de corpos conhecidos (planetas, luas, asteroides, cometas)
export const getKnownCount = (options) => request('/knowncount', options);

// Altitude/azimute dos corpos para o observador; sem cache local, pois muda com o tempo
export const getSkyPositions = ({ latitude, longitude }, options) =>
  request(`/sky?lat=${latitude}&lon=${longitude}`, { ...options, cacheKey: null });
