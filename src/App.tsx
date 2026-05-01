import React, { useEffect, useState } from 'react';
import Editor from '@monaco-editor/react';
import { useVisualizerStore } from './store/useVisualizerStore';
import { 
  Play, 
  SkipBack, 
  SkipForward, 
  RotateCcw, 
  Pause, 
  Code2, 
  Activity, 
  Layers, 
  Database, 
  Terminal, 
  Cpu, 
  History,
  ChevronRight,
  Settings2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'framer-motion';

import ASTVisualizer from './components/ASTVisualizer';
import FlowVisualizer from './components/FlowVisualizer';
import MemoryVisualizer from './components/MemoryVisualizer';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const App: React.FC = () => {
  const { 
    code, setCode, runCode, trace, currentStepIndex, 
    nextStep, prevStep, setStep, isPlaying, togglePlay 
  } = useVisualizerStore();

  const [activeTab, setActiveTab] = useState('execution');

  const currentStep = trace?.steps[currentStepIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        runCode();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [runCode]);

  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        nextStep();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, nextStep]);

  const tabs = [
    { id: 'execution', label: 'Overview', icon: <Activity size={14} /> },
    { id: 'flow', label: 'Flow', icon: <ChevronRight size={14} /> },
    { id: 'variables', label: 'State', icon: <Database size={14} /> },
    { id: 'memory', label: 'Memory', icon: <Cpu size={14} /> },
    { id: 'ast', label: 'Structure', icon: <Layers size={14} /> },
    { id: 'console', label: 'Terminal', icon: <Terminal size={14} /> },
  ];

  return (
    <div className="h-screen w-full bg-[#0a0a0c] text-slate-200 overflow-hidden flex flex-col p-4 gap-4">
      
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 glass-panel shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Code2 size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">JS Visualizer</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Super Senior Edition</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
            <button 
              onClick={runCode}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-all shadow-lg shadow-blue-500/20 active:scale-95"
            >
              <Play size={16} fill="currentColor" />
              Analyze
            </button>
          </div>
          <button className="p-2 hover:bg-white/5 rounded-lg text-slate-500 transition-colors">
            <Settings2 size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 flex gap-4 min-h-0">
        {/* Left Panel: Editor Section */}
        <section className="w-[45%] flex flex-col glass-panel overflow-hidden border-blue-500/10">
          <div className="h-12 bg-white/5 flex items-center px-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            <span className="ml-4 text-[11px] font-mono text-slate-500 uppercase tracking-widest">Editor.js</span>
          </div>
          
          <div className="flex-1 relative group">
            <Editor
              height="100%"
              defaultLanguage="javascript"
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                lineNumbers: 'on',
                roundedSelection: true,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 20 },
                backgroundColor: 'transparent',
              }}
            />
            {currentStep && (
              <motion.div 
                layoutId="line-highlight"
                className="absolute left-0 w-full bg-blue-500/10 border-l-4 border-blue-500 z-0 pointer-events-none"
                style={{
                  top: `${(currentStep.line - 1) * 19 + 20}px`, 
                  height: '19px'
                }}
              />
            )}
          </div>

          <div className="h-20 bg-white/5 border-t border-white/5 flex items-center justify-between px-8 shrink-0">
            <div className="flex items-center gap-4">
               <button onClick={() => setStep(0)} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-slate-400 transition-all"><RotateCcw size={18} /></button>
               <button onClick={prevStep} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-slate-400 transition-all"><SkipBack size={18} /></button>
            </div>
            
            <button 
              onClick={togglePlay} 
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>

            <div className="flex items-center gap-4">
               <button onClick={nextStep} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-slate-400 transition-all"><SkipForward size={18} /></button>
               <div className="w-10" /> {/* Spacer */}
            </div>
          </div>
        </section>

        {/* Right Panel: Visualization Section */}
        <section className="flex-1 flex flex-col glass-panel overflow-hidden">
          {/* Dashboard Tabs */}
          <div className="h-14 bg-white/5 flex border-b border-white/5 px-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-widest transition-all relative group",
                  activeTab === tab.id ? "text-blue-400" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {tab.icon}
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="tab-underline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-blue-500 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Dash Content */}
          <div className="flex-1 p-8 overflow-auto relative">
            <AnimatePresence mode="wait">
              {!trace ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center text-slate-600"
                >
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
                    <Terminal size={64} className="relative opacity-20" />
                  </div>
                  <p className="text-sm font-medium tracking-widest uppercase mb-2">Idle Mode</p>
                  <p className="text-xs opacity-50">Write code and click analyze to start visualization</p>
                </motion.div>
              ) : (
                <motion.div 
                  key={activeTab + currentStepIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  {/* Natural Language Explanation Card */}
                  <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 p-6 rounded-2xl shadow-inner relative overflow-hidden group glow-blue">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <History size={48} />
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                         <Activity size={16} className="text-blue-400" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-[10px] text-blue-400/70 font-bold uppercase tracking-[0.2em]">Execution Trace</h3>
                        <p className="text-lg text-slate-200 font-light leading-relaxed">
                          {currentStep?.explanation || "Ready to execute next statement..."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Component Rendering */}
                  <div className="min-h-[400px]">
                    {activeTab === 'execution' && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="glass-card p-6">
                          <div className="flex items-center justify-between mb-6">
                            <h3 className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Local Scope</h3>
                            <Database size={14} className="text-green-400/50" />
                          </div>
                          <div className="space-y-3">
                            {currentStep?.variables.length === 0 ? (
                              <p className="text-slate-600 text-xs italic">No variables in current scope</p>
                            ) : (
                              currentStep?.variables.map(v => (
                                <div key={v.name} className="flex justify-between items-center p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                                  <span className="text-slate-400 font-mono text-xs">{v.name}</span>
                                  <span className="px-2 py-1 rounded-lg bg-blue-500/20 text-blue-300 font-mono font-bold text-xs">
                                    {JSON.stringify(v.value)}
                                  </span>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        <div className="glass-card p-6">
                          <div className="flex items-center justify-between mb-6">
                            <h3 className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">Call Stack</h3>
                            <Layers size={14} className="text-purple-400/50" />
                          </div>
                          <div className="space-y-2">
                            {currentStep?.callStack.map((frame, i) => (
                              <motion.div 
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                key={i} 
                                className="flex items-center gap-3 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10 text-xs font-mono text-purple-200"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                {frame}
                              </motion.div>
                            )).reverse()}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'flow' && <FlowVisualizer steps={trace.steps} currentStepIndex={currentStepIndex} />}
                    
                    {activeTab === 'variables' && (
                      <div className="glass-card overflow-hidden">
                        <table className="w-full text-left">
                          <thead className="bg-white/5 text-slate-500 text-[9px] uppercase font-bold tracking-[0.2em]">
                            <tr>
                              <th className="px-6 py-4">Identity</th>
                              <th className="px-6 py-4">Data Value</th>
                              <th className="px-6 py-4">Primitive</th>
                              <th className="px-6 py-4">Context</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {currentStep?.variables.map(v => (
                              <tr key={v.name} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-mono text-blue-400 text-xs">{v.name}</td>
                                <td className="px-6 py-4 font-mono text-amber-400 text-xs">{JSON.stringify(v.value)}</td>
                                <td className="px-6 py-4 text-slate-500 text-[10px] uppercase">{v.type}</td>
                                <td className="px-6 py-4">
                                   <span className="px-2 py-0.5 rounded-md bg-white/5 text-slate-400 text-[9px] uppercase border border-white/5">{v.scope}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {activeTab === 'memory' && <MemoryVisualizer variables={currentStep?.variables || []} />}
                    {activeTab === 'ast' && <ASTVisualizer code={code} currentNode={currentStep?.node} />}

                    {activeTab === 'console' && (
                      <div className="glass-panel bg-black/40 border-slate-800 p-8 min-h-[400px] font-mono">
                        <div className="flex items-center gap-2 mb-6 opacity-30">
                          <div className="w-2 h-2 rounded-full bg-white" />
                          <span className="text-[10px] uppercase tracking-widest font-bold">Output Stream</span>
                        </div>
                        {currentStep?.output.map((line, i) => (
                          <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            key={i} 
                            className="text-emerald-400/90 mb-3 flex items-start gap-4 text-sm"
                          >
                            <span className="text-slate-800 shrink-0">[{i+1}]</span>
                            <span className="flex-1 whitespace-pre-wrap leading-relaxed">{line}</span>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Timeline Section */}
          <footer className="h-28 bg-white/5 border-t border-white/5 px-10 flex flex-col justify-center gap-2 shrink-0">
             <div className="flex justify-between items-end mb-1">
               <div className="space-y-1">
                 <h4 className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Timeline Progress</h4>
                 <div className="flex items-center gap-2">
                   <span className="text-2xl font-bold font-mono text-blue-500">{currentStepIndex + 1}</span>
                   <span className="text-slate-700 text-sm">/ {trace?.steps.length || 0}</span>
                 </div>
               </div>
               <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest bg-white/5 px-3 py-1 rounded-lg border border-white/5">
                 {Math.round(((currentStepIndex + 1) / (trace?.steps.length || 1)) * 100)}% Complete
               </div>
             </div>

             <div className="relative h-2 flex items-center group">
               <input 
                 type="range" 
                 min="0" 
                 max={(trace?.steps.length || 1) - 1} 
                 value={currentStepIndex} 
                 onChange={(e) => setStep(parseInt(e.target.value))}
                 className="w-full h-full bg-slate-800 rounded-full appearance-none cursor-pointer accent-blue-500 relative z-10"
               />
               <div className="absolute inset-0 flex justify-between gap-0.5 px-0.5 pointer-events-none">
                 {trace?.steps.map((_, i) => (
                   <div 
                     key={i} 
                     className={cn(
                       "flex-1 rounded-sm transition-all duration-500",
                       i <= currentStepIndex ? "bg-blue-500/30" : "bg-white/5"
                     )}
                   />
                 ))}
               </div>
             </div>
          </footer>
        </section>
      </main>
    </div>
  );
};

export default App;
