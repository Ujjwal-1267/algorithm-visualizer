
import { ELEMENT_STATE } from '../../utils/constants.js';

/**
 * @param {object} graph  
 * @param {EventQueue} q
 * @param {number} startId 
 */
export function run(graph, q, startId = 0) {
  const visited  = new Set();
  const queue    = [startId];
  const parent   = new Map();
  const order    = [];

  visited.add(startId);
  q.visit(startId, `Start BFS from node ${startId}`);
  q.mark(startId, ELEMENT_STATE.CURRENT);

  while (queue.length > 0) {
    q.pseudocode(4);
    const node = queue.shift();
    order.push(node);

    q.mark(node, ELEMENT_STATE.VISITED);
    q.message(`Processing node ${node}. Queue: [${queue.join(', ')}]`);

    const neighbors = getNeighbors(graph, node);

    for (const neighbor of neighbors) {
      q.pseudocode(6);
      q.compare([node, neighbor], `Checking edge ${node} → ${neighbor}`);

      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        parent.set(neighbor, node);
        queue.push(neighbor);
        q.mark(neighbor, ELEMENT_STATE.CURRENT);
        q.message(`Enqueue node ${neighbor}`);
      }
    }

    q.mark(node, ELEMENT_STATE.SORTED);
  }

  for (const [child, par] of parent.entries()) {
    q.push('edge', { from: par, to: child, state: ELEMENT_STATE.PATH });
  }

  q.done(`BFS complete. Order: ${order.join(' → ')}`);
  return { order, parent };
}

function getNeighbors(graph, nodeId) {
  return graph.edges
    .filter(e => e.from === nodeId || (!e.directed && e.to === nodeId))
    .map(e => e.from === nodeId ? e.to : e.from);
}

export const info = {
  id:   'bfs',
  name: 'BFS',
  complexity: {
    best:    'O(V + E)',
    average: 'O(V + E)',
    worst:   'O(V + E)',
    space:   'O(V)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['graph', 'traversal', 'shortest-path'],
};