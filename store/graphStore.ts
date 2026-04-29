import { create } from 'zustand';
import { Node, Edge } from '@/types/graph';

interface GraphState {
  nodes: Node[];
  edges: Edge[];
  addNode: (node: Node) => void;
  removeNode: (id: string) => void;
  updateNodeLabel: (id: string, label: number | null) => void;
  updateNodePosition: (id: string, x: number, y: number) => void;
  addEdge: (edge: Edge) => void;
  removeEdge: (id: string) => void;
  updateEdgeLabel: (id: string, label: number | null) => void;
  clearGraph: () => void;
  setGraph: (nodes: Node[], edges: Edge[]) => void;
}

export const useGraphStore = create<GraphState>((set) => ({
  nodes: [],
  edges: [],
  
  addNode: (node) => set((state) => ({ 
    nodes: [...state.nodes, node] 
  })),
  
  removeNode: (id) => set((state) => ({ 
    nodes: state.nodes.filter(n => n.id !== id),
    edges: state.edges.filter(e => e.source !== id && e.target !== id)
  })),
  
  updateNodeLabel: (id, label) => set((state) => ({
    nodes: state.nodes.map(n => n.id === id ? { ...n, label } : n)
  })),
  
  updateNodePosition: (id, x, y) => set((state) => ({
    nodes: state.nodes.map(n => n.id === id ? { ...n, x, y } : n)
  })),
  
  addEdge: (edge) => set((state) => ({ 
    edges: [...state.edges, edge] 
  })),
  
  removeEdge: (id) => set((state) => ({ 
    edges: state.edges.filter(e => e.id !== id) 
  })),
  
  updateEdgeLabel: (id, label) => set((state) => ({
    edges: state.edges.map(e => e.id === id ? { ...e, label } : e)
  })),
  
  clearGraph: () => set({ nodes: [], edges: [] }),
  
  setGraph: (nodes, edges) => set({ nodes, edges }),
}));
