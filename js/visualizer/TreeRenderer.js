
import { ELEMENT_STATE, EVENT_TYPE } from '../utils/constants.js';
import { getVizColors } from '../utils/colors.js';
import { state } from '../core/StateManager.js';

const NODE_R   = 20;  
const PAD_X    = 50;   
const PAD_Y    = 40;   

export class TreeRenderer {
  constructor(cm) {
    this.cm          = cm;
    this._nodes      = [];
    this._nodeStates = new Map();
    this._colors     = null;
    this._dirty      = true;
  }

  init(nodeList) {
    this._nodes      = nodeList;
    this._nodeStates.clear();
    this._colors     = getVizColors();
    this._dirty      = true;
    this.render();
  }

  applyEvent(event) {
    const { type, payload } = event;
    switch (type) {
      case EVENT_TYPE.MARK:
        [].concat(payload.indices).forEach(id => this._nodeStates.set(id, payload.state));
        break;
      case EVENT_TYPE.COMPARE:
        state.incrementComparisons();
        break;
      case EVENT_TYPE.FOUND:
        this._nodeStates.set(payload.index, ELEMENT_STATE.FOUND);
        break;
    }
    this._dirty = true;
    this.render();
  }

  reset() {
    this._nodeStates.clear();
    this._dirty = true;
    this.render();
  }

  render() {
    if (!this._dirty || !this._nodes.length) return;
    this._dirty = false;

    const { cm } = this;
    const ctx    = cm.ctx;
    const W      = cm.width;
    const H      = cm.height;

    if (W === 0 || H === 0) return;

    const colors = this._colors ?? getVizColors();
    const bg     = getComputedStyle(document.documentElement)
                     .getPropertyValue('--bg-base').trim();
    cm.clear(bg);

    const xs     = this._nodes.map(n => n.x);
    const depths = this._nodes.map(n => n.depth);
    const minX   = Math.min(...xs);
    const maxX   = Math.max(...xs);
    const maxD   = Math.max(...depths);

    const rangeX = maxX - minX || 1;
    const rangeD = maxD        || 1;

    const drawW  = W - PAD_X * 2;
    const drawH  = H - PAD_Y * 2;

    const xStep  = drawW / rangeX;

    const yStep  = Math.min(drawH / rangeD, 90);

    const posMap = new Map();
    this._nodes.forEach(node => {
      const px = PAD_X + (node.x - minX) * xStep;
      const py = PAD_Y + node.depth * yStep;
      posMap.set(node.id, { x: px, y: py });
    });

    const edgeColor = getComputedStyle(document.documentElement)
                        .getPropertyValue('--cream-300').trim();
    for (const node of this._nodes) {
      if (node.parentId == null) continue;
      const from = posMap.get(node.parentId);
      const to   = posMap.get(node.id);
      if (!from || !to) continue;

      ctx.beginPath();
      ctx.moveTo(from.x, from.y + NODE_R);
      ctx.lineTo(to.x,   to.y   - NODE_R);
      ctx.strokeStyle = edgeColor;
      ctx.lineWidth   = 1.5;
      ctx.stroke();
    }

    const white = getComputedStyle(document.documentElement)
                    .getPropertyValue('--cream-50').trim();

    for (const node of this._nodes) {
      const pos   = posMap.get(node.id);
      if (!pos) continue;

      const ns    = this._nodeStates.get(node.id) ?? ELEMENT_STATE.DEFAULT;
      const color = colors[ns] ?? colors[ELEMENT_STATE.DEFAULT];

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, NODE_R, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.strokeStyle = white;
      ctx.lineWidth   = 2;
      ctx.stroke();

      ctx.fillStyle    = white;
      ctx.font         = `700 11px 'JetBrains Mono', monospace`;
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.val, pos.x, pos.y);
    }
  }
}