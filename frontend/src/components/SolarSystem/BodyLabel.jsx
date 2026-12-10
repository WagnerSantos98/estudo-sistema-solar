import { Html } from '@react-three/drei';
import { usePlanetContext } from '../../context/PlanetContext';
import { useSceneContext } from '../../context/SceneContext';

// `contextIds`: se informado, o rótulo só aparece com "Rótulos" ligado quando um desses corpos está selecionado
const BodyLabel = ({ body, offset, contextIds }) => {
  const { selectedId, selectBody } = usePlanetContext();
  const { showLabels, hoveredId, setHoveredId } = useSceneContext();

  const isSelected = selectedId === body.id;
  const isHovered = hoveredId === body.id;
  const inContext = !contextIds || contextIds.includes(selectedId);
  const visible = (showLabels && inContext) || isSelected || isHovered;

  return (
    <Html position={[0, offset, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
      <button
        type="button"
        className={[
          'body-label',
          isSelected && 'is-selected',
          isHovered && 'is-hovered',
          !visible && 'is-hidden'
        ].filter(Boolean).join(' ')}
        style={{ '--body-color': body.color }}
        tabIndex={-1}
        onClick={() => selectBody(body.id)}
        onPointerEnter={() => setHoveredId(body.id)}
        onPointerLeave={() => setHoveredId(null)}
      >
        {body.name}
      </button>
    </Html>
  );
};

export default BodyLabel;
