
import { ALGO_TYPES } from '../utils/constants.js';

const REGISTRY = [
  {
    id:     'bubble-sort',
    name:   'Bubble Sort',
    type:   ALGO_TYPES.SORTING,
    module: () => import('../algorithms/sorting/bubbleSort.js'),
    tags:   ['comparison', 'stable', 'in-place', 'simple'],
  },
  {
    id:     'selection-sort',
    name:   'Selection Sort',
    type:   ALGO_TYPES.SORTING,
    module: () => import('../algorithms/sorting/selectionSort.js'),
    tags:   ['comparison', 'unstable', 'in-place'],
  },
  {
    id:     'insertion-sort',
    name:   'Insertion Sort',
    type:   ALGO_TYPES.SORTING,
    module: () => import('../algorithms/sorting/insertionSort.js'),
    tags:   ['comparison', 'stable', 'in-place', 'adaptive'],
  },
  {
    id:     'merge-sort',
    name:   'Merge Sort',
    type:   ALGO_TYPES.SORTING,
    module: () => import('../algorithms/sorting/mergeSort.js'),
    tags:   ['comparison', 'stable', 'divide-and-conquer'],
  },
  {
    id:     'quick-sort',
    name:   'Quick Sort',
    type:   ALGO_TYPES.SORTING,
    module: () => import('../algorithms/sorting/quickSort.js'),
    tags:   ['comparison', 'unstable', 'in-place', 'divide-and-conquer'],
  },
  {
    id:     'heap-sort',
    name:   'Heap Sort',
    type:   ALGO_TYPES.SORTING,
    module: () => import('../algorithms/sorting/heapSort.js'),
    tags:   ['comparison', 'unstable', 'in-place', 'heap'],
  },


  {
    id:     'linear-search',
    name:   'Linear Search',
    type:   ALGO_TYPES.SEARCHING,
    module: () => import('../algorithms/searching/linearSearch.js'),
    tags:   ['search', 'simple', 'unsorted'],
  },
  {
    id:     'binary-search',
    name:   'Binary Search',
    type:   ALGO_TYPES.SEARCHING,
    module: () => import('../algorithms/searching/binarySearch.js'),
    tags:   ['search', 'sorted', 'divide-and-conquer'],
  },

 
  {
    id:     'bfs',
    name:   'BFS',
    type:   ALGO_TYPES.GRAPH,
    module: () => import('../algorithms/graph/bfs.js'),
    tags:   ['graph', 'traversal', 'shortest-path', 'queue'],
  },
  {
    id:     'dfs',
    name:   'DFS',
    type:   ALGO_TYPES.GRAPH,
    module: () => import('../algorithms/graph/dfs.js'),
    tags:   ['graph', 'traversal', 'stack', 'recursive'],
  },
  {
    id:     'dijkstra',
    name:   'Dijkstra',
    type:   ALGO_TYPES.GRAPH,
    module: () => import('../algorithms/graph/dijkstra.js'),
    tags:   ['graph', 'shortest-path', 'weighted', 'greedy'],
  },
  {
    id:     'prim',
    name:   "Prim's MST",
    type:   ALGO_TYPES.GRAPH,
    module: () => import('../algorithms/graph/prim.js'),
    tags:   ['graph', 'mst', 'greedy', 'weighted'],
  },
  {
    id:     'kruskal',
    name:   "Kruskal's MST",
    type:   ALGO_TYPES.GRAPH,
    module: () => import('../algorithms/graph/kruskal.js'),
    tags:   ['graph', 'mst', 'greedy', 'union-find'],
  },
  {
    id:     'topological-sort',
    name:   'Topological Sort',
    type:   ALGO_TYPES.GRAPH,
    module: () => import('../algorithms/graph/topologicalSort.js'),
    tags:   ['graph', 'dag', 'ordering', 'dfs'],
  },


  {
    id:     'bst',
    name:   'BST Operations',
    type:   ALGO_TYPES.TREE,
    module: () => import('../algorithms/tree/bst.js'),
    tags:   ['tree', 'bst', 'search', 'insert'],
  },
  {
    id:     'inorder-traversal',
    name:   'Inorder Traversal',
    type:   ALGO_TYPES.TREE,
    module: () => import('../algorithms/tree/inorderTraversal.js'),
    tags:   ['tree', 'inorder', 'recursion'],
  },
  {
    id:     'preorder-traversal',
    name:   'Preorder Traversal',
    type:   ALGO_TYPES.TREE,
    module: () => import('../algorithms/tree/preorderTraversal.js'),
    tags:   ['tree', 'preorder', 'recursion'],
  },
  {
    id:     'postorder-traversal',
    name:   'Postorder Traversal',
    type:   ALGO_TYPES.TREE,
    module: () => import('../algorithms/tree/postorderTraversal.js'),
    tags:   ['tree', 'postorder', 'recursion'],
  },
];

class AlgorithmRegistry {
  constructor() {
    this._map = new Map(REGISTRY.map(a => [a.id, a]));
  }

  all()    { return [...this._map.values()]; }
  get(id)  { return this._map.get(id) ?? null; }
  byType(type) { return this.all().filter(a => a.type === type); }

  search(query) {
    const q = query.toLowerCase().trim();
    if (!q) return this.all();
    return this.all().filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.tags.some(t => t.includes(q))
    );
  }

  async load(id) {
    const entry = this.get(id);
    if (!entry) throw new Error(`Unknown algorithm: "${id}"`);
    return entry.module();
  }

  types() {
    return [...new Set(REGISTRY.map(a => a.type))];
  }
}

export const registry = new AlgorithmRegistry();
