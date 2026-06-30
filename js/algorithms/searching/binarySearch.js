
import { ELEMENT_STATE } from '../../utils/constants.js';

export function run(arr, q, target) {
  const sorted = [...arr].sort((a, b) => a - b);
  for (let i = 0; i < sorted.length; i++) {
    if (arr[i] !== sorted[i]) {
      q.set(i, sorted[i]);
      arr[i] = sorted[i];
    }
    q.mark(i, ELEMENT_STATE.SORTED);
  }

  q.message(`Array sorted. Searching for ${target}…`);

  let low  = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    q.pseudocode(3);
    q.message(`low=${low}, mid=${mid}, high=${high}`);
    for (let i = 0; i < arr.length; i++) {
      if (i < low || i > high) q.mark(i, ELEMENT_STATE.INACTIVE);
      else                      q.mark(i, ELEMENT_STATE.SORTED);
    }

    q.mark(mid, ELEMENT_STATE.CURRENT);
    q.compare([mid], `arr[${mid}]=${arr[mid]} vs ${target}`);

    if (arr[mid] === target) {
      q.pseudocode(4);
      q.found(mid, `Found ${target} at index ${mid}`);
      q.mark(mid, ELEMENT_STATE.FOUND);
      q.done(`Found at index ${mid}.`);
      return mid;
    } else if (arr[mid] < target) {
      q.pseudocode(6);
      q.message(`${arr[mid]} < ${target} → search right half`);
      low = mid + 1;
    } else {
      q.pseudocode(8);
      q.message(`${arr[mid]} > ${target} → search left half`);
      high = mid - 1;
    }
  }

  q.done(`${target} not found.`);
  return -1;
}

export const info = {
  id:   'binary-search',
  name: 'Binary Search',
  complexity: {
    best:    'O(1)',
    average: 'O(log n)',
    worst:   'O(log n)',
    space:   'O(1)',
  },
  stable:  true,
  inPlace: true,
  tags:    ['search', 'sorted', 'divide-and-conquer'],
};