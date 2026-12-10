import { useEffect, useRef } from 'react';
import { useSceneContext } from '../../context/SceneContext';
import { dateFromJ2000Days, SPEEDS } from '../../utils/simulation';
import { formatDate } from '../../utils/format';
import {
  CollapseIcon,
  ExpandIcon,
  KeyboardIcon,
  LabelIcon,
  MinusIcon,
  OrbitIcon,
  OverviewIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon
} from '../Icons/Icons';
import './Toolbar.css';

const ToolButton = ({ label, shortcut, active, children, className = '', ...props }) => (
  <button
    type="button"
    className={`tool-button ${active ? 'is-active' : ''} ${className}`}
    aria-label={label}
    data-tooltip={shortcut ? `${label} · ${shortcut}` : label}
    {...props}
  >
    {children}
  </button>
);

// Data simulada atualizada direto no DOM (sem re-render a cada frame)
const SimulationDate = ({ clock, onReset }) => {
  const textRef = useRef(null);

  useEffect(() => {
    let frame;
    let lastText = '';
    const update = () => {
      const text = formatDate(dateFromJ2000Days(clock.current.days));
      if (text !== lastText && textRef.current) {
        textRef.current.textContent = text;
        lastText = text;
      }
      frame = requestAnimationFrame(update);
    };
    update();
    return () => cancelAnimationFrame(frame);
  }, [clock]);

  return (
    <button
      type="button"
      className="tool-button tool-date"
      aria-label="Data simulada. Clique para voltar para hoje"
      data-tooltip="Data simulada · clique para voltar a hoje"
      onClick={onReset}
    >
      <span ref={textRef} />
    </button>
  );
};

const Toolbar = ({ onOverview, fullscreen, helpOpen, onToggleHelp }) => {
  const scene = useSceneContext();

  return (
    <div className="toolbar" role="toolbar" aria-label="Controles da simulação">
      <div className="toolbar__group">
        <ToolButton label="Afastar" shortcut="−" className="tool-zoom" onClick={scene.zoomOut}><MinusIcon /></ToolButton>
        <ToolButton label="Aproximar" shortcut="+" className="tool-zoom" onClick={scene.zoomIn}><PlusIcon /></ToolButton>
        <ToolButton label="Visão geral" shortcut="R" onClick={onOverview}><OverviewIcon /></ToolButton>
      </div>

      <div className="toolbar__group">
        <ToolButton
          label={scene.paused ? 'Continuar' : 'Pausar'}
          shortcut="Espaço"
          onClick={scene.togglePause}
        >
          {scene.paused ? <PlayIcon /> : <PauseIcon />}
        </ToolButton>
        <SimulationDate clock={scene.clock} onReset={scene.resetDate} />
        <ToolButton
          label="Velocidade da simulação"
          shortcut="[ ]"
          className="tool-speed"
          onClick={scene.cycleSpeed}
        >
          <span className="tool-speed__value">{scene.speed.label}</span>
          <span className="tool-speed__steps" aria-hidden="true">
            {SPEEDS.map((speed, index) => (
              <i key={speed.value} className={index <= scene.speedIndex ? 'is-on' : ''} />
            ))}
          </span>
        </ToolButton>
      </div>

      <div className="toolbar__group">
        <ToolButton
          label="Órbitas"
          shortcut="O"
          active={scene.showOrbits}
          aria-pressed={scene.showOrbits}
          onClick={scene.toggleOrbits}
        >
          <OrbitIcon />
        </ToolButton>
        <ToolButton
          label="Rótulos"
          shortcut="L"
          active={scene.showLabels}
          aria-pressed={scene.showLabels}
          onClick={scene.toggleLabels}
        >
          <LabelIcon />
        </ToolButton>
        {fullscreen.isSupported && (
          <ToolButton
            label={fullscreen.isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
            shortcut="F"
            className="tool-fullscreen"
            onClick={fullscreen.toggleFullscreen}
          >
            {fullscreen.isFullscreen ? <CollapseIcon /> : <ExpandIcon />}
          </ToolButton>
        )}
        <ToolButton
          label="Atalhos de teclado"
          shortcut="?"
          active={helpOpen}
          aria-expanded={helpOpen}
          className="tool-help"
          onClick={onToggleHelp}
        >
          <KeyboardIcon />
        </ToolButton>
      </div>
    </div>
  );
};

export default Toolbar;
