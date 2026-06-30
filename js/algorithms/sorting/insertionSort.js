
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(arr, q) {
  const n = arr.length;
  q.mark(0, ELEMENT_STATE.SORTED);

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    q.pseudocode(2);
    q.mark(i, ELEMENT_STATE.CURRENT);
    q.message(`Inserting arr[${i}] = ${key}`);

    while (j >= 0 && arr[j] > key) {
      q.pseudocode(4);
      q.compare([j, j + 1], `arr[${j}] > ${key}`);
      arr[j + 1] = arr[j];
      q.set(j + 1, arr[j]);
      q.mark(j + 1, ELEMENT_STATE.SWAP);
      j--;
    }

    arr[j + 1] = key;
    q.set(j + 1, key);
    q.unmark(j + 1);

    for (let k = 0; k <= i; k++) {
      q.mark(k, ELEMENT_STATE.SORTED);
    }
  }

  q.done('Insertion sort complete.');
}

export const info = {
  id:   'insertion-sort',
  name: 'Insertion Sort',
  complexity: {
    best:    'O(n)',
    average: 'O(n²)',
    worst:   'O(n²)',
    space:   'O(1)',
  },
  stable:  true,
  inPlace: true,
  tags:    ['comparison', 'stable', 'adaptive', 'in-place'],
};