import { useLayoutEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { usePlanetContext } from '../../context/PlanetContext';
import { useSceneContext } from '../../context/SceneContext';
import { orbitalAngle, setOrbitalPosition, sphereGeometry } from './geometry';
import { useBodyTexture } from './textures';
import useBodyInteraction from './useBodyInteraction';
import BodyLabel from './BodyLabel';
import Orbit from './Orbit';

// Longitude média da Lua em J2000 (graus): posiciona a fase aproximada da data atual
const MOON_LONGITUDE_J2000 = 218.32;

// Renderizada como filha da Terra: posição relativa ao planeta
const Moon = ({ body }) => {
  const { scene } = body;
  const orbitRef = useRef();
  const meshRef = useRef();
  const texture = useBodyTexture(body.id);
  const interaction = useBodyInteraction(body.id);
  const { selectedId } = usePlanetContext();
  const { clock, bodies, showOrbits } = useSceneContext();

  useLayoutEffect(() => {
    const object = orbitRef.current;
    object.userData.radius = scene.radius;
    const registry = bodies.current;
    registry.set(body.id, object);
    return () => registry.delete(body.id);
  }, [body.id, bodies, scene.radius]);

  useFrame(() => {
    const angle = orbitalAngle({ ...scene, longitudeJ2000: MOON_LONGITUDE_J2000 }, clock.current.days);
    setOrbitalPosition(orbitRef.current, scene.orbitRadius, angle);
    // Rotação sincronizada: sempre a mesma face voltada para a Terra
    meshRef.current.rotation.y = angle + Math.PI / 2;
  }, -1); // antes da câmera, que segue esta posição

  const isActive = selectedId === body.id;

  return (
    <>
      <Orbit radius={scene.orbitRadius} color={body.color} active={isActive} visible={showOrbits || isActive} />
      <group ref={orbitRef} {...interaction}>
        <mesh ref={meshRef} geometry={sphereGeometry} scale={scene.radius}>
          <meshStandardMaterial map={texture} roughness={1} metalness={0} />
        </mesh>
        <mesh geometry={sphereGeometry} scale={0.4}>
          <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
        </mesh>
        <BodyLabel body={body} offset={scene.radius + 0.3} contextIds={['terra', 'lua']} />
      </group>
    </>
  );
};

export default Moon;
