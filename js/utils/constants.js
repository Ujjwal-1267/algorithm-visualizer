
export const ALGO_TYPES = {
  SORTING:   'sorting',
  SEARCHING: 'searching',
  GRAPH:     'graph',
  TREE:      'tree',
};

export const VIZ_STATE = {
  IDLE:     'idle',
  RUNNING:  'running',
  PAUSED:   'paused',
  DONE:     'done',
};

export const ELEMENT_STATE = {
  DEFAULT:  'default',
  COMPARE:  'compare',
  SWAP:     'swap',
  SORTED:   'sorted',
  PIVOT:    'pivot',
  FOUND:    'found',
  CURRENT:  'current',
  VISITED:  'visited',
  PATH:     'path',
  INACTIVE: 'inactive',
};

export const EVENT_TYPE = {
  COMPARE:    'compare',
  SWAP:       'swap',
  SET:        'set',
  MARK:       'mark',
  UNMARK:     'unmark',
  HIGHLIGHT:  'highlight',
  VISIT:      'visit',
  FOUND:      'found',
  DONE:       'done',
  MESSAGE:    'message',
  PSEUDOCODE: 'pseudocode',
};

export const SPEED_PRESETS = {
  1:  2000,
  2:  1000,
   3: 500,
  4:  200,
  5:  80,
  6:  30,
  7:  10,
  8:  4,
  9:  2,
  10: 1,
};

export const DEFAULT_ARRAY_SIZE   = 40;
export const MIN_ARRAY_SIZE       = 5;
export const MAX_ARRAY_SIZE       = 120;
export const DEFAULT_SPEED        = 5;
export const MIN_ARRAY_VALUE      = 4;
export const MAX_ARRAY_VALUE      = 100;

export const BAR_GAP_PX           = 2;
export const BAR_MIN_WIDTH_PX     = 3;
export const BAR_BORDER_RADIUS    = 2;

export const GRAPH_NODE_RADIUS    = 20;
export const GRAPH_FONT_SIZE      = 12;
export const TREE_NODE_RADIUS     = 18;
export const TREE_LEVEL_HEIGHT    = 70;