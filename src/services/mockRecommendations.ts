export interface Recommendation {
  id: string;
  assetId: string;
  agent: 'Predictive ML' | 'Compliance Engine' | 'Lessons Learned RAG';
  priority: 'low' | 'medium' | 'high' | 'critical';
  text: string;
}

export const mockRecommendations: Recommendation[] = [
  { id: 'REC-001', assetId: 'VALVE-302', agent: 'Predictive ML', priority: 'critical', text: 'Execute emergency bypass manifold isolation routing configuration immediately to contain high pressure.' },
  { id: 'REC-002', assetId: 'COMP-205', agent: 'Lessons Learned RAG', priority: 'high', text: 'Deploy specialized vibration damping isolation dampeners to housing block to mirror resolving action taken in 2024 failure log.' },
  { id: 'REC-003', assetId: 'TANK-501', agent: 'Compliance Engine', priority: 'medium', text: 'Schedule regulatory internal wall thickness acoustic radar measurements ahead of upcoming external safety audit.' }
];