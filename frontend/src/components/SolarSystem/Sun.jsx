import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, CanvasTexture, SRGBColorSpace } from 'three';
import { useSceneContext } from '../../context/SceneContext';
import { sphereGeometry, spinSpeed, toRadians } from './geometry';
import { useBodyTexture } from './textures';
import useBodyInteraction from './useBodyInteraction';
import BodyLabel from './BodyLabel';

// Halo suave gerado em canvas (gradiente radial), sem imagem extra
function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 196, 110, 0.55)');
  gradient.addColorStop(0.22, 'rgba(255, 170, 80, 0.22)');
  gradient.addColorStop(0.5, 'rgba(255, 140, 60, 0.05)');
  gradient.addColorStop(1, 'rgba(255, 120, 40, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

const Sun = ({ body }) => {
  const { scene } = body;
  const groupRef = useRef();
  const meshRef = useRef();
  const texture = useBodyTexture(body.id);
  const glowTexture = useMemo(createGlowTexture, []);
  const interaction = useBodyInteraction(body.id);
  const { bodies, paused, speed } = useSceneContext();

  useLayoutEffect(() => {
    const object = groupRef.current;
    object.userData.radius = scene.radius;
    const registry = bodies.current;
    registry.set(body.id, object);
    return () => registry.delete(body.id);
  }, [body.id, bodies, scene.radius]);

  useFrame((_, delta) => {
    if (!paused) {
      meshRef.current.rotation.y += Math.min(delta, 0.1) * spinSpeed(scene.rotationHours, speed.value);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Única fonte de luz da cena: sem decaimento para iluminar até Netuno */}
      <pointLight intensity={2.8} decay={0} color="#fff4e6" />

      <group rotation-z={toRadians(scene.axialTilt)} {...interaction}>
        <mesh ref={meshRef} geometry={sphereGeometry} scale={scene.radius}>
          <meshBasicMaterial map={texture} color={[1.25, 1.1, 0.95]} toneMapped={false} />
        </mesh>
      </group>

      <sprite scale={scene.radius * 7} raycast={() => null}>
        <spriteMaterial
          map={glowTexture}
          blending={AdditiveBlending}
          depthWrite={false}
          transparent
          toneMapped={false}
        />
      </sprite>

      <BodyLabel body={body} offset={scene.radius + 0.6} />
    </group>
  );
};

export default Sun;
