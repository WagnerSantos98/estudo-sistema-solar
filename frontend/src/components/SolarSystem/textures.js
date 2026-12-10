import { useTexture } from '@react-three/drei';
import { SRGBColorSpace } from 'three';

import sunTexture from '../../assets/textures/sun.webp';
import mercuryTexture from '../../assets/textures/mercury.webp';
import venusTexture from '../../assets/textures/venus.webp';
import earthTexture from '../../assets/textures/earth.webp';
import moonTexture from '../../assets/textures/moon.webp';
import marsTexture from '../../assets/textures/mars.webp';
import jupiterTexture from '../../assets/textures/jupiter.webp';
import saturnTexture from '../../assets/textures/saturn.webp';
import uranusTexture from '../../assets/textures/uranus.webp';
import neptuneTexture from '../../assets/textures/neptune.webp';
import starsTexture from '../../assets/textures/stars.webp';

// Texturas equiretangulares 1024×512 em WebP (estrelas em 2048×1024)
const TEXTURES = {
  sol: sunTexture,
  mercurio: mercuryTexture,
  venus: venusTexture,
  terra: earthTexture,
  lua: moonTexture,
  marte: marsTexture,
  jupiter: jupiterTexture,
  saturno: saturnTexture,
  urano: uranusTexture,
  netuno: neptuneTexture,
  stars: starsTexture
};

// Começa a baixar todas as texturas em paralelo assim que o módulo é carregado
Object.values(TEXTURES).forEach((url) => useTexture.preload(url));

const prepare = (texture) => {
  if (texture.colorSpace === SRGBColorSpace) return;
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
};

export const useBodyTexture = (id) => useTexture(TEXTURES[id], prepare);
