import { Node, Edge } from '@/types/graph';

export type GraphType = 'complete' | 'cycle' | 'path' | 'star' | 'bipartite' | 'tree' | 'random';

// Helper to arrange nodes in circle
function getCircularPosition(index: number, total: number, centerX: number, centerY: number, radius: number) {
  const angle = (2 * Math.PI * index) / total;
  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle),
  };
}

export function generateGraph(type: GraphType, nodeCount: number): { nodes: Node[]; edges: Edge[] } {
  const centerX = 400;
  const centerY = 300;
  const radius = 200;
  
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  // Generate nodes
  for (let i = 0; i < nodeCount; i++) {
    const pos = getCircularPosition(i, nodeCount, centerX, centerY, radius);
    nodes.push({
      id: `node-${i}`,
      x: pos.x,
      y: pos.y,
      label: null,
    });
  }

  // Generate edges based on type
  switch (type) {
    case 'complete':
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          edges.push({
            id: `edge-${i}-${j}`,
            source: `node-${i}`,
            target: `node-${j}`,
            label: null,
          });
        }
      }
      break;

    case 'cycle':
      for (let i = 0; i < nodeCount; i++) {
        edges.push({
          id: `edge-${i}-${(i + 1) % nodeCount}`,
          source: `node-${i}`,
          target: `node-${(i + 1) % nodeCount}`,
          label: null,
        });
      }
      break;

    case 'path':
      for (let i = 0; i < nodeCount - 1; i++) {
        edges.push({
          id: `edge-${i}-${i + 1}`,
          source: `node-${i}`,
          target: `node-${i + 1}`,
          label: null,
        });
      }
      break;

    case 'star':
      for (let i = 1; i < nodeCount; i++) {
        edges.push({
          id: `edge-0-${i}`,
          source: 'node-0',
          target: `node-${i}`,
          label: null,
        });
      }
      break;

    case 'bipartite':
      const half = Math.floor(nodeCount / 2);
      for (let i = 0; i < half; i++) {
        for (let j = half; j < nodeCount; j++) {
          edges.push({
            id: `edge-${i}-${j}`,
            source: `node-${i}`,
            target: `node-${j}`,
            label: null,
          });
        }
      }
      break;

    case 'tree':
      for (let i = 1; i < nodeCount; i++) {
        const parent = Math.floor((i - 1) / 2);
        edges.push({
          id: `edge-${parent}-${i}`,
          source: `node-${parent}`,
          target: `node-${i}`,
          label: null,
        });
      }
      break;

    case 'random':
      const edgeCount = Math.min(nodeCount * 2, (nodeCount * (nodeCount - 1)) / 2);
      const possibleEdges: [number, number][] = [];
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          possibleEdges.push([i, j]);
        }
      }
      // Shuffle and take first edgeCount
      for (let i = possibleEdges.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [possibleEdges[i], possibleEdges[j]] = [possibleEdges[j], possibleEdges[i]];
      }
      possibleEdges.slice(0, edgeCount).forEach(([i, j], idx) => {
        edges.push({
          id: `edge-${i}-${j}`,
          source: `node-${i}`,
          target: `node-${j}`,
          label: null,
        });
      });
      break;
  }

  return { nodes, edges };
}
