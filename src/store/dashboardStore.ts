import { create } from 'zustand';
import { mockAssets, Asset } from '@/services/mockAssets';
import { mockAlerts, Alert } from '@/services/mockAlerts';
import { mockRecommendations, Recommendation } from '@/services/mockRecommendations';

interface DashboardState {
  assets: Asset[];
  alerts: Alert[];
  recommendations: Recommendation[];
  selectedAssetId: string | null;
  searchQuery: string;
  updateGlobalMetrics: () => void;
  setSelectedAssetId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  dismissAlert: (id: string) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  assets: mockAssets,
  alerts: mockAlerts,
  recommendations: mockRecommendations,
  selectedAssetId: null,
  searchQuery: '',
  setSelectedAssetId: (id) => set({ selectedAssetId: id }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  dismissAlert: (id) => set((state) => ({ alerts: state.alerts.filter(a => a.id !== id) })),
  updateGlobalMetrics: () => set((state) => ({
    assets: state.assets.map(asset => {
      if (Math.random() > 0.7) {
        const delta = parseFloat((Math.random() * 2 - 1).toFixed(1));
        const newScore = Math.max(0, Math.min(100, asset.healthScore + delta));
        let status: 'nominal' | 'warning' | 'critical' = 'nominal';
        if (newScore < 70) status = 'critical';
        else if (newScore < 85) status = 'warning';
        return { ...asset, healthScore: newScore, status };
      }
      return asset;
    }),
    alerts: Math.random() > 0.8 ? [
      {
        id: `ALT-${Date.now().toString().slice(-4)}`,
        assetId: state.assets[Math.floor(Math.random() * state.assets.length)].id,
        severity: Math.random() > 0.5 ? 'critical' : 'warning',
        message: 'Transient bearing frequency telemetry peak anomaly detected.',
        timestamp: 'Just Now',
        resolved: false
      },
      ...state.alerts.slice(0, 10)
    ] : state.alerts
  }))
}));