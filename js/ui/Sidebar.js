
import { registry }   from '../core/AlgorithmRegistry.js';
import { ALGO_TYPES } from '../utils/constants.js';

const SECTION_LABELS = {
  [ALGO_TYPES.SORTING]:   'Sorting',
  [ALGO_TYPES.SEARCHING]: 'Searching',
  [ALGO_TYPES.GRAPH]:     'Graph',
  [ALGO_TYPES.TREE]:      'Tree',
};

const SIDEBAR_COMPLEXITY = {
  'bubble-sort':        'O(n²)',
  'selection-sort':     'O(n²)',
  'insertion-sort':     'O(n²)',
  'merge-sort':         'O(n log n)',
  'quick-sort':         'O(n log n)',
  'heap-sort':          'O(n log n)',
  'linear-search':      'O(n)',
  'binary-search':      'O(log n)',
  'bfs':                'O(V+E)',
  'dfs':                'O(V+E)',
  'dijkstra':           'O(V²)',
  'prim':               'O(E log V)',
  'kruskal':            'O(E log E)',   
  'topological-sort':   'O(V+E)',
  'bst':                'O(log n)',
  'inorder-traversal':  'O(n)',
  'preorder-traversal': 'O(n)',
  'postorder-traversal':'O(n)',
};

export class Sidebar {
  constructor(onSelect) {
    this.onSelect       = onSelect;
    this.container      = document.getElementById('sidebar');
    this.searchInput    = null;
    this._activeId      = null;
    this._render();
  }

  _render() {
    this.container.innerHTML = '';

    const searchWrap = document.createElement('div');
    searchWrap.className = 'sidebar-search';
    searchWrap.innerHTML = `
      <input
        class="sidebar-search-input"
        type="text"
        placeholder="search algorithms…"
        id="sidebar-search"
        autocomplete="off"
        spellcheck="false"
      />
    `;
    this.container.appendChild(searchWrap);

    this.searchInput = searchWrap.querySelector('#sidebar-search');
    this.searchInput.addEventListener('input', (e) => {
      this._renderItems(e.target.value.trim());
    });

    this._itemsContainer = document.createElement('div');
    this._itemsContainer.id = 'sidebar-items';
    this.container.appendChild(this._itemsContainer);

    this._renderItems('');

    const footer = document.createElement('div');
    footer.className = 'sidebar-footer';
    footer.innerHTML = `
      <div class="sidebar-footer-text">
        Algorithm Visualizer<br>
        19 algorithms · Canvas-based
      </div>
    `;
    this.container.appendChild(footer);
  }

  _renderItems(query) {
    this._itemsContainer.innerHTML = '';

    const results = registry.search(query);

    if (results.length === 0) {
      this._itemsContainer.innerHTML = `
        <div style="padding:16px;color:var(--ink-400);font-size:11px;">
          No algorithms match "${query}"
        </div>
      `;
      return;
    }

    if (query) {
      results.forEach(algo => this._addItem(this._itemsContainer, algo));
      return;
    }

    registry.types().forEach(type => {
      const algos = registry.byType(type);
      if (algos.length === 0) return;

      const section = document.createElement('div');
      section.className = 'sidebar-section';
      section.innerHTML = `
        <div class="sidebar-section-header" data-type="${type}">
          <span class="sidebar-section-label">${SECTION_LABELS[type] ?? type}</span>
          <svg class="sidebar-section-chevron" width="10" height="10" viewBox="0 0 10 10">
            <path d="M2 3.5 L5 6.5 L8 3.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="sidebar-items" data-section="${type}"></div>
      `;
      this._itemsContainer.appendChild(section);

      const sectionHeader = section.querySelector('.sidebar-section-header');
      const itemsList     = section.querySelector('.sidebar-items');

      sectionHeader.addEventListener('click', () => {
        const collapsed = itemsList.classList.toggle('collapsed');
        sectionHeader.classList.toggle('collapsed', collapsed);
      });

      algos.forEach(algo => this._addItem(itemsList, algo));
    });
  }

  _addItem(parent, algo) {
    const item = document.createElement('div');
    item.className  = 'algo-item';
    item.dataset.id = algo.id;

    if (algo.id === this._activeId) item.classList.add('active');

    const complexity = SIDEBAR_COMPLEXITY[algo.id] ?? '';

    item.innerHTML = `
      <span class="algo-item-name">${algo.name}</span>
      <span class="algo-item-complexity">${complexity}</span>
    `;

    item.addEventListener('click', () => {
      this.setActive(algo.id);
      this.onSelect(algo.id);
    });

    parent.appendChild(item);
  }

  setActive(id) {
    this._activeId = id;
    this.container.querySelectorAll('.algo-item').forEach(el => {
      el.classList.toggle('active', el.dataset.id === id);
    });
  }
}
