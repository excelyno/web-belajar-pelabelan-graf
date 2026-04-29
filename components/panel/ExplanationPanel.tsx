'use client';

import { useLabelingStore } from '@/store/labelingStore';
import { motion, AnimatePresence } from 'framer-motion';

// Setelah import, tambah definitions:
const LABELING_INFO: Record<string, { title: string; rules: string[] }> = {
  graceful: {
    title: 'Graceful Labeling',
    rules: [
      'Vertex labels: 0 to m (m = jumlah edge)',
      'Edge label = |vertex1 - vertex2|',
      'Semua edge labels harus berbeda (1 to m)'
    ]
  },
  harmonious: {
    title: 'Harmonious Labeling', 
    rules: [
      'Vertex labels: 0 to m-1 (m = jumlah edge)',
      'Edge label = (vertex1 + vertex2) mod m',
      'Semua edge labels harus berbeda'
    ]
  },
  // ... tambah untuk type lainnya
};

// Di JSX, setelah error list, tambah:


export default function ExplanationPanel() {
  const { validationResult, activeLabelingType } = useLabelingStore();

  return (
    <div className="w-full h-48 bg-white border-t border-gray-200 p-6 overflow-y-auto">
      <AnimatePresence mode="wait">
        {validationResult.valid ? (
          <motion.div
            key="valid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-start gap-3"
          >
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-green-800 text-lg mb-1">
                Valid {activeLabelingType.charAt(0).toUpperCase() + activeLabelingType.slice(1)} Labeling
              </h3>
              <p className="text-gray-600 text-sm">
                The current labeling satisfies all requirements for {activeLabelingType} labeling.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="invalid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-start gap-3"
          >
            <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800 text-lg mb-2">
                Invalid {activeLabelingType.charAt(0).toUpperCase() + activeLabelingType.slice(1)} Labeling
              </h3>
              
              {validationResult.errors.length > 0 && (
                <div className="space-y-2">
                  <p className="font-medium text-gray-700 text-sm">Problems detected:</p>
                  <ul className="space-y-1">
                    {validationResult.errors.map((error, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-sm text-gray-600 flex items-start gap-2"
                      >
                        <span className="text-red-500 mt-0.5">•</span>
                        <span>{error.message}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {validationResult.valid && (
  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
    <p className="text-sm font-medium text-blue-900 mb-2">Rules:</p>
    <ul className="text-xs text-blue-700 space-y-1">
      {LABELING_INFO[activeLabelingType]?.rules.map((rule, i) => (
        <li key={i}>• {rule}</li>
      ))}
    </ul>
  </div>
)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
