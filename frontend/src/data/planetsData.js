import solIcon from '../assets/icons/sun.png';
import mercurioIcon from '../assets/icons/mercury.png';
import venusIcon from '../assets/icons/venus.png';
import terraIcon from '../assets/icons/earth.png';
import luaIcon from '../assets/icons/moon.png';
import marteIcon from '../assets/icons/mars.png';
import jupiterIcon from '../assets/icons/jupiter.png';
import saturnoIcon from '../assets/icons/saturn.png';
import uranoIcon from '../assets/icons/uranus.png';
import netunoIcon from '../assets/icons/neptune.png';

/*
 * Fonte única dos corpos celestes do projeto.
 *
 * - `apiId` é o identificador do corpo na API Le Système Solaire (em francês).
 * - Dados de referência (diameter, mass...) servem de fallback quando a API não responde.
 * - `scene` descreve o modelo 3D. Distâncias e tamanhos estão fora de escala
 *   para caber na tela, mas períodos e inclinações são reais.
 *   · orbitRadius / radius: unidades da cena
 *   · orbitalPeriod: dias terrestres
 *   · rotationHours: horas (rotação sideral)
 *   · axialTilt: graus (> 90 indica rotação retrógrada, como em Vênus e Urano)
 *   · longitudeJ2000: longitude média em 01/01/2000, usada para posicionar
 *     os planetas aproximadamente onde estão na data atual
 */
export const planetsData = [
  {
    id: 'sol',
    apiId: 'soleil',
    name: 'Sol',
    category: 'Estrela anã amarela',
    subtitle: 'Centro do Sistema Solar',
    color: '#F2A93B',
    icon: solIcon,
    diameter: 1392684,
    mass: '1,989 × 10^30',
    gravity: 274,
    distanceFromSun: 0,
    orbitalPeriod: 0,
    rotationPeriod: 609.6,
    averageTemp: 5505,
    atmosphere: 'Hidrogênio (73%), Hélio (25%)',
    moons: 0,
    missions: 'SOHO, Parker Solar Probe, Solar Orbiter',
    facts: 'Concentra 99,86% de toda a massa do Sistema Solar. Gera energia por fusão nuclear, convertendo hidrogênio em hélio no núcleo, e essa energia sustenta toda a vida na Terra.',
    scene: { radius: 2.6, rotationHours: 609.6, axialTilt: 7.25 }
  },
  {
    id: 'mercurio',
    apiId: 'mercure',
    name: 'Mercúrio',
    category: 'Planeta rochoso',
    subtitle: '1º planeta a partir do Sol',
    color: '#A8A29A',
    icon: mercurioIcon,
    diameter: 4879,
    mass: '3,285 × 10^23',
    gravity: 3.7,
    distanceFromSun: 57.9,
    orbitalPeriod: 88,
    rotationPeriod: 1407.6,
    averageTemp: 167,
    atmosphere: 'Praticamente inexistente (exosfera)',
    moons: 0,
    missions: 'Mariner 10, MESSENGER, BepiColombo',
    facts: 'O menor planeta do Sistema Solar e o mais próximo do Sol. A superfície é coberta de crateras e enfrenta a maior variação de temperatura entre todos os planetas.',
    scene: { orbitRadius: 6.5, radius: 0.36, orbitalPeriod: 87.97, rotationHours: 1407.6, axialTilt: 0.03, longitudeJ2000: 252.25 }
  },
  {
    id: 'venus',
    apiId: 'venus',
    name: 'Vênus',
    category: 'Planeta rochoso',
    subtitle: '2º planeta a partir do Sol',
    color: '#E3C48A',
    icon: venusIcon,
    diameter: 12104,
    mass: '4,867 × 10^24',
    gravity: 8.87,
    distanceFromSun: 108.2,
    orbitalPeriod: 225,
    rotationPeriod: -5832.5,
    averageTemp: 464,
    atmosphere: 'CO₂ (96%), Nitrogênio (3,5%)',
    moons: 0,
    missions: 'Venera, Magellan, Venus Express, Akatsuki',
    facts: 'Chamado de "gêmeo da Terra" pelo tamanho parecido, é o planeta mais quente do Sistema Solar por causa de um efeito estufa intenso. Gira no sentido contrário ao da maioria dos planetas.',
    scene: { orbitRadius: 9, radius: 0.62, orbitalPeriod: 224.7, rotationHours: 5832.5, axialTilt: 177.4, longitudeJ2000: 181.98, atmosphere: '#E8C98F' }
  },
  {
    id: 'terra',
    apiId: 'terre',
    name: 'Terra',
    category: 'Planeta rochoso',
    subtitle: '3º planeta a partir do Sol',
    color: '#5B9BD5',
    icon: terraIcon,
    diameter: 12742,
    mass: '5,972 × 10^24',
    gravity: 9.81,
    distanceFromSun: 149.6,
    orbitalPeriod: 365.25,
    rotationPeriod: 23.9,
    averageTemp: 15,
    atmosphere: 'Nitrogênio (78%), Oxigênio (21%)',
    moons: 1,
    missions: 'Inúmeras missões orbitais e observacionais',
    facts: 'Único planeta conhecido a abrigar vida. O campo magnético protege a superfície da radiação solar, e 71% dela é coberta por água líquida.',
    scene: { orbitRadius: 12, radius: 0.66, orbitalPeriod: 365.256, rotationHours: 23.93, axialTilt: 23.44, longitudeJ2000: 100.46, atmosphere: '#6FA8FF' }
  },
  {
    id: 'lua',
    apiId: 'lune',
    name: 'Lua',
    category: 'Satélite natural',
    subtitle: 'Orbita a Terra a cerca de 384 mil km',
    color: '#B9B6AE',
    icon: luaIcon,
    parent: 'terra',
    diameter: 3475,
    mass: '7,342 × 10^22',
    gravity: 1.62,
    distanceFromSun: 149.6,
    orbitalPeriod: 27.3,
    rotationPeriod: 655.7,
    averageTemp: -20,
    atmosphere: 'Exosfera muito tênue',
    moons: 0,
    missions: 'Luna, Apollo, Chang\'e, Chandrayaan, Artemis',
    facts: 'Mantém sempre a mesma face voltada para a Terra porque leva o mesmo tempo para girar em torno de si e para orbitar o planeta. Sua gravidade é a principal responsável pelas marés.',
    scene: { orbitRadius: 1.35, radius: 0.18, orbitalPeriod: 27.32 }
  },
  {
    id: 'marte',
    apiId: 'mars',
    name: 'Marte',
    category: 'Planeta rochoso',
    subtitle: '4º planeta a partir do Sol',
    color: '#C8643B',
    icon: marteIcon,
    diameter: 6779,
    mass: '6,39 × 10^23',
    gravity: 3.71,
    distanceFromSun: 227.9,
    orbitalPeriod: 687,
    rotationPeriod: 24.6,
    averageTemp: -63,
    atmosphere: 'CO₂ (95%), Nitrogênio (2,7%)',
    moons: 2,
    missions: 'Viking, Spirit, Opportunity, Curiosity, Perseverance',
    facts: 'O "Planeta Vermelho" deve a cor ao óxido de ferro na superfície. Abriga o Monte Olimpo, o maior vulcão conhecido do Sistema Solar, e há evidências de que já teve água líquida.',
    scene: { orbitRadius: 15, radius: 0.46, orbitalPeriod: 686.98, rotationHours: 24.62, axialTilt: 25.19, longitudeJ2000: 355.45 }
  },
  {
    id: 'jupiter',
    apiId: 'jupiter',
    name: 'Júpiter',
    category: 'Gigante gasoso',
    subtitle: '5º planeta a partir do Sol',
    color: '#D3A574',
    icon: jupiterIcon,
    diameter: 139820,
    mass: '1,898 × 10^27',
    gravity: 24.79,
    distanceFromSun: 778.5,
    orbitalPeriod: 4333,
    rotationPeriod: 9.9,
    averageTemp: -110,
    atmosphere: 'Hidrogênio (90%), Hélio (10%)',
    moons: 97,
    missions: 'Pioneer, Voyager, Galileo, Juno, JUICE',
    facts: 'O maior planeta do Sistema Solar. Sua Grande Mancha Vermelha é uma tempestade observada há mais de 350 anos, e o campo magnético intenso gera as auroras mais poderosas do Sistema Solar.',
    scene: { orbitRadius: 21, radius: 1.8, orbitalPeriod: 4332.59, rotationHours: 9.93, axialTilt: 3.13, longitudeJ2000: 34.4 }
  },
  {
    id: 'saturno',
    apiId: 'saturne',
    name: 'Saturno',
    category: 'Gigante gasoso',
    subtitle: '6º planeta a partir do Sol',
    color: '#E2C88F',
    icon: saturnoIcon,
    diameter: 116460,
    mass: '5,683 × 10^26',
    gravity: 10.44,
    distanceFromSun: 1429.4,
    orbitalPeriod: 10759,
    rotationPeriod: 10.7,
    averageTemp: -140,
    atmosphere: 'Hidrogênio (96%), Hélio (3%)',
    moons: 274,
    missions: 'Pioneer, Voyager, Cassini-Huygens',
    facts: 'Famoso pelos anéis de gelo e rocha. É o único planeta menos denso que a água e abriga Titã, a única lua com atmosfera densa.',
    scene: { orbitRadius: 28, radius: 1.5, orbitalPeriod: 10759.22, rotationHours: 10.66, axialTilt: 26.73, longitudeJ2000: 49.94, rings: 'saturno' }
  },
  {
    id: 'urano',
    apiId: 'uranus',
    name: 'Urano',
    category: 'Gigante de gelo',
    subtitle: '7º planeta a partir do Sol',
    color: '#8FC9CF',
    icon: uranoIcon,
    diameter: 50724,
    mass: '8,681 × 10^25',
    gravity: 8.69,
    distanceFromSun: 2871,
    orbitalPeriod: 30687,
    rotationPeriod: -17.2,
    averageTemp: -195,
    atmosphere: 'Hidrogênio (83%), Hélio (15%), Metano (2%)',
    moons: 29,
    missions: 'Voyager 2',
    facts: 'Gira "deitado", com o eixo quase paralelo ao plano da órbita. A cor azul-esverdeada vem do metano na atmosfera, que absorve a luz vermelha.',
    scene: { orbitRadius: 34.5, radius: 1.05, orbitalPeriod: 30688.5, rotationHours: 17.24, axialTilt: 97.77, longitudeJ2000: 313.23, rings: 'urano' }
  },
  {
    id: 'netuno',
    apiId: 'neptune',
    name: 'Netuno',
    category: 'Gigante de gelo',
    subtitle: '8º planeta a partir do Sol',
    color: '#5476C9',
    icon: netunoIcon,
    diameter: 49244,
    mass: '1,024 × 10^26',
    gravity: 11.15,
    distanceFromSun: 4495,
    orbitalPeriod: 60190,
    rotationPeriod: 16.1,
    averageTemp: -200,
    atmosphere: 'Hidrogênio (80%), Hélio (19%), Metano (1%)',
    moons: 16,
    missions: 'Voyager 2',
    facts: 'Foi descoberto por cálculos matemáticos antes de ser observado. Tem os ventos mais rápidos do Sistema Solar, que passam de 2.000 km/h, e sua lua Tritão orbita no sentido contrário à rotação do planeta.',
    scene: { orbitRadius: 40, radius: 1.0, orbitalPeriod: 60182, rotationHours: 16.11, axialTilt: 28.32, longitudeJ2000: 304.88, rings: 'netuno' }
  }
];

export const getBodyById = (id) => planetsData.find((body) => body.id === id) || null;

// Ordem de navegação (anterior/próximo) segue a lista acima
export const getAdjacentBody = (id, step) => {
  const index = planetsData.findIndex((body) => body.id === id);
  if (index === -1) return planetsData[0];
  return planetsData[(index + step + planetsData.length) % planetsData.length];
};
