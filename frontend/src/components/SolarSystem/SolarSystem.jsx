import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { planetsData } from '../../data/planetsData';
import { OVERVIEW_POSITION } from '../../utils/simulation';
import CameraRig from './CameraRig';
import SimulationClock from './SimulationClock';
import Starfield from './Starfield';
import Planet from './Planet';
import Moon from './Moon';
import Sun from './Sun';
import './SolarSystem.css';

const sun = planetsData.find((body) => body.id === 'sol');
const moon = planetsData.find((body) => body.id === 'lua');
const planets = planetsData.filter((body) => body.scene.orbitRadius && !body.parent);

const SolarSystem = () => (
  <div className="solar-system">
    <Canvas
      camera={{ position: OVERVIEW_POSITION, fov: 42, near: 0.05, far: 2000 }}
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#030406']} />
      <ambientLight intensity={0.16} />

      <Suspense fallback={null}>
        <Starfield />
        <Sun body={sun} />
        {planets.map((planet) => (
          <Planet key={planet.id} body={planet}>
            {planet.id === 'terra' && <Moon body={moon} />}
          </Planet>
        ))}
      </Suspense>

      <SimulationClock />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        maxDistance={160}
      />
      <CameraRig />
    </Canvas>
  </div>
);

export default SolarSystem;
