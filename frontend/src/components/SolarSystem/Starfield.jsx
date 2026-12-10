import { useMemo } from 'react';
import { BackSide, BufferAttribute, BufferGeometry, Color } from 'three';
import { sphereGeometry } from './geometry';
import { useBodyTexture } from './textures';

const STAR_COUNT = 3500;
const STAR_DISTANCE = 500;

// Gerador pseudoaleatório com semente: o céu é sempre o mesmo entre recargas
const createRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

// Estrelas nítidas como pontos de tamanho fixo em pixels (não "borram" com o zoom)
const createStarGeometry = () => {
  const random = createRandom(42);
  const positions = new Float32Array(STAR_COUNT * 3);
  const colors = new Float32Array(STAR_COUNT * 3);
  const palette = ['#ffffff', '#fff4e0', '#dfe8ff', '#ffe2c2'].map((hex) => new Color(hex));

  for (let i = 0; i < STAR_COUNT; i += 1) {
    // distribuição uniforme na esfera
    const u = random() * 2 - 1;
    const theta = random() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    positions.set([r * Math.cos(theta) * STAR_DISTANCE, u * STAR_DISTANCE, r * Math.sin(theta) * STAR_DISTANCE], i * 3);

    // a maioria das estrelas é fraca; poucas são brilhantes
    const brightness = 0.25 + Math.pow(random(), 4) * 0.75;
    const color = palette[Math.floor(random() * palette.length)];
    colors.set([color.r * brightness, color.g * brightness, color.b * brightness], i * 3);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  return geometry;
};

// Céu de fundo: panorama tênue da Via Láctea + campo de estrelas em pontos (2 draw calls)
const Starfield = () => {
  const texture = useBodyTexture('stars');
  const starGeometry = useMemo(createStarGeometry, []);

  return (
    <group>
      <mesh geometry={sphereGeometry} scale={600} raycast={() => null}>
        <meshBasicMaterial
          map={texture}
          side={BackSide}
          depthWrite={false}
          toneMapped={false}
          color={[0.45, 0.47, 0.55]}
        />
      </mesh>
      <points geometry={starGeometry} raycast={() => null}>
        <pointsMaterial
          size={1.6}
          sizeAttenuation={false}
          vertexColors
          depthWrite={false}
          toneMapped={false}
        />
      </points>
    </group>
  );
};

export default Starfield;
