'use client';

import { useGraphStore } from '@/store/graphStore';
import { useLabelingStore } from '@/store/labelingStore';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface GraphCanvasProps {
  mode: 'add-node' | 'add-edge';
}

export default function GraphCanvas({ mode }: GraphCanvasProps) {
  const { nodes, edges, addNode, addEdge, updateNodePosition } = useGraphStore();
  const { highlightedNodes, highlightedEdges } = useLabelingStore();
  const [draggedNode, setDraggedNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
const [isPanning, setIsPanning] = useState(false);
const [panStart, setPanStart] = useState({ x: 0, y: 0 });






  const handleNodeClick = (nodeId: string) => {
    if (mode === 'add-edge') {
      if (selectedNode === null) {
        setSelectedNode(nodeId);
      } else if (selectedNode !== nodeId) {
        // Check if edge already exists
        const edgeExists = edges.some(
          e => (e.source === selectedNode && e.target === nodeId) || 
               (e.source === nodeId && e.target === selectedNode)
        );
        
        if (!edgeExists) {
          addEdge({
            id: `edge-${Date.now()}`,
            source: selectedNode,
            target: nodeId,
            label: null,
          });
        }
        setSelectedNode(null);
      }
    }
  };

  const handleNodeDragStart = (id: string) => {
    setDraggedNode(id);
  };

  const handleNodeDrag = (e: React.MouseEvent<SVGSVGElement>, id: string) => {
    if (draggedNode === id) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      updateNodePosition(id, x, y);
    }
  };

  const handleNodeDragEnd = () => {
    setDraggedNode(null);
  };

  const getEdgePath = (sourceId: string, targetId: string) => {
    const source = nodes.find(n => n.id === sourceId);
    const target = nodes.find(n => n.id === targetId);
    if (!source || !target) return '';
    return `M ${source.x} ${source.y} L ${target.x} ${target.y}`;
  };

  const getEdgeMidpoint = (sourceId: string, targetId: string) => {
    const source = nodes.find(n => n.id === sourceId);
    const target = nodes.find(n => n.id === targetId);
    if (!source || !target) return { x: 0, y: 0 };
    return {
      x: (source.x + target.x) / 2,
      y: (source.y + target.y) / 2,
    };
  };
  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
  e.preventDefault();
  const delta = e.deltaY > 0 ? 0.9 : 1.1;
  setScale(prev => Math.max(0.1, Math.min(3, prev * delta)));
};

const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
  if (e.target === e.currentTarget) {
    if (e.button === 1 || e.ctrlKey || e.shiftKey) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    }
  }
};

const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
  if (isPanning) {
    setPanOffset({
      x: e.clientX - panStart.x,
      y: e.clientY - panStart.y
    });
  } else if (draggedNode) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - panOffset.x) / scale;
    const y = (e.clientY - rect.top - panOffset.y) / scale;
    updateNodePosition(draggedNode, x, y);
  }
};

const handleMouseUp = () => {
  setIsPanning(false);
  setDraggedNode(null);
};

// Update handleCanvasClick
const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
  if (e.target === e.currentTarget && mode === 'add-node' && !isPanning) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - panOffset.x) / scale;
    const y = (e.clientY - rect.top - panOffset.y) / scale;
    
    addNode({
      id: `node-${Date.now()}`,
      x,
      y,
      label: null,
    });
  }
};
return (
  <div className="relative w-full h-full">
    <svg
      className="w-full h-full bg-gray-50"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={handleCanvasClick}
      style={{ cursor: isPanning ? 'grabbing' : 'grab' }}
    >
      <g transform={`translate(${panOffset.x}, ${panOffset.y}) scale(${scale})`}>
        {/* Render Edges */}
        {edges.map((edge) => {
          const isHighlighted = highlightedEdges.includes(edge.id);
          const midpoint = getEdgeMidpoint(edge.source, edge.target);
          
          return (
            <g key={edge.id}>
              <motion.path
                d={getEdgePath(edge.source, edge.target)}
                stroke={isHighlighted ? '#ef4444' : '#6b7280'}
                strokeWidth={isHighlighted ? 3 : 2}
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ 
                  pathLength: 1,
                  stroke: isHighlighted ? '#ef4444' : '#6b7280',
                }}
                transition={{ duration: 0.3 }}
              />
              {edge.label !== null && (
                <motion.text
                  x={midpoint.x}
                  y={midpoint.y}
                  fill={isHighlighted ? '#ef4444' : '#374151'}
                  fontSize="14"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="pointer-events-none select-none"
                  animate={{
                    scale: isHighlighted ? 1.2 : 1,
                    fill: isHighlighted ? '#ef4444' : '#374151',
                  }}
                >
                  {edge.label}
                </motion.text>
              )}
            </g>
          );
        })}

        {/* Render Nodes */}
        {nodes.map((node) => {
          const isHighlighted = highlightedNodes.includes(node.id);
          const isSelected = selectedNode === node.id;
          
          return (
            <motion.g
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={20}
                fill={isHighlighted ? '#fca5a5' : isSelected ? '#fbbf24' : '#3b82f6'}
                stroke={isHighlighted ? '#dc2626' : isSelected ? '#f59e0b' : '#1d4ed8'}
                strokeWidth={3}
                className="cursor-pointer"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  if (mode === 'add-node') {
                    handleNodeDragStart(node.id);
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleNodeClick(node.id);
                }}
                animate={{
                  fill: isHighlighted ? '#fca5a5' : isSelected ? '#fbbf24' : '#3b82f6',
                  stroke: isHighlighted ? '#dc2626' : isSelected ? '#f59e0b' : '#1d4ed8',
                  scale: isHighlighted ? 1.1 : isSelected ? 1.05 : 1,
                  filter: isHighlighted ? 'drop-shadow(0 0 8px #ef4444)' : isSelected ? 'drop-shadow(0 0 8px #f59e0b)' : 'none',
                }}
                whileHover={{ scale: 1.15 }}
              />
              <motion.text
                x={node.x}
                y={node.y}
                fill="white"
                fontSize="14"
                fontWeight="bold"
                textAnchor="middle"
                dominantBaseline="middle"
                className="pointer-events-none select-none"
              >
                {node.label ?? '?'}
              </motion.text>
            </motion.g>
          );
        })}
      </g>
    </svg>

    {/* Zoom Controls */}
    <div className="absolute bottom-4 right-4 flex flex-col gap-2 bg-white rounded-lg shadow-lg p-2">
      <button
        onClick={() => setScale(prev => Math.min(3, prev * 1.2))}
        className="w-8 h-8 hover:bg-gray-100 rounded font-bold"
      >
        +
      </button>
      <button
        onClick={() => { setScale(1); setPanOffset({ x: 0, y: 0 }); }}
        className="w-8 h-8 hover:bg-gray-100 rounded text-xs"
      >
        ⟲
      </button>
      <button
        onClick={() => setScale(prev => Math.max(0.1, prev * 0.8))}
        className="w-8 h-8 hover:bg-gray-100 rounded font-bold"
      >
        -
      </button>
    </div>
  </div>
);}