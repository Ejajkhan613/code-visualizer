# GEMINI.md

## Project Title
JavaScript Code Visualizer (Node.js)

## Project Goal
Build an interactive web-based tool that allows users to input JavaScript code and visualize how it executes step-by-step. The tool should be designed especially for beginners who want to deeply understand how code works under the hood.

---

## Core Concept

The application takes any valid JavaScript code as input and transforms it into multiple visual explanations across different tabs/pages.

The focus is:
- Clarity over complexity
- Step-by-step breakdowns
- Visual learning
- Beginner-friendly explanations

---

## User Flow

1. User lands on homepage
2. User enters JavaScript code in an editor
3. User clicks **Submit**
4. App navigates to visualization dashboard
5. Default tab: **Code Execution**
6. User can switch between multiple tabs to explore different aspects of execution

---

## Tech Stack

- Backend: Node.js (Express)
- Frontend: HTML, CSS, JavaScript (or React if needed)
- Parser: Babel / Acorn (for AST generation)
- Visualization:
  - D3.js / Chart.js / custom rendering
- Optional:
  - Monaco Editor (for code input)

---

## Core Features

### 1. Code Input
- Editor with syntax highlighting
- Accepts only JavaScript
- Error handling for invalid code

---

## Visualization Dashboard (Tabs System)

Each tab represents a different way to understand the code.

### Default Tab: Code Execution

#### Purpose:
Show step-by-step execution of code.

#### Features:
- Line-by-line execution
- Highlight current line
- Show variable values updating
- Show console output in real-time

---

## Tabs to Implement

### 1. Code Visualizer
- High-level visual representation
- Blocks representing code structure
- Functions, loops, conditions shown as flow blocks

---

### 2. Execution Flow
- Flowchart-style visualization
- Shows order of execution
- Includes branches (if/else, loops)

---

### 3. Call Stack
- Visual stack representation
- Push/pop operations
- Function calls and returns

---

### 4. Memory Visualization
- Heap and stack memory representation
- Variables and their values
- Object references

---

### 5. Variables Tracker
- Table of all variables
- Live updates per step
- Scope awareness (global/local/block)

---

### 6. Scope Explorer
- Visual hierarchy of scopes
- Shows closures
- Highlights variable accessibility

---

### 7. AST (Abstract Syntax Tree)
- Tree representation of parsed code
- Expand/collapse nodes
- Helps understand code structure

---

### 8. Event Loop (Advanced)
- Call stack vs callback queue
- Async behavior visualization
- setTimeout, promises, etc.

---

### 9. Console Output
- Displays logs in sequence
- Matches execution steps

---

### 10. Step-by-Step Explanation
- Natural language explanation of each step
- Beginner-friendly descriptions
- Example:
  - "Here, a variable `x` is created and assigned value 5"

---

### 11. Error Breakdown
- If code fails:
  - Show error message
  - Explain why it happened
  - Suggest fix

---

### 12. Timeline View
- Chronological execution
- Visual timeline of events

---

## UI/UX Requirements

- Tabs at the top (like browser tabs)
- Clean and minimal layout
- Active tab highlighted
- Smooth transitions between tabs
- Responsive design

---

## Backend Responsibilities

- Accept code input
- Parse code into AST
- Simulate execution safely (sandboxed)
- Generate execution steps
- Return structured JSON like:

```json
{
  "steps": [],
  "variables": {},
  "callStack": [],
  "output": []
}