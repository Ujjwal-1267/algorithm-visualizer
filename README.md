<div align="center">

# Algorithm Visualizer

**A step-by-step, interactive visualizer for 19 classic algorithms — built with zero frameworks.**

Pure JavaScript (ES Modules) · HTML5 Canvas API · No build step

[![Made with Vanilla JS](https://img.shields.io/badge/Made%20with-Vanilla%20JS-2D6A4F?style=flat-square)](#)
[![No Frameworks](https://img.shields.io/badge/Frameworks-None-2D6A4F?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-2D6A4F?style=flat-square)](#license)

</div>

<br>

![Algorithm Visualizer — Quick Sort running](assets/images/hero-quicksort.png)

<br>

## Why this exists

Most algorithm visualizers online are tutorial widgets — a single sort animation, a gradient background, and not much else. This is different: it's a small **engine**. Algorithms are written as plain functions that emit events; an animation engine replays those events on a canvas at whatever speed you choose, with full play/pause/step/scrub control. The same engine drives sorting bars, graph nodes, and binary trees through three interchangeable renderers.

Built to be read, not just used — every file is short, commented, and avoids clever tricks so the algorithm logic stays visible.

<br>

## Features

- **19 algorithms** across sorting, searching, graph, and tree categories
- **Play / Pause / Step forward / Step back** — full control over animation playback, not just a one-shot autoplay
- **Custom input** — type your own array, graph adjacency list, or BST values and watch *your* data get processed, with real-time validation
- **Live statistics** — comparisons, swaps, array accesses, and elapsed time update as the algorithm runs
- **Synced pseudocode panel** — the active line highlights in lockstep with each animation step
- **Zoom + pan** — scroll to zoom on graphs and trees so nothing clips off-screen
- **Cyclic / acyclic graph toggle** — generate either a normal connected graph or a DAG (required for Topological Sort)
- **5 array presets** — random, sorted, reversed, nearly sorted, few-unique — to see best/worst-case behavior
- **Collapsible info panel** — hide it to give the canvas full width

<br>

## Screenshots

<table>
<tr>
<td width="50%">

**Sorting — Quick Sort mid-run**
![Quick Sort visualization](assets/images/sorting-quicksort.png)

</td>
<td width="50%">

**Graph — Dijkstra's shortest path**
![Dijkstra visualization](assets/images/graph-dijkstra.png)

</td>
</tr>
<tr>
<td width="50%">

**Tree — Inorder traversal**
![Inorder traversal visualization](assets/images/tree-inorder.png)

</td>
<td width="50%">

**Pseudocode panel synced to playback**
![Pseudocode panel highlighting active line](assets/images/pseudocode-panel.png)

</td>
</tr>
</table>

<details>
<summary><strong>More screenshots — custom input, stats panel, sidebar</strong></summary>
<br>

**Custom input validation**
![Custom array input with validation](assets/images/custom-input.png)

**Live statistics panel**
![Live statistics panel showing comparisons and swaps](assets/images/stats-panel.png)

**Sidebar — algorithm browser**
![Sidebar with searchable algorithm list](assets/images/sidebar.png)

</details>

<br>

## Algorithms

### Sorting

| Algorithm | Best | Average | Worst | Space | Stable |
|---|:---:|:---:|:---:|:---:|:---:|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | ✓ |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | ✗ |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | ✓ |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✓ |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ✗ |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | ✗ |

### Searching

| Algorithm | Best | Average | Worst |
|---|:---:|:---:|:---:|
| Linear Search | O(1) | O(n) | O(n) |
| Binary Search | O(1) | O(log n) | O(log n) |

### Graph

| Algorithm | Purpose | Complexity |
|---|---|:---:|
| BFS | Level-order traversal, shortest path on unweighted graphs | O(V + E) |
| DFS | Depth-first traversal, cycle detection | O(V + E) |
| Dijkstra's | Shortest path on weighted graphs | O(V²) |
| Prim's MST | Minimum spanning tree — grows greedily from a node | O(E log V) |
| Kruskal's MST | Minimum spanning tree — sorts edges + Union-Find | O(E log E) |
| Topological Sort | Orders a DAG using Kahn's algorithm | O(V + E) |

### Tree

| Algorithm | Order |
|---|---|
| BST Insert & Search | Standard binary search tree operations |
| Inorder Traversal | Left → Root → Right |
| Preorder Traversal | Root → Left → Right |
| Postorder Traversal | Left → Right → Root |

<br>

## How it works

The core idea is a **record → replay** architecture, the same pattern used by game engines and debuggers for deterministic playback.

```
Algorithm function  →  EventQueue  →  AnimationEngine  →  Renderer  →  Canvas
   (pure, sync)        (records)      (replays w/ delay)   (draws)
```

1. **Record** — each algorithm is a plain, synchronous function. As it runs, it pushes events (`compare`, `swap`, `mark`, `visit`, `pseudocode`) onto an `EventQueue`. No timers, no async — just a function that returns a list of "what happened."

2. **Replay** — `AnimationEngine` reads events from the queue one at a time, waiting a configurable delay between each, and hands each event to the active renderer.

3. **Render** — `ArrayRenderer`, `GraphRenderer`, or `TreeRenderer` interprets the event and repaints the canvas — color a bar, move a node's highlight, etc.

This separation is what makes the controls possible:
- **Speed slider** — just changes the delay between replayed events
- **Step forward/back** — seek the queue's cursor and replay from the start to that point
- **Pause/resume** — stop and resume reading from the queue, no algorithm state to manage

<br>

## Project structure

```
algorithm-visualizer/
│
├── index.html                       Single HTML entry point
│
├── assets/
│   ├── icons/
│   ├── images/                      Screenshots used in this README
│   └── fonts/
│
├── css/
│   ├── variables.css                Design tokens — colors, spacing, type scale
│   ├── reset.css                    Box-sizing, scrollbar, base styles
│   ├── layout.css                   Three-panel grid layout
│   ├── components.css               Buttons, sliders, badges, inputs
│   ├── sidebar.css                  Sidebar algorithm list
│   ├── visualizer.css               Canvas area, legend
│   ├── panels.css                   Right panel tabs, pseudocode, complexity
│   └── animations.css               Keyframes
│
├── js/
│   ├── app.js                       Entry point — wires every module together
│   │
│   ├── core/
│   │   ├── AnimationEngine.js       Drives the play/pause/step playback loop
│   │   ├── EventQueue.js            Stores algorithm events for replay
│   │   ├── StateManager.js          Global state + pub/sub
│   │   └── AlgorithmRegistry.js     Maps algorithm IDs to lazy-loaded modules
│   │
│   ├── algorithms/                  Pure functions: (data, EventQueue) → events
│   │   ├── sorting/                 bubbleSort, selectionSort, insertionSort,
│   │   │                            mergeSort, quickSort, heapSort
│   │   ├── searching/               linearSearch, binarySearch
│   │   ├── graph/                   bfs, dfs, dijkstra, prim, kruskal,
│   │   │                            topologicalSort
│   │   └── tree/                    bst, inorderTraversal, preorderTraversal,
│   │                                postorderTraversal
│   │
│   ├── visualizer/
│   │   ├── CanvasManager.js         HiDPI canvas setup + resize handling
│   │   ├── ArrayRenderer.js         Draws bars for sorting/searching
│   │   ├── GraphRenderer.js         Draws nodes + edges for graph algorithms
│   │   └── TreeRenderer.js          Draws binary trees (inorder-rank layout)
│   │
│   ├── ui/
│   │   ├── Controls.js              Play/pause/step/reset wiring
│   │   ├── Sidebar.js               Searchable algorithm list
│   │   ├── Statistics.js            Live comparisons/swaps panel
│   │   ├── ComplexityPanel.js       Description + big-O table
│   │   ├── StatusBar.js             Bottom bar — state + counters
│   │   └── PseudocodePanel.js       Highlighted pseudocode, synced to playback
│   │
│   ├── generators/
│   │   ├── arrayGenerator.js        Random / sorted / reversed / nearly / few-unique
│   │   ├── graphGenerator.js        Random connected graph, weighted or DAG
│   │   └── treeGenerator.js         BST with inorder-rank node positions
│   │
│   ├── data/
│   │   ├── algorithmInfo.js         Descriptions + complexity, all 19 algorithms
│   │   └── pseudocode.js            Pseudocode lines per algorithm
│   │
│   └── utils/
│       ├── constants.js             Enums — ALGO_TYPES, VIZ_STATE, EVENT_TYPE
│       ├── helpers.js               clamp, shuffle, debounce, randInt…
│       ├── colors.js                Resolves CSS variables to hex at runtime
│       └── sleep.js                 Cancellable async delay for the replay loop
│
├── README.md
├── LICENSE
└── .gitignore
```

<br>

## Running locally

No build step, no `npm install`.

```bash
# Any static file server works:
npx serve .

# or
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

> **Note:** must be served over HTTP, not opened directly via `file://` — ES Modules are blocked by CORS on the file protocol.

<br>

## Design decisions

| Decision | Why |
|---|---|
| **Vanilla JS, ES Modules** | No bundler, no framework abstraction between you and the algorithm logic |
| **Canvas API** | Direct pixel control and fast redraws for a 120-element array — no DOM thrashing |
| **Record/replay pattern** | Decouples algorithm correctness from animation timing entirely |
| **JetBrains Mono throughout** | Reinforces the feel of a developer tool, not a tutorial widget |
| **Cream + forest green palette** | Warm and legible — deliberately not another dark-mode neon template |
| **Inorder-rank tree layout** | Guarantees zero node overlap regardless of tree shape or size |

<br>

## License

