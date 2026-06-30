
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(graph, q) {
  const parent = new Map();
  const rank   = new Map();

  for (const node of graph.nodes) {
    parent.set(node.id, node.id);
    rank.set(node.id, 0);
  }

  const edges = [...graph.edges].sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1));

  const mstEdges  = [];
  let totalWeight = 0;

  q.message("Kruskal's: edges sorted by weight");

  for (const edge of edges) {
    const { from, to, weight = 1 } = edge;
    q.pseudocode(5);
    q.compare([from, to], `Consider edge ${from}–${to} (w=${weight})`);

    const rootFrom = find(parent, from);
    const rootTo   = find(parent, to);

    if (rootFrom !== rootTo) {
      union(parent, rank, rootFrom, rootTo);
      mstEdges.push(edge);
      totalWeight += weight;

      q.mark(from, ELEMENT_STATE.SORTED);
      q.mark(to, ELEMENT_STATE.SORTED);
      q.push('edge', { from, to, state: ELEMENT_STATE.PATH, weight });
      q.message(`Added edge ${from}–${to}. MST weight = ${totalWeight}`);
    } else {
      q.message(`Skip edge ${from}–${to} — would create cycle`);
      q.compare([from, to]);
    }
  }

  q.done(`Kruskal's complete. MST weight = ${totalWeight}, edges = ${mstEdges.length}`);
  return { mstEdges, totalWeight };
}

function find(parent, x) {
  if (parent.get(x) !== x) {
    parent.set(x, find(parent, parent.get(x))); 
  }
  return parent.get(x);
}

function union(parent, rank, x, y) {
  if (rank.get(x) < rank.get(y))      parent.set(x, y);
  else if (rank.get(x) > rank.get(y)) parent.set(y, x);
  else { parent.set(y, x); rank.set(x, rank.get(x) + 1); }
}

export const info = {
  id:   'kruskal',
  name: "Kruskal's MST",
  complexity: {
    best:    'O(E log E)',
    average: 'O(E log E)',
    worst:   'O(E log E)',
    space:   'O(V)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['graph', 'mst', 'greedy', 'union-find'],
};