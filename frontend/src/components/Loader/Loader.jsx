import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import './Loader.css';

// Tela de carregamento enquanto as texturas são baixadas
const Loader = () => {
  const { active, progress } = useProgress();
  const done = !active && progress === 100;
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (!done) return undefined;
    const timer = setTimeout(() => setRemoved(true), 700);
    return () => clearTimeout(timer);
  }, [done]);

  if (removed) return null;

  return (
    <div className={`loader${done ? ' is-done' : ''}`} aria-live="polite">
      <div className="loader__content">
        <span className="loader__label">Carregando texturas</span>
        <span className="loader__value">{Math.round(progress)}%</span>
        <span className="loader__bar"><span style={{ transform: `scaleX(${progress / 100})` }} /></span>
      </div>
    </div>
  );
};

export default Loader;
