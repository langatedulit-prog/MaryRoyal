'use strict';

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || 'mrs-school-private';
const LOCAL_UPLOAD_ROOT = path.resolve(__dirname, '..', '..', 'uploads');
let supabase;

function hasSupabaseConfig() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function getClient() {
  if (supabase) return supabase;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase Storage is not configured.');
  supabase = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  return supabase;
}

function normalizeKey(value) {
  const key = String(value || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!key || key.split('/').some(segment => !segment || segment === '.' || segment === '..')) return null;
  return key;
}

function localFilePath(key) {
  const safeKey = normalizeKey(key);
  if (!safeKey || !safeKey.startsWith('uploads/')) return null;
  const filePath = path.resolve(LOCAL_UPLOAD_ROOT, ...safeKey.slice('uploads/'.length).split('/'));
  if (filePath !== LOCAL_UPLOAD_ROOT && !filePath.startsWith(`${LOCAL_UPLOAD_ROOT}${path.sep}`)) return null;
  return filePath;
}

function contentTypeFor(key) {
  const extension = path.extname(String(key || '')).toLowerCase();
  if (extension === '.csv') return 'text/csv';
  if (extension === '.pdf') return 'application/pdf';
  if (['.jpg', '.jpeg'].includes(extension)) return 'image/jpeg';
  if (extension === '.png') return 'image/png';
  if (extension === '.gif') return 'image/gif';
  if (extension === '.webp') return 'image/webp';
  return 'application/octet-stream';
}

function keyFromUploadPath(value) {
  const path = String(value || '').replace(/\\/g, '/');
  if (!/^\/?uploads\/[A-Za-z0-9._/-]+$/i.test(path)) return null;
  const key = normalizeKey(path);
  return key && key.startsWith('uploads/') ? key : null;
}

async function upload(key, buffer, contentType, options = {}) {
  const safeKey = normalizeKey(key);
  if (!safeKey || !Buffer.isBuffer(buffer)) throw new Error('Invalid file upload.');
  if (!hasSupabaseConfig()) {
    const filePath = localFilePath(safeKey);
    if (!filePath) throw new Error('Invalid local file upload path.');
    await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
    await fs.promises.writeFile(filePath, buffer);
    return safeKey;
  }
  const { data, error } = await getClient().storage.from(BUCKET).upload(safeKey, buffer, {
    contentType: contentType || 'application/octet-stream',
    cacheControl: '0',
    upsert: Boolean(options.upsert)
  });
  if (error) throw error;
  return data.path;
}

async function uploadPath(path, buffer, contentType, options = {}) {
  const key = keyFromUploadPath(path);
  if (!key) throw new Error('Invalid stored upload path.');
  return upload(key, buffer, contentType, options);
}

async function createSignedUploadUrl(path) {
  const key = keyFromUploadPath(path);
  if (!key) throw new Error('Invalid stored upload path.');
  const { data, error } = await getClient().storage.from(BUCKET).createSignedUploadUrl(key);
  if (error) throw error;
  return data;
}

async function createSignedDownloadUrl(path, expiresIn = 3600, options = {}) {
  const key = keyFromUploadPath(path);
  if (!key) throw new Error('Invalid stored upload path.');
  const { data, error } = await getClient().storage.from(BUCKET).createSignedUrl(key, expiresIn, options);
  if (error) throw error;
  return data.signedUrl;
}

async function objectInfo(path) {
  const key = keyFromUploadPath(path);
  if (!key) return null;
  const segments = key.split('/');
  const name = segments.pop();
  const { data, error } = await getClient().storage.from(BUCKET).list(segments.join('/'), {
    limit: 100,
    search: name
  });
  if (error) throw error;
  const item = (data || []).find(entry => entry.name === name);
  return item ? { size: Number(item.metadata?.size), contentType: item.metadata?.mimetype || null } : null;
}

async function downloadLocal(key) {
  const filePath = localFilePath(key);
  if (!filePath) return null;
  try {
    return { buffer: await fs.promises.readFile(filePath), contentType: contentTypeFor(key) };
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function download(key) {
  const safeKey = normalizeKey(key);
  if (!safeKey) return null;
  if (!hasSupabaseConfig()) {
    const filePath = localFilePath(safeKey);
    if (!filePath) return null;
    try {
      const buffer = await fs.promises.readFile(filePath);
      return { buffer, contentType: contentTypeFor(safeKey) };
    } catch (error) {
      if (error.code === 'ENOENT') return null;
      throw error;
    }
  }
  const { data, error } = await getClient().storage.from(BUCKET).download(safeKey);
  if (error) {
    if (error.statusCode === '404' || error.status === 404) return null;
    throw error;
  }
  return {
    buffer: Buffer.from(await data.arrayBuffer()),
    contentType: data.type || 'application/octet-stream'
  };
}

async function downloadPath(path) {
  const key = keyFromUploadPath(path);
  return key ? download(key) : null;
}

async function remove(key) {
  const safeKey = normalizeKey(key);
  if (!safeKey) return;
  if (!hasSupabaseConfig()) {
    const filePath = localFilePath(safeKey);
    if (!filePath) return;
    try {
      await fs.promises.unlink(filePath);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    return;
  }
  const { error } = await getClient().storage.from(BUCKET).remove([safeKey]);
  if (error) throw error;
}

async function list(prefix, limit = 100) {
  const safePrefix = prefix ? normalizeKey(prefix) : '';
  if (prefix && !safePrefix) throw new Error('Invalid storage prefix.');
  const { data, error } = await getClient().storage.from(BUCKET).list(safePrefix, {
    limit: Math.max(1, Math.min(Number(limit) || 100, 1000)),
    sortBy: { column: 'name', order: 'desc' }
  });
  if (error) throw error;
  return data || [];
}

module.exports = { BUCKET, createSignedDownloadUrl, createSignedUploadUrl, download, downloadLocal, downloadPath, keyFromUploadPath, list, normalizeKey, objectInfo, remove, upload, uploadPath };
