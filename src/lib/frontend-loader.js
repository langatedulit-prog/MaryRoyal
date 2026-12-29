'use strict';
/**
 * Version-aware Nunjucks loader.
 *  v1 → only src/views (legacy frontend, unchanged).
 *  v2 → src/views-v2 first, then src/views as a safety fallback. Pages that
 *       resolve from the legacy folder extend layouts/base-legacy.njk so they
 *       keep the legacy shell/CSS until they are rebuilt on the v2 base.
 *
 * Nunjucks FileSystemLoader is synchronous; this loader implements the
 * callback form (async = true) so it can also be swapped for remote loaders.
 */
const nunjucks = require('nunjucks');
const { currentFrontendVersion } = require('./frontend-config');

class FrontendLoader {
  constructor({ legacyDir, v2Dir, noCache }) {
    this.async = true;
    this.cache = {};
    this.isRelative = false;
    this.legacy = new nunjucks.FileSystemLoader(legacyDir, { noCache, watch: false });
    this.v2 = new nunjucks.FileSystemLoader(v2Dir, { noCache, watch: false });
  }

  read(loader, name) {
    try {
      return loader.getSource(name) || null;
    } catch (_error) {
      return null;
    }
  }

  getSource(name, callback) {
    const done = typeof callback === 'function' ? callback : function () {};
    let result = null;
    try {
      if (currentFrontendVersion() === 'v2') {
        const fresh = this.read(this.v2, name);
        if (fresh) {
          result = fresh;
        } else {
          const legacy = this.read(this.legacy, name);
          if (legacy) {
            const isPage = !/^(layouts|partials)\//.test(name);
            if (isPage) {
              // Not rebuilt yet: keep the legacy base layout (legacy CSS/JS/shell).
              const src = String(legacy.src).replace(
                /\{%\s*extends\s+["']layouts\/base\.njk["']\s*%\}/,
                '{% extends "layouts/base-legacy.njk" %}'
              );
              result = { ...legacy, src };
            } else {
              result = legacy;
            }
          }
        }
      } else {
        result = this.read(this.legacy, name);
        // Dev-only v2 design system pages stay previewable while v1 is default.
        if (!result && /^v2-dev\//.test(name)) result = this.read(this.v2, name);
      }
    } catch (error) {
      return done(error);
    }
    return done(null, result);
  }
}

module.exports = { FrontendLoader };
