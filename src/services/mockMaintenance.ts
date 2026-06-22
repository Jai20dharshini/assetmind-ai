export interface MaintenancePrediction {
  assetId: string;
  rulDays: number;
  failureProbability: number;
  failureMode: string;
  recommendedAction: string;
}

export const mockMaintenance: MaintenancePrediction[] = [
  { assetId: 'PUMP-101', rulDays: 142, failureProbability: 8.2, failureMode: 'Cavitation Degradation', recommendedAction: 'No immediate remediation. Maintain standard quarterly dynamic inspection windows.' },
  { assetId: 'COMP-205', rulDays: 18, failureProbability: 67.4, failureMode: 'Stator Blade Wearout', recommendedAction: 'Schedule dynamic precision workspace leveling scan within next scheduled shift stop window.' },
  { assetId: 'VALVE-302', rulDays: 3, failureProbability: 91.5, failureMode: 'Actuator Packing Rupture', recommendedAction: 'Isolate primary circuit loop immediately and apply full structural replacement component kit.' }
];