import { useMemo } from 'react';
import { AdditiveBlending, Color, ShaderMaterial } from 'three';
import { sphereGeometry } from './geometry';

// Brilho de borda (efeito Fresnel) iluminado apenas do lado voltado para o Sol
const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
    vec3 sunDirection = normalize(-vWorldPosition);
    float fresnel = pow(1.0 - max(dot(vNormal, viewDirection), 0.0), 2.5);
    float daylight = smoothstep(-0.3, 0.6, dot(vNormal, sunDirection));
    gl_FragColor = vec4(uColor, fresnel * daylight * uIntensity);
  }
`;

const Atmosphere = ({ radius, color, intensity = 0.9 }) => {
  const material = useMemo(() => new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uColor: { value: new Color(color) },
      uIntensity: { value: intensity }
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending
  }), [color, intensity]);

  return (
    <mesh
      geometry={sphereGeometry}
      material={material}
      scale={radius * 1.04}
      raycast={() => null}
    />
  );
};

export default Atmosphere;
