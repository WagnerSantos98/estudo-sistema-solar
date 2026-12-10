import { useMemo } from 'react';
import { CanvasTexture, DoubleSide, RingGeometry, SRGBColorSpace } from 'three';

/*
 * Anéis com textura procedural (sem imagens extras). Cada perfil descreve faixas
 * em raios do planeta: [início, fim, opacidade, cor].
 */
const PROFILES = {
  saturno: {
    inner: 1.24,
    outer: 2.27,
    bands: [
      [1.24, 1.525, 0.18, [150, 138, 120]], // Anel C
      [1.525, 1.95, 0.9, [218, 200, 164]], // Anel B
      [1.95, 2.025, 0.04, [120, 110, 95]], // Divisão de Cassini
      [2.025, 2.27, 0.6, [200, 184, 152]], // Anel A
      [2.207, 2.217, 0.08, [120, 110, 95]] // Divisão de Encke
    ],
    grain: 0.25
  },
  urano: {
    inner: 1.6,
    outer: 2.02,
    bands: [
      [1.64, 1.65, 0.35, [180, 190, 195]],
      [1.67, 1.68, 0.3, [180, 190, 195]],
      [1.72, 1.73, 0.3, [180, 190, 195]],
      [1.96, 1.99, 0.55, [200, 205, 210]] // Anel Épsilon
    ],
    grain: 0.1
  },
  netuno: {
    inner: 1.65,
    outer: 2.6,
    bands: [
      [1.67, 1.72, 0.1, [150, 160, 180]], // Galle
      [2.14, 2.16, 0.25, [170, 180, 200]], // Le Verrier
      [2.52, 2.55, 0.3, [170, 180, 200]] // Adams
    ],
    grain: 0.1
  }
};

const textureCache = new Map();

function createRingTexture(profileName) {
  if (textureCache.has(profileName)) return textureCache.get(profileName);

  const { inner, outer, bands, grain } = PROFILES[profileName];
  const width = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = 1;
  const context = canvas.getContext('2d');
  const image = context.createImageData(width, 1);

  for (let x = 0; x < width; x += 1) {
    const r = inner + (x / (width - 1)) * (outer - inner);
    let alpha = 0;
    let rgb = [0, 0, 0];
    // a última faixa que contém o raio vence (permite "recortar" divisões)
    bands.forEach(([start, end, opacity, color]) => {
      if (r >= start && r <= end) {
        alpha = opacity;
        rgb = color;
      }
    });
    // granulação determinística para simular as milhares de faixas finas
    const noise = 1 - grain + grain * (0.5 + 0.5 * Math.sin(x * 0.9) * Math.sin(x * 0.23 + 1.7));
    const index = x * 4;
    image.data[index] = rgb[0] * noise;
    image.data[index + 1] = rgb[1] * noise;
    image.data[index + 2] = rgb[2] * noise;
    image.data[index + 3] = alpha * noise * 255;
  }

  context.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  textureCache.set(profileName, texture);
  return texture;
}

const Rings = ({ profile, radius }) => {
  const { geometry, texture } = useMemo(() => {
    const { inner, outer } = PROFILES[profile];
    const ringGeometry = new RingGeometry(radius * inner, radius * outer, 128, 1);

    // Remapeia o UV para que a coordenada u acompanhe o raio (textura radial)
    const positions = ringGeometry.attributes.position;
    const uvs = ringGeometry.attributes.uv;
    for (let i = 0; i < positions.count; i += 1) {
      const distance = Math.hypot(positions.getX(i), positions.getY(i));
      uvs.setXY(i, (distance - radius * inner) / (radius * (outer - inner)), 0.5);
    }

    return { geometry: ringGeometry, texture: createRingTexture(profile) };
  }, [profile, radius]);

  return (
    <mesh geometry={geometry} rotation-x={-Math.PI / 2}>
      <meshBasicMaterial
        map={texture}
        transparent
        side={DoubleSide}
        depthWrite={false}
        color="#d9d4cb"
      />
    </mesh>
  );
};

export default Rings;
