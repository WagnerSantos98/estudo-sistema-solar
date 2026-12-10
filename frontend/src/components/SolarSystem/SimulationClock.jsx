import { useFrame } from '@react-three/fiber';
import { useSceneContext } from '../../context/SceneContext';

// Avança a data simulada (em dias desde J2000) antes dos corpos lerem a posição
const SimulationClock = () => {
  const { clock, paused, speed } = useSceneContext();

  useFrame((_, delta) => {
    if (!paused) clock.current.days += Math.min(delta, 0.1) * speed.value;
  }, -2);

  return null;
};

export default SimulationClock;
