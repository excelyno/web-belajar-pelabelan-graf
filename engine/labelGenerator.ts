import { Node, Edge, LabelingType } from '@/types/graph';

export function autoLabelGraph(
  nodes: Node[],
  edges: Edge[],
  labelingType: LabelingType
): { nodes: Node[]; edges: Edge[] } {
  const labeledNodes = [...nodes];
  const labeledEdges = [...edges];

  switch (labelingType) {
    case 'vertex':
      // Simple vertex labeling: 0, 1, 2, ...
      labeledNodes.forEach((node, i) => {
        node.label = i;
      });
      break;

    case 'edge':
      // Simple edge labeling: 1, 2, 3, ...
      labeledEdges.forEach((edge, i) => {
        edge.label = i + 1;
      });
      break;

    case 'total':
      // Total labeling: vertices get 0,1,2... edges get n, n+1, ...
      labeledNodes.forEach((node, i) => {
        node.label = i;
      });
      labeledEdges.forEach((edge, i) => {
        edge.label = nodes.length + i;
      });
      break;

    case 'graceful':
      // Graceful: vertices 0 to n, edges = |v1 - v2|
      labeledNodes.forEach((node, i) => {
        node.label = i;
      });
      labeledEdges.forEach((edge) => {
        const source = labeledNodes.find(n => n.id === edge.source);
        const target = labeledNodes.find(n => n.id === edge.target);
        if (source && target && source.label !== null && target.label !== null) {
          edge.label = Math.abs(source.label - target.label);
        }
      });
      break;

    case 'harmonious':
      // Harmonious: vertices 0 to n-1, edges = (v1 + v2) mod m
      labeledNodes.forEach((node, i) => {
        node.label = i;
      });
      const m = edges.length;
      labeledEdges.forEach((edge) => {
        const source = labeledNodes.find(n => n.id === edge.source);
        const target = labeledNodes.find(n => n.id === edge.target);
        if (source && target && source.label !== null && target.label !== null) {
          edge.label = (source.label + target.label) % m;
        }
      });
      break;

    case 'sum':
      // Sum labeling: simple assignment
      labeledNodes.forEach((node, i) => {
        node.label = i + 1;
      });
      labeledEdges.forEach((edge) => {
        const source = labeledNodes.find(n => n.id === edge.source);
        const target = labeledNodes.find(n => n.id === edge.target);
        if (source && target && source.label !== null && target.label !== null) {
          edge.label = source.label + target.label;
        }
      });
      break;

    case 'magic':
      // Magic: simple sequential labeling
      labeledNodes.forEach((node, i) => {
        node.label = i + 1;
      });
      labeledEdges.forEach((edge, i) => {
        edge.label = nodes.length + i + 1;
      });
      break;

    case 'irregular':
      // Irregular: vertices labeled uniquely
      labeledNodes.forEach((node, i) => {
        node.label = i + 1;
      });
      labeledEdges.forEach((edge, i) => {
        edge.label = i + 1;
      });
      break;

    case 'distance':
      // Distance: simple sequential
      labeledNodes.forEach((node, i) => {
        node.label = i;
      });
      break;
  }

  return { nodes: labeledNodes, edges: labeledEdges };
}
