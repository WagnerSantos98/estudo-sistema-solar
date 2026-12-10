import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getKnownCount, getPlanetInfo, getSkyPositions } from '../services/api';
import { getBodyById } from '../data/planetsData';

const PlanetContext = createContext(null);

export const usePlanetContext = () => {
  const context = useContext(PlanetContext);
  if (!context) {
    throw new Error('usePlanetContext deve ser usado dentro de um PlanetProvider');
  }
  return context;
};

const SKY_REFRESH_MS = 5 * 60 * 1000;

const getCurrentPosition = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocalização não suportada neste navegador'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      (error) => reject(error),
      { maximumAge: 10 * 60 * 1000, timeout: 10000 }
    );
  });

export const PlanetProvider = ({ children }) => {
  const [selectedId, setSelectedId] = useState(null);
  const [planetData, setPlanetData] = useState({ id: null, status: 'idle', data: null, error: null });
  const [knownCount, setKnownCount] = useState({ status: 'loading', items: [] });
  const [sky, setSky] = useState({ status: 'idle', data: null, error: null });
  const [location, setLocation] = useState(null);

  // Dados do corpo selecionado vindos da API (com cancelamento ao trocar de seleção)
  useEffect(() => {
    if (!selectedId) return undefined;

    const controller = new AbortController();
    setPlanetData({ id: selectedId, status: 'loading', data: null, error: null });

    getPlanetInfo(selectedId, { signal: controller.signal })
      .then((data) => setPlanetData({ id: selectedId, status: 'ready', data, error: null }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error('Erro ao buscar dados do corpo celeste:', error);
        setPlanetData({ id: selectedId, status: 'error', data: null, error: error.message });
      });

    return () => controller.abort();
  }, [selectedId]);

  // Contagem de corpos conhecidos para o painel de visão geral
  useEffect(() => {
    const controller = new AbortController();
    getKnownCount({ signal: controller.signal })
      .then((items) => setKnownCount({ status: 'ready', items }))
      .catch(() => {
        if (!controller.signal.aborted) setKnownCount({ status: 'error', items: [] });
      });
    return () => controller.abort();
  }, []);

  // Posições no céu: atualiza periodicamente depois que o usuário compartilha a localização
  useEffect(() => {
    if (!location) return undefined;

    let controller;
    const load = () => {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      setSky((current) => ({ ...current, status: current.data ? 'ready' : 'loading' }));
      getSkyPositions(location, { signal })
        .then((data) => setSky({ status: 'ready', data, error: null }))
        .catch((error) => {
          if (!signal.aborted) setSky({ status: 'error', data: null, error: error.message });
        });
    };

    load();
    const interval = setInterval(load, SKY_REFRESH_MS);
    return () => {
      clearInterval(interval);
      controller?.abort();
    };
  }, [location]);

  const requestSky = useCallback(async () => {
    setSky({ status: 'locating', data: null, error: null });
    try {
      setLocation(await getCurrentPosition());
    } catch (error) {
      const denied = error?.code === 1;
      setSky({
        status: denied ? 'denied' : 'error',
        data: null,
        error: denied ? 'Permissão de localização negada' : 'Não foi possível obter sua localização'
      });
    }
  }, []);

  // Se a permissão já foi concedida antes, carrega o céu sem perguntar de novo
  useEffect(() => {
    navigator.permissions?.query({ name: 'geolocation' })
      .then((status) => {
        if (status.state === 'granted') requestSky();
      })
      .catch(() => {});
  }, [requestSky]);

  const selectBody = useCallback((id) => {
    setSelectedId(id && getBodyById(id) ? id : null);
  }, []);

  const value = useMemo(() => {
    const isCurrent = planetData.id === selectedId;
    return {
      selectedId,
      selectedBody: getBodyById(selectedId),
      selectBody,
      apiStatus: isCurrent ? planetData.status : 'loading',
      apiData: isCurrent ? planetData.data : null,
      apiError: isCurrent ? planetData.error : null,
      knownCount,
      sky,
      requestSky
    };
  }, [selectedId, selectBody, planetData, knownCount, sky, requestSky]);

  return (
    <PlanetContext.Provider value={value}>
      {children}
    </PlanetContext.Provider>
  );
};

export default PlanetContext;
