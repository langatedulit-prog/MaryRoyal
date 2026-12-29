'use strict';
/**
 * Dev-only design system pages for the rebuilt frontend.
 * Mounted at /v2/dev only when NODE_ENV !== 'production' (see src/server.js).
 *   GET /v2/dev/palette     — colour tokens + computed WCAG contrast ratios
 *   GET /v2/dev/components  — component library
 * Templates live in src/views-v2/v2-dev/ and resolve in either frontend mode.
 */
const fs = require('fs');
const path = require('path');
const express = require('express');

const router = express.Router();
const TOKENS_FILE = path.resolve(__dirname, '..', '..', 'public', 'v2', 'css', 'tokens.css');

const COMPONENT_COUNT = 21;

function parseTokenBlocks(css) {
  const blocks = {};
  const re = /(:root(?:\[data-theme="dark"\])?)\s*\{([\s\S]*?)\n\}/g;
  let match;
  while ((match = re.exec(css))) {
    const map = {};
    for (const line of match[2].split('\n')) {
      const decl = line.match(/^\s*(--[a-z0-9-]+)\s*:\s*([^;]+);/i);
      if (decl) map[decl[1].trim()] = decl[2].trim();
    }
    blocks[match[1]] = map;
  }
  return blocks;
}

function resolve(map, name, depth = 0) {
  if (depth > 8) return '#000000';
  const value = map[name];
  if (!value) return '#000000';
  const ref = value.match(/^var\((--[a-z0-9-]+)\)$/i);
  if (ref) return resolve(map, ref[1], depth + 1);
  return value;
}

function normalizeHex(value) {
  const v = String(value).trim();
  if (/^#[0-9a-f]{6}$/i.test(v)) return v.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(v)) return ('#' + v.slice(1).split('').map(c => c + c).join('')).toUpperCase();
  const rgb = v.match(/^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/i);
  if (rgb) return '#' + [rgb[1], rgb[2], rgb[3]].map(n => Number(n).toString(16).padStart(2, '0')).join('').toUpperCase();
  return null;
}

function luminance(hex) {
  const channels = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return Number(((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)).toFixed(2));
}

function swatchList(light, prefix) {
  return Object.keys(light)
    .filter(key => key.startsWith('--' + prefix + '-') && /^#[0-9a-f]{6}$/i.test(light[key]))
    .sort((a, b) => Number(a.split('-').pop()) - Number(b.split('-').pop()))
    .map(key => {
      const value = light[key].toUpperCase();
      return { name: key.slice(2), value, onWhite: contrast(value, '#FFFFFF') };
    });
}

router.get('/palette', (req, res) => {
  const css = fs.readFileSync(TOKENS_FILE, 'utf8');
  const blocks = parseTokenBlocks(css);
  const light = blocks[':root'] || {};
  const darkRoot = blocks[':root[data-theme="dark"]'] || {};
  const dark = { ...light, ...darkRoot };

  const statusPairs = [
    ['Success', '--color-success', '--color-success-soft', '--color-success-text'],
    ['Warning', '--color-warning', '--color-warning-soft', '--color-warning-text'],
    ['Danger', '--color-danger', '--color-danger-soft', '--color-danger-text'],
    ['Info', '--color-info', '--color-info-soft', '--color-info-text'],
  ].map(([label, base, soft, text]) => {
    const baseHex = normalizeHex(resolve(light, base));
    const softHex = normalizeHex(resolve(light, soft));
    const textHex = normalizeHex(resolve(light, text));
    return { label, base: baseHex, soft: softHex, text: textHex, textOnSoft: contrast(textHex, softHex) };
  });

  const pairs = [
    ['Body text on page', '--color-text', '--color-bg'],
    ['Body text on card', '--color-text', '--color-surface'],
    ['Secondary text on card', '--color-text-secondary', '--color-surface'],
    ['Tertiary text on card', '--color-text-tertiary', '--color-surface'],
    ['Placeholder on input', '--color-text-placeholder', '--color-surface'],
    ['Brand text (links) on card', '--color-brand-text', '--color-surface'],
    ['Brand text on brand-soft', '--color-brand-text', '--color-brand-soft'],
    ['White on brand button', '--color-on-brand', '--color-brand'],
    ['White on brand hover', '--color-on-brand', '--color-brand-hover'],
    ['Accent text on accent-soft', '--color-accent-text', '--color-accent-soft'],
    ['Success text on success-soft', '--color-success-text', '--color-success-soft'],
    ['Warning text on warning-soft', '--color-warning-text', '--color-warning-soft'],
    ['Danger text on danger-soft', '--color-danger-text', '--color-danger-soft'],
    ['White on danger button', '--color-on-brand', '--color-danger'],
    ['Sidebar text on sidebar', '--color-sidebar-text', '--color-sidebar'],
    ['Gold accent on sidebar', '--color-accent-on-brand', '--color-sidebar'],
  ];

  const contrastPairs = pairs.map(([name, fg, bg]) => {
    const fgHex = normalizeHex(resolve(light, fg));
    const bgHex = normalizeHex(resolve(light, bg));
    const ratio = contrast(fgHex, bgHex);
    return { name, fg: fgHex, bg: bgHex, ratio, pass: ratio >= 4.5 };
  });

  const darkPairs = [
    ['Body text on card', '--color-text', '--color-surface'],
    ['Secondary text on card', '--color-text-secondary', '--color-surface'],
    ['Tertiary text on card', '--color-text-tertiary', '--color-surface'],
    ['Brand text on card', '--color-brand-text', '--color-surface'],
    ['White on brand button', '--color-on-brand', '--color-brand'],
    ['Success text on soft', '--color-success-text', '--color-success-soft'],
    ['Warning text on soft', '--color-warning-text', '--color-warning-soft'],
    ['Danger text on soft', '--color-danger-text', '--color-danger-soft'],
  ].map(([name, fg, bg]) => {
    const fgHex = normalizeHex(resolve(dark, fg));
    const bgHex = normalizeHex(resolve(dark, bg));
    const ratio = contrast(fgHex, bgHex);
    return { name, ratio, pass: ratio >= 4.5 };
  });

  res.render('v2-dev/palette.njk', {
    title: 'Colour palette',
    currentDevPage: 'palette',
    groups: {
      brand: swatchList(light, 'brand'),
      warm: swatchList(light, 'warm'),
      neutral: swatchList(light, 'neutral'),
    },
    statusPairs,
    contrastPairs,
    darkPairs,
  });
});

router.get('/components', (req, res) => {
  res.render('v2-dev/components.njk', {
    title: 'Component library',
    currentDevPage: 'components',
    componentCount: COMPONENT_COUNT,
  });
});

router.get('/', (req, res) => res.redirect('/v2/dev/components'));

module.exports = router;
