
export enum SectionId {
  Home = 'home',
  Market = 'market',
  Relational = 'relational',
  Edge = 'edge',
  Specialized = 'specialized',
  Lakehouse = 'lakehouse',
  Matrix = 'matrix',
  Future = 'future'
}

export interface NavLinkItem {
  id: SectionId;
  label: string;
}

export interface ComparisonMatrixRow {
  technology: string;
  type: string;
  costModel: string;
  strengths: string;
  weaknesses: string;
  optimalUseCase: string;
}
