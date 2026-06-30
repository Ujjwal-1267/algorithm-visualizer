
import { ELEMENT_STATE } from '../../utils/constants.js';

export class BST {
  constructor() { this.root = null; }

  insert(val, q) {
    q.message(`Insert ${val}`);
    this.root = insertNode(this.root, val, q);
  }

  search(val, q) {
    q.message(`Search for ${val}`);
    return searchNode(this.root, val, q);
  }

  toNodeList() {
    const nodes = [];
    function walk(node, depth, x, range) {
      if (!node) return;
      nodes.push({ id: node.id, val: node.val, depth, x, parentId: node.parentId });
      const half = range / 2;
      walk(node.left,  depth + 1, x - half, half);
      walk(node.right, depth + 1, x + half, half);
    }
    walk(this.root, 0, 0, 4);
    return nodes;
  }
}

let _nextId = 0;

function makeNode(val, parentId = null) {
  return { id: _nextId++, val, left: null, right: null, parentId };
}

function insertNode(node, val, q, parentId = null) {
  if (!node) {
    const n = makeNode(val, parentId);
    q.pseudocode(3);
    q.mark(n.id, ELEMENT_STATE.FOUND);
    q.message(`Inserted ${val} as new node`);
    return n;
  }

  q.mark(node.id, ELEMENT_STATE.CURRENT);
  q.compare([node.id], `${val} vs ${node.val}`);

  if (val < node.val) {
    q.pseudocode(4);
    q.message(`${val} < ${node.val}, go left`);
    node.left = insertNode(node.left, val, q, node.id);
  } else if (val > node.val) {
    q.pseudocode(6);
    q.message(`${val} > ${node.val}, go right`);
    node.right = insertNode(node.right, val, q, node.id);
  } else {
    q.message(`${val} already exists`);
  }

  q.mark(node.id, ELEMENT_STATE.SORTED);
  return node;
}

function searchNode(node, val, q) {
  if (!node) {
    q.done(`${val} not found.`);
    return null;
  }

  q.mark(node.id, ELEMENT_STATE.CURRENT);
  q.compare([node.id], `${val} vs ${node.val}`);

  if (val === node.val) {
    q.found(node.id, `Found ${val}!`);
    q.mark(node.id, ELEMENT_STATE.FOUND);
    return node;
  }

  q.mark(node.id, ELEMENT_STATE.VISITED);
  return val < node.val
    ? searchNode(node.left, val, q)
    : searchNode(node.right, val, q);
}

export function run(tree, q, values, searchTarget) {
  _nextId = 0;
  const bst = new BST();
  for (const v of values) bst.insert(v, q);
  if (searchTarget !== undefined) bst.search(searchTarget, q);
  q.done('BST operations complete.');
  return bst;
}

export const info = {
  id:   'bst',
  name: 'BST Operations',
  complexity: {
    best:    'O(log n)',
    average: 'O(log n)',
    worst:   'O(n)',
    space:   'O(n)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['tree', 'bst', 'search', 'insert'],
};