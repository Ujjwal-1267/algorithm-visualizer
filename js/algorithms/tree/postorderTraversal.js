
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(tree, q) {
  const order = [];
  q.message('Postorder traversal: visit LEFT subtree, then RIGHT subtree, then ROOT');
  postorder(tree.root, q, order);
  q.done(`Postorder result: ${order.join(' → ')}`);
  return order;
}

function postorder(node, q, order) {
  if (!node) return;

  q.pseudocode(2);
  q.mark(node.id, ELEMENT_STATE.COMPARE);
  q.message(`Will visit node ${node.val} after its children`);

  q.pseudocode(3);
  if (node.left) q.message(`Going LEFT from node ${node.val}`);
  postorder(node.left, q, order);

  q.pseudocode(4);
  if (node.right) q.message(`Going RIGHT from node ${node.val}`);
  postorder(node.right, q, order);

  q.pseudocode(5);
  q.mark(node.id, ELEMENT_STATE.CURRENT);
  order.push(node.val);
  q.message(`Visit node ${node.val}  |  so far: ${order.join(' → ')}`);
  q.mark(node.id, ELEMENT_STATE.SORTED);
}

export const info = {
  id:   'postorder-traversal',
  name: 'Postorder Traversal',
  complexity: {
    best:    'O(n)',
    average: 'O(n)',
    worst:   'O(n)',
    space:   'O(h)',
  },
  stable:  false,
  inPlace: false,
  tags:    ['tree', 'postorder', 'recursion'],
};
