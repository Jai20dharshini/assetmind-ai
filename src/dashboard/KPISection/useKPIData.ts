import { useState, useEffect } from 'react';

export interface KPIMetric {
  id: string;
  title: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
  sparklineData: { value: number }[];
}

export const useKPIData = () => {
  const [kpis, setKpis] = useState<Record<string, KPIMetric>>({
    totalAssets: {
      id: 'totalAssets',
      title: 'Total Monitored Assets',
      value: 1482,
      unit: '',
      trend: 'stable',
      changePercent: 0,
      sparklineData: [{ value: 1480 }, { value: 1480 }, { value: 1481 }, { value: 1482 }],
    },
    activeWorkOrders: {
      id: 'activeWorkOrders',
      title: 'Active Work Orders',
      value: 34,
      unit: '',
      trend: 'up',
      changePercent: 5.4,
      sparklineData: [{ value: 28 }, { value: 30 }, { value: 31 }, { value: 34 }],
    },
    complianceScore: {
      id: 'complianceScore',
      title: 'Regulatory Compliance',
      value: 98.7,
      unit: '%',
      trend: 'up',
      changePercent: 0.2,
      sparklineData: [{ value: 98.5 }, { value: 98.5 }, { value: 98.6 }, { value: 98.7 }],
    },
    criticalAlerts: {
      id: 'criticalAlerts',
      title: 'Critical AI Alerts',
      value: 3,
      unit: '',
      trend: 'down',
      changePercent: -40.0,
      sparklineData: [{ value: 7 }, { value: 5 }, { value: 4 }, { value: 3 }],
    },
    knowledgeCoverage: {
      id: 'knowledgeCoverage',
      title: 'RAG Knowledge Coverage',
      value: 92.4,
      unit: '%',
      trend: 'up',
      changePercent: 1.8,
      sparklineData: [{ value: 90.1 }, { value: 91.2 }, { value: 92.0 }, { value: 92.4 }],
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setKpis((prev) => {
        const next = { ...prev };
        
        // Simulate minor fluctuations
        // Active work orders change
        const woDiff = Math.random() > 0.6 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        const newWo = Math.max(20, next.activeWorkOrders.value + woDiff);
        next.activeWorkOrders = {
          ...next.activeWorkOrders,
          value: newWo,
          trend: woDiff >= 0 ? 'up' : 'down',
          sparklineData: [...next.activeWorkOrders.sparklineData.slice(1), { value: newWo }]
        };

        // Critical alerts fluctuation
        if (Math.random() > 0.85) {
          const alertDiff = Math.random() > 0.5 ? 1 : -1;
          const newAlerts = Math.max(0, next.criticalAlerts.value + alertDiff);
          next.criticalAlerts = {
            ...next.criticalAlerts,
            value: newAlerts,
            trend: alertDiff >= 0 ? 'up' : 'down',
            sparklineData: [...next.criticalAlerts.sparklineData.slice(1), { value: newAlerts }]
          };
        }

        // Knowledge coverage drifts upwards slowly
        if (Math.random() > 0.9) {
          const newCoverage = parseFloat((next.knowledgeCoverage.value + 0.1).toFixed(1));
          next.knowledgeCoverage = {
            ...next.knowledgeCoverage,
            value: newCoverage,
            sparklineData: [...next.knowledgeCoverage.sparklineData.slice(1), { value: newCoverage }]
          };
        }

        return next;
      });
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return { kpis };
};