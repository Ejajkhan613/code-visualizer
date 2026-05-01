import { create } from 'zustand';
import type { ExecutionTrace } from '../types/execution';
import { Tracer } from '../engine/tracer';

interface VisualizerState {
  code: string;
  trace: ExecutionTrace | null;
  currentStepIndex: number;
  isPlaying: boolean;
  
  // Actions
  setCode: (code: string) => void;
  runCode: () => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (index: number) => void;
  togglePlay: () => void;
}

export const useVisualizerStore = create<VisualizerState>((set, get) => ({
  code: `// Welcome to JS Visualizer!
// Enter some code and click "Run Code"

let name = "Beginner";
let welcome = "Hello, " + name;

let user = {
  id: 1,
  role: "Student"
};

console.log(welcome);

if (user.id === 1) {
  user.role = "Pro Developer";
}

console.log("Status: " + user.role);`,
  trace: null,
  currentStepIndex: -1,
  isPlaying: false,

  setCode: (code) => set({ code }),

  runCode: () => {
    const { code } = get();
    const tracer = new Tracer(code);
    const trace = tracer.trace();
    set({ 
      trace, 
      currentStepIndex: trace.steps.length > 0 ? 0 : -1,
      isPlaying: false 
    });
  },

  nextStep: () => {
    const { currentStepIndex, trace } = get();
    if (trace && currentStepIndex < trace.steps.length - 1) {
      set({ currentStepIndex: currentStepIndex + 1 });
    } else {
      set({ isPlaying: false });
    }
  },

  prevStep: () => {
    const { currentStepIndex } = get();
    if (currentStepIndex > 0) {
      set({ currentStepIndex: currentStepIndex - 1 });
    }
  },

  setStep: (index) => set({ currentStepIndex: index }),

  togglePlay: () => set((state) => ({ isPlaying: !state })),
}));
