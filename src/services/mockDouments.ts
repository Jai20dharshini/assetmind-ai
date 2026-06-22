export interface Document {
  id: string;
  name: string;
  type: 'manual' | 'incident_report' | 'regulation';
  associatedAsset?: string;
  uploadDate: string;
}

export const mockDocuments: Document[] = [
  { id: 'DOC-881', name: 'PUMP-101_Operation_Manual_v4.pdf', type: 'manual', associatedAsset: 'PUMP-101', uploadDate: '2023-01-15' },
  { id: 'DOC-442', name: 'COMP-205_Stator_Blade_Failure_2024.pdf', type: 'incident_report', associatedAsset: 'COMP-205', uploadDate: '2024-11-02' },
  { id: 'DOC-109', name: 'OISD-STD-116_Fire_Protection_Framework.pdf', type: 'regulation', uploadDate: '2025-08-20' }
];