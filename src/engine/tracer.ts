import * as acorn from 'acorn';
import * as walk from 'acorn-walk';
import type { ExecutionStep, Variable, ExecutionTrace } from '../types/execution';

export class Tracer {
  private code: string;
  private steps: ExecutionStep[] = [];
  private currentOutput: string[] = [];

  constructor(code: string) {
    this.code = code;
  }

  public trace(): ExecutionTrace {
    try {
      const ast = acorn.parse(this.code, {
        ecmaVersion: 2020,
        locations: true,
        sourceType: 'script'
      });

      this.steps = [];
      this.currentOutput = [];
      
      // Basic simulation logic
      // Note: In a full implementation, we'd use a real interpreter.
      // For this prototype, we'll traverse and simulate common patterns.
      this.simulate(ast);

      return { steps: this.steps };
    } catch (err: any) {
      return {
        steps: [],
        error: {
          message: err.message,
          line: err.loc?.line || 0,
          column: err.loc?.column || 0,
        }
      };
    }
  }

  private simulate(ast: any) {
    // This is a simplified simulation for the prototype.
    // It captures "snapshots" as it walks the tree.
    
    const self = this;
    const variables: Variable[] = [];

    walk.ancestor(ast, {
      VariableDeclaration(node: any) {
        node.declarations.forEach((decl: any) => {
          const name = decl.id.name;
          const value = self.evaluate(decl.init, variables);
          variables.push({
            name,
            value,
            type: typeof value,
            scope: 'global'
          });

          self.addStep(node, [...variables], `Variable '${name}' declared with value ${JSON.stringify(value)}`);
        });
      },
      ExpressionStatement(node: any) {
        if (node.expression.type === 'AssignmentExpression') {
          const left = node.expression.left;
          const value = self.evaluate(node.expression.right, variables);
          
          if (left.type === 'Identifier') {
            const name = left.name;
            const variable = variables.find(v => v.name === name);
            if (variable) {
              variable.value = value;
            }
            self.addStep(node, [...variables], `Variable '${name}' updated to ${JSON.stringify(value)}`);
          } else if (left.type === 'MemberExpression') {
            const obj = self.evaluate(left.object, variables);
            const property = left.computed ? self.evaluate(left.property, variables) : left.property.name;
            if (obj) {
              obj[property] = value;
            }
            self.addStep(node, [...variables], `Property '${property}' updated to ${JSON.stringify(value)}`);
          }
        } else if (node.expression.type === 'CallExpression' && 
                   node.expression.callee.object?.name === 'console' && 
                   node.expression.callee.property?.name === 'log') {
          const args = node.expression.arguments.map((arg: any) => self.evaluate(arg, variables));
          self.currentOutput.push(args.join(' '));
          self.addStep(node, [...variables], `Logged to console: ${args.join(' ')}`);
        }
      },
      IfStatement(node: any) {
        const test = self.evaluate(node.test, variables);
        self.addStep(node.test, [...variables], `Checking condition: ${self.code.slice(node.test.start, node.test.end)} is ${test}`);
      },
      ForStatement(node: any) {
        self.addStep(node, [...variables], `Entering for loop`);
      }
    });
  }

  private evaluate(node: any, variables: Variable[] = []): any {
    if (!node) return undefined;
    if (node.type === 'Literal') return node.value;
    if (node.type === 'Identifier') {
      const v = variables.find(v => v.name === node.name);
      return v ? v.value : undefined;
    }
    if (node.type === 'BinaryExpression') {
      const left = this.evaluate(node.left, variables);
      const right = this.evaluate(node.right, variables);
      switch (node.operator) {
        case '+': return left + right;
        case '-': return left - right;
        case '*': return left * right;
        case '/': return left / right;
        case '===': return left === right;
        case '==': return left == right;
        case '!==': return left !== right;
        case '!=': return left != right;
        case '>': return left > right;
        case '<': return left < right;
        case '>=': return left >= right;
        case '<=': return left <= right;
      }
    }
    if (node.type === 'LogicalExpression') {
      const left = this.evaluate(node.left, variables);
      if (node.operator === '&&') return left && this.evaluate(node.right, variables);
      if (node.operator === '||') return left || this.evaluate(node.right, variables);
    }
    if (node.type === 'ObjectExpression') {
      const obj: any = {};
      node.properties.forEach((prop: any) => {
        const key = prop.key.name || prop.key.value;
        obj[key] = this.evaluate(prop.value, variables);
      });
      return obj;
    }
    if (node.type === 'MemberExpression') {
      const obj = this.evaluate(node.object, variables);
      const property = node.computed ? this.evaluate(node.property, variables) : node.property.name;
      return obj ? obj[property] : undefined;
    }
    return undefined;
  }

  private addStep(node: any, variables: Variable[], explanation: string) {
    this.steps.push({
      index: this.steps.length,
      line: node.loc.start.line,
      column: node.loc.start.column,
      node,
      variables: JSON.parse(JSON.stringify(variables)),
      callStack: ['Global'],
      output: [...this.currentOutput],
      explanation,
      scopes: []
    });
  }
}
