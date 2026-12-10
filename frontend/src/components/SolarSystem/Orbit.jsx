import { useMemo } from 'react';
import { BufferGeometry, Vector3 } from 'three';

const SEGMENTS = 256;

const Orbit = ({ radius, color = '#ffffff', active = false, visible = true }) => {
  const geometry = useMemo(() => {
    const points = Array.from({ length: SEGMENTS }, (_, index) => {
      const angle = (index / SEGMENTS) * Math.PI * 2;
      return new Vector3(Math.cos(angle) * radius, 0, -Math.sin(angle) * radius);
    });
    return new BufferGeometry().setFromPoints(points);
  }, [radius]);

  return (
    <lineLoop geometry={geometry} visible={visible} raycast={() => null}>
      <lineBasicMaterial
        color={active ? color : '#ffffff'}
        transparent
        opacity={active ? 0.55 : 0.1}
        depthWrite={false}
      />
    </lineLoop>
  );
};

export default Orbit;
