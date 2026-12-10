require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.le-systeme-solaire.net/rest',
  // A API Le Système Solaire exige uma chave enviada como Bearer token.
  // Gere a sua em https://api.le-systeme-solaire.net/generatekey.html
  apiKey: process.env.API_SYSTEM_SOLAR || process.env.API_KEY || '',
  requestTimeout: Number(process.env.API_TIMEOUT_MS) || 8000,
  // Dados planetários praticamente não mudam: 12h de cache em memória
  cacheTtl: Number(process.env.CACHE_TTL_MS) || 12 * 60 * 60 * 1000
};
