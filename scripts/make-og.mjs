#!/usr/bin/env node
/**
 * Generates public/og.png (1200 × 630), the social-preview image used by
 * Open Graph and Twitter cards.
 *
 *   npm run og
 *
 * Text is converted to vector paths with opentype.js from the self-hosted
 * IBM Plex fonts, so the image looks the same on any machine (no system
 * fonts involved), then rendered to PNG with sharp. The output is committed;
 * re-run this only when the name, role line or URL changes.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'og.png');

// Keep in sync with src/site.config.ts.
const NAME = 'Jacob Sussman';
const ROLE = 'Electrical engineer';
const URL_TEXT = 'jacobalansussman.github.io';

const W = 1200;
const H = 630;
const C = {
  bg: '#f6f3ea',
  ink: '#1c1e21',
  muted: '#5a5d63',
  accent: '#1a6b43',
  rule: '#d8d2c3',
};

async function loadFont(pkg, file) {
  const buf = await readFile(path.join(root, 'node_modules', '@fontsource', pkg, 'files', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
}

const sans = await loadFont('ibm-plex-sans', 'ibm-plex-sans-latin-600-normal.woff');
const mono = await loadFont('ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff');
const monoMedium = await loadFont('ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff');

/**
 * Text as SVG <path>s, left-aligned at (x, baseline y). `tracking` is extra
 * space between characters in em; when it is non-zero, characters are placed
 * one by one (fine for the monospaced labels it is used on).
 */
function text(font, str, x, y, size, fill, tracking = 0) {
  if (!tracking) {
    return `<path d="${pathData(font.getPath(str, x, y, size))}" fill="${fill}"/>`;
  }
  let cx = x;
  let d = '';
  for (const ch of str) {
    d += pathData(font.getPath(ch, cx, y, size));
    cx += font.getAdvanceWidth(ch, size) + tracking * size;
  }
  return `<path d="${d}" fill="${fill}"/>`;
}

/**
 * Serialises an opentype.js path. (Path#toPathData in opentype.js 2.0.0 can
 * emit "NaN" for some coordinates, which truncates the rendered text.)
 */
function pathData(p) {
  const n = (v) => Number(v.toFixed(2));
  return p.commands
    .map((c) => {
      switch (c.type) {
        case 'M':
        case 'L':
          return `${c.type}${n(c.x)} ${n(c.y)}`;
        case 'Q':
          return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
        case 'C':
          return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
        case 'Z':
          return 'Z';
        default:
          throw new Error(`Unknown path command ${c.type}`);
      }
    })
    .join('');
}

/** Text centred horizontally on cx. */
function textCentered(font, str, cx, y, size, fill) {
  const w = font.getAdvanceWidth(str, size);
  return text(font, str, cx - w / 2, y, size, fill);
}

const pad = 88;

// Graph paper: fine 24px grid, heavier every 5 squares.
const grid = `
  <defs>
    <pattern id="minor" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${C.accent}" stroke-opacity="0.08" stroke-width="1"/>
    </pattern>
    <pattern id="major" width="120" height="120" patternUnits="userSpaceOnUse">
      <rect width="120" height="120" fill="url(#minor)"/>
      <path d="M 120 0 L 0 0 0 120" fill="none" stroke="${C.accent}" stroke-opacity="0.14" stroke-width="1"/>
    </pattern>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.bg}" stop-opacity="0.85"/>
      <stop offset="0.55" stop-color="${C.bg}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${C.bg}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${C.bg}"/>
  <rect width="${W}" height="${H}" fill="url(#major)"/>
  <rect width="${W}" height="${H}" fill="url(#fade)"/>`;

// A few PCB-style traces with vias, bottom right.
const traces = `
  <g fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">
    <path d="M 1200 360 H 1032 L 984 408 V 470"/>
    <path d="M 1200 408 H 1056 L 1032 432 V 512 L 1008 536 H 900"/>
    <path d="M 1200 456 H 1104 L 1080 480 V 630"/>
  </g>
  <g fill="${C.bg}" stroke="${C.accent}" stroke-width="6">
    <circle cx="984" cy="482" r="12"/>
    <circle cx="888" cy="536" r="12"/>
  </g>`;

// Monogram, top left.
const markSize = 72;
const mark = `
  <rect x="${pad}" y="${pad - 8}" width="${markSize}" height="${markSize}" rx="12" fill="none" stroke="${C.accent}" stroke-width="4"/>
  ${textCentered(monoMedium, 'JS', pad + markSize / 2, pad - 8 + markSize / 2 + 11, 32, C.accent)}`;

const body = `
  ${text(mono, ROLE.toUpperCase(), pad, 318, 30, C.accent, 0.08)}
  ${text(sans, NAME, pad - 4, 430, 112, C.ink)}
  <rect x="${pad}" y="500" width="72" height="4" fill="${C.accent}"/>
  ${text(mono, URL_TEXT, pad, 560, 30, C.muted)}`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${grid}
  ${traces}
  ${mark}
  ${body}
</svg>`;

const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
await writeFile(out, png);
console.log(`Wrote ${path.relative(root, out)} (${W}×${H}, ${(png.length / 1024).toFixed(1)} KB)`);
