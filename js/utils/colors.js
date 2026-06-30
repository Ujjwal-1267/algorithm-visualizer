
import { ELEMENT_STATE } from './constants.js';

function cssVar(name) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name).trim();
}

export function getVizColors() {
  return {
    [ELEMENT_STATE.DEFAULT]:  cssVar('--viz-default'),
    [ELEMENT_STATE.COMPARE]:  cssVar('--viz-compare'),
    [ELEMENT_STATE.SWAP]:     cssVar('--viz-swap'),
    [ELEMENT_STATE.SORTED]:   cssVar('--viz-sorted'),
    [ELEMENT_STATE.PIVOT]:    cssVar('--viz-pivot'),
    [ELEMENT_STATE.FOUND]:    cssVar('--viz-found'),
    [ELEMENT_STATE.CURRENT]:  cssVar('--viz-current'),
    [ELEMENT_STATE.VISITED]:  cssVar('--viz-visited'),
    [ELEMENT_STATE.PATH]:     cssVar('--viz-path'),
    [ELEMENT_STATE.INACTIVE]: cssVar('--cream-300'),
  };
}

/**
 * @param {string} hex1
 * @param {string} hex2
 * @param {number} t  0–1
 * @returns {string} hex color
 */
export function lerpColor(hex1, hex2, t) {
  const [r1, g1, b1] = hexToRgb(hex1);
  const [r2, g2, b2] = hexToRgb(hex2);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return rgbToHex(r, g, b);
}

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
}

export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

export function hexAlpha(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}