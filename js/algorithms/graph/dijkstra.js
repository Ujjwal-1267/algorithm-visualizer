
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(graph, q, startId = 0) {
  const dist    = new Map();
  const prev    = new Map();
  const visited = new Set();
  const nodes   = graph.nodes.map(n => n.id);

  for (const id of nodes) dist.set(id, Infinity);
  dist.set(startId, 0);

  q.message(`Dijkstra from node ${startId}. All distances = ∞, dist[${startId}] = 0`);

  while (true) {
    let u = null;
    let minDist = Infinity;
    for (const id of nodes) {
      if (!visited.has(id) && dist.get(id) < minDist) {
        minDist = dist.get(id);
        u = id;
      }
    }

    if (u === null) break;

    visited.add(u);
    q.pseudocode(5);
    q.mark(u, ELEMENT_STATE.CURRENT);
    q.message(`Processing node ${u} (dist=${dist.get(u)})`);

    const neighbors = getWeightedNeighbors(graph, u);

    for (const { to, weight } of neighbors) {
      if (visited.has(to)) continue;

      q.pseudocode(7);
      q.compare([u, to], `Relax edge ${u}→${to} weight=${weight}`);

      const newDist = dist.get(u) + weight;
      if (newDist < dist.get(to)) {
        dist.set(to, newDist);
        prev.set(to, u);
        q.mark(to, ELEMENT_STATE.COMPARE);
        q.message(`Updated dist[${to}] = ${newDist}`);
      }
    }

    q.mark(u, ELEMENT_STATE.SORTED);
  }

  for (const [to, from] of prev.entries()) {
    q.push('edge', { from, to, state: ELEMENT_STATE.PATH, weight: dist.get(to) });
  }

  const summary = nodes.map(id => `${id}:${dist.get(id) === Infinity ? '∞' : dist.get(id)}`).join(', ');
  q.done(`Dijkstra complete. Distances — ${summary}`);
  return { dist, prev };
}

function getWeightedNeighbors(graph, nodeId) {
  return graph.edges
    .filter(e => e.from === nodeId || (!e.directed && e.to === nodeId))
    .map(e => ({
      to:     e.from === nodeId ? e.to : e.from,
      weight: e.weight ?? 1,
    }));
}

export const info = {
  id:   'dijkstra',
  name: 'Dijkstra',
  complexity: {
    best:    'O((V + E) log V)',
    average: 'O((V + E) log V)',
    worst:   'O(V²)',
    space:   'O(V)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['graph', 'shortest-path', 'weighted', 'greedy'],
};