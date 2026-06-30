
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(graph, q) {
  const inDegree = new Map();
  for (const node of graph.nodes) inDegree.set(node.id, 0);
  for (const edge of graph.edges) {
    inDegree.set(edge.to, (inDegree.get(edge.to) ?? 0) + 1);
  }

  const queue = [];
  for (const [id, deg] of inDegree.entries()) {
    if (deg === 0) { queue.push(id); q.mark(id, ELEMENT_STATE.CURRENT); }
  }

  const order = [];
  q.message(`In-degrees computed. Starting nodes: [${queue.join(', ')}]`);

  while (queue.length > 0) {
    q.pseudocode(5);
    const u = queue.shift();
    order.push(u);
    q.mark(u, ELEMENT_STATE.SORTED);
    q.message(`Process node ${u}. Topological order so far: [${order.join('→')}]`);

    const neighbors = graph.edges.filter(e => e.from === u).map(e => e.to);

    for (const v of neighbors) {
      q.pseudocode(7);
      inDegree.set(v, inDegree.get(v) - 1);
      q.compare([u, v], `Decrement in-degree of ${v} → ${inDegree.get(v)}`);

      if (inDegree.get(v) === 0) {
        queue.push(v);
        q.mark(v, ELEMENT_STATE.CURRENT);
        q.message(`Node ${v} in-degree = 0, enqueue`);
      }
    }
  }

  if (order.length !== graph.nodes.length) {
    q.done('Cycle detected — topological sort not possible for cyclic graphs.');
  } else {
    q.done(`Topological order: ${order.join(' → ')}`);
  }

  return { order };
}

export const info = {
  id:   'topological-sort',
  name: 'Topological Sort',
  complexity: {
    best:    'O(V + E)',
    average: 'O(V + E)',
    worst:   'O(V + E)',
    space:   'O(V)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['graph', 'dag', 'ordering'],
};