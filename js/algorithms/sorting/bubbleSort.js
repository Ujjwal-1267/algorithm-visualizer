
import { ELEMENT_STATE } from '../../utils/constants.js';

/**
 *
 * @param {number[]} arr   
 * @param {EventQueue} q   
 */
export function run(arr, q) {
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      q.pseudocode(4);            
      q.compare([j, j + 1], `arr[${j}] vs arr[${j + 1}]`);
      comparisons++;

      if (arr[j] > arr[j + 1]) {
        q.pseudocode(5);          
        q.swap(j, j + 1);
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        swapped = true;
      }

      q.unmark([j, j + 1]);
    }

    q.mark(n - i - 1, ELEMENT_STATE.SORTED);
    q.pseudocode(3);              

    if (!swapped) {
      q.message('Array already sorted — early exit.');
      for (let k = 0; k < n - i - 1; k++) {
        q.mark(k, ELEMENT_STATE.SORTED);
      }
      break;
    }
  }
  q.mark(0, ELEMENT_STATE.SORTED);
  q.done(`Sorted in ${comparisons} comparisons, ${swaps} swaps.`);
}

export const info = {
  id:   'bubble-sort',
  name: 'Bubble Sort',
  complexity: {
    best:    'O(n)',
    average: 'O(n²)',
    worst:   'O(n²)',
    space:   'O(1)',
  },
  stable:   true,
  inPlace:  true,
  tags:     ['comparison', 'stable', 'in-place'],
};