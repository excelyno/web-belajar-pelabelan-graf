export interface Node {
  id: string;
  x: number;
  y: number;
  label: number | null;
}

export interface Edge {
  id: string;
  source: string;
  target: string;
  label: number | null;
}

export type LabelingType = 
  | 'vertex'
  | 'edge'
  | 'total'
  | 'sum'
  | 'magic'
  | 'irregular'
  | 'distance'
  | 'graceful'
  | 'harmonious';

export interface ValidationError {
  type: 'node' | 'edge';
  ids: string[];
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}
