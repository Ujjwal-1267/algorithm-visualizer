
import { state }       from '../core/StateManager.js';
import { formatNumber, formatDuration } from '../utils/helpers.js';

export class Statistics {
  constructor() {
    this.elComparisons = document.getElementById('stat-comparisons');
    this.elSwaps       = document.getElementById('stat-swaps');
    this.elAccesses    = document.getElementById('stat-accesses');
    this.elTime        = document.getElementById('stat-time');

    state.on('change:comparisons', () => this._update());
    state.on('change:swaps',       () => this._update());
    state.on('change:accesses',    () => this._update());
    state.on('change:elapsedMs',   () => this._update());
  }

  _update() {
    this._setText(this.elComparisons, formatNumber(state.get('comparisons')));
    this._setText(this.elSwaps,       formatNumber(state.get('swaps')));
    this._setText(this.elAccesses,    formatNumber(state.get('accesses')));
    this._setText(this.elTime,        formatDuration(state.get('elapsedMs')));
  }

  _setText(el, text) {
    if (!el) return;
    if (el.textContent === text) return; 
    el.textContent = text;
    el.classList.remove('stat-flip');
    void el.offsetWidth;
    el.classList.add('stat-flip');
  }

  reset() {
    this._update();
  }
}
