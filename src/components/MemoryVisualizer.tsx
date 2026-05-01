import React from 'react';
import type { Variable } from '../types/execution';
import { motion } from 'framer-motion';

interface MemoryVisualizerProps {
  variables: Variable[];
}

const MemoryVisualizer: React.FC<MemoryVisualizerProps> = ({ variables }) => {
  const stack = variables.filter(v => ['number', 'string', 'boolean', 'undefined', 'null'].includes(typeof v.value) || v.value === null);
  const heap = variables.filter(v => typeof v.value === 'object' && v.value !== null);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 h-full">
      {/* Stack */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3 px-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
          <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Stack Memory</h3>
        </div>
        <div className="flex-1 flex flex-col-reverse justify-start border-2 border-slate-800/50 rounded-3xl p-6 gap-3 min-h-[400px] bg-white/[0.02] shadow-inner relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent pointer-events-none" />
          {stack.length === 0 && (
            <div className="text-slate-700 text-center italic text-xs mb-8">Stack segment empty</div>
          )}
          {stack.map((v) => (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              key={v.name} 
              className="bg-slate-900/50 backdrop-blur-md border border-white/5 p-4 rounded-2xl flex justify-between items-center group hover:border-blue-500/30 transition-all shadow-lg"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-blue-400 font-bold font-mono tracking-wider">{v.name}</span>
                <span className="text-slate-600 text-[9px] uppercase tracking-tighter">{typeof v.value}</span>
              </div>
              <span className="text-slate-200 font-mono font-bold text-sm bg-white/5 px-3 py-1 rounded-lg">
                {v.value === null ? 'null' : JSON.stringify(v.value)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Heap */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3 px-2">
          <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
          <h3 className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Heap Segment</h3>
        </div>
        <div className="flex-1 border-2 border-slate-800/50 rounded-3xl p-6 bg-white/[0.02] shadow-inner relative overflow-auto min-h-[400px]">
          {heap.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-700 italic text-xs gap-4">
               <div className="w-12 h-12 border-2 border-slate-800 border-dashed rounded-full" />
               Heap allocation empty
            </div>
          )}
          <div className="grid grid-cols-1 gap-6">
            {heap.map((v) => (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                key={v.name} 
                className="bg-slate-900/80 backdrop-blur-md border border-white/5 p-5 rounded-2xl relative group hover:border-amber-500/30 transition-all shadow-xl"
              >
                <div className="absolute top-4 right-4 bg-amber-500/10 text-amber-500 text-[9px] px-2 py-1 rounded-md font-mono border border-amber-500/20">
                  REF_0x{Math.floor(Math.random() * 1000).toString(16).toUpperCase()}
                </div>
                <div className="flex flex-col gap-4">
                   <div className="flex items-center gap-2">
                     <span className="text-amber-400 font-mono text-xs font-bold">{v.name}</span>
                     <span className="text-slate-600 text-[9px] uppercase font-bold tracking-widest bg-slate-800 px-2 py-0.5 rounded">Object</span>
                   </div>
                   <div className="bg-black/40 rounded-xl p-4 border border-white/5">
                      <pre className="text-xs text-slate-400 font-mono leading-relaxed">
                        {JSON.stringify(v.value, null, 2)}
                      </pre>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryVisualizer;
