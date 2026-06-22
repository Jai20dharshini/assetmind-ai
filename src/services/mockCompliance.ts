export interface ComplianceFramework {
  id: string;
  name: string;
  score: number;
  readiness: number;
  openFindings: number;
  riskLevel: 'low' | 'medium' | 'high';
  gaps: { clause: string; description: string; penalty: string }[];
}

export const mockCompliance: ComplianceFramework[] = [
  {
    id: 'FAC-ACT',
    name: 'Factory Act Operational Standards',
    score: 94,
    readiness: 98,
    openFindings: 2,
    riskLevel: 'low',
    gaps: [
      { clause: 'Section 21', description: 'Missing physical structural shield overlay on auxiliary drive coupling of COMP-205.', penalty: 'Operational suspension notice' }
    ]
  },
  {
    id: 'OISD-116',
    name: 'OISD Fire Protection Infrastructure Standard',
    score: 81,
    readiness: 75,
    openFindings: 7,
    riskLevel: 'medium',
    gaps: [
      { clause: 'Clause 4.2', description: 'Deluge line hydraulic pressure decay detected during weekly validation sweep.', penalty: 'Class-A Safety infraction citation' }
    ]
  },
  {
    id: 'PESO',
    name: 'PESO Static & Mobile Pressure Vessel Mandate',
    score: 68,
    readiness: 60,
    openFindings: 11,
    riskLevel: 'high',
    gaps: [
      { clause: 'Rule 18', description: 'Hydrostatic certification expiration logged on TANK-501 secondary exhaust valve assembly.', penalty: 'Statutory plant operational fine' }
    ]
  }
];