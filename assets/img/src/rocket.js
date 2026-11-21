// Doodle rocket: sketchy outlines from rough.js, flat fills slightly out of register, like a marker doodle.
// usage: node rocket.js <outdir>
const rough = require("roughjs/bundled/rough.cjs.js");
const fs = require("fs");
const path = require("path");
const out = process.argv[2];
const g = rough.generator();

const INK = "#2d2a26";
const C = { body: "#fbf7ee", red: "#ef5f4f", window: "#5fb3ea", glint: "#ffffff", nozzle: "#9aa1ab", flameO: "#ff9d2e", flameY: "#ffd84a" };

// upright rocket in a 64 box, nose at top; rotated 45° at the end
const SHAPES = [
  // [path, fill, layer]
  ["M27 46 C25.5 52 29 57 32 62 C35 57 38.5 52 37 46 Z", C.flameO],                 // flame outer
  ["M29.6 46 C29.2 50 30.6 53.5 32 57 C33.4 53.5 34.8 50 34.4 46 Z", C.flameY],      // flame inner
  ["M23 32 C17 35 14.5 40 14.5 47.5 C18 45 21 43.5 23.5 43 Z", C.red],                // left fin
  ["M41 32 C47 35 49.5 40 49.5 47.5 C46 45 43 43.5 40.5 43 Z", C.red],                // right fin
  ["M26 42 L38 42 L36.5 47 L27.5 47 Z", C.nozzle],                                    // nozzle
  ["M32 4 C40.5 10 43.5 19.5 42.5 30 L41.2 42.5 L22.8 42.5 L21.5 30 C20.5 19.5 23.5 10 32 4 Z", C.body], // body
  ["M32 4 C36.6 7.3 39.6 11.5 41.1 16.5 L22.9 16.5 C24.4 11.5 27.4 7.3 32 4 Z", C.red], // nose cone
  ["M22.4 36.5 L41.6 36.5", null],                                                    // body band
];
const WINDOW = { cx: 32, cy: 26.5, r: 5.3 };

function shapes(opts) {
  const { stroke, roughness, bowing, seed, offset, extras, ink: INKC = INK, multi = true } = opts;
  const parts = [];
  // 1) flat fills, nudged down-left so they sit slightly off the ink lines
  const fills = [];
  for (const [d, fill] of SHAPES) if (fill) fills.push(`<path d="${d}" fill="${fill}"/>`);
  fills.push(`<circle cx="${WINDOW.cx}" cy="${WINDOW.cy}" r="${WINDOW.r}" fill="${C.window}"/>`);
  fills.push(`<path d="M29.6 24.6 C30.2 23.2 31.4 22.6 32.8 22.7" fill="none" stroke="${C.glint}" stroke-width="1.6" stroke-linecap="round"/>`);
  parts.push(`<g transform="translate(${-offset} ${offset})">${fills.join("")}</g>`);
  // 2) sketchy ink outlines
  let s = seed;
  const ink = [];
  const o = (extra = {}) => ({ stroke: INKC, strokeWidth: stroke, roughness, bowing, seed: s++, fill: undefined, disableMultiStroke: !multi, ...extra });
  for (const [d] of SHAPES) {
    for (const p of g.toPaths(g.path(d, o()))) ink.push(`<path d="${p.d}"/>`);
  }
  for (const p of g.toPaths(g.circle(WINDOW.cx, WINDOW.cy, WINDOW.r * 2, o()))) ink.push(`<path d="${p.d}"/>`);
  if (extras) {
    // speed lines behind the rocket
    for (const d of ["M18.5 51 L18.5 59", "M45.5 51 L45.5 57.5", "M24 55 L24 61"]) {
      for (const p of g.toPaths(g.path(d, o({ strokeWidth: stroke * 0.8 })))) ink.push(`<path d="${p.d}"/>`);
    }
  }
  parts.push(`<g class="ink" fill="none" stroke="${INKC}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${ink.join("")}</g>`);
  return parts.join("");
}

function svg(inner, { pad = 0 } = {}) {
  // rotate 45° clockwise around the centre, scaled to fit the box
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${64 + 2 * pad} ${64 + 2 * pad}" width="64" height="64">` +
    `<g transform="translate(32 32) rotate(45) scale(0.8) translate(-32 -33)">${inner}</g></svg>\n`;
}

const round = (str) => str.replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(2));

// logo: drawn inline in the page, outline in currentColor so it follows the light/dark toggle
const logoInner = round(shapes({ stroke: 1.5, roughness: 1.0, bowing: 1.0, seed: 11, offset: 1.0, extras: true, ink: "currentColor" }));
const logoSvg = `<svg class="mark" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false">` +
  `<g transform="translate(32 32) rotate(45) scale(0.8) translate(-32 -33)">${logoInner}</g></svg>`;
fs.writeFileSync(path.join(out, "rocket-mark.html"), logoSvg);
// standalone logo file (dark outline; light outline when the system is in dark mode)
const styled = (inner) => svg(`<style>.ink{stroke:${INK}}@media (prefers-color-scheme: dark){.ink{stroke:#ece8e1}}</style>` + inner);
fs.writeFileSync(path.join(out, "rocket-logo.svg"), round(styled(shapes({ stroke: 1.5, roughness: 1.0, bowing: 1.0, seed: 11, offset: 1.0, extras: true }))));
// favicon: bolder single-pass lines, calmer wobble, no speed lines
fs.writeFileSync(path.join(out, "rocket-favicon.svg"), round(styled(shapes({ stroke: 2.6, roughness: 0.5, bowing: 0.6, seed: 7, offset: 0.8, extras: false, multi: false }))));
console.log("written");
