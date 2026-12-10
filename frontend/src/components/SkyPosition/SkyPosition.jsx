import { usePlanetContext } from '../../context/PlanetContext';
import { compassDirection, formatNumber, formatTime } from '../../utils/format';
import { LocationIcon } from '../Icons/Icons';
import './SkyPosition.css';

const LocationPrompt = ({ sky, requestSky, children }) => {
  const busy = sky.status === 'locating' || sky.status === 'loading';
  return (
    <div className="sky__prompt">
      <p className="sky__text">{children}</p>
      {sky.error && <p className="sky__error">{sky.error}</p>}
      <button type="button" className="text-button" onClick={requestSky} disabled={busy}>
        <LocationIcon size={16} />
        {busy ? 'Calculando…' : 'Usar minha localização'}
      </button>
    </div>
  );
};

const ObserverNote = ({ observer }) => (
  <p className="sky__note">
    Calculado às {formatTime(new Date(observer.dataHoraUtc))} para lat {formatNumber(observer.latitude, 1)}°,
    lon {formatNumber(observer.longitude, 1)}°
  </p>
);

// Posição de um corpo no céu do usuário (altitude/azimute via /api/sky)
export const SkyPosition = ({ body }) => {
  const { sky, requestSky } = usePlanetContext();

  if (sky.status !== 'ready') {
    return (
      <LocationPrompt sky={sky} requestSky={requestSky}>
        Descubra se {body.name} está acima do horizonte agora e para onde olhar.
      </LocationPrompt>
    );
  }

  const position = sky.data.corpos.find((item) => item.id === body.apiId);
  if (!position) return <p className="sky__text">Posição indisponível para este corpo.</p>;

  return (
    <div className="sky">
      <p className={`sky__status${position.visivel ? ' is-visible' : ''}`}>
        <span className="sky__dot" />
        {position.visivel ? 'Acima do horizonte' : 'Abaixo do horizonte'}
      </p>
      <dl className="sky__grid">
        <div>
          <dt>Altitude</dt>
          <dd>{formatNumber(position.altitude, 1)}°</dd>
        </div>
        <div>
          <dt>Direção</dt>
          <dd>{compassDirection(position.azimute)} · {formatNumber(position.azimute, 0)}°</dd>
        </div>
        <div>
          <dt>Ascensão reta</dt>
          <dd>{position.ascensaoReta}</dd>
        </div>
        <div>
          <dt>Declinação</dt>
          <dd>{position.declinacao}</dd>
        </div>
      </dl>
      {body.id === 'sol' && position.visivel && (
        <p className="sky__warning">Nunca olhe diretamente para o Sol sem proteção adequada.</p>
      )}
      <ObserverNote observer={sky.data.observador} />
    </div>
  );
};

// Resumo para a visão geral: quais corpos estão acima do horizonte agora
export const SkySummary = ({ bodies }) => {
  const { sky, requestSky, selectBody } = usePlanetContext();

  if (sky.status !== 'ready') {
    return (
      <LocationPrompt sky={sky} requestSky={requestSky}>
        Veja quais planetas estão acima do horizonte onde você está.
      </LocationPrompt>
    );
  }

  const visible = sky.data.corpos
    .filter((item) => item.visivel)
    .sort((a, b) => b.altitude - a.altitude)
    .map((item) => ({ ...item, body: bodies.find((body) => body.apiId === item.id) }))
    .filter((item) => item.body);

  return (
    <div className="sky">
      {visible.length === 0 ? (
        <p className="sky__text">Nenhum corpo do projeto está acima do horizonte agora.</p>
      ) : (
        <ul className="sky__visible">
          {visible.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => selectBody(item.body.id)} style={{ '--body-color': item.body.color }}>
                <span className="sky__swatch" />
                <span>{item.body.name}</span>
                <span className="sky__meta">{formatNumber(item.altitude, 0)}° · {compassDirection(item.azimute)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <ObserverNote observer={sky.data.observador} />
    </div>
  );
};
