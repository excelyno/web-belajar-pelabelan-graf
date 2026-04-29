'use client';

import { useState } from 'react';
import GraphCanvas from '@/components/canvas/GraphCanvas';
import TopToolbar from '@/components/toolbar/TopToolbar';
import ExplanationPanel from '@/components/panel/ExplanationPanel';
import { useValidation } from '@/hooks/useValidation';

export default function Home() {
  const [mode, setMode] = useState<'add-node' | 'add-edge'>('add-node');
  
  // Real-time validation
  useValidation();

  return (
    <div className="h-screen flex flex-col">
      <TopToolbar mode={mode} setMode={setMode} />
      <div className="flex-1">
        <GraphCanvas mode={mode} />
      </div>
      <ExplanationPanel />
    </div>
  );
}
