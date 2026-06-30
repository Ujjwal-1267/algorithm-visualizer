
import { VIZ_STATE, DEFAULT_ARRAY_SIZE, DEFAULT_SPEED } from '../utils/constants.js';

class StateManager {
  constructor() {
    this._state = {
      vizState:       VIZ_STATE.IDLE,
      currentAlgo:    null,
      algoType:       null,

      array:          [],
      arraySize:      DEFAULT_ARRAY_SIZE,
      elementStates:  [],   

      graph:          null,
      tree:           null,

      speed:          DEFAULT_SPEED,
      stepIndex:      0,
      totalSteps:     0,

      comparisons:    0,
      swaps:          0,
      accesses:       0,
      elapsedMs:      0,
    
      statusMessage:  'Select an algorithm to begin.',
      pseudocodeLine: -1,

      
      showValues:     false,
      showGrid:       false,
      darkMode:       false,
    };

    this._listeners = new Map();
  }

  get(key) {
    return this._state[key];
  }

  getAll() {
    return { ...this._state };
  }

  set(key, value) {
    const prev = this._state[key];
    this._state[key] = value;
    this._emit('change', { key, prev, value });
    this._emit(`change:${key}`, { prev, value });
  }

  patch(updates) {
    const changed = [];
    for (const [key, value] of Object.entries(updates)) {
      const prev = this._state[key];
      this._state[key] = value;
      changed.push({ key, prev, value });
    }
    this._emit('change', changed);
    changed.forEach(c => this._emit(`change:${c.key}`, c));
  }

  isRunning()  { return this._state.vizState === VIZ_STATE.RUNNING; }
  isPaused()   { return this._state.vizState === VIZ_STATE.PAUSED; }
  isDone()     { return this._state.vizState === VIZ_STATE.DONE; }
  isIdle()     { return this._state.vizState === VIZ_STATE.IDLE; }

  resetStats() {
    this.patch({ comparisons: 0, swaps: 0, accesses: 0, elapsedMs: 0, stepIndex: 0, totalSteps: 0 });
  }

  incrementComparisons() {
    this.set('comparisons', this._state.comparisons + 1);
  }

  incrementSwaps() {
    this.set('swaps', this._state.swaps + 1);
  }

  incrementAccesses(n = 1) {
    this.set('accesses', this._state.accesses + n);
  }

  on(event, fn) {
    if (!this._listeners.has(event)) this._listeners.set(event, new Set());
    this._listeners.get(event).add(fn);
    return () => this.off(event, fn);
  }

  off(event, fn) {
    this._listeners.get(event)?.delete(fn);
  }

  _emit(event, data) {
    this._listeners.get(event)?.forEach(fn => fn(data));
  }
}

export const state = new StateManager();