
import { PSEUDOCODE }  from '../data/pseudocode.js';
import { state }        from '../core/StateManager.js';

export class PseudocodePanel {
  constructor() {
    this.container = document.getElementById('pseudocode-panel');
    this._algoId   = null;
    this._lines    = [];

    state.on('change:pseudocodeLine', ({ value }) => this._highlight(value));
  }

  load(algoId) {
    this._algoId = algoId;
    const lines  = PSEUDOCODE[algoId] ?? [];
    this._lines  = lines;
    this._renderLines(lines);
  }

  _renderLines(lines) {
    if (!this.container) return;

    if (lines.length === 0) {
      this.container.innerHTML = `
        <div style="padding:16px;color:var(--text-muted);font-size:11px;">
          No pseudocode available.
        </div>
      `;
      return;
    }

    const html = lines.map((text, i) => {
      const indent = text.match(/^\s*/)[0].length;
      const padLeft = indent * 8; 

      return `
        <div class="pseudo-line" id="pseudo-line-${i}" style="padding-left:${padLeft + 8}px">
          <span class="pseudo-line-num">${i + 1}</span>
          <span class="pseudo-line-text">${this._colorize(text.trimStart())}</span>
        </div>
      `;
    }).join('');

    this.container.innerHTML = `<div class="pseudocode-wrap">${html}</div>`;
  }

  _highlight(lineIndex) {
    if (!this.container) return;

    this.container.querySelectorAll('.pseudo-line').forEach(el => {
      el.classList.remove('highlighted');
    });

    if (lineIndex < 0) return;

    const target = document.getElementById(`pseudo-line-${lineIndex}`);
    if (!target) return;

    target.classList.add('highlighted');

    target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  clear() {
    if (this.container) this.container.innerHTML = '';
    this._lines  = [];
    this._algoId = null;
  }

  _colorize(text) {
    text = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    text = text.replace(/(\/\/.*$)/g,
      '<span class="pseudo-cmt">$1</span>');

    const keywords = [
      'procedure','for','while','if','else','return',
      'to','downto','and','or','not','in','of',
    ];
    keywords.forEach(kw => {
      const re = new RegExp(`\\b(${kw})\\b`, 'g');
      text = text.replace(re, '<span class="pseudo-kw">$1</span>');
    });

    text = text.replace(/\b(\d+)\b/g, '<span class="pseudo-num">$1</span>');

    return text;
  }
}
