'use strict';
/**
 * Frontend version switch (v1 = legacy frontend, v2 = rebuilt frontend).
 * Single place to flip the default: DEFAULT_FRONTEND or the FRONTEND_VERSION env var.
 * In development/test, `?__frontend=v1|v2` previews the other frontend and stores
 * a cookie so both versions can be reviewed side by side. Disabled in production.
 */
const { AsyncLocalStorage } = require('node:async_hooks');

const DEFAULT_FRONTEND = 'v1';
const frontendContext = new AsyncLocalStorage();

function normalize(value) {
  return String(value || '').toLowerCase() === 'v2' ? 'v2' : 'v1';
}

function configuredFrontend() {
  return normalize(process.env.FRONTEND_VERSION || DEFAULT_FRONTEND);
}

function resolveFrontendFromRequest(req) {
  const requested = normalize(configuredFrontend() === 'v2' ? 'v1' : 'v2');
  if (process.env.NODE_ENV !== 'production') {
    if (req.query && (req.query.__frontend === 'v1' || req.query.__frontend === 'v2')) {
      return { version: req.query.__frontend, persist: true };
    }
    const cookieValue = req.cookies && req.cookies.mrs_frontend;
    if (cookieValue === 'v1' || cookieValue === 'v2') return { version: cookieValue, persist: false };
  }
  return { version: configuredFrontend(), persist: false };
}

/** Express middleware: resolves the active frontend for this request. */
function frontendVersionMiddleware(req, res, next) {
  const { version, persist } = resolveFrontendFromRequest(req);
  if (persist) {
    res.cookie('mrs_frontend', version, {
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: 'lax',
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });
    // Drop the preview query parameter from the address bar after storing it.
    if (req.method === 'GET') {
      const url = new URL(req.originalUrl, 'http://local');
      url.searchParams.delete('__frontend');
      return res.redirect(url.pathname + url.search);
    }
  }
  res.locals.frontendVersion = version;
  res.locals.frontendDefault = configuredFrontend();
  frontendContext.run({ version }, () => next());
}

function currentFrontendVersion() {
  const store = frontendContext.getStore();
  if (store && store.version) return store.version;
  return configuredFrontend();
}

module.exports = {
  DEFAULT_FRONTEND,
  configuredFrontend,
  currentFrontendVersion,
  frontendVersionMiddleware,
  normalize,
};
