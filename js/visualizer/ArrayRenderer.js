
import { ELEMENT_STATE, EVENT_TYPE, BAR_GAP_PX, BAR_MIN_WIDTH_PX, BAR_BORDER_RADIUS } from '../utils/constants.js';
import { getVizColors } from '../utils/colors.js';
import { state } from '../core/StateManager.js';

export class ArrayRenderer {
  /**
   * @param {CanvasManager} cm
   */
  constructor(cm) {
    this.cm        = cm;
    this._arr      = [];
    this._states   = [];
    this._colors   = null;
    this._maxVal   = 100;
    this._rafId    = null;
    this._dirty    = true;
  }

  init(arr) {
    this._arr    = [...arr];
    this._states = new Array(arr.length).fill(ELEMENT_STATE.DEFAULT);
    this._maxVal = Math.max(...arr, 1);
    this._colors = getVizColors();
    this._dirty  = true;
    this.render();
  }

  applyEvent(event) {
    const { type, payload } = event;
    switch (type) {
      case EVENT_TYPE.COMPARE:
        payload.indices.forEach(i => this._setStateAt(i, ELEMENT_STATE.COMPARE));
        break;
      case EVENT_TYPE.SWAP:
        [this._arr[payload.i], this._arr[payload.j]] = [this._arr[payload.j], this._arr[payload.i]];
        this._setStateAt(payload.i, ELEMENT_STATE.SWAP);
        this._setStateAt(payload.j, ELEMENT_STATE.SWAP);
        state.incrementSwaps();
        state.incrementAccesses(2);
        break;
      case EVENT_TYPE.SET:
        this._arr[payload.index] = payload.value;
        this._setStateAt(payload.index, ELEMENT_STATE.SWAP);
        state.incrementAccesses();
        break;
      case EVENT_TYPE.MARK:
        [].concat(payload.indices).forEach(i => this._setStateAt(i, payload.state));
        break;
      case EVENT_TYPE.UNMARK:
        [].concat(payload.indices).forEach(i => this._setStateAt(i, ELEMENT_STATE.DEFAULT));
        break;
      case EVENT_TYPE.HIGHLIGHT:
        payload.indices.forEach(i => this._setStateAt(i, ELEMENT_STATE.COMPARE));
        break;
      case EVENT_TYPE.FOUND:
        this._setStateAt(payload.index, ELEMENT_STATE.FOUND);
        break;
      case EVENT_TYPE.DONE:
        this._states.fill(ELEMENT_STATE.SORTED);
        break;
    }
    if (type === EVENT_TYPE.COMPARE) state.incrementComparisons();
    this._dirty = true;
    this.render();
  }

  reset() {
    this._states.fill(ELEMENT_STATE.DEFAULT);
    this._dirty = true;
    this.render();
  }

  render() {
    if (!this._dirty) return;
    this._dirty = false;

    const { cm } = this;
    const ctx    = cm.ctx;
    const W      = cm.width;
    const H      = cm.height;

    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg-base').trim();
    cm.clear(bg);

    const n = this._arr.length;
    if (n === 0) return;

    const totalGap = BAR_GAP_PX * (n - 1);
    const barW     = Math.max(BAR_MIN_WIDTH_PX, (W - totalGap) / n);
    const padT     = 20;
    const padB     = 32;
    const drawH    = H - padT - padB;

    const colors   = this._colors ?? getVizColors();
    const showVals = state.get('showValues') && barW >= 14;

    for (let i = 0; i < n; i++) {
      const x     = i * (barW + BAR_GAP_PX);
      const ratio = this._arr[i] / this._maxVal;
      const bH    = Math.max(2, ratio * drawH);
      const y     = padT + drawH - bH;
      const s     = this._states[i];

      ctx.fillStyle = colors[s] ?? colors[ELEMENT_STATE.DEFAULT];
      this._roundRect(ctx, x, y, barW, bH, BAR_BORDER_RADIUS);
      ctx.fill();

     
      if (showVals) {
        ctx.fillStyle = '#1A1A1A';
        ctx.font      = `400 9px 'JetBrains Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(this._arr[i], x + barW / 2, y - 4);
      }
    }

    if (barW >= 18) {
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink-300').trim();
      ctx.font      = `400 9px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'center';
      for (let i = 0; i < n; i += Math.ceil(n / 20)) {
        const x = i * (barW + BAR_GAP_PX) + barW / 2;
        ctx.fillText(i, x, H - 10);
      }
    }
  }


  _setStateAt(i, s) {
    if (i >= 0 && i < this._states.length) this._states[i] = s;
  }

  _roundRect(ctx, x, y, w, h, r) {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y,     x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x,     y + h, r);
    ctx.arcTo(x,     y + h, x,     y,     r);
    ctx.arcTo(x,     y,     x + w, y,     r);
    ctx.closePath();
  }
}