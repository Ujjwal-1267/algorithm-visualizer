
import { shuffle } from '../utils/helpers.js';

export function generateTree(nodeCount = 11) {
  const vals = Array.from({ length: nodeCount }, (_, i) => (i + 1) * 7);
  shuffle(vals);
  let idCounter = 0;

  function makeNode(val) {
    return { id: idCounter++, val, left: null, right: null };
  }

  function insertBST(root, val) {
    if (!root) return makeNode(val);
    if (val < root.val) root.left  = insertBST(root.left,  val);
    else                root.right = insertBST(root.right, val);
    return root;
  }

  let root = null;
  for (const v of vals) root = insertBST(root, v);

  let rank = 0;
  const xByNode = new Map();  

  function assignRanks(node) {
    if (!node) return;
    assignRanks(node.left);
    xByNode.set(node.id, rank++);
    assignRanks(node.right);
  }
  assignRanks(root);

  const total = xByNode.size;
  const nodeList = [];

  function buildList(node, depth, parentId) {
    if (!node) return;
    const rankX  = xByNode.get(node.id);
    const x      = rankX - (total - 1) / 2;
    nodeList.push({ id: node.id, val: node.val, depth, x, parentId });
    buildList(node.left,  depth + 1, node.id);
    buildList(node.right, depth + 1, node.id);
  }
  buildList(root, 0, null);

  return { nodeList, treeObj: { root }, values: vals };
}