import { usePlanetContext } from '../../context/PlanetContext';
import { planetsData } from '../../data/planetsData';
import { formatNumber } from '../../utils/format';
import { SkySummary } from '../SkyPosition/SkyPosition';
import './Overview.css';

// Painel exibido quando nenhum corpo está selecionado
const Overview = () => {
  const { knownCount } = usePlanetContext();
  const lastUpdate = knownCount.items
    .map((item) => item.atualizadoEm)
    .sort((a, b) => b.split('/').reverse().join('').localeCompare(a.split('/').reverse().join('')))[0];

  return (
    <aside className="overview" aria-label="Visão geral do Sistema Solar">
      <p className="overview__hint">Selecione um corpo na lista ou clique nele na cena.</p>

      {knownCount.status !== 'error' && (
        <section className="overview__section">
          <h2 className="section-title">Corpos conhecidos</h2>
          <dl className="overview__counts">
            {knownCount.status === 'loading'
              ? Array.from({ length: 5 }, (_, index) => (
                  <div key={index}><dt><span className="skeleton" /></dt><dd><span className="skeleton" /></dd></div>
                ))
              : knownCount.items.map((item) => (
                  <div key={item.id}>
                    <dt>{item.rotulo}</dt>
                    <dd>{formatNumber(item.quantidade, 0)}</dd>
                  </div>
                ))}
          </dl>
          {lastUpdate && <p className="overview__note">Atualizado em {lastUpdate} · Le Système Solaire API</p>}
        </section>
      )}

      <section className="overview__section">
        <h2 className="section-title">No seu céu agora</h2>
        <SkySummary bodies={planetsData} />
      </section>
    </aside>
  );
};

export default Overview;
