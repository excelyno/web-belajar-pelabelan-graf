import { create } from 'zustand';
import { LabelingType, ValidationResult } from '@/types/graph';

// Di atas create store, tambah ini:
export const LABELING_SAMPLES = {
  graceful: { type: 'path' as const, nodes: 5 },
  harmonious: { type: 'cycle' as const, nodes: 6 },
  vertex: { type: 'complete' as const, nodes: 5 },
  edge: { type: 'star' as const, nodes: 6 },
  total: { type: 'path' as const, nodes: 4 },
  sum: { type: 'tree' as const, nodes: 7 },
  magic: { type: 'cycle' as const, nodes: 5 },
  irregular: { type: 'star' as const, nodes: 5 },
  distance: { type: 'bipartite' as const, nodes: 6 },
};

interface LabelingState {
  activeLabelingType: LabelingType;
  validationResult: ValidationResult;
  highlightedNodes: string[];
  highlightedEdges: string[];
  setLabelingType: (type: LabelingType) => void;
  setValidationResult: (result: ValidationResult) => void;
  setHighlightedNodes: (ids: string[]) => void;
  setHighlightedEdges: (ids: string[]) => void;
  clearHighlights: () => void;
}

export const useLabelingStore = create<LabelingState>((set) => ({
  activeLabelingType: 'graceful',
  validationResult: { valid: true, errors: [] },
  highlightedNodes: [],
  highlightedEdges: [],
  
  setLabelingType: (type) => set({ activeLabelingType: type }),
  
  setValidationResult: (result) => set({ validationResult: result }),
  
  setHighlightedNodes: (ids) => set({ highlightedNodes: ids }),
  
  setHighlightedEdges: (ids) => set({ highlightedEdges: ids }),
  
  clearHighlights: () => set({ highlightedNodes: [], highlightedEdges: [] }),
}));
