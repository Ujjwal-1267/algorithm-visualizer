
/**
 * @param {number} ms - delay in milliseconds
 * @param {AbortSignal} [signal] - optional abort signal
 * @returns {Promise<void>}
 */
export function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const id = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(id);
      reject(new DOMException('Aborted', 'AbortError'));
    }, { once: true });
  });
}

export function yieldFrame() {
  return new Promise(resolve => requestAnimationFrame(resolve));
}