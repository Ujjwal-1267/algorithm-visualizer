
import { ELEMENT_STATE, EVENT_TYPE, GRAPH_NODE_RADIUS, GRAPH_FONT_SIZE } from '../utils/constants.js';
import { getVizColors } from '../utils/colors.js';
import { state } from '../core/StateManager.js';

export class GraphRenderer {
  constructor(cm) {
    this.cm      = cm;
    this._graph  = null;
    this._nodeStates  = new Map();
    this._edgeStates  = new Map();  
    this._positions   = new Map();  
    this._colors = null;
    this._dirty  = true;
  }

  init(graph) {
    this._graph = graph;
    this._nodeStates.clear();
    this._edgeStates.clear();
    this._colors = getVizColors();
    this._layout();
    this._dirty = true;
    this.render();
  }

  applyEvent(event) {
    const { type, payload } = event;
    switch (type) {
      case EVENT_TYPE.VISIT:
        this._nodeStates.set(payload.nodeId, ELEMENT_STATE.VISITED);
        break;
      case EVENT_TYPE.MARK:
        [].concat(payload.indices).forEach(id => this._nodeStates.set(id, payload.state));
        break;
      case EVENT_TYPE.COMPARE:
        state.incrementComparisons();
        break;
      case 'edge':
        this._edgeStates.set(`${payload.from}-${payload.to}`, payload.state);
        break;
      case EVENT_TYPE.DONE:
        break;
    }
    this._dirty = true;
    this.render();
  }

  reset() {
    this._nodeStates.clear();
    this._edgeStates.clear();
    this._dirty = true;
    this.render();
  }

  render() {
    if (!this._dirty || !this._graph) return;
    this._dirty = false;

    const { cm } = this;
    const ctx    = cm.ctx;
    const bg     = getComputedStyle(document.documentElement).getPropertyValue('--bg-base').trim();
    cm.clear(bg);

    const colors = this._colors ?? getVizColors();

    for (const edge of this._graph.edges) {
      const from = this._positions.get(edge.from);
      const to   = this._positions.get(edge.to);
      if (!from || !to) continue;

      const key   = `${edge.from}-${edge.to}`;
      const revKey = `${edge.to}-${edge.from}`;
      const eState = this._edgeStates.get(key) ?? this._edgeStates.get(revKey);

      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.strokeStyle = eState === ELEMENT_STATE.PATH
        ? colors[ELEMENT_STATE.PATH]
        : getComputedStyle(document.documentElement).getPropertyValue('--cream-300').trim();
      ctx.lineWidth = eState === ELEMENT_STATE.PATH ? 3 : 1.5;
      ctx.stroke();

      if (edge.weight !== undefined) {
        const mx = (from.x + to.x) / 2;
        const my = (from.y + to.y) / 2;
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink-400').trim();
        ctx.font = `400 10px 'JetBrains Mono', monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(edge.weight, mx, my - 8);
      }

      if (edge.directed) {
        this._drawArrow(ctx, from, to);
      }
    }

    for (const node of this._graph.nodes) {
      const pos = this._positions.get(node.id);
      if (!pos) continue;

      const ns = this._nodeStates.get(node.id) ?? ELEMENT_STATE.DEFAULT;
      const color = colors[ns] ?? colors[ELEMENT_STATE.DEFAULT];

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, GRAPH_NODE_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--cream-50').trim();
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--cream-50').trim();
      ctx.font = `700 ${GRAPH_FONT_SIZE}px 'JetBrains Mono', monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label ?? node.id, pos.x, pos.y);
    }
  }


  _layout() {
    const nodes = this._graph.nodes;
    const n     = nodes.length;
    const W     = this.cm.width;
    const H     = this.cm.height;
    const cx    = W / 2;
    const cy    = H / 2;
    const r     = Math.min(W, H) * 0.36;

    nodes.forEach((node, i) => {
      const angle = (2 * Math.PI * i / n) - Math.PI / 2;
      this._positions.set(node.id, {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
      });
    });
  }

  _drawArrow(ctx, from, to) {
    const angle  = Math.atan2(to.y - from.y, to.x - from.x);
    const tX     = to.x - GRAPH_NODE_RADIUS * Math.cos(angle);
    const tY     = to.y - GRAPH_NODE_RADIUS * Math.sin(angle);
    const aLen   = 10;
    const aAngle = Math.PI / 7;

    ctx.beginPath();
    ctx.moveTo(tX, tY);
    ctx.lineTo(
      tX - aLen * Math.cos(angle - aAngle),
      tY - aLen * Math.sin(angle - aAngle)
    );
    ctx.moveTo(tX, tY);
    ctx.lineTo(
      tX - aLen * Math.cos(angle + aAngle),
      tY - aLen * Math.sin(angle + aAngle)
    );
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink-400').trim();
    ctx.lineWidth   = 1.5;
    ctx.stroke();
  }
}