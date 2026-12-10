import { SHORTCUTS } from '../../hooks/useKeyboardShortcuts';
import { CloseIcon } from '../Icons/Icons';
import './ShortcutsHelp.css';

const ShortcutsHelp = ({ onClose }) => (
  <div className="shortcuts" role="dialog" aria-label="Atalhos de teclado">
    <header className="shortcuts__header">
      <h2 className="shortcuts__title">Atalhos de teclado</h2>
      <button type="button" className="icon-button" aria-label="Fechar atalhos" onClick={onClose}>
        <CloseIcon size={16} />
      </button>
    </header>
    <dl className="shortcuts__list">
      {SHORTCUTS.map((shortcut) => (
        <div key={shortcut.description} className="shortcuts__row">
          <dt>
            {shortcut.keys.map((key) => <kbd key={key}>{key}</kbd>)}
          </dt>
          <dd>{shortcut.description}</dd>
        </div>
      ))}
    </dl>
    <p className="shortcuts__hint">Arraste para girar a câmera e use a roda do mouse para o zoom.</p>
  </div>
);

export default ShortcutsHelp;
