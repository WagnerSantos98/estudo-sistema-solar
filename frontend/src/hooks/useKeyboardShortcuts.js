import { useEffect, useRef } from 'react';

export const SHORTCUTS = [
  { keys: ['Espaço'], description: 'Pausar ou continuar' },
  { keys: ['+', '−'], description: 'Aproximar ou afastar' },
  { keys: ['R'], description: 'Voltar à visão geral' },
  { keys: ['←', '→'], description: 'Corpo anterior ou próximo' },
  { keys: ['[', ']'], description: 'Diminuir ou aumentar a velocidade' },
  { keys: ['O'], description: 'Mostrar ou ocultar órbitas' },
  { keys: ['L'], description: 'Mostrar ou ocultar rótulos' },
  { keys: ['F'], description: 'Tela cheia' },
  { keys: ['Esc'], description: 'Fechar painel' },
  { keys: ['?'], description: 'Mostrar atalhos' }
];

// Mapeia teclas para ações; ignora quando o foco está em campos de texto
const useKeyboardShortcuts = (actions) => {
  const actionsRef = useRef(actions);
  actionsRef.current = actions;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;

      const map = {
        ' ': 'togglePause',
        '+': 'zoomIn',
        '=': 'zoomIn',
        '-': 'zoomOut',
        _: 'zoomOut',
        r: 'overview',
        R: 'overview',
        ArrowLeft: 'previous',
        ArrowRight: 'next',
        '[': 'slower',
        ']': 'faster',
        o: 'toggleOrbits',
        O: 'toggleOrbits',
        l: 'toggleLabels',
        L: 'toggleLabels',
        f: 'toggleFullscreen',
        F: 'toggleFullscreen',
        Escape: 'escape',
        '?': 'toggleHelp',
        '/': 'toggleHelp'
      };

      const action = actionsRef.current[map[event.key]];
      if (!action) return;
      // Espaço em um botão focado não deve "clicar" nele além de pausar
      if (event.key === ' ' && event.target.closest?.('button')) event.target.blur();
      event.preventDefault();
      action();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
};

export default useKeyboardShortcuts;
