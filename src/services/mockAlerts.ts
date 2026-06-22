export interface Alert {
  id: string;
  assetId: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export const mockAlerts: Alert[] = [
  { id: 'ALT-901', assetId: 'VALVE-302', severity: 'critical', message: 'Cryogenic execution vacuum seal failure detected. Immediate remediation protocol warranted.', timestamp: '3 mins ago', resolved: false },
  { id: 'ALT-702', assetId: 'COMP-205', severity: 'warning', message: 'Sub-harmonic rotor vibration cascade crossing safety envelope line limit.', timestamp: '14 mins ago', resolved: false },
  { id: 'ALT-104', assetId: 'PUMP-101', severity: 'info', message: 'Automated predictive grease optimization cycle finalized successfully.', timestamp: '1 hr ago', resolved: true }
];