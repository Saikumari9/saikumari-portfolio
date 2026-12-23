import { useCallback, useEffect, useState } from 'react';
import { INITIAL_PORTFOLIO } from '../data/fallbackPortfolio';
import { api } from '../services/api';
import { PortfolioData } from '../types/portfolio';

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData>(INITIAL_PORTFOLIO);
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const response = await api.getPortfolio();
      if (response && response.profile) {
        setData(response);
        setApiConnected(true);
      }
    } catch {
      // Keep verified fallback snapshot if backend is offline
      setApiConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { data, loading, apiConnected, refresh };
}
