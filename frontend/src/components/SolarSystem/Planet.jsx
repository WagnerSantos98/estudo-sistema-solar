import { useLayoutEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { usePlanetContext } from '../../context/PlanetContext';
import { useSceneContext } from '../../context/SceneContext';
import { orbitalAngle, setOrbitalPosition, sphereGeometry, spinSpeed, toRadians } from './geometry';
import { useBodyTexture } from './textures';
import useBodyInteraction from './useBodyInteraction';
import Atmosphere from './Atmosphere';
import BodyLabel from './BodyLabel';
import Orbit from './Orbit';
import Rings from './Rings';

const Planet = ({ body, children }) => {
  const { scene } = body;
  const orbitRef = useRef();
  const spinRef = useRef();
  const texture = useBodyTexture(body.id);
  const interaction = useBodyInteraction(body.id);
  const { selectedId } = usePlanetContext();
  const { clock, bodies, paused, speed, showOrbits } = useSceneContext();

  // Registra o objeto para que a câmera possa segui-lo
  useLayoutEffect(() => {
    const object = orbitRef.current;
    object.userData.radius = scene.radius;
    object.userData.hasRings = Boolean(scene.rings);
    const registry = bodies.current;
    registry.set(body.id, object);
    return () => registry.delete(body.id);
  }, [body.id, bodies, scene.radius, scene.rings]);

  useFrame((_, delta) => {
    setOrbitalPosition(orbitRef.current, scene.orbitRadius, orbitalAngle(scene, clock.current.days));
    if (!paused) {
      spinRef.current.rotation.y += Math.min(delta, 0.1) * spinSpeed(scene.rotationHours, speed.value);
    }
  }, -1); // antes da câmera, que segue esta posição

  const isActive = selectedId === body.id || (selectedId === 'lua' && body.id === 'terra');
  // Hitbox um pouco maior que o planeta: facilita clicar nos corpos pequenos
  const hitRadius = Math.max(scene.radius * 1.5, 0.7);

  return (
    <>
      <Orbit radius={scene.orbitRadius} color={body.color} active={isActive} visible={showOrbits || isActive} />

      <group ref={orbitRef}>
        <group rotation-z={toRadians(scene.axialTilt)} {...interaction}>
          <mesh ref={spinRef} geometry={sphereGeometry} scale={scene.radius}>
            <meshStandardMaterial map={texture} roughness={1} metalness={0} />
          </mesh>
          <mesh geometry={sphereGeometry} scale={hitRadius}>
            <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
          </mesh>
          {scene.atmosphere && <Atmosphere radius={scene.radius} color={scene.atmosphere} />}
          {scene.rings && <Rings profile={scene.rings} radius={scene.radius} />}
        </group>

        <BodyLabel body={body} offset={scene.radius + 0.45} />
        {children}
      </group>
    </>
  );
};

export default Planet;
