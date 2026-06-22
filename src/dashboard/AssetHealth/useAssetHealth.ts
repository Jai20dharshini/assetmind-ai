import { useState, useEffect } from 'react';

export interface RiskyAsset {
  id: string;
  name: string;
  type: string;
  failureProbability: number;
  status: 'warning' | 'critical';
  metrics: { temperature: string; vibration: string };
}

export interface HealthDistribution {
  name: string;
  value: number;
  color: string;
}

export const useAssetHealth = () => {
  const [distribution, setDistribution] = useState<HealthDistribution[]>([
    { name: 'Healthy', value: 1395, color: '#10b981' },
    { name: 'Warning', value: 72, color: '#f59e0b' },
    { name: 'Critical', value: 15, color: '#ef4444' },
  ]);

  const [riskyAssets, setRiskyAssets] = useState<RiskyAsset[]>([
    {
      id: 'A-101',
      name: 'TURBINE-01A',
      type: 'Gas Turbine',
      failureProbability: 89.4,
      status: 'critical',
      metrics: { temperature: '112°C', vibration: '8.4 mm/s' }
    },
    {
      id: 'A-204',
      name: 'PUMP-COMP-202',
      type: 'Centrifugal Pump',
      failureProbability: 74.2,
      status: 'warning',
      metrics: { temperature: '84°C', vibration: '4.2 mm/s' }
    },
    {
      id: 'A-089',
      name: 'FEEDER-CRUSHER-04',
      type: 'Heavy Industrial Crusher',
      failureProbability: 68.1,
      status: 'warning',
      metrics: { temperature: '92°C', vibration: '11.1 mm/s' }
    },
    {
      id: 'A-512',
      name: 'BOILER-FEED-02',
      type: 'High-Pressure Boiler',
      failureProbability: 61.5,
      status: 'warning',
      metrics: { temperature: '245°C', vibration: '1.9 mm/s' }
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRiskyAssets((prev) =>
        prev.map((asset) => {
          if (Math.random() > 0.7) {
            const shift = parseFloat((Math.random() * 1.5 - 0.7).toFixed(1));
            const failureProbability = Math.min(99.9, Math.max(50, asset.failureProbability + shift));
            return {
              ...asset,
              failureProbability,
              status: failureProbability > 85 ? 'critical' : 'warning',
            };
          }
          return asset;
        }).sort((a, b) => b.failureProbability - a.failureProbability)
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return { distribution, riskyAssets };
};