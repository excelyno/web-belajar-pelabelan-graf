import { useEffect } from 'react';
import { useGraphStore } from '@/store/graphStore';
import { useLabelingStore } from '@/store/labelingStore';
import {
  validateVertexLabeling,
  validateEdgeLabeling,
  validateTotalLabeling,
  validateGracefulLabeling,
  validateHarmoniousLabeling,
  validateSumLabeling,
  validateMagicLabeling,
  validateIrregularLabeling,
  validateDistanceLabeling,
} from '@/engine/validators';
import { LabelingType } from '@/types/graph';

export function useValidation() {
  const { nodes, edges } = useGraphStore();
  const { 
    activeLabelingType, 
    setValidationResult, 
    setHighlightedNodes, 
    setHighlightedEdges 
  } = useLabelingStore();

  useEffect(() => {
    if (nodes.length === 0) {
      setValidationResult({ valid: true, errors: [] });
      setHighlightedNodes([]);
      setHighlightedEdges([]);
      return;
    }

    let result;

    switch (activeLabelingType) {
      case 'vertex':
        result = validateVertexLabeling(nodes, edges);
        break;
      case 'edge':
        result = validateEdgeLabeling(nodes, edges);
        break;
      case 'total':
        result = validateTotalLabeling(nodes, edges);
        break;
      case 'graceful':
        result = validateGracefulLabeling(nodes, edges);
        break;
      case 'harmonious':
        result = validateHarmoniousLabeling(nodes, edges);
        break;
      case 'sum':
        result = validateSumLabeling(nodes, edges);
        break;
      case 'magic':
        result = validateMagicLabeling(nodes, edges);
        break;
      case 'irregular':
        result = validateIrregularLabeling(nodes, edges);
        break;
      case 'distance':
        result = validateDistanceLabeling(nodes, edges);
        break;
      default:
        result = { valid: true, errors: [] };
    }

    setValidationResult(result);

    // Highlight problematic elements
    const nodeIds = result.errors
      .filter(e => e.type === 'node')
      .flatMap(e => e.ids);
    const edgeIds = result.errors
      .filter(e => e.type === 'edge')
      .flatMap(e => e.ids);

    setHighlightedNodes(nodeIds);
    setHighlightedEdges(edgeIds);
  }, [nodes, edges, activeLabelingType, setValidationResult, setHighlightedNodes, setHighlightedEdges]);
}
