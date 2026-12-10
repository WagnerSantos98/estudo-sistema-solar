import { useEffect, useRef } from 'react';
import { usePlanetContext } from '../../context/PlanetContext';
import { getAdjacentBody } from '../../data/planetsData';
import { formatHours, formatNumber } from '../../utils/format';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../Icons/Icons';
import { SkyPosition } from '../SkyPosition/SkyPosition';
import DataValue from './DataValue';
import './PlanetInfo.css';

/*
 * Cada linha combina o valor da API (quando disponível) com um valor de referência local.
 * - apiValue: undefined = a API não fornece este dado; null = fornece, mas veio vazio
 * - localValue: usado como fallback (ou como único valor, para dados que a API não tem)
 */
const buildSections = (body, api) => {
  const physical = api?.caracteristicasFisicas;
  const gravity = api?.gravidade;
  const orbit = api?.orbita;
  const isSun = body.id === 'sol';
  const isMoon = body.id === 'lua';

  return [
    {
      title: 'Físico',
      rows: [
        { label: 'Massa', apiValue: physical?.massa ?? null, localValue: `${body.mass} kg` },
        { label: 'Volume', apiValue: physical?.volume ?? null },
        { label: 'Densidade', apiValue: physical?.densidade ?? null },
        { label: 'Raio médio', apiValue: physical?.raioMedio ?? null, localValue: `${formatNumber(body.diameter / 2, 0)} km` },
        { label: 'Gravidade na superfície', apiValue: gravity?.superficial ?? null, localValue: `${formatNumber(body.gravity)} m/s²` },
        { label: 'Velocidade de escape', apiValue: gravity?.velocidadeEscape ?? null }
      ]
    },
    {
      title: isSun ? 'Rotação' : 'Órbita e rotação',
      rows: [
        !isSun && {
          label: isMoon ? 'Distância da Terra' : 'Distância média do Sol',
          apiValue: orbit?.distanciaMedia ?? null,
          localValue: isMoon ? null : `${formatNumber(body.distanceFromSun, 1)} milhões de km`
        },
        !isSun && { label: 'Período orbital', apiValue: orbit?.periodoOrbital ?? null, localValue: `${formatNumber(body.orbitalPeriod, 1)} dias` },
        { label: 'Período de rotação', apiValue: orbit?.periodoRotacao ?? null, localValue: formatHours(body.rotationPeriod) },
        { label: 'Inclinação axial', apiValue: orbit?.inclinacaoAxial ?? null },
        !isSun && { label: 'Excentricidade', apiValue: orbit?.excentricidade ?? null }
      ].filter(Boolean)
    },
    {
      title: 'Ambiente',
      rows: [
        {
          label: isSun ? 'Temperatura da superfície' : 'Temperatura média',
          apiValue: api?.temperatura?.media ?? null,
          localValue: `${formatNumber(body.averageTemp, 0)} °C`
        },
        { label: 'Atmosfera', localValue: body.atmosphere },
        !isSun && !isMoon && {
          label: 'Luas conhecidas',
          apiValue: api ? String(api.luas.quantidade) : null,
          localValue: String(body.moons)
        }
      ].filter(Boolean)
    },
    {
      title: 'Exploração',
      rows: [{ label: 'Missões', localValue: body.missions }]
    }
  ];
};

const InfoRow = ({ row, loading }) => {
  const fromApi = row.apiValue !== undefined;
  if (fromApi && loading) {
    return (
      <div className="info-row">
        <dt>{row.label}</dt>
        <dd><span className="skeleton" /></dd>
      </div>
    );
  }

  const value = row.apiValue || row.localValue;
  if (!value) return null;

  return (
    <div className="info-row">
      <dt>{row.label}</dt>
      <dd><DataValue value={value} /></dd>
    </div>
  );
};

const PlanetInfo = ({ onClose, onStep }) => {
  const { selectedBody: body, apiStatus, apiData } = usePlanetContext();
  const scrollRef = useRef(null);

  // Ao trocar de corpo, volta o conteúdo para o topo
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [body?.id]);

  if (!body) return null;

  const loading = apiStatus === 'loading';
  const sections = buildSections(body, apiData);
  const previous = getAdjacentBody(body.id, -1);
  const next = getAdjacentBody(body.id, 1);

  const highlights = [
    { label: 'Diâmetro', value: formatNumber(body.diameter, 0), unit: 'km' },
    { label: 'Gravidade', value: formatNumber(body.gravity), unit: 'm/s²' },
    { label: body.id === 'sol' ? 'Superfície' : 'Temp. média', value: formatNumber(body.averageTemp, 0), unit: '°C' }
  ];

  return (
    <aside className="planet-info" style={{ '--body-color': body.color }} aria-label={`Informações sobre ${body.name}`}>
      <header className="planet-info__header">
        <div>
          <p className="planet-info__category">{body.category}</p>
          <h2 className="planet-info__name">{body.name}</h2>
          <p className="planet-info__subtitle">{body.subtitle}</p>
        </div>
        <button type="button" className="icon-button" aria-label="Fechar painel" onClick={onClose}>
          <CloseIcon size={18} />
        </button>
      </header>

      <div className="planet-info__scroll" ref={scrollRef}>
        <p className="planet-info__facts">{body.facts}</p>

        <dl className="planet-info__highlights">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}<span>{item.unit}</span></dd>
            </div>
          ))}
        </dl>

        {sections.map((section) => (
          <section key={section.title} className="planet-info__section">
            <h3 className="section-title">{section.title}</h3>
            <dl>
              {section.rows.map((row) => <InfoRow key={row.label} row={row} loading={loading} />)}
            </dl>
          </section>
        ))}

        {body.id !== 'terra' && (
          <section className="planet-info__section">
            <h3 className="section-title">No seu céu agora</h3>
            <SkyPosition body={body} />
          </section>
        )}

        <p className={`planet-info__source is-${apiStatus}`}>
          <span className="planet-info__source-dot" />
          {apiStatus === 'ready' && 'Dados ao vivo · Le Système Solaire API'}
          {apiStatus === 'loading' && 'Consultando a API…'}
          {apiStatus === 'error' && 'API indisponível · exibindo valores de referência'}
        </p>
      </div>

      <footer className="planet-info__footer">
        <button type="button" className="text-button" onClick={() => onStep(-1)}>
          <ChevronLeftIcon size={16} />
          {previous.name}
        </button>
        <button type="button" className="text-button" onClick={() => onStep(1)}>
          {next.name}
          <ChevronRightIcon size={16} />
        </button>
      </footer>
    </aside>
  );
};

export default PlanetInfo;
