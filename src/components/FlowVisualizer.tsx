import React, { useMemo } from 'react';
import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { ExecutionStep } from '../types/execution';

interface FlowVisualizerProps {
  steps: ExecutionStep[];
  currentStepIndex: number;
}

const FlowVisualizer: React.FC<FlowVisualizerProps> = ({ steps, currentStepIndex }) => {
  const { nodes, edges } = useMemo(() => {
    const flowNodes: any[] = [];
    const flowEdges: any[] = [];

    steps.forEach((step, index) => {
      const isCurrent = index === currentStepIndex;
      const isPast = index < currentStepIndex;
      
      flowNodes.push({
        id: `step-${index}`,
        data: { label: step.explanation },
        position: { x: 250, y: index * 120 },
        style: {
          background: isCurrent ? 'rgba(59, 130, 246, 0.2)' : isPast ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.02)',
          color: isCurrent ? '#60a5fa' : isPast ? '#94a3b8' : '#475569',
          border: isCurrent ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          padding: '16px',
          fontSize: '11px',
          width: 280,
          textAlign: 'left',
          backdropFilter: 'blur(10px)',
          boxShadow: isCurrent ? '0 0 20px rgba(59, 130, 246, 0.2)' : 'none',
          fontWeight: isCurrent ? '600' : '400',
        },
      });

      if (index > 0) {
        flowEdges.push({
          id: `e-${index-1}-${index}`,
          source: `step-${index-1}`,
          target: `step-${index}`,
          animated: isCurrent,
          style: { stroke: (isPast || isCurrent) ? '#3b82f6' : '#1e293b', strokeWidth: 2 },
        });
      }
    });

    return { nodes: flowNodes, edges: flowEdges };
  }, [steps, currentStepIndex]);

  return (
    <div className="h-[500px] w-full glass-panel overflow-hidden relative group">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
         <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
         <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Live Logic Map</span>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background color="#1e293b" gap={20} size={1} />
        <Controls className="!bg-slate-900 !border-slate-800" />
      </ReactFlow>
    </div>
  );
};

export default FlowVisualizer;
