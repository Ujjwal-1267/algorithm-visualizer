
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(arr, q) {
  const n = arr.length;

  q.message('Building max-heap…');
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i, q);
  }

  q.message('Heap built. Extracting elements…');

  for (let i = n - 1; i > 0; i--) {
    q.swap(0, i);
    [arr[0], arr[i]] = [arr[i], arr[0]];
    q.mark(i, ELEMENT_STATE.SORTED);
    heapify(arr, i, 0, q);
  }

  q.mark(0, ELEMENT_STATE.SORTED);
  q.done('Heap sort complete.');
}

function heapify(arr, n, i, q) {
  let largest = i;
  const left  = 2 * i + 1;
  const right = 2 * i + 2;

  q.pseudocode(3);

  if (left < n) {
    q.compare([left, largest]);
    if (arr[left] > arr[largest]) largest = left;
  }

  if (right < n) {
    q.compare([right, largest]);
    if (arr[right] > arr[largest]) largest = right;
  }

  if (largest !== i) {
    q.swap(i, largest);
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    q.mark(i, ELEMENT_STATE.COMPARE);
    q.unmark(i);
    heapify(arr, n, largest, q);
  }
}

export const info = {
  id:   'heap-sort',
  name: 'Heap Sort',
  complexity: {
    best:    'O(n log n)',
    average: 'O(n log n)',
    worst:   'O(n log n)',
    space:   'O(1)',
  },
  stable:  false,
  inPlace: true,
  tags:    ['comparison', 'unstable', 'heap'],
};