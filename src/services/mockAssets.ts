export interface Asset {
  id: string;
  name: string;
  type: string;
  healthScore: number;
  status: 'nominal' | 'warning' | 'critical';
  lastMaintenance: string;
  location: string;
  history: { date: string; action: string; technician: string }[];
  manuals: string[];
}

export const mockAssets: Asset[] = [
  {
    id: 'PUMP-101',
    name: 'Main Feedwater Extraction Pump',
    type: 'Centrifugal Pump',
    healthScore: 92.4,
    status: 'nominal',
    lastMaintenance: '2026-05-12',
    location: 'Bay Alpha - Quadrant 2',
    history: [
      { date: '2026-05-12', action: 'Impeller re-alignment and dynamic balancing', technician: 'Sarah Connor' },
      { date: '2026-01-10', action: 'Mechanical seal replacement due to leakage fluid bypass', technician: 'Marcus Aurelius' }
    ],
    manuals: ['PUMP-101_Operation_Manual_v4.pdf', 'Centrifugal_Fluid_Dynamics_Standard.pdf']
  },
  {
    id: 'COMP-205',
    name: 'High-Pressure Axial Gas Compressor',
    type: 'Axial Compressor',
    healthScore: 64.2,
    status: 'warning',
    lastMaintenance: '2026-04-01',
    location: 'Processing Wing B',
    history: [
      { date: '2026-04-01', action: 'Stator blade clearance recalibration', technician: 'Ellen Ripley' }
    ],
    manuals: ['AXIAL_COMP_200_Series_Maintenance.pdf']
  },
  {
    id: 'VALVE-302',
    name: 'Primary Cryogenic Isolation Actuator',
    type: 'Control Valve',
    healthScore: 41.8,
    status: 'critical',
    lastMaintenance: '2025-11-18',
    location: 'Cryo-Storage Unit 4',
    history: [
      { date: '2025-11-18', action: 'Solenoid coil loop diagnostics and rewiring', technician: 'Isaac Clarke' }
    ],
    manuals: ['CRYO_ISO_VALVE_302_Specs.pdf']
  },
  {
    id: 'TANK-501',
    name: 'Liquefied Natural Gas Processing Vault',
    type: 'Storage Vessel',
    healthScore: 98.1,
    status: 'nominal',
    lastMaintenance: '2026-06-02',
    location: 'External Tank Farm West',
    history: [
      { date: '2026-06-02', action: 'Acoustic emissions integrity validation test', technician: 'Sarah Connor' }
    ],
    manuals: ['LNG_STORAGE_VAULT_500_SAFETY.pdf']
  }
];