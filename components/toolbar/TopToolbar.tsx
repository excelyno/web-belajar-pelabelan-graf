'use client';

import { useState } from 'react';
import { useLabelingStore } from '@/store/labelingStore';
import { useGraphStore } from '@/store/graphStore';
import { LabelingType } from '@/types/graph';
import { motion } from 'framer-motion';
import { autoLabelGraph } from '@/engine/labelGenerator';
import GenerateDialog from '../dialog/GenerateDialog';
import { LABELING_SAMPLES } from '@/store/labelingStore';
import { generateGraph } from '@/engine/graphGenerator';

const LABELING_TYPES: { value: LabelingType; label: string }[] = [
  { value: 'vertex', label: 'Vertex' },
  { value: 'edge', label: 'Edge' },
  { value: 'total', label: 'Total' },
  { value: 'sum', label: 'Sum' },
  { value: 'magic', label: 'Magic' },
  { value: 'irregular', label: 'Irregular' },
  { value: 'distance', label: 'Distance' },
  { value: 'graceful', label: 'Graceful' },
  { value: 'harmonious', label: 'Harmonious' },
];

interface TopToolbarProps {
  mode: 'add-node' | 'add-edge';
  setMode: (mode: 'add-node' | 'add-edge') => void;
}

export default function TopToolbar({ mode, setMode }: TopToolbarProps) {
  const { activeLabelingType, setLabelingType } = useLabelingStore();
  const { nodes, edges, clearGraph, setGraph } = useGraphStore();
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);

  const handleAutoLabel = () => {
    const { nodes: labeledNodes, edges: labeledEdges } = autoLabelGraph(
      nodes,
      edges,
      activeLabelingType
    );
    setGraph(labeledNodes, labeledEdges);
  };

  const handleLoadSample = () => {
    const sample = LABELING_SAMPLES[activeLabelingType];
    if (sample) {
      const { nodes: genNodes, edges: genEdges } = generateGraph(sample.type, sample.nodes);
      const { nodes: labeledNodes, edges: labeledEdges } = autoLabelGraph(
        genNodes,
        genEdges,
        activeLabelingType
      );
      setGraph(labeledNodes, labeledEdges);
    }
  };

  const handleLabelingTypeClick = (type: LabelingType) => {
    setLabelingType(type);
    // Auto load sample ketika switch labeling type
    const sample = LABELING_SAMPLES[type];
    if (sample) {
      const { nodes: genNodes, edges: genEdges } = generateGraph(sample.type, sample.nodes);
      const { nodes: labeledNodes, edges: labeledEdges } = autoLabelGraph(
        genNodes,
        genEdges,
        type
      );
      setGraph(labeledNodes, labeledEdges);
    }
  };

  return (
    <>
      <div className="w-full h-16 bg-white border-b border-gray-200 flex items-center px-6 gap-4">
        {/* Labeling Type Selector */}
        <div className="flex gap-2 flex-1 overflow-x-auto">
          {LABELING_TYPES.map((type) => (
            <motion.button
              key={type.value}
              onClick={() => handleLabelingTypeClick(type.value)}
              className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
                activeLabelingType === type.value
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {type.label}
            </motion.button>
          ))}
        </div>

        {/* Mode Toggle */}
        <div className="flex gap-2 border-l border-gray-200 pl-4">
          <motion.button
            onClick={() => setMode('add-node')}
            className={`px-3 py-2 rounded-lg font-medium text-sm ${
              mode === 'add-node'
                ? 'bg-green-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add Node
          </motion.button>
          <motion.button
            onClick={() => setMode('add-edge')}
            className={`px-3 py-2 rounded-lg font-medium text-sm ${
              mode === 'add-edge'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add Edge
          </motion.button>
        </div>

        {/* Actions */}
        <div className="flex gap-2 border-l border-gray-200 pl-4">
          <motion.button
            onClick={() => setShowGenerateDialog(true)}
            className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-medium text-sm hover:bg-blue-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Generate
          </motion.button>
          <motion.button
            onClick={handleAutoLabel}
            disabled={nodes.length === 0}
            className="px-4 py-2 bg-green-100 text-green-600 rounded-lg font-medium text-sm hover:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Auto Label
          </motion.button>
          <motion.button
            onClick={clearGraph}
            className="px-4 py-2 bg-red-100 text-red-600 rounded-lg font-medium text-sm hover:bg-red-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Clear
          </motion.button>
        </div>
      </div>

      <GenerateDialog 
        isOpen={showGenerateDialog} 
        onClose={() => setShowGenerateDialog(false)} 
      />
    </>
  );
}