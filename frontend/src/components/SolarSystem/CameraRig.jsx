import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Vector3 } from 'three';
import { usePlanetContext } from '../../context/PlanetContext';
import { useSceneContext } from '../../context/SceneContext';
import { OVERVIEW_POSITION } from '../../utils/simulation';

const OVERVIEW_OFFSET = new Vector3(...OVERVIEW_POSITION);
const OVERVIEW_MIN_DISTANCE = 4;
const SMOOTHING = 3.5; // quanto maior, mais rápida a transição

// Painel aberto: desloca o centro da imagem para a área livre da tela
const PANEL_WIDTH = 380;
const MOBILE_BREAKPOINT = 760;
const MOBILE_SHEET_RATIO = 0.58;
const MOBILE_TOOLBAR_SPACE = 60; // a barra de ferramentas fica logo acima da folha
const viewShift = (hasSelection, width, height) => {
  if (!hasSelection) return { x: 0, y: 0 };
  if (width <= MOBILE_BREAKPOINT) return { x: 0, y: (height * MOBILE_SHEET_RATIO + MOBILE_TOOLBAR_SPACE) / 2 };
  return { x: PANEL_WIDTH / 2, y: 0 };
};

/*
 * Distância para o corpo caber na área livre da tela (descontando o painel),
 * considerando o campo de visão vertical e horizontal da câmera.
 */
const framingDistance = (radius, hasRings, camera, { width, height }) => {
  const extent = radius * (hasRings ? 3.1 : 2.6);
  const shift = viewShift(true, width, height);
  const freeWidth = width - shift.x * 2;
  const freeHeight = height - shift.y * 2;
  const tanVertical = Math.tan(MathUtils.degToRad(camera.fov / 2));
  const tanFreeVertical = tanVertical * (freeHeight / height);
  const tanFreeHorizontal = tanVertical * (freeWidth / height);
  return extent / Math.min(tanFreeVertical, tanFreeHorizontal);
};

/*
 * Controla a câmera sobre o OrbitControls:
 * - ao selecionar um corpo, desloca o alvo suavemente até ele e passa a segui-lo na órbita;
 * - aplica os comandos de zoom e "visão geral" vindos da barra de ferramentas;
 * - qualquer arraste do usuário cancela a animação de distância em andamento.
 */
const CameraRig = () => {
  const { selectedId } = usePlanetContext();
  const { bodies, cameraCommands } = useSceneContext();
  const controls = useThree((state) => state.controls);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const shift = useRef({ x: 0, y: 0 });

  const rig = useRef({
    pendingSelection: true,
    residual: new Vector3(), // diferença restante entre alvo atual e corpo focado
    distance: null, // distância desejada (animação de zoom)
    overview: false
  });
  const vectors = useMemo(() => ({
    focus: new Vector3(),
    next: new Vector3(),
    move: new Vector3(),
    offset: new Vector3()
  }), []);

  useEffect(() => {
    rig.current.pendingSelection = true;
  }, [selectedId]);

  useEffect(() => {
    if (!controls) return undefined;
    const cancelAnimation = () => {
      rig.current.distance = null;
      rig.current.overview = false;
    };
    controls.addEventListener('start', cancelAnimation);
    return () => controls.removeEventListener('start', cancelAnimation);
  }, [controls]);

  useFrame((_, delta) => {
    if (!controls) return;
    const state = rig.current;
    const commands = cameraCommands.current;
    const { focus, next, move, offset } = vectors;

    const body = selectedId ? bodies.current.get(selectedId) : null;
    // Selecionado antes de a cena terminar de carregar: aguarda o corpo ser registrado
    if (selectedId && !body) return;
    const radius = body?.userData.radius ?? 0;
    if (body) body.getWorldPosition(focus);
    else focus.set(0, 0, 0);

    if (state.pendingSelection) {
      state.pendingSelection = false;
      state.residual.copy(controls.target).sub(focus);
      state.distance = body ? framingDistance(radius, body.userData.hasRings, camera, size) : null;
      state.overview = !body;
    }

    if (commands.overview) {
      commands.overview = false;
      state.overview = true;
      state.distance = null;
    }

    if (commands.zoom) {
      const current = camera.position.distanceTo(controls.target);
      const base = state.distance ?? current;
      state.distance = MathUtils.clamp(base * commands.zoom, controls.minDistance, controls.maxDistance);
      state.overview = false;
      commands.zoom = null;
    }

    const t = 1 - Math.exp(-delta * SMOOTHING);

    // Alvo = corpo + resíduo que decai: segue o corpo sem "atrasar" na órbita
    state.residual.multiplyScalar(1 - t);
    if (state.residual.lengthSq() < 1e-8) state.residual.set(0, 0, 0);
    next.copy(focus).add(state.residual);
    move.copy(next).sub(controls.target);
    controls.target.copy(next);
    camera.position.add(move);

    offset.copy(camera.position).sub(controls.target);
    if (state.overview) {
      offset.lerp(OVERVIEW_OFFSET, t);
      if (offset.distanceTo(OVERVIEW_OFFSET) < 0.05) state.overview = false;
    } else if (state.distance !== null) {
      const length = offset.length();
      const nextLength = length + (state.distance - length) * t;
      offset.setLength(nextLength);
      if (Math.abs(nextLength - state.distance) < state.distance * 0.005) state.distance = null;
    }
    camera.position.copy(controls.target).add(offset);

    controls.minDistance = body ? radius * 1.6 : Math.min(OVERVIEW_MIN_DISTANCE, offset.length());

    // Deslocamento óptico suave (setViewOffset) para não esconder o corpo atrás do painel
    const desired = viewShift(Boolean(selectedId), size.width, size.height);
    const current = shift.current;
    const nextX = current.x + (desired.x - current.x) * t;
    const nextY = current.y + (desired.y - current.y) * t;
    const changed = Math.abs(nextX - current.x) > 0.1 || Math.abs(nextY - current.y) > 0.1 ||
      camera.view?.fullWidth !== size.width || camera.view?.fullHeight !== size.height;
    if (changed) {
      current.x = Math.abs(nextX - desired.x) < 0.5 ? desired.x : nextX;
      current.y = Math.abs(nextY - desired.y) < 0.5 ? desired.y : nextY;
      camera.setViewOffset(size.width, size.height, current.x, current.y, size.width, size.height);
    }
  });

  return null;
};

export default CameraRig;
