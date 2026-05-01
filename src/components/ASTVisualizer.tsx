import React, { useMemo } from 'react';
import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import * as acorn from 'acorn';

interface ASTVisualizerProps {
  code: string;
  currentNode: any;
}

const ASTVisualizer: React.FC<ASTVisualizerProps> = ({ code, currentNode }) => {
  const { nodes, edges } = useMemo(() => {
    try {
      const ast = acorn.parse(code, { ecmaVersion: 2020, sourceType: 'script' });
      const flowNodes: any[] = [];
      const flowEdges: any[] = [];
      let idCounter = 0;

      const traverse = (node: any, parentId: string | null = null, depth = 0, index = 0) => {
        const id = `node-${idCounter++}`;
        const isCurrent = currentNode && 
          currentNode.start === node.start && 
          currentNode.end === node.end;

        flowNodes.push({
          id,
          data: { label: node.type },
          position: { x: index * 220, y: depth * 120 },
          style: {
            background: isCurrent ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255, 255, 255, 0.03)',
            color: isCurrent ? '#60a5fa' : '#94a3b8',
            border: isCurrent ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            padding: '12px',
            fontSize: '10px',
            width: 160,
            textAlign: 'center',
            backdropFilter: 'blur(10px)',
            boxShadow: isCurrent ? '0 0 15px rgba(59, 130, 246, 0.2)' : 'none',
          },
        });

        if (parentId) {
          flowEdges.push({
            id: `edge-${parentId}-${id}`,
            source: parentId,
            target: id,
            animated: isCurrent,
            style: { stroke: isCurrent ? '#3b82f6' : '#1e293b', strokeWidth: 1.5 },
          });
        }

        let childIndex = 0;
        for (const key in node) {
          const value = node[key];
          if (value && typeof value === 'object' && value.type) {
            traverse(value, id, depth + 1, index + childIndex++);
          } else if (Array.isArray(value)) {
            value.forEach((child) => {
              if (child && typeof child === 'object' && child.type) {
                traverse(child, id, depth + 1, index + childIndex++);
              }
            });
          }
        }
      };

      traverse(ast);
      return { nodes: flowNodes, edges: flowEdges };
    } catch (e) {
      return { nodes: [], edges: [] };
    }
  }, [code, currentNode]);

  return (
    <div className="h-[500px] w-full glass-panel overflow-hidden relative group">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 opacity-50">
         <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
         <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Syntax Schema</span>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background color="#1e293b" gap={25} size={1} />
        <Controls className="!bg-slate-900 !border-slate-800" />
      </ReactFlow>
    </div>
  );
};

export default ASTVisualizer;
