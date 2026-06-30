
import { randInt } from '../utils/helpers.js';

/**
 * @param {number} nodeCount
 * @param {'undirected'|'directed'|'weighted'|'dag'} type
 * @returns {{ nodes: [], edges: [], isDAG: boolean }}
 */
export function generateGraph(nodeCount = 7, type = 'weighted') {
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    id:    i,
    label: String.fromCharCode(65 + i), // A, B, C …
  }));

  if (type === 'dag') {
    return generateDAG(nodes, nodeCount);
  }

  const edges   = [];
  const edgeSet = new Set();
  const directed = type === 'directed';

  for (let i = 0; i < nodeCount - 1; i++) {
    addEdge(edges, edgeSet, i, i + 1, type, directed);
  }

  const extras  = Math.floor(nodeCount * 0.6);
  let attempts  = 0;
  while (edges.length < nodeCount - 1 + extras && attempts < 200) {
    const a = randInt(0, nodeCount - 1);
    const b = randInt(0, nodeCount - 1);
    if (a !== b) addEdge(edges, edgeSet, a, b, type, directed);
    attempts++;
  }

  return { nodes, edges, isDAG: false };
}

function generateDAG(nodes, nodeCount) {
  const edges  = [];
  const edgeSet = new Set();

  for (let i = 0; i < nodeCount - 1; i++) {
    addDAGEdge(edges, edgeSet, i, i + 1);
  }

  const extras = Math.floor(nodeCount * 0.5);
  let attempts = 0;
  while (edges.length < nodeCount - 1 + extras && attempts < 200) {
    const from = randInt(0, nodeCount - 2);
    const to   = randInt(from + 1, nodeCount - 1); // always forward
    addDAGEdge(edges, edgeSet, from, to);
    attempts++;
  }

  return { nodes, edges, isDAG: true };
}

function addDAGEdge(edges, edgeSet, from, to) {
  const key = `${from}→${to}`;
  if (edgeSet.has(key)) return;
  edgeSet.add(key);
  edges.push({ from, to, directed: true, weight: undefined });
}

function addEdge(edges, edgeSet, from, to, type, directed) {
  const key = directed ? `${from}→${to}` : [from, to].sort().join('-');
  if (edgeSet.has(key)) return;
  edgeSet.add(key);
  edges.push({
    from,
    to,
    directed,
    weight: type === 'weighted' ? randInt(1, 15) : undefined,
  });
}
