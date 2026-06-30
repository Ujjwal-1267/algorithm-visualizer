
export class CanvasManager {
  constructor(canvas) {
    this.canvas  = canvas;
    this._ctx    = canvas.getContext('2d');
    this._dpr    = window.devicePixelRatio || 1;
    this._width  = 0;
    this._height = 0;
    this._resizeObserver = null;
  }

  get width()  { return this._width; }
  get height() { return this._height; }
  get ctx()    { return this._ctx; }

  _getContainer() {
    return document.getElementById('canvas-container') || this.canvas.parentElement;
  }

  fit(force = false) {
    const container = this._getContainer();
    const rect = container.getBoundingClientRect();
    const w    = Math.floor(rect.width);
    const h    = Math.floor(rect.height);
    const dpr  = this._dpr;

    if (!force && this._width === w && this._height === h) return false;

    this._width  = w;
    this._height = h;

    this.canvas.width        = w * dpr;
    this.canvas.height       = h * dpr;
    this.canvas.style.width  = `${w}px`;
    this.canvas.style.height = `${h}px`;

    this._ctx.scale(dpr, dpr);

    return true;
  }

  observe(onResize) {
    this._resizeObserver = new ResizeObserver(() => {
      const changed = this.fit();
      if (changed) onResize?.(this._width, this._height);
    });
    this._resizeObserver.observe(this._getContainer());
    this.fit();
  }

  disconnect() {
    this._resizeObserver?.disconnect();
  }

  clear(color = null) {
    if (color) {
      this._ctx.fillStyle = color;
      this._ctx.fillRect(0, 0, this._width, this._height);
    } else {
      this._ctx.clearRect(0, 0, this._width, this._height);
    }
  }
}