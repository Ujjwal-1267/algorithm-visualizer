
import { ELEMENT_STATE } from '../../utils/constants.js';

/**
 * @param {number[]} arr
 * @param {EventQueue} q
 * @param {number} target 
 */
export function run(arr, q, target) {
  q.message(`Searching for ${target}…`);

  for (let i = 0; i < arr.length; i++) {
    q.pseudocode(2);
    q.compare([i], `arr[${i}] = ${arr[i]} vs target ${target}`);
    q.mark(i, ELEMENT_STATE.CURRENT);

    if (arr[i] === target) {
      q.pseudocode(3);
      q.found(i, `Found ${target} at index ${i}`);
      q.mark(i, ELEMENT_STATE.FOUND);
      q.done(`Found at index ${i}.`);
      return i;
    }

    q.mark(i, ELEMENT_STATE.VISITED);
  }

  q.done(`${target} not found in array.`);
  return -1;
}

export const info = {
  id:   'linear-search',
  name: 'Linear Search',
  complexity: {
    best:    'O(1)',
    average: 'O(n)',
    worst:   'O(n)',
    space:   'O(1)',
  },
  stable:  true,
  inPlace: true,
  tags:    ['search', 'simple'],
};