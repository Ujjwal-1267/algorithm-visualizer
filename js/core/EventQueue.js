
import { EVENT_TYPE } from '../utils/constants.js';

export class EventQueue {
  constructor() {
    this._events = [];
    this._cursor = 0;
  }

  get length() { return this._events.length; }

  get cursor() { return this._cursor; }

  get exhausted() { return this._cursor >= this._events.length; }

  reset() { this._cursor = 0; }

  clear() {
    this._events = [];
    this._cursor = 0;
  }

  push(type, payload = {}) {
    this._events.push({ type, payload, id: this._events.length });
  }

  peek() {
    return this._events[this._cursor] ?? null;
  }

  next() {
    if (this.exhausted) return null;
    return this._events[this._cursor++];
  }

  prev() {
    if (this._cursor > 0) this._cursor--;
    return this._events[this._cursor] ?? null;
  }

  seekTo(index) {
    this._cursor = Math.min(Math.max(0, index), this._events.length);
  }

  slice(start, end) {
    return this._events.slice(start, end);
  }

  all() {
    return [...this._events];
  }

  compare(indices, msg = '') {
    this.push(EVENT_TYPE.COMPARE, { indices, msg });
  }

  swap(i, j) {
    this.push(EVENT_TYPE.SWAP, { i, j });
  }

  set(index, value) {
    this.push(EVENT_TYPE.SET, { index, value });
  }

  mark(indices, state) {
    this.push(EVENT_TYPE.MARK, { indices: [].concat(indices), state });
  }

  unmark(indices) {
    this.push(EVENT_TYPE.UNMARK, { indices: [].concat(indices) });
  }

  highlight(indices) {
    this.push(EVENT_TYPE.HIGHLIGHT, { indices: [].concat(indices) });
  }

  visit(nodeId, msg = '') {
    this.push(EVENT_TYPE.VISIT, { nodeId, msg });
  }

  found(index, msg = '') {
    this.push(EVENT_TYPE.FOUND, { index, msg });
  }

  done(msg = '') {
    this.push(EVENT_TYPE.DONE, { msg });
  }

  message(text) {
    this.push(EVENT_TYPE.MESSAGE, { text });
  }

  pseudocode(line) {
    this.push(EVENT_TYPE.PSEUDOCODE, { line });
  }
}