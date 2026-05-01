export interface Variable {
  name: string;
  value: any;
  type: string;
  scope: 'global' | 'local' | 'block';
}

export interface Scope {
  id: string;
  name: string;
  parent?: string;
  variables: Record<string, any>;
}

export interface ExecutionStep {
  index: number;
  line: number;
  column: number;
  node: any; // AST Node
  variables: Variable[];
  callStack: string[];
  output: string[];
  explanation: string;
  scopes: Scope[];
}

export interface ExecutionTrace {
  steps: ExecutionStep[];
  error?: {
    message: string;
    line: number;
    column: number;
  };
}
