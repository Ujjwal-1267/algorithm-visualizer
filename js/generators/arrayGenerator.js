
import { MIN_ARRAY_VALUE, MAX_ARRAY_VALUE } from '../utils/constants.js';
import { shuffle, randInt } from '../utils/helpers.js';

/**
 * @param {number} size
 * @param {'random'|'sorted'|'reversed'|'nearly'|'few'} type
 * @returns {number[]}
 */
export function generateArray(size, type = 'random') {
  switch (type) {
    case 'sorted':
      return sorted(size);
    case 'reversed':
      return sorted(size).reverse();
    case 'nearly':
      return nearlySorted(size);
    case 'few':
      return fewUnique(size);
    case 'random':
    default:
      return random(size);
  }
}

function random(n) {
  return Array.from({ length: n }, () => randInt(MIN_ARRAY_VALUE, MAX_ARRAY_VALUE));
}

function sorted(n) {
  const step = (MAX_ARRAY_VALUE - MIN_ARRAY_VALUE) / n;
  return Array.from({ length: n }, (_, i) => Math.round(MIN_ARRAY_VALUE + i * step));
}

function nearlySorted(n) {
  const arr = sorted(n);
  const swaps = Math.max(1, Math.floor(n * 0.1));
  for (let i = 0; i < swaps; i++) {
    const a = randInt(0, n - 1);
    const b = randInt(0, n - 1);
    [arr[a], arr[b]] = [arr[b], arr[a]];
  }
  return arr;
}

function fewUnique(n) {
  const values = [20, 40, 60, 80];
  return Array.from({ length: n }, () => values[randInt(0, values.length - 1)]);
}