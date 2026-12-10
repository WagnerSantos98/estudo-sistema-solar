require('dotenv').config();

const DEFAULT_API_BASE_URL = 'https://api.le-systeme-solaire.net/rest';

/*
 * Normaliza a URL base vinda do ambiente: remove espaços e barras finais
 * (ex.: valor colado com espaço no painel da Vercel) e garante o sufixo /rest
 * quando a URL aponta para a API Le Système Solaire sem ele.
 */
function normalizeBaseUrl(value) {
  const url = String(value || '').trim().replace(/\/+$/, '');
  if (!url) return DEFAULT_API_BASE_URL;
  if (/^https?:\/\/api\.le-systeme-solaire\.net$/i.test(url)) return `${url}/rest`;
  return url;
}

module.exports = {
  port: process.env.PORT || 3000,
  apiBaseUrl: normalizeBaseUrl(process.env.API_BASE_URL),
  // A API Le Système Solaire exige uma chave enviada como Bearer token.
  // Gere a sua em https://api.le-systeme-solaire.net/generatekey.html
  apiKey: String(process.env.API_SYSTEM_SOLAR || process.env.API_KEY || '').trim(),
  requestTimeout: Number(process.env.API_TIMEOUT_MS) || 8000,
  // Dados planetários praticamente não mudam: 12h de cache em memória
  cacheTtl: Number(process.env.CACHE_TTL_MS) || 12 * 60 * 60 * 1000
};
