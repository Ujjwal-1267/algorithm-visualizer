
import { state }       from '../core/StateManager.js';
import { VIZ_STATE }   from '../utils/constants.js';
import { formatNumber } from '../utils/helpers.js';

export class StatusBar {
  constructor() {
    this.container = document.getElementById('status-bar');
    this._render();

    state.on('change:statusMessage', ({ value }) => this._setMessage(value));
    state.on('change:vizState',      ({ value }) => this._setVizState(value));
    state.on('change:comparisons',   () => this._updateCounters());
    state.on('change:swaps',         () => this._updateCounters());
    state.on('change:stepIndex',     () => this._updateStep());
    state.on('change:totalSteps',    () => this._updateStep());
  }

  _render() {
    if (!this.container) return;
    this.container.innerHTML = `
      <!-- State pill -->
      <div class="sb-cell sb-state" id="sb-state-cell">
        <span class="sb-dot" id="sb-dot"></span>
        <span id="sb-state-label">IDLE</span>
      </div>

      <div class="sb-divider"></div>

      <!-- Message -->
      <div class="sb-cell sb-message" id="sb-message">
        Select an algorithm to begin.
      </div>

      <div class="sb-divider"></div>

      <!-- Counters (right side) -->
      <div class="sb-cell sb-counter" id="sb-comparisons">
        <span class="sb-counter-label">CMP</span>
        <span class="sb-counter-val" id="sb-cmp-val">0</span>
      </div>

      <div class="sb-divider"></div>

      <div class="sb-cell sb-counter" id="sb-swaps">
        <span class="sb-counter-label">SWP</span>
        <span class="sb-counter-val" id="sb-swp-val">0</span>
      </div>

      <div class="sb-divider"></div>

      <div class="sb-cell sb-counter" id="sb-step">
        <span class="sb-counter-label">STEP</span>
        <span class="sb-counter-val" id="sb-step-val">0 / 0</span>
      </div>
    `;

    this.elDot      = document.getElementById('sb-dot');
    this.elState    = document.getElementById('sb-state-label');
    this.elMessage  = document.getElementById('sb-message');
    this.elCmp      = document.getElementById('sb-cmp-val');
    this.elSwp      = document.getElementById('sb-swp-val');
    this.elStep     = document.getElementById('sb-step-val');
  }

  _setMessage(msg) {
    if (!this.elMessage) return;
    this.elMessage.textContent = msg;
    // Quick tick animation
    this.elMessage.classList.remove('status-tick');
    void this.elMessage.offsetWidth;
    this.elMessage.classList.add('status-tick');
  }

  _setVizState(s) {
    if (!this.elState || !this.elDot) return;

    const labels = {
      [VIZ_STATE.IDLE]:    'IDLE',
      [VIZ_STATE.RUNNING]: 'RUNNING',
      [VIZ_STATE.PAUSED]:  'PAUSED',
      [VIZ_STATE.DONE]:    'DONE',
    };

    const dotColors = {
      [VIZ_STATE.IDLE]:    'var(--ink-400)',
      [VIZ_STATE.RUNNING]: 'var(--green-600)',
      [VIZ_STATE.PAUSED]:  'var(--amber-500)',
      [VIZ_STATE.DONE]:    'var(--green-800)',
    };

    this.elState.textContent     = labels[s] ?? s.toUpperCase();
    this.elDot.style.background  = dotColors[s] ?? 'var(--ink-400)';
  }

  _updateCounters() {
    if (this.elCmp) this.elCmp.textContent = formatNumber(state.get('comparisons'));
    if (this.elSwp) this.elSwp.textContent = formatNumber(state.get('swaps'));
  }

  _updateStep() {
    if (!this.elStep) return;
    const cur   = state.get('stepIndex') ?? 0;
    const total = state.get('totalSteps') ?? 0;
    this.elStep.textContent = `${cur} / ${total}`;
  }
}
