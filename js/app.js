
import { state }            from './core/StateManager.js';
import { registry }         from './core/AlgorithmRegistry.js';
import { AnimationEngine }  from './core/AnimationEngine.js';
import { EventQueue }       from './core/EventQueue.js';

import { CanvasManager }    from './visualizer/CanvasManager.js';
import { ArrayRenderer }    from './visualizer/ArrayRenderer.js';
import { GraphRenderer }    from './visualizer/GraphRenderer.js';
import { TreeRenderer }     from './visualizer/TreeRenderer.js';

import { Sidebar }          from './ui/Sidebar.js';
import { Controls }         from './ui/Controls.js';
import { Statistics }       from './ui/Statistics.js';
import { ComplexityPanel }  from './ui/ComplexityPanel.js';
import { PseudocodePanel }  from './ui/PseudocodePanel.js';
import { StatusBar }        from './ui/StatusBar.js';

import { generateArray }    from './generators/arrayGenerator.js';
import { generateGraph }    from './generators/graphGenerator.js';
import { generateTree }     from './generators/treeGenerator.js';

import { ALGO_TYPES, VIZ_STATE } from './utils/constants.js';

let currentAlgoId    = null;
let currentPreset    = 'random';
let graphType        = 'cyclic';
let customArray      = null;
let customGraph      = null;
let customTreeValues = null;
let queue            = new EventQueue();
let activeRenderer   = null;

let zoomScale   = 1.0;
const ZOOM_MIN  = 0.3;
const ZOOM_MAX  = 3.0;
const ZOOM_STEP = 0.15;

const canvas = document.getElementById('visualizer-canvas');
const cm     = new CanvasManager(canvas);

const arrayRenderer = new ArrayRenderer(cm);
const graphRenderer = new GraphRenderer(cm);
const treeRenderer  = new TreeRenderer(cm);

const engine = new AnimationEngine();

engine.onStep((event) => {
  if (event?.type === 'pseudocode') {
    state.set('pseudocodeLine', event.payload.line);
  } else if (event?.type === 'message') {
    state.set('statusMessage', event.payload.text);
  }
});

const sidebar         = new Sidebar(onAlgoSelect);
const controls        = new Controls(engine);
const statistics      = new Statistics();
const complexityPanel = new ComplexityPanel();
const pseudocodePanel = new PseudocodePanel();
const statusBar       = new StatusBar();

cm.observe(() => {
  activeRenderer?.render?.();
});


function applyZoom() {
  const wrapper = document.getElementById('canvas-zoom-wrapper');
  if (!wrapper) return;
  wrapper.style.transform       = `scale(${zoomScale})`;
  wrapper.style.transformOrigin = 'top left';
  const label = document.getElementById('zoom-label');
  if (label) label.textContent = Math.round(zoomScale * 100) + '%';
}

function zoomIn()    { zoomScale = Math.min(ZOOM_MAX, +(zoomScale + ZOOM_STEP).toFixed(2)); applyZoom(); }
function zoomOut()   { zoomScale = Math.max(ZOOM_MIN, +(zoomScale - ZOOM_STEP).toFixed(2)); applyZoom(); }
function zoomReset() { zoomScale = 1.0; applyZoom(); }


let rightPanelVisible = true;

const PANEL_SVG = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
  <rect x="1" y="1" width="10" height="10" rx="1" stroke="currentColor" stroke-width="1.2"/>
  <line x1="8" y1="1" x2="8" y2="11" stroke="currentColor" stroke-width="1.2"/>
</svg>`;

function toggleRightPanel() {
  rightPanelVisible = !rightPanelVisible;

  const panel = document.getElementById('right-panel');
  const app   = document.getElementById('app');
  const btn   = document.getElementById('btn-toggle-panel');

  if (rightPanelVisible) {
    panel.style.display           = '';
    app.style.gridTemplateColumns = 'var(--sidebar-width) 1fr var(--right-panel-width)';
    app.style.gridTemplateAreas   = '"header header header" "sidebar main panel" "status status status"';
    if (btn) btn.innerHTML = PANEL_SVG + ' Hide Panel';
  } else {
    panel.style.display           = 'none';
    app.style.gridTemplateColumns = 'var(--sidebar-width) 1fr';
    app.style.gridTemplateAreas   = '"header header" "sidebar main" "status status"';
    if (btn) btn.innerHTML = PANEL_SVG + ' Show Panel';
  }

  setTimeout(() => {
    cm.forceRefit();
    activeRenderer?.render?.();
  }, 80);
}

function showInputPanel(algoType) {
  const panel = document.getElementById('input-panel');
  if (!panel) return;

  if (algoType === ALGO_TYPES.SORTING || algoType === ALGO_TYPES.SEARCHING) {
    panel.innerHTML = `
      <div class="input-panel-inner">
        <span class="input-panel-label">Custom array</span>
        <input class="input-text" id="user-array-input" type="text"
          placeholder="e.g. 5, 3, 8, 1, 9, 2  (numbers 1–999)"
          style="flex:1;min-width:180px;" />
        <button class="btn btn-ghost btn-sm" id="btn-apply-input">Apply</button>
        <button class="btn btn-ghost btn-sm" id="btn-random-input">Random</button>
        <span class="input-error" id="input-error"></span>
      </div>`;
    panel.style.display = 'flex';
    _bindArrayInput();

  } else if (algoType === ALGO_TYPES.GRAPH) {
    panel.innerHTML = `
      <div class="input-panel-inner">
        <span class="input-panel-label">Adjacency list</span>
        <input class="input-text" id="user-graph-input" type="text"
          placeholder="e.g.  0:1,2  1:2,3  2:4   (node:neighbor,neighbor)"
          style="flex:1;min-width:260px;" />
        <button class="btn btn-ghost btn-sm" id="btn-apply-input">Apply</button>
        <button class="btn btn-ghost btn-sm" id="btn-random-input">Random</button>
        <span class="input-error" id="input-error"></span>
      </div>`;
    panel.style.display = 'flex';
    _bindGraphInput();

  } else if (algoType === ALGO_TYPES.TREE) {
    panel.innerHTML = `
      <div class="input-panel-inner">
        <span class="input-panel-label">BST values</span>
        <input class="input-text" id="user-tree-input" type="text"
          placeholder="e.g. 50, 30, 70, 20, 40  (max 20, inserted in order)"
          style="flex:1;min-width:260px;" />
        <button class="btn btn-ghost btn-sm" id="btn-apply-input">Apply</button>
        <button class="btn btn-ghost btn-sm" id="btn-random-input">Random</button>
        <span class="input-error" id="input-error"></span>
      </div>`;
    panel.style.display = 'flex';
    _bindTreeInput();

  } else {
    panel.style.display = 'none';
  }
}

function showError(msg) {
  const el = document.getElementById('input-error');
  if (el) { el.textContent = msg; el.style.display = 'inline'; }
}

function clearError() {
  const el = document.getElementById('input-error');
  if (el) { el.textContent = ''; el.style.display = 'none'; }
}

function _bindArrayInput() {
  document.getElementById('btn-apply-input')?.addEventListener('click', () => {
    const raw    = document.getElementById('user-array-input')?.value ?? '';
    const result = _parseArray(raw);
    if (result.error) { showError(result.error); return; }
    clearError();
    customArray = result.data;
    setupAndRun(currentAlgoId);
  });

  document.getElementById('btn-random-input')?.addEventListener('click', () => {
    clearError();
    customArray = null;
    document.getElementById('user-array-input').value = '';
    setupAndRun(currentAlgoId);
  });
}

function _parseArray(raw) {
  if (!raw.trim()) return { error: 'Enter at least one number.' };
  const parts = raw.split(/[\s,]+/).filter(Boolean);
  const nums  = parts.map(Number);
  if (nums.some(isNaN))             return { error: 'Only numbers, separated by commas.' };
  if (nums.length < 2)              return { error: 'Enter at least 2 values.' };
  if (nums.length > 120)            return { error: 'Max 120 values.' };
  if (nums.some(n => n < 1 || n > 999)) return { error: 'Values must be 1–999.' };
  return { data: nums };
}

function _bindGraphInput() {
  document.getElementById('btn-apply-input')?.addEventListener('click', () => {
    const raw    = document.getElementById('user-graph-input')?.value ?? '';
    const result = _parseAdjacencyList(raw);
    if (result.error) { showError(result.error); return; }
    clearError();
    customGraph = result.data;
    setupAndRun(currentAlgoId);
  });

  document.getElementById('btn-random-input')?.addEventListener('click', () => {
    clearError();
    customGraph = null;
    document.getElementById('user-graph-input').value = '';
    setupAndRun(currentAlgoId);
  });
}

function _parseAdjacencyList(raw) {
  if (!raw.trim()) return { error: 'Enter an adjacency list.' };

  const nodeSet = new Set();
  const edges   = [];
  const edgeSet = new Set();
  const tokens  = raw.trim().split(/\s+/);

  for (const token of tokens) {
    if (!token.includes(':')) return { error: `Bad token "${token}". Use  node:n1,n2` };
    const colonIdx = token.indexOf(':');
    const from     = token.slice(0, colonIdx).trim();
    const rest     = token.slice(colonIdx + 1).trim();
    if (!from) return { error: 'Node label cannot be empty.' };
    nodeSet.add(from);

    if (rest) {
      for (const to of rest.split(',').map(s => s.trim()).filter(Boolean)) {
        nodeSet.add(to);
        const key = [from, to].sort().join('-');
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push({ from, to });
        }
      }
    }
  }

  if (nodeSet.size < 2)  return { error: 'Need at least 2 nodes.' };
  if (nodeSet.size > 15) return { error: 'Max 15 nodes.' };

  const nodeArr = [...nodeSet];
  const idMap   = new Map(nodeArr.map((label, i) => [label, i]));
  const nodes   = nodeArr.map((label, i) => ({ id: i, label }));
  const numEdges = edges.map(e => ({
    from: idMap.get(e.from), to: idMap.get(e.to),
    directed: false, weight: undefined,
  }));

  return { data: { nodes, edges: numEdges } };
}

function _bindTreeInput() {
  document.getElementById('btn-apply-input')?.addEventListener('click', () => {
    const raw    = document.getElementById('user-tree-input')?.value ?? '';
    const result = _parseArray(raw);
    if (result.error) { showError(result.error); return; }
    if (result.data.length > 20) { showError('Max 20 values for tree.'); return; }
    clearError();
    customTreeValues = result.data;
    setupAndRun(currentAlgoId);
  });

  document.getElementById('btn-random-input')?.addEventListener('click', () => {
    clearError();
    customTreeValues = null;
    document.getElementById('user-tree-input').value = '';
    setupAndRun(currentAlgoId);
  });
}

async function onAlgoSelect(algoId) {
  if (currentAlgoId === algoId) return;

  engine.reset();
  currentAlgoId    = algoId;
  customArray      = null;
  customGraph      = null;
  customTreeValues = null;
  state.set('currentAlgo', algoId);

  const algoEntry = registry.get(algoId);
  const algoName  = algoEntry?.name ?? algoId;

  const headerEl = document.getElementById('header-algo-name');
  if (headerEl) headerEl.textContent = algoName;

  const isArrayAlgo = algoEntry?.type === ALGO_TYPES.SORTING || algoEntry?.type === ALGO_TYPES.SEARCHING;
  const isGraphAlgo = algoEntry?.type === ALGO_TYPES.GRAPH;
  const isTopoSort  = algoId === 'topological-sort';

  const sizeCtrl    = document.getElementById('size-control');
  const presetCtrl  = document.getElementById('preset-controls');
  const graphCtrl   = document.getElementById('graph-controls');
  if (sizeCtrl)   sizeCtrl.style.display   = isArrayAlgo ? 'flex' : 'none';
  if (presetCtrl) presetCtrl.style.display = isArrayAlgo ? 'flex' : 'none';
  if (graphCtrl)  graphCtrl.style.display  = (isGraphAlgo && !isTopoSort) ? 'flex' : 'none';

  showInputPanel(algoEntry?.type);

  const emptyState = document.getElementById('canvas-empty');
  if (emptyState) emptyState.style.display = 'none';

  complexityPanel.render(algoId);
  pseudocodePanel.load(algoId);
  state.set('statusMessage', `Loaded: ${algoName}`);

  await setupAndRun(algoId);
}

async function setupAndRun(algoId) {
  const algoEntry = registry.get(algoId);
  if (!algoEntry) return;

  engine.reset();
  state.resetStats();
  queue.clear();

  const mod = await registry.load(algoId);

  if (algoEntry.type === ALGO_TYPES.SORTING || algoEntry.type === ALGO_TYPES.SEARCHING) {
    const size = state.get('arraySize');
    const arr  = customArray ?? generateArray(size, currentPreset);

    activeRenderer = arrayRenderer;
    engine.attach(queue, arrayRenderer);
    arrayRenderer.init(arr);
    mod.run([...arr], queue);
  }

  else if (algoEntry.type === ALGO_TYPES.GRAPH) {
    let type = 'weighted';
    if (algoId === 'topological-sort') type = 'dag';
    else if (graphType === 'acyclic')  type = 'dag';

    const graph = customGraph ?? generateGraph(8, type);

    activeRenderer = graphRenderer;
    engine.attach(queue, graphRenderer);
    graphRenderer.init(graph);
    mod.run(graph, queue, 0);
  }

  else if (algoEntry.type === ALGO_TYPES.TREE) {
    let nodeList, treeObj, values;

    if (customTreeValues) {
      const built = _buildTreeFromValues(customTreeValues);
      nodeList = built.nodeList;
      treeObj  = built.treeObj;
      values   = customTreeValues;
    } else {
      const gen = generateTree(11);
      nodeList  = gen.nodeList;
      treeObj   = gen.treeObj;
      values    = gen.values;
    }

    activeRenderer = treeRenderer;
    engine.attach(queue, treeRenderer);
    treeRenderer.init(nodeList);

    if (algoId === 'bst') {
      mod.run(null, queue, values, values[0]);
    } else {
      mod.run(treeObj, queue);
    }
  }

  state.set('totalSteps', queue.length);
  state.set('vizState', VIZ_STATE.IDLE);
  state.set('statusMessage', 'Ready — press Play or Step.');
}


function _buildTreeFromValues(values) {
  let idCounter = 0;

  function makeNode(val) {
    return { id: idCounter++, val, left: null, right: null };
  }
  function insertBST(root, val) {
    if (!root) return makeNode(val);
    if (val < root.val) root.left  = insertBST(root.left,  val);
    else                root.right = insertBST(root.right, val);
    return root;
  }
  let root = null;
  for (const v of values) root = insertBST(root, v);

  let rank = 0;
  const xByNode = new Map();
  function assignRanks(node) {
    if (!node) return;
    assignRanks(node.left);
    xByNode.set(node.id, rank++);
    assignRanks(node.right);
  }
  assignRanks(root);

  const total    = xByNode.size;
  const nodeList = [];
  function buildList(node, depth, parentId) {
    if (!node) return;
    const x = xByNode.get(node.id) - (total - 1) / 2;  // center at 0
    nodeList.push({ id: node.id, val: node.val, depth, x, parentId });
    buildList(node.left,  depth + 1, node.id);
    buildList(node.right, depth + 1, node.id);
  }
  buildList(root, 0, null);

  return { nodeList, treeObj: { root } };
}

document.addEventListener('preset-change', (e) => {
  currentPreset = e.detail.preset;
  customArray   = null;
  if (currentAlgoId) setupAndRun(currentAlgoId);
});

document.getElementById('btn-generate')?.addEventListener('click', () => {
  customArray      = null;
  customGraph      = null;
  customTreeValues = null;
  
  ['user-array-input', 'user-graph-input', 'user-tree-input'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  clearError();
  if (currentAlgoId) setupAndRun(currentAlgoId);
});

document.getElementById('size-slider')?.addEventListener('change', () => {
  if (currentAlgoId) setupAndRun(currentAlgoId);
});

document.getElementById('toggle-values')?.addEventListener('change', (e) => {
  state.set('showValues', e.target.checked);
  activeRenderer?.render?.();
});

document.querySelectorAll('[data-graph-type]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-graph-type]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    graphType   = btn.dataset.graphType;
    customGraph = null;
    if (currentAlgoId) setupAndRun(currentAlgoId);
  });
});

document.querySelectorAll('.panel-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.panel-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel-tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`tab-${target}`)?.classList.add('active');
  });
});

document.getElementById('btn-zoom-in')?.addEventListener('click',    zoomIn);
document.getElementById('btn-zoom-out')?.addEventListener('click',   zoomOut);
document.getElementById('btn-zoom-reset')?.addEventListener('click', zoomReset);

document.getElementById('canvas-container')?.addEventListener('wheel', (e) => {
  e.preventDefault();
  e.deltaY < 0 ? zoomIn() : zoomOut();
}, { passive: false });

document.getElementById('btn-toggle-panel')?.addEventListener('click', toggleRightPanel);


state.set('statusMessage', 'Select an algorithm from the sidebar to begin.');