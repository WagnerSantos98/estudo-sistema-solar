import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { DEFAULT_SPEED_INDEX, SPEEDS, daysSinceJ2000 } from '../utils/simulation';

const SceneContext = createContext(null);

export const useSceneContext = () => {
  const context = useContext(SceneContext);
  if (!context) {
    throw new Error('useSceneContext deve ser usado dentro de um SceneProvider');
  }
  return context;
};

export const SceneProvider = ({ children }) => {
  const [paused, setPaused] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(DEFAULT_SPEED_INDEX);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);

  // Valores lidos a cada frame ficam em refs para não re-renderizar a árvore
  const clock = useRef({ days: daysSinceJ2000() });
  const bodies = useRef(new Map());
  const cameraCommands = useRef({ zoom: null, overview: false });

  const zoom = useCallback((factor) => {
    const commands = cameraCommands.current;
    commands.zoom = (commands.zoom ?? 1) * factor;
  }, []);

  const value = useMemo(() => ({
    paused,
    speedIndex,
    speed: SPEEDS[speedIndex],
    showOrbits,
    showLabels,
    hoveredId,
    clock,
    bodies,
    cameraCommands,
    setHoveredId,
    togglePause: () => setPaused((value) => !value),
    changeSpeed: (step) => setSpeedIndex((index) => Math.min(SPEEDS.length - 1, Math.max(0, index + step))),
    cycleSpeed: () => setSpeedIndex((index) => (index + 1) % SPEEDS.length),
    toggleOrbits: () => setShowOrbits((value) => !value),
    toggleLabels: () => setShowLabels((value) => !value),
    zoomIn: () => zoom(0.7),
    zoomOut: () => zoom(1 / 0.7),
    requestOverview: () => { cameraCommands.current.overview = true; },
    resetDate: () => { clock.current.days = daysSinceJ2000(); }
  }), [paused, speedIndex, showOrbits, showLabels, hoveredId, zoom]);

  return (
    <SceneContext.Provider value={value}>
      {children}
    </SceneContext.Provider>
  );
};

export default SceneContext;
