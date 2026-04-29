import { Node, Edge, ValidationResult, ValidationError } from '@/types/graph';

export function validateVertexLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  // Check all nodes have labels
  const unlabeled = nodes.filter(n => n.label === null);
  if (unlabeled.length > 0) {
    errors.push({
      type: 'node',
      ids: unlabeled.map(n => n.id),
      message: `${unlabeled.length} node(s) are unlabeled`,
    });
  }

  // Check for duplicate labels
  const labels = nodes.filter(n => n.label !== null).map(n => n.label as number);
  const duplicates = labels.filter((item, index) => labels.indexOf(item) !== index);
  if (duplicates.length > 0) {
    const duplicateNodes = nodes.filter(n => duplicates.includes(n.label as number));
    errors.push({
      type: 'node',
      ids: duplicateNodes.map(n => n.id),
      message: `Duplicate labels found: ${[...new Set(duplicates)].join(', ')}`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateEdgeLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  // Check all edges have labels
  const unlabeled = edges.filter(e => e.label === null);
  if (unlabeled.length > 0) {
    errors.push({
      type: 'edge',
      ids: unlabeled.map(e => e.id),
      message: `${unlabeled.length} edge(s) are unlabeled`,
    });
  }

  // Check for duplicate labels
  const labels = edges.filter(e => e.label !== null).map(e => e.label as number);
  const duplicates = labels.filter((item, index) => labels.indexOf(item) !== index);
  if (duplicates.length > 0) {
    const duplicateEdges = edges.filter(e => duplicates.includes(e.label as number));
    errors.push({
      type: 'edge',
      ids: duplicateEdges.map(e => e.id),
      message: `Duplicate edge labels: ${[...new Set(duplicates)].join(', ')}`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateTotalLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  // Check all elements have labels
  const unlabeledNodes = nodes.filter(n => n.label === null);
  const unlabeledEdges = edges.filter(e => e.label === null);
  
  if (unlabeledNodes.length > 0) {
    errors.push({
      type: 'node',
      ids: unlabeledNodes.map(n => n.id),
      message: `${unlabeledNodes.length} node(s) are unlabeled`,
    });
  }
  
  if (unlabeledEdges.length > 0) {
    errors.push({
      type: 'edge',
      ids: unlabeledEdges.map(e => e.id),
      message: `${unlabeledEdges.length} edge(s) are unlabeled`,
    });
  }

  // Check all labels are unique across nodes and edges
  const allLabels = [
    ...nodes.filter(n => n.label !== null).map(n => n.label as number),
    ...edges.filter(e => e.label !== null).map(e => e.label as number),
  ];
  
  const duplicates = allLabels.filter((item, index) => allLabels.indexOf(item) !== index);
  if (duplicates.length > 0) {
    errors.push({
      type: 'node',
      ids: [],
      message: `Duplicate labels in total labeling: ${[...new Set(duplicates)].join(', ')}`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateGracefulLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  // All nodes must be labeled
  const unlabeledNodes = nodes.filter(n => n.label === null);
  if (unlabeledNodes.length > 0) {
    errors.push({
      type: 'node',
      ids: unlabeledNodes.map(n => n.id),
      message: `${unlabeledNodes.length} node(s) are unlabeled`,
    });
    return { valid: false, errors };
  }

  // Node labels must be unique and between 0 and |E|
  const nodeLabels = nodes.map(n => n.label as number);
  const maxLabel = edges.length;
  const invalidNodes = nodes.filter(n => (n.label as number) < 0 || (n.label as number) > maxLabel);
  
  if (invalidNodes.length > 0) {
    errors.push({
      type: 'node',
      ids: invalidNodes.map(n => n.id),
      message: `Node labels must be between 0 and ${maxLabel}`,
    });
  }

  // Check edge labels (should be |v1 - v2|) are all distinct
  const edgeLabels: number[] = [];
  const problemEdges: string[] = [];
  
  edges.forEach(edge => {
    const source = nodes.find(n => n.id === edge.source);
    const target = nodes.find(n => n.id === edge.target);
    
    if (source && target && source.label !== null && target.label !== null) {
      const expectedLabel = Math.abs((source.label as number) - (target.label as number));
      if (edge.label !== expectedLabel) {
        problemEdges.push(edge.id);
      }
      edgeLabels.push(expectedLabel);
    }
  });

  if (problemEdges.length > 0) {
    errors.push({
      type: 'edge',
      ids: problemEdges,
      message: 'Edge labels must equal |vertex1 - vertex2|',
    });
  }

  // Check if edge labels are all distinct
  const duplicateEdgeLabels = edgeLabels.filter((item, index) => edgeLabels.indexOf(item) !== index);
  if (duplicateEdgeLabels.length > 0) {
    errors.push({
      type: 'edge',
      ids: [],
      message: `Edge labels must be distinct (duplicates: ${[...new Set(duplicateEdgeLabels)].join(', ')})`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateHarmoniousLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  // All nodes must be labeled
  const unlabeledNodes = nodes.filter(n => n.label === null);
  if (unlabeledNodes.length > 0) {
    errors.push({
      type: 'node',
      ids: unlabeledNodes.map(n => n.id),
      message: `${unlabeledNodes.length} node(s) are unlabeled`,
    });
    return { valid: false, errors };
  }

  const m = edges.length;
  const problemEdges: string[] = [];
  const edgeLabels: number[] = [];

  edges.forEach(edge => {
    const source = nodes.find(n => n.id === edge.source);
    const target = nodes.find(n => n.id === edge.target);
    
    if (source && target && source.label !== null && target.label !== null) {
      const expectedLabel = ((source.label as number) + (target.label as number)) % m;
      if (edge.label !== expectedLabel) {
        problemEdges.push(edge.id);
      }
      edgeLabels.push(expectedLabel);
    }
  });

  if (problemEdges.length > 0) {
    errors.push({
      type: 'edge',
      ids: problemEdges,
      message: `Edge labels must equal (vertex1 + vertex2) mod ${m}`,
    });
  }

  // Check edge labels are distinct
  const duplicates = edgeLabels.filter((item, index) => edgeLabels.indexOf(item) !== index);
  if (duplicates.length > 0) {
    errors.push({
      type: 'edge',
      ids: [],
      message: `Edge labels must be distinct (duplicates: ${[...new Set(duplicates)].join(', ')})`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateSumLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  const unlabeledNodes = nodes.filter(n => n.label === null);
  if (unlabeledNodes.length > 0) {
    errors.push({
      type: 'node',
      ids: unlabeledNodes.map(n => n.id),
      message: `${unlabeledNodes.length} node(s) are unlabeled`,
    });
    return { valid: false, errors };
  }

  const problemEdges: string[] = [];

  edges.forEach(edge => {
    const source = nodes.find(n => n.id === edge.source);
    const target = nodes.find(n => n.id === edge.target);
    
    if (source && target && source.label !== null && target.label !== null) {
      const expectedLabel = (source.label as number) + (target.label as number);
      if (edge.label !== expectedLabel) {
        problemEdges.push(edge.id);
      }
    }
  });

  if (problemEdges.length > 0) {
    errors.push({
      type: 'edge',
      ids: problemEdges,
      message: 'Edge labels must equal vertex1 + vertex2',
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateMagicLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  // Check all elements labeled
  const unlabeledNodes = nodes.filter(n => n.label === null);
  const unlabeledEdges = edges.filter(e => e.label === null);
  
  if (unlabeledNodes.length > 0 || unlabeledEdges.length > 0) {
    if (unlabeledNodes.length > 0) {
      errors.push({
        type: 'node',
        ids: unlabeledNodes.map(n => n.id),
        message: 'All nodes must be labeled',
      });
    }
    if (unlabeledEdges.length > 0) {
      errors.push({
        type: 'edge',
        ids: unlabeledEdges.map(e => e.id),
        message: 'All edges must be labeled',
      });
    }
    return { valid: false, errors };
  }

  // Build adjacency and check magic constant
  const adjacency = new Map<string, { nodeLabel: number; edgeLabels: number[] }>();
  
  nodes.forEach(node => {
    adjacency.set(node.id, { nodeLabel: node.label as number, edgeLabels: [] });
  });

  edges.forEach(edge => {
    adjacency.get(edge.source)?.edgeLabels.push(edge.label as number);
    adjacency.get(edge.target)?.edgeLabels.push(edge.label as number);
  });

  const magicConstants: number[] = [];
  adjacency.forEach((data, nodeId) => {
    const sum = data.nodeLabel + data.edgeLabels.reduce((a, b) => a + b, 0);
    magicConstants.push(sum);
  });

  const uniqueConstants = [...new Set(magicConstants)];
  if (uniqueConstants.length > 1) {
    errors.push({
      type: 'node',
      ids: [],
      message: `Magic constant not uniform: found ${uniqueConstants.join(', ')}`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateIrregularLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  const unlabeledEdges = edges.filter(e => e.label === null);
  if (unlabeledEdges.length > 0) {
    errors.push({
      type: 'edge',
      ids: unlabeledEdges.map(e => e.id),
      message: 'All edges must be labeled',
    });
    return { valid: false, errors };
  }

  // Calculate vertex weights (sum of incident edge labels)
  const weights = new Map<string, number>();
  nodes.forEach(node => weights.set(node.id, 0));

  edges.forEach(edge => {
    const label = edge.label as number;
    weights.set(edge.source, (weights.get(edge.source) || 0) + label);
    weights.set(edge.target, (weights.get(edge.target) || 0) + label);
  });

  const weightValues = Array.from(weights.values());
  const duplicates = weightValues.filter((item, index) => weightValues.indexOf(item) !== index);

  if (duplicates.length > 0) {
    errors.push({
      type: 'node',
      ids: [],
      message: `Vertex weights must be distinct (duplicates: ${[...new Set(duplicates)].join(', ')})`,
    });
  }

  return { valid: errors.length === 0, errors };
}

export function validateDistanceLabeling(nodes: Node[], edges: Edge[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  const unlabeledNodes = nodes.filter(n => n.label === null);
  if (unlabeledNodes.length > 0) {
    errors.push({
      type: 'node',
      ids: unlabeledNodes.map(n => n.id),
      message: `${unlabeledNodes.length} node(s) are unlabeled`,
    });
  }

  // Simple check: all adjacent nodes must have different labels
  const problemNodes: string[] = [];
  
  edges.forEach(edge => {
    const source = nodes.find(n => n.id === edge.source);
    const target = nodes.find(n => n.id === edge.target);
    
    if (source && target && source.label !== null && target.label !== null) {
      if (source.label === target.label) {
        if (!problemNodes.includes(source.id)) problemNodes.push(source.id);
        if (!problemNodes.includes(target.id)) problemNodes.push(target.id);
      }
    }
  });

  if (problemNodes.length > 0) {
    errors.push({
      type: 'node',
      ids: problemNodes,
      message: 'Adjacent nodes must have different labels',
    });
  }

  return { valid: errors.length === 0, errors };
}
