
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(tree, q) {
  const order = [];
  q.message('Inorder traversal: visit LEFT subtree, then ROOT, then RIGHT subtree');
  inorder(tree.root, q, order);
  q.done(`Inorder result: ${order.join(' → ')}`);
  return order;
}

function inorder(node, q, order) {
  if (!node) return;

  q.pseudocode(2);
  q.mark(node.id, ELEMENT_STATE.COMPARE);  
  q.message(`Going LEFT from node ${node.val}`);

  inorder(node.left, q, order);

  q.pseudocode(3);
  q.mark(node.id, ELEMENT_STATE.CURRENT);
  order.push(node.val);
  q.message(`Visit node ${node.val}  |  so far: ${order.join(' → ')}`);
  q.mark(node.id, ELEMENT_STATE.SORTED);

  q.pseudocode(4);
  q.message(`Going RIGHT from node ${node.val}`);
  inorder(node.right, q, order);
}

export const info = {
  id:   'inorder-traversal',
  name: 'Inorder Traversal',
  complexity: {
    best:    'O(n)',
    average: 'O(n)',
    worst:   'O(n)',
    space:   'O(h)',  
  },
  stable:  false,
  inPlace: false,
  tags:    ['tree', 'inorder', 'recursion'],
};
