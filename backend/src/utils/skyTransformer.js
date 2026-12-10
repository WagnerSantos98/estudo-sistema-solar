const { getFrenchName, getPortugueseName } = require('./planetNames');

// Converte "-2°39'54\"" em graus decimais (-2.665)
function parseDegrees(text) {
  const match = /(-?)(\d+)°(\d+)'(\d+(?:\.\d+)?)"/.exec(String(text));
  if (!match) return null;
  const [, sign, deg, min, sec] = match;
  const value = Number(deg) + Number(min) / 60 + Number(sec) / 3600;
  return Number((sign ? -value : value).toFixed(2));
}

// Resposta de /positions -> lista com ids/nomes em português e valores numéricos
function transformSkyPositions(data, observer) {
  const bodies = (data.positions || [])
    .map((position) => {
      const id = getFrenchName(position.name);
      if (!id) return null; // ignora corpos fora do projeto (ex.: Plutão)
      const altitude = parseDegrees(position.alt);
      return {
        id,
        nome: getPortugueseName(id),
        ascensaoReta: position.ra,
        declinacao: position.dec,
        azimute: parseDegrees(position.az),
        altitude,
        visivel: altitude !== null && altitude > 0
      };
    })
    .filter(Boolean);

  return { observador: observer, corpos: bodies };
}

const KNOWN_COUNT_LABELS = {
  planet: 'Planetas',
  dwarfPlanet: 'Planetas anões',
  moonsPlanet: 'Luas de planetas',
  asteroid: 'Asteroides',
  comet: 'Cometas'
};

// Resposta de /knowncount -> apenas as categorias exibidas no projeto
function transformKnownCount(data) {
  const items = data.knowncount || [];
  return Object.entries(KNOWN_COUNT_LABELS)
    .map(([id, rotulo]) => {
      const item = items.find((entry) => entry.id === id);
      return item ? { id, rotulo, quantidade: item.knownCount, atualizadoEm: item.updateDate } : null;
    })
    .filter(Boolean);
}

module.exports = {
  parseDegrees,
  transformSkyPositions,
  transformKnownCount
};
