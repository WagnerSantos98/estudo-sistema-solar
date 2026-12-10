import { useEffect, useMemo } from 'react';
import { usePlanetContext } from '../../context/PlanetContext';
import { useSceneContext } from '../../context/SceneContext';

// Distância máxima (px) entre pressionar e soltar para considerar clique e não arraste
const CLICK_TOLERANCE = 6;

// Eventos de hover/clique compartilhados por Sol, planetas e Lua
const useBodyInteraction = (id) => {
  const { selectBody } = usePlanetContext();
  const { hoveredId, setHoveredId } = useSceneContext();

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : '';
  }, [hoveredId]);

  return useMemo(() => ({
    onClick: (event) => {
      event.stopPropagation();
      if (event.delta > CLICK_TOLERANCE) return;
      selectBody(id);
    },
    onPointerOver: (event) => {
      event.stopPropagation();
      setHoveredId(id);
    },
    onPointerOut: () => {
      setHoveredId((current) => (current === id ? null : current));
    }
  }), [id, selectBody, setHoveredId]);
};

export default useBodyInteraction;
