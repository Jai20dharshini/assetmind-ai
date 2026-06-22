import { useState, useEffect } from 'react';

export interface Recommendation {
  id: string;
  assetName: string;
  issueDetected: string;
  suggestedAction: string;
  confidenceScore: number;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  timestamp: string;
}

export const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: 'rec-1',
      assetName: 'COMPRESSOR-H4',
      issueDetected: 'Cavitation symptoms detected inside primary line impeller houses.',
      suggestedAction: 'Isolate auxiliary loop feed valve and execute dynamic flush script via engineering control console.',
      confidenceScore: 94.2,
      priority: 'Critical',
      timestamp: 'Just now'
    },
    {
      id: 'rec-2',
      assetName: 'TRANSFORMER-SUB-02',
      issueDetected: 'Thermal anomaly matching typical windings degradation curve.',
      suggestedAction: 'Schedule an ultrasound oil breakdown scan within 48 operating hours.',
      confidenceScore: 88.5,
      priority: 'High',
      timestamp: '14m ago'
    },
    {
      id: 'rec-3',
      assetName: 'COOLING-TOWER-C',
      issueDetected: 'Fan motor vibration drift crossing continuous operation thresholds.',
      suggestedAction: 'Deploy lubrication autonomous drone to motor assembly hub assembly B.',
      confidenceScore: 81.0,
      priority: 'Medium',
      timestamp: '1h ago'
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        const newRec: Recommendation = {
          id: `rec-${Date.now()}`,
          assetName: Math.random() > 0.5 ? 'EXCHANGER-HEX-09' : 'CONVEYOR-V3',
          issueDetected: 'Transient micro-stuttering discovered in telemetry logs.',
          suggestedAction: 'Re-calibrate magnetic encoders automatically during the scheduled baseline window.',
          confidenceScore: parseFloat((80 + Math.random() * 18).toFixed(1)),
          priority: Math.random() > 0.6 ? 'High' : 'Medium',
          timestamp: 'Just now'
        };

        setRecommendations((prev) => [newRec, ...prev.slice(0, 4)]);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return { recommendations };
};