import { usePlanetContext } from '../../context/PlanetContext';
import { useSceneContext } from '../../context/SceneContext';
import { planetsData } from '../../data/planetsData';
import './Sidebar.css';

const Sidebar = () => {
  const { selectedId, selectBody } = usePlanetContext();
  const { hoveredId, setHoveredId } = useSceneContext();
  let planetNumber = 0;

  return (
    <aside className="sidebar">
      <header className="sidebar__brand">
        <h1 className="sidebar__title">Sistema Solar</h1>
        <p className="sidebar__subtitle">Modelo interativo · fora de escala</p>
      </header>

      <nav aria-label="Corpos celestes">
        <ol className="sidebar__list">
          {planetsData.map((body) => {
            const isMoon = Boolean(body.parent);
            const isSun = body.id === 'sol';
            if (!isMoon && !isSun) planetNumber += 1;
            const index = isSun ? '00' : isMoon ? '' : String(planetNumber).padStart(2, '0');

            return (
              <li key={body.id}>
                <button
                  type="button"
                  className={[
                    'sidebar__item',
                    isMoon && 'sidebar__item--moon',
                    selectedId === body.id && 'is-selected',
                    hoveredId === body.id && 'is-hovered'
                  ].filter(Boolean).join(' ')}
                  style={{ '--body-color': body.color }}
                  aria-current={selectedId === body.id ? 'true' : undefined}
                  onClick={() => selectBody(body.id)}
                  onPointerEnter={() => setHoveredId(body.id)}
                  onPointerLeave={() => setHoveredId(null)}
                >
                  <span className="sidebar__index">{isMoon ? '↳' : index}</span>
                  <img className="sidebar__icon" src={body.icon} alt="" width="18" height="18" />
                  <span className="sidebar__name">{body.name}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
};

export default Sidebar;
