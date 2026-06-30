
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(arr, q) {
  quickSort(arr, 0, arr.length - 1, q);
  for (let i = 0; i < arr.length; i++) {
    q.mark(i, ELEMENT_STATE.SORTED);
  }
  q.done('Quick sort complete.');
}

function quickSort(arr, low, high, q) {
  if (low < high) {
    q.pseudocode(1);
    const pi = partition(arr, low, high, q);
    quickSort(arr, low, pi - 1, q);
    quickSort(arr, pi + 1, high, q);
  }
}

function medianOfThree(arr, low, high) {
  const mid = Math.floor((low + high) / 2);
  if (arr[low] > arr[mid])  [arr[low], arr[mid]]  = [arr[mid], arr[low]];
  if (arr[low] > arr[high]) [arr[low], arr[high]] = [arr[high], arr[low]];
  if (arr[mid] > arr[high]) [arr[mid], arr[high]] = [arr[high], arr[mid]];
  return mid;
}

function partition(arr, low, high, q) {
  const pivotIdx  = medianOfThree(arr, low, high);
  const pivotVal  = arr[pivotIdx];

  [arr[pivotIdx], arr[high]] = [arr[high], arr[pivotIdx]];
  q.swap(pivotIdx, high);
  q.mark(high, ELEMENT_STATE.PIVOT);
  q.message(`Pivot = ${pivotVal} at index ${high}`);

  let i = low - 1;

  for (let j = low; j < high; j++) {
    q.pseudocode(5);
    q.compare([j, high], `arr[${j}] vs pivot ${pivotVal}`);

    if (arr[j] <= pivotVal) {
      i++;
      if (i !== j) {
        q.swap(i, j);
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      q.mark(i, ELEMENT_STATE.COMPARE);
    }
    q.unmark(j);
  }

  const pi = i + 1;
  [arr[pi], arr[high]] = [arr[high], arr[pi]];
  q.swap(pi, high);
  q.unmark(high);
  q.mark(pi, ELEMENT_STATE.SORTED);
  q.message(`Pivot placed at index ${pi}`);

  return pi;
}

export const info = {
  id:   'quick-sort',
  name: 'Quick Sort',
  complexity: {
    best:    'O(n log n)',
    average: 'O(n log n)',
    worst:   'O(n²)',
    space:   'O(log n)',
  },
  stable:  false,
  inPlace: true,
  tags:    ['comparison', 'unstable', 'divide-and-conquer'],
};