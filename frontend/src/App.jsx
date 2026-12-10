import { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import SolarSystem from './components/SolarSystem/SolarSystem';
import Toolbar from './components/Toolbar/Toolbar';
import PlanetInfo from './components/PlanetInfo/PlanetInfo';
import Overview from './components/Overview/Overview';
import Loader from './components/Loader/Loader';
import ShortcutsHelp from './components/ShortcutsHelp/ShortcutsHelp';
import { PlanetProvider, usePlanetContext } from './context/PlanetContext';
import { SceneProvider, useSceneContext } from './context/SceneContext';
import { getAdjacentBody } from './data/planetsData';
import useFullscreen from './hooks/useFullscreen';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';

const Layout = () => {
  const { selectedId, selectBody } = usePlanetContext();
  const scene = useSceneContext();
  const fullscreen = useFullscreen();
  const [helpOpen, setHelpOpen] = useState(false);

  const goToOverview = () => {
    selectBody(null);
    scene.requestOverview();
  };

  const step = (direction) => {
    const base = selectedId ?? (direction > 0 ? 'netuno' : 'sol');
    selectBody(getAdjacentBody(base, direction).id);
  };

  useKeyboardShortcuts({
    togglePause: scene.togglePause,
    zoomIn: scene.zoomIn,
    zoomOut: scene.zoomOut,
    overview: goToOverview,
    previous: () => step(-1),
    next: () => step(1),
    slower: () => scene.changeSpeed(-1),
    faster: () => scene.changeSpeed(1),
    toggleOrbits: scene.toggleOrbits,
    toggleLabels: scene.toggleLabels,
    toggleFullscreen: fullscreen.toggleFullscreen,
    toggleHelp: () => setHelpOpen((open) => !open),
    escape: () => {
      if (helpOpen) setHelpOpen(false);
      else if (selectedId) goToOverview();
    }
  });

  return (
    <div className={`app${selectedId ? ' has-selection' : ''}`}>
      <SolarSystem />
      <Sidebar />
      {selectedId ? <PlanetInfo onClose={goToOverview} onStep={step} /> : <Overview />}
      <Toolbar
        onOverview={goToOverview}
        fullscreen={fullscreen}
        helpOpen={helpOpen}
        onToggleHelp={() => setHelpOpen((open) => !open)}
      />
      {helpOpen && <ShortcutsHelp onClose={() => setHelpOpen(false)} />}
      <Loader />
    </div>
  );
};

const App = () => (
  <PlanetProvider>
    <SceneProvider>
      <Layout />
    </SceneProvider>
  </PlanetProvider>
);

export default App;
