import { useState, useEffect } from 'react';

export interface TrendPoint {
  timestamp: string;
  failures: number;
  predictedRisk: number;
  downtimeHours: number;
}

export const useAnalytics = () => {
  const [data, setData] = useState<TrendPoint[]>([
    { timestamp: '04:00', failures: 1, predictedRisk: 12, downtimeHours: 2.1 },
    { timestamp: '06:00', failures: 0, predictedRisk: 18, downtimeHours: 0.0 },
    { timestamp: '08:00', failures: 3, predictedRisk: 45, downtimeHours: 5.4 },
    { timestamp: '10:00', failures: 2, predictedRisk: 30, downtimeHours: 1.2 },
    { timestamp: '12:00', failures: 4, predictedRisk: 65, downtimeHours: 8.9 },
    { timestamp: '14:00', failures: 1, predictedRisk: 55, downtimeHours: 0.5 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const next = [...prev.slice(1)];
        const now = new Date();
        const timestamp = now.toTimeString().split(' ')[0].substring(0, 5);
        
        next.push({
          timestamp,
          failures: Math.floor(Math.random() * 5),
          predictedRisk: Math.floor(10 + Math.random() * 75),
          downtimeHours: parseFloat((Math.random() * 10).toFixed(1))
        });
        return next;
      });
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  return {
    data,
    metrics: {
      mtbf: '284.5 Hrs',
      mttr: '1.4 Hrs',
      efficiency: '94.2%'
    }
  };
};