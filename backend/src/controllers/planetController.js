const planetService = require('../services/planetService');

// Dados de corpos celestes mudam raramente: deixa a CDN da Vercel guardar por 1 dia
const LONG_CACHE = 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';
// Posições no céu mudam continuamente: cache curto
const SHORT_CACHE = 'public, max-age=60, s-maxage=300';

const handle = (action, cacheHeader) => async (req, res) => {
  try {
    const data = await action(req);
    res.set('Cache-Control', cacheHeader).json(data);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

class PlanetController {
  getPlanet = handle((req) => planetService.getPlanetInfo(req.params.planetName), LONG_CACHE);

  getAllPlanets = handle(() => planetService.getAllPlanets(), LONG_CACHE);

  getSun = handle(() => planetService.getSunInfo(), LONG_CACHE);

  getSkyPositions = handle((req) => planetService.getSkyPositions(req.query), SHORT_CACHE);

  getKnownCount = handle(() => planetService.getKnownCount(), LONG_CACHE);
}

module.exports = new PlanetController();
