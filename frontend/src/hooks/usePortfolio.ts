import { INITIAL_PORTFOLIO } from '../data/fallbackPortfolio';

export function usePortfolio() {
  return {
    data: INITIAL_PORTFOLIO,
    loading: false,
    apiConnected: false,
    refresh: async () => {},
  };
}
