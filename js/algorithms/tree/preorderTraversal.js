
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(tree, q) {
  const order = [];
  q.message('Preorder traversal: visit ROOT first, then LEFT subtree, then RIGHT subtree');
  preorder(tree.root, q, order);
  q.done(`Preorder result: ${order.join(' → ')}`);
  return order;
}

function preorder(node, q, order) {
  if (!node) return;

  q.pseudocode(2);
  q.mark(node.id, ELEMENT_STATE.CURRENT);
  order.push(node.val);
  q.message(`Visit node ${node.val}  |  so far: ${order.join(' → ')}`);
  q.mark(node.id, ELEMENT_STATE.SORTED);

  q.pseudocode(3);
  if (node.left) q.message(`Going LEFT from node ${node.val}`);
  preorder(node.left, q, order);

  q.pseudocode(4);
  if (node.right) q.message(`Going RIGHT from node ${node.val}`);
  preorder(node.right, q, order);
}

export const info = {
  id:   'preorder-traversal',
  name: 'Preorder Traversal',
  complexity: {
    best:    'O(n)',
    average: 'O(n)',
    worst:   'O(n)',
    space:   'O(h)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['tree', 'preorder', 'recursion'],
};
