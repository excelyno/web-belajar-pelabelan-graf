'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraphType, generateGraph } from '@/engine/graphGenerator';
import { useGraphStore } from '@/store/graphStore';

interface GenerateDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const GRAPH_TYPES: { value: GraphType; label: string; description: string }[] = [
  { value: 'complete', label: 'Complete Graph', description: 'All nodes connected to each other' },
  { value: 'cycle', label: 'Cycle Graph', description: 'Nodes form a closed loop' },
  { value: 'path', label: 'Path Graph', description: 'Linear chain of nodes' },
  { value: 'star', label: 'Star Graph', description: 'One center node connected to all others' },
  { value: 'bipartite', label: 'Bipartite Graph', description: 'Two separate groups, fully connected' },
  { value: 'tree', label: 'Tree Graph', description: 'Hierarchical structure' },
  { value: 'random', label: 'Random Graph', description: 'Random edges between nodes' },
];

export default function GenerateDialog({ isOpen, onClose }: GenerateDialogProps) {
  const [selectedType, setSelectedType] = useState<GraphType>('complete');
  const [nodeCount, setNodeCount] = useState(5);
  const { setGraph } = useGraphStore();

  const handleGenerate = () => {
    const { nodes, edges } = generateGraph(selectedType, nodeCount);
    setGraph(nodes, edges);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl p-6 w-[500px] z-50"
          >
            <h2 className="text-2xl font-bold mb-4">Generate Graph</h2>
            
            {/* Graph Type Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Graph Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {GRAPH_TYPES.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      selectedType === type.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-sm">{type.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{type.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Node Count */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Nodes: {nodeCount}
              </label>
              <input
                type="range"
                min="3"
                max="15"
                value={nodeCount}
                onChange={(e) => setNodeCount(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>3</span>
                <span>15</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <motion.button
                onClick={handleGenerate}
                className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-600"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Generate
              </motion.button>
              <motion.button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
