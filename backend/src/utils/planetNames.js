// Corpos suportados: id da API (francês) -> nome em português
const portugueseNames = {
  soleil: 'Sol',
  mercure: 'Mercúrio',
  venus: 'Vênus',
  terre: 'Terra',
  lune: 'Lua',
  mars: 'Marte',
  jupiter: 'Júpiter',
  saturne: 'Saturno',
  uranus: 'Urano',
  neptune: 'Netuno'
};

// Apelidos aceitos na rota (português, inglês e francês) -> id da API
const aliases = {
  // Português
  sol: 'soleil',
  mercurio: 'mercure',
  venus: 'venus',
  terra: 'terre',
  lua: 'lune',
  marte: 'mars',
  jupiter: 'jupiter',
  saturno: 'saturne',
  urano: 'uranus',
  netuno: 'neptune',

  // Inglês
  sun: 'soleil',
  mercury: 'mercure',
  earth: 'terre',
  moon: 'lune',
  mars: 'mars',
  saturn: 'saturne',
  uranus: 'uranus',
  neptune: 'neptune'
};

// Remove acentos e converte para minúsculas
const normalizeString = (str) =>
  String(str)
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

// Retorna o id em francês usado pela API, ou null se o corpo não for suportado
const getFrenchName = (planetName) => {
  const normalized = normalizeString(planetName);
  if (portugueseNames[normalized]) return normalized;
  return aliases[normalized] || null;
};

const getPortugueseName = (frenchName) => portugueseNames[frenchName] || frenchName;

module.exports = {
  planetNames: aliases,
  getFrenchName,
  getPortugueseName
};
