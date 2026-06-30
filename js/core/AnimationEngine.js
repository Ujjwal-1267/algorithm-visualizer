
import { VIZ_STATE, SPEED_PRESETS, DEFAULT_SPEED } from '../utils/constants.js';
import { state } from './StateManager.js';
import { sleep } from '../utils/sleep.js';

export class AnimationEngine {
  constructor() {
    this._queue        = null;
    this._renderer     = null;
    this._abortCtrl    = null;
    this._running      = false;
    this._onStep       = null;  
    this._startTime    = 0;
  }

  attach(queue, renderer) {
    this._queue    = queue;
    this._renderer = renderer;
  }

  onStep(fn) { this._onStep = fn; }

  get delay() {
    const s = state.get('speed') ?? DEFAULT_SPEED;
    return SPEED_PRESETS[s] ?? SPEED_PRESETS[DEFAULT_SPEED];
  }

  async play() {
    if (this._running) return;
    if (!this._queue || this._queue.exhausted) return;

    this._abortCtrl = new AbortController();
    this._running   = true;
    this._startTime = this._startTime || Date.now();
    state.set('vizState', VIZ_STATE.RUNNING);

    try {
      while (!this._queue.exhausted) {
        const event = this._queue.next();
        this._applyEvent(event);
        state.set('stepIndex', this._queue.cursor);
        state.set('elapsedMs', Date.now() - this._startTime);
        this._onStep?.(event);

        if (this.delay > 0) {
          await sleep(this.delay, this._abortCtrl.signal);
        }
      }

      state.set('vizState', VIZ_STATE.DONE);
    } catch (err) {
      if (err.name !== 'AbortError') throw err;
    } finally {
      this._running = false;
    }
  }

  pause() {
    if (!this._running) return;
    this._abortCtrl?.abort();
    state.set('vizState', VIZ_STATE.PAUSED);
  }

  stepForward() {
    if (!this._queue || this._queue.exhausted) return;
    const event = this._queue.next();
    this._applyEvent(event);
    state.set('stepIndex', this._queue.cursor);
    this._onStep?.(event);
  }

  stepBack() {
    if (!this._queue || this._queue.cursor === 0) return;
    this._queue.prev();
    this._replayToCursor();
    state.set('stepIndex', this._queue.cursor);
  }

  seekTo(index) {
    if (!this._queue) return;
    this._queue.seekTo(index);
    this._replayToCursor();
    state.set('stepIndex', this._queue.cursor);
  }

  reset() {
    this._abortCtrl?.abort();
    this._running    = false;
    this._startTime  = 0;
    this._queue?.reset();
    this._renderer?.reset?.();
    state.patch({
      vizState:      VIZ_STATE.IDLE,
      stepIndex:     0,
      comparisons:   0,
      swaps:         0,
      accesses:      0,
      elapsedMs:     0,
      pseudocodeLine: -1,
      statusMessage: 'Ready.',
    });
  }

  _applyEvent(event) {
    if (!event || !this._renderer) return;
    this._renderer.applyEvent(event);
  }

  _replayToCursor() {
    if (!this._queue || !this._renderer) return;
    const target = this._queue.cursor;
    this._renderer.reset?.();
    const saved = this._queue.cursor;
    this._queue.seekTo(0);
    for (let i = 0; i < target; i++) {
      const ev = this._queue.next();
      if (!ev) break;
      this._renderer.applyEvent(ev);
    }
    this._queue.seekTo(saved);
  }
}