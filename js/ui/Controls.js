
import { state }           from '../core/StateManager.js';
import { VIZ_STATE }       from '../utils/constants.js';

export class Controls {
  /**
   * @param {AnimationEngine} engine
   */
  constructor(engine) {
    this.engine = engine;

    this.btnPlay    = document.getElementById('btn-play');
    this.btnPause   = document.getElementById('btn-pause');
    this.btnStep    = document.getElementById('btn-step');
    this.btnBack    = document.getElementById('btn-back');
    this.btnReset   = document.getElementById('btn-reset');
    this.btnGenerate= document.getElementById('btn-generate');

    this.speedSlider = document.getElementById('speed-slider');
    this.speedVal    = document.getElementById('speed-val');
    this.sizeSlider  = document.getElementById('size-slider');
    this.sizeVal     = document.getElementById('size-val');

    this.presetBtns = document.querySelectorAll('[data-preset]');

    this._bind();
    this._syncButtons();

    state.on('change:vizState', () => this._syncButtons());
  }

  _bind() {
    this.btnPlay?.addEventListener('click', () => this.engine.play());
    this.btnPause?.addEventListener('click', () => this.engine.pause());
    this.btnStep?.addEventListener('click', () => this.engine.stepForward());
    this.btnBack?.addEventListener('click', () => this.engine.stepBack());
    this.btnReset?.addEventListener('click', () => this.engine.reset());

    this.speedSlider?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      state.set('speed', v);
      if (this.speedVal) this.speedVal.textContent = v;
    });

    this.sizeSlider?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      state.set('arraySize', v);
      if (this.sizeVal) this.sizeVal.textContent = v;
    });

    this.presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.presetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.dispatchEvent(new CustomEvent('preset-change', {
          detail: { preset: btn.dataset.preset }
        }));
      });
    });
  }

  _syncButtons() {
    const s       = state.get('vizState');
    const running = s === VIZ_STATE.RUNNING;
    const idle    = s === VIZ_STATE.IDLE;
    const done    = s === VIZ_STATE.DONE;

    if (this.btnPlay)  this.btnPlay.disabled  = running || done;
    if (this.btnPause) this.btnPause.disabled = !running;
    if (this.btnStep)  this.btnStep.disabled  = running || done;
    if (this.btnBack)  this.btnBack.disabled  = running || idle;
    if (this.btnReset) this.btnReset.disabled = idle;

    this.btnPlay?.classList.toggle('active', running);
    this.btnPause?.classList.toggle('active', s === VIZ_STATE.PAUSED);
  }
}
