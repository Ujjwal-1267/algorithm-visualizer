
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(arr, q) {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    q.mark(i, ELEMENT_STATE.CURRENT);
    q.pseudocode(2);

    for (let j = i + 1; j < n; j++) {
      q.pseudocode(3);
      q.compare([minIdx, j], `arr[${minIdx}] vs arr[${j}]`);

      if (arr[j] < arr[minIdx]) {
        if (minIdx !== i) q.unmark(minIdx);
        minIdx = j;
        q.mark(minIdx, ELEMENT_STATE.CURRENT);
      } else {
        q.unmark(j);
      }
    }

    if (minIdx !== i) {
      q.pseudocode(5);
      q.swap(i, minIdx);
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      if (minIdx !== i) q.unmark(minIdx);
    }

    q.mark(i, ELEMENT_STATE.SORTED);
  }

  q.mark(n - 1, ELEMENT_STATE.SORTED);
  q.done('Selection sort complete.');
}

export const info = {
  id:   'selection-sort',
  name: 'Selection Sort',
  complexity: {
    best:    'O(n²)',
    average: 'O(n²)',
    worst:   'O(n²)',
    space:   'O(1)',
  },
  stable:  false,
  inPlace: true,
  tags:    ['comparison', 'unstable', 'in-place'],
};