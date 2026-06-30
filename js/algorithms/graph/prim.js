
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(graph, q, startId = 0) {
  const inMST   = new Set([startId]);
  const mstEdges = [];
  let totalWeight = 0;

  q.mark(startId, ELEMENT_STATE.CURRENT);
  q.message(`Prim's MST starting at node ${startId}`);

  while (inMST.size < graph.nodes.length) {
    q.pseudocode(3);

    let minWeight = Infinity;
    let bestEdge  = null;

    for (const edge of graph.edges) {
      const { from, to, weight = 1 } = edge;
      const aIn = inMST.has(from);
      const bIn = inMST.has(to);

      if (aIn !== bIn && weight < minWeight) {
        minWeight = weight;
        bestEdge  = { from, to, weight };
      }
    }

    if (!bestEdge) break;

    const newNode = inMST.has(bestEdge.from) ? bestEdge.to : bestEdge.from;
    inMST.add(newNode);
    mstEdges.push(bestEdge);
    totalWeight += bestEdge.weight;

    q.mark(newNode, ELEMENT_STATE.SORTED);
    q.push('edge', { from: bestEdge.from, to: bestEdge.to, state: ELEMENT_STATE.PATH, weight: bestEdge.weight });
    q.message(`Added edge ${bestEdge.from}–${bestEdge.to} (w=${bestEdge.weight}). MST weight = ${totalWeight}`);
  }

  q.done(`MST complete. Total weight = ${totalWeight}`);
  return { mstEdges, totalWeight };
}

export const info = {
  id:   'prim',
  name: "Prim's MST",
  complexity: {
    best:    'O(E log V)',
    average: 'O(E log V)',
    worst:   'O(V²)',
    space:   'O(V)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['graph', 'mst', 'greedy'],
};