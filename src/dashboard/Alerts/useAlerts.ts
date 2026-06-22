import { useState, useEffect } from 'react';

export interface AlertLog {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  source: string;
  timestamp: string;
  read: boolean;
}

export const useAlerts = () => {
  const [alerts, setAlerts] = useState<AlertLog[]>([
    {
      id: 'alert-1',
      severity: 'critical',
      message: 'Pressure threshold violation inside chamber V-302.',
      source: 'SENS-PRESS-99',
      timestamp: '14:32:01',
      read: false,
    },
    {
      id: 'alert-2',
      severity: 'warning',
      message: 'Substation-4 transformer oil temperature high drift.',
      source: 'THERM-SUB4',
      timestamp: '14:29:14',
      read: false,
    },
    {
      id: 'alert-3',
      severity: 'info',
      message: 'Automated predictive pipeline cycle complete.',
      source: 'SYS-CORE-AGNT',
      timestamp: '14:15:00',
      read: true,
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.75) {
        const severities: ('critical' | 'warning' | 'info')[] = ['critical', 'warning', 'info'];
        const randomSeverity = severities[Math.floor(Math.random() * severities.length)];
        const labels = {
          critical: 'Critical overload fault telemetry detected.',
          warning: 'Vibration pattern mismatch on drive axis shaft.',
          info: 'Vector database continuous document sync finalized successfully.'
        };

        const now = new Date();
        const timestamp = now.toTimeString().split(' ')[0];

        const newAlert: AlertLog = {
          id: `alert-${Date.now()}`,
          severity: randomSeverity,
          message: labels[randomSeverity],
          source: Math.random() > 0.5 ? 'PUMP-101-TELE' : 'NODE-SYS-B',
          timestamp,
          read: false
        };

        setAlerts((prev) => [newAlert, ...prev.slice(0, 19)]);
      }
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  const markAsRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  const dismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return { alerts, markAsRead, dismissAlert };
};