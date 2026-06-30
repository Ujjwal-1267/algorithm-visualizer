
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(graph, q, startId = 0) {
  const visited = new Set();
  const order   = [];
  const parent  = new Map();

  q.message(`Starting DFS from node ${startId}`);

  dfs(graph, startId, visited, order, parent, q);

  for (const [child, par] of parent.entries()) {
    q.push('edge', { from: par, to: child, state: ELEMENT_STATE.PATH });
  }

  q.done(`DFS complete. Order: ${order.join(' → ')}`);
  return { order, parent };
}

function dfs(graph, node, visited, order, parent, q) {
  visited.add(node);
  order.push(node);

  q.pseudocode(2);
  q.visit(node, `Visit node ${node}`);
  q.mark(node, ELEMENT_STATE.CURRENT);

  const neighbors = getNeighbors(graph, node);

  for (const neighbor of neighbors) {
    q.pseudocode(4);
    q.compare([node, neighbor], `Checking edge ${node} → ${neighbor}`);

    if (!visited.has(neighbor)) {
      parent.set(neighbor, node);
      q.message(`Recurse into node ${neighbor}`);
      dfs(graph, neighbor, visited, order, parent, q);
    }
  }

  q.mark(node, ELEMENT_STATE.SORTED);
  q.message(`Backtrack from node ${node}`);
}

function getNeighbors(graph, nodeId) {
  return graph.edges
    .filter(e => e.from === nodeId || (!e.directed && e.to === nodeId))
    .map(e => e.from === nodeId ? e.to : e.from);
}

export const info = {
  id:   'dfs',
  name: 'DFS',
  complexity: {
    best:    'O(V + E)',
    average: 'O(V + E)',
    worst:   'O(V + E)',
    space:   'O(V)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['graph', 'traversal', 'recursive'],
};