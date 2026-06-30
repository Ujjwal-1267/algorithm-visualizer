
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(arr, q) {
  mergeSort(arr, 0, arr.length - 1, q);
  q.done('Merge sort complete.');
}

function mergeSort(arr, left, right, q) {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);
  q.pseudocode(2);
  q.message(`Splitting [${left}..${right}] → [${left}..${mid}] + [${mid + 1}..${right}]`);

  mergeSort(arr, left, mid, q);
  mergeSort(arr, mid + 1, right, q);
  merge(arr, left, mid, right, q);
}

function merge(arr, left, mid, right, q) {
  const leftArr  = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);

  q.pseudocode(6);
  q.message(`Merging [${left}..${mid}] and [${mid + 1}..${right}]`);

  let i = 0, j = 0, k = left;

  while (i < leftArr.length && j < rightArr.length) {
    q.compare([left + i, mid + 1 + j]);

    if (leftArr[i] <= rightArr[j]) {
      arr[k] = leftArr[i];
      q.set(k, leftArr[i]);
      q.mark(k, ELEMENT_STATE.COMPARE);
      i++;
    } else {
      arr[k] = rightArr[j];
      q.set(k, rightArr[j]);
      q.mark(k, ELEMENT_STATE.SWAP);
      j++;
    }
    k++;
  }

  while (i < leftArr.length) {
    arr[k] = leftArr[i];
    q.set(k, leftArr[i]);
    q.mark(k, ELEMENT_STATE.COMPARE);
    i++; k++;
  }

  while (j < rightArr.length) {
    arr[k] = rightArr[j];
    q.set(k, rightArr[j]);
    q.mark(k, ELEMENT_STATE.COMPARE);
    j++; k++;
  }

  for (let x = left; x <= right; x++) {
    q.mark(x, ELEMENT_STATE.SORTED);
  }
}

export const info = {
  id:   'merge-sort',
  name: 'Merge Sort',
  complexity: {
    best:    'O(n log n)',
    average: 'O(n log n)',
    worst:   'O(n log n)',
    space:   'O(n)',
  },
  stable:  true,
  inPlace: false,
  tags:    ['comparison', 'stable', 'divide-and-conquer'],
};