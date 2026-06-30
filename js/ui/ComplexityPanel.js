
import { ALGO_INFO } from '../data/algorithmInfo.js';

export class ComplexityPanel {
  constructor() {
    this.container = document.getElementById('complexity-panel');
  }

  render(algoId) {
    if (!this.container) return;

    const info = ALGO_INFO[algoId];
    if (!info) {
      this.container.innerHTML = `
        <div style="padding:16px;color:var(--text-muted);font-size:11px;">
          Select an algorithm to see complexity info.
        </div>
      `;
      return;
    }

    const { complexity, stable, inPlace, tags, description } = info;

    const tagsHtml = (tags ?? []).map(t =>
      `<span class="badge badge-green">${t}</span>`
    ).join('');

    const rows = [
      { label: 'Best case',    ...complexity.best },
      { label: 'Average case', ...complexity.average },
      { label: 'Worst case',   ...complexity.worst },
      { label: 'Space',        ...complexity.space },
    ];

    const rowsHtml = rows.map(r => `
      <div class="complexity-entry">
        <span class="complexity-entry-label">${r.label}</span>
        <span class="complexity-entry-value ${r.cls ?? ''}">${r.val}</span>
      </div>
    `).join('');

    this.container.innerHTML = `
      <div class="algo-info-wrap">
        <div class="algo-info-name">${info.name}</div>
        <div class="algo-info-desc">${description}</div>
        <div class="algo-info-tags">${tagsHtml}</div>
      </div>
      <div style="border-top:1px solid var(--border-base);">
        <div class="complexity-table">${rowsHtml}</div>
      </div>
    `;
  }

  clear() {
    if (!this.container) return;
    this.container.innerHTML = `
      <div style="padding:16px;color:var(--text-muted);font-size:11px;">
        Select an algorithm to see complexity info.
      </div>
    `;
  }
}
