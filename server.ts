import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { PRODUCT_CATEGORIES, PRODUCTS } from './src/data/products.ts';
import type { ProductItem } from './src/data/products.ts';
import { IMAGES } from './src/data/company.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOAD_DIR = path.resolve(DATA_DIR, 'uploads');
const ADMIN_FILE = path.resolve(DATA_DIR, 'admin.json');
const CATALOG_FILE = path.resolve(DATA_DIR, 'catalog.json');
const SESSION_SECRET_FILE = path.resolve(DATA_DIR, 'session-secret');
const REVOKED_SESSIONS_FILE = path.resolve(DATA_DIR, 'revoked-sessions.json');
const DIST_DIR = path.resolve(__dirname, 'dist');

const SESSION_COOKIE_NAME = 'rudra_admin_session';
const SESSION_COOKIE_MAX_AGE_SECONDS = 10 * 365 * 24 * 60 * 60; // 10 years (until logout or password change)
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

function loadOrCreateSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(SESSION_SECRET_FILE)) {
    try {
      const saved = fs.readFileSync(SESSION_SECRET_FILE, 'utf8').trim();
      if (saved.length >= 32) return saved;
    } catch {
      // Regenerate below if unreadable
    }
  }
  const generated = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(SESSION_SECRET_FILE, generated, { encoding: 'utf8', mode: 0o600 });
  return generated;
}

const SESSION_SECRET = loadOrCreateSessionSecret();

interface AdminRecord {
  username: string;
  passwordHash: string; // format: "<saltHex>:<scryptHashHex>"
  credVersion: number;
  updatedAt: string;
}

interface CatalogData {
  categories: string[];
  products: ProductItem[];
  updatedAt: string;
}

interface SessionPayload {
  u: string;
  v: number;
  sid: string;
}

function ensureDirectories() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

function writeJsonAtomic(filePath: string, data: unknown, mode?: number) {
  ensureDirectories();
  const tempPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), {
    encoding: 'utf8',
    mode: mode ?? 0o644,
  });
  fs.renameSync(tempPath, filePath);
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hasEnvAdminOverride(): boolean {
  return Boolean(
    process.env.ADMIN_USERNAME?.trim() && process.env.ADMIN_PASSWORD?.trim()
  );
}

function getEnvAdminCredentials(): { username: string; password: string } | null {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (!username || !password) return null;
  return { username, password };
}

function readAdminRecord(): AdminRecord | null {
  if (!fs.existsSync(ADMIN_FILE)) return null;
  try {
    const raw = fs.readFileSync(ADMIN_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AdminRecord>;
    if (
      typeof parsed.username === 'string' &&
      typeof parsed.passwordHash === 'string' &&
      typeof parsed.credVersion === 'number'
    ) {
      return {
        username: parsed.username,
        passwordHash: parsed.passwordHash,
        credVersion: parsed.credVersion,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

let catalogCache: CatalogData | null = null;

function readCatalog(): CatalogData {
  if (catalogCache) {
    return {
      categories: [...catalogCache.categories],
      products: catalogCache.products.map((p) => ({ ...p })),
      updatedAt: catalogCache.updatedAt,
    };
  }
  ensureDirectories();
  if (!fs.existsSync(CATALOG_FILE)) {
    const initial: CatalogData = {
      categories: [...PRODUCT_CATEGORIES],
      products: PRODUCTS.map((p) => ({ ...p })),
      updatedAt: new Date().toISOString(),
    };
    writeJsonAtomic(CATALOG_FILE, initial);
    catalogCache = initial;
    return initial;
  }

  try {
    const raw = fs.readFileSync(CATALOG_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CatalogData>;
    const categories = Array.isArray(parsed.categories)
      ? parsed.categories.filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
      : [...PRODUCT_CATEGORIES];
    const products = Array.isArray(parsed.products) ? (parsed.products as ProductItem[]) : [];
    const loaded: CatalogData = {
      categories,
      products,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
    catalogCache = loaded;
    return loaded;
  } catch {
    const fallback: CatalogData = {
      categories: [...PRODUCT_CATEGORIES],
      products: PRODUCTS.map((p) => ({ ...p })),
      updatedAt: new Date().toISOString(),
    };
    return fallback;
  }
}

function saveCatalog(data: CatalogData) {
  data.updatedAt = new Date().toISOString();
  writeJsonAtomic(CATALOG_FILE, data);
  catalogCache = {
    categories: [...data.categories],
    products: data.products.map((p) => ({ ...p })),
    updatedAt: data.updatedAt,
  };
}

// Track env-override session version (persists until credentials are saved to data/admin.json)
let envCredVersion = 1;

function readRevokedSessions(): string[] {
  if (!fs.existsSync(REVOKED_SESSIONS_FILE)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(REVOKED_SESSIONS_FILE, 'utf8'));
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

function revokeSessionId(sid: string) {
  const existing = readRevokedSessions();
  if (existing.includes(sid)) return;
  const next = [...existing.slice(-499), sid];
  writeJsonAtomic(REVOKED_SESSIONS_FILE, next, 0o600);
}

function clearRevokedSessions() {
  writeJsonAtomic(REVOKED_SESSIONS_FILE, [], 0o600);
}

function isSessionRevoked(sid: string): boolean {
  return readRevokedSessions().includes(sid);
}

function isHttpsRequest(req: Request): boolean {
  if (req.secure) return true;
  const forwarded = req.headers['x-forwarded-proto'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim().toLowerCase() === 'https';
  }
  return false;
}

function parseCookieHeader(cookieHeader: string | undefined, name: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(eqIdx + 1).trim());
    }
  }
  return null;
}

function setAdminSessionCookie(req: Request, res: Response, token: string) {
  const secure = isHttpsRequest(req);
  const attrs = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${SESSION_COOKIE_MAX_AGE_SECONDS}`,
    secure ? 'SameSite=None' : 'SameSite=Lax',
    ...(secure ? ['Secure'] : []),
  ];
  res.setHeader('Set-Cookie', attrs.join('; '));
}

function clearAdminSessionCookie(req: Request, res: Response) {
  const secure = isHttpsRequest(req);
  const attrs = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'Max-Age=0',
    secure ? 'SameSite=None' : 'SameSite=Lax',
    ...(secure ? ['Secure'] : []),
  ];
  res.setHeader('Set-Cookie', attrs.join('; '));
}

function extractRequestToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice('Bearer '.length).trim();
    if (bearer) return bearer;
  }
  return parseCookieHeader(req.headers.cookie, SESSION_COOKIE_NAME);
}

function signToken(payload: SessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as Partial<SessionPayload>;
    if (
      typeof decoded.u !== 'string' ||
      typeof decoded.v !== 'number' ||
      typeof decoded.sid !== 'string' ||
      decoded.sid.length === 0
    ) {
      return null;
    }

    if (isSessionRevoked(decoded.sid)) return null;

    const admin = readAdminRecord();
    if (admin) {
      if (decoded.u !== admin.username || decoded.v !== admin.credVersion) return null;
      return decoded as SessionPayload;
    }

    const envCreds = getEnvAdminCredentials();
    if (envCreds) {
      if (decoded.u !== envCreds.username || decoded.v !== envCredVersion) return null;
      return decoded as SessionPayload;
    }

    return null;
  } catch {
    return null;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = extractRequestToken(req);
  if (!token) {
    res.status(401).json({ error: 'Please sign in to make changes.' });
    return;
  }
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Please sign in again.' });
    return;
  }
  (req as Request & { adminUser?: string; adminSid?: string }).adminUser = payload.u;
  (req as Request & { adminUser?: string; adminSid?: string }).adminSid = payload.sid;
  next();
}

// Simple in-memory login rate limiter (10 attempts per 15 min per IP)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 12) {
    return false;
  }
  entry.count += 1;
  return true;
}

function clearRateLimit(ip: string) {
  loginAttempts.delete(ip);
}

function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 500) return false;
  if (trimmed.startsWith('/src/assets/')) return true;
  if (trimmed.startsWith('/assets/')) return true;
  if (trimmed.startsWith('/api/uploads/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function detectImageExtension(buffer: Buffer): { ext: string; mime: string } | null {
  if (buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }
  // GIF: GIF87a or GIF89a
  const gifSig = buffer.subarray(0, 6).toString('ascii');
  if (gifSig === 'GIF87a' || gifSig === 'GIF89a') {
    return { ext: 'gif', mime: 'image/gif' };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }
  return null;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function sanitizeShortText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

async function startServer() {
  ensureDirectories();
  // Ensure initial catalog seed exists on boot
  readCatalog();

  const app = express();
  app.set('trust proxy', 1);

  const jsonStandard = express.json({ limit: '256kb' });
  const jsonUpload = express.json({ limit: '8mb' });

  // Basic hardening headers for API responses
  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // Public catalog read
  app.get('/api/catalog', (_req, res) => {
    const catalog = readCatalog();
    res.json(catalog);
  });

  // Safely serve uploaded product images from data/uploads
  app.get('/api/uploads/:filename', (req, res) => {
    const rawName = req.params.filename;
    if (!/^[a-f0-9-]+\.(jpg|png|webp|gif)$/i.test(rawName)) {
      res.status(400).json({ error: 'Invalid image filename.' });
      return;
    }
    const resolved = path.resolve(UPLOAD_DIR, rawName);
    if (!resolved.startsWith(UPLOAD_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).json({ error: 'Image not found.' });
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    const mimeMap: Record<string, string> = {
      '.jpg': 'image/jpeg',
      '.png': 'image/png',
      '.webp': 'image/webp',
      '.gif': 'image/gif',
    };
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Type', mimeMap[ext] ?? 'application/octet-stream');
    res.sendFile(resolved);
  });

  // Admin setup status (does NOT expose any secrets)
  app.get('/api/admin/status', (_req, res) => {
    const configured = readAdminRecord() !== null || hasEnvAdminOverride();
    res.json({ configured, envManaged: false });
  });

  // First-run one-time admin account setup (locked once claimed or when env override is set)
  app.post('/api/admin/setup', jsonStandard, (req, res) => {
    if (hasEnvAdminOverride()) {
      res.status(403).json({
        error: 'Admin credentials are managed by environment variables on this server.',
      });
      return;
    }
    if (readAdminRecord() !== null) {
      res.status(409).json({
        error: 'Admin account is already set up. Please sign in with your username and password.',
      });
      return;
    }

    const username = sanitizeShortText(req.body?.username, 60);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (username.length < 3) {
      res.status(400).json({ error: 'Username must be at least 3 characters long.' });
      return;
    }
    if (!/^[a-zA-Z0-9._@-]+$/.test(username)) {
      res.status(400).json({
        error: 'Username can only use letters, numbers, dots, underscores, @, or hyphens.',
      });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      return;
    }

    const record: AdminRecord = {
      username,
      passwordHash: hashPassword(password),
      credVersion: 1,
      updatedAt: new Date().toISOString(),
    };
    writeJsonAtomic(ADMIN_FILE, record, 0o600);

    const token = signToken({
      u: record.username,
      v: record.credVersion,
      sid: crypto.randomUUID(),
    });
    setAdminSessionCookie(req, res, token);

    res.status(201).json({
      token,
      username: record.username,
      envManaged: false,
    });
  });

  // Admin Login
  app.post('/api/admin/login', jsonStandard, (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many sign-in attempts. Please wait 15 minutes and try again.',
      });
      return;
    }

    const username = sanitizeShortText(req.body?.username, 60);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!username || !password) {
      res.status(400).json({ error: 'Please enter both username and password.' });
      return;
    }

    const admin = readAdminRecord();
    if (admin) {
      const userMatch = timingSafeStringEqual(
        username.toLowerCase(),
        admin.username.toLowerCase()
      );
      const passMatch = verifyPassword(password, admin.passwordHash);

      if (!userMatch || !passMatch) {
        res.status(401).json({ error: 'Incorrect username or password.' });
        return;
      }

      clearRateLimit(clientIp);
      const token = signToken({
        u: admin.username,
        v: admin.credVersion,
        sid: crypto.randomUUID(),
      });
      setAdminSessionCookie(req, res, token);
      res.json({ token, username: admin.username, envManaged: false });
      return;
    }

    const envCreds = getEnvAdminCredentials();
    if (envCreds) {
      const userMatch = timingSafeStringEqual(
        username.toLowerCase(),
        envCreds.username.toLowerCase()
      );
      const passMatch = timingSafeStringEqual(password, envCreds.password);
      if (!userMatch || !passMatch) {
        res.status(401).json({ error: 'Incorrect username or password.' });
        return;
      }
      clearRateLimit(clientIp);
      const token = signToken({
        u: envCreds.username,
        v: envCredVersion,
        sid: crypto.randomUUID(),
      });
      setAdminSessionCookie(req, res, token);
      res.json({ token, username: envCreds.username, envManaged: false });
      return;
    }

    res.status(409).json({ error: 'Please set up your admin account first.' });
  });

  // Verify active session (works with persistent HttpOnly cookie or Bearer token)
  app.get('/api/admin/me', requireAdmin, (req, res) => {
    const adminUser = (req as Request & { adminUser?: string }).adminUser ?? '';
    res.json({ username: adminUser, envManaged: false });
  });

  // Logout (revokes only this session ID and clears the cookie)
  app.post('/api/admin/logout', (req, res) => {
    const token = extractRequestToken(req);
    if (token) {
      const payload = verifyToken(token);
      if (payload?.sid) {
        revokeSessionId(payload.sid);
      }
    }
    clearAdminSessionCookie(req, res);
    res.json({ ok: true });
  });

  // Change username and/or password (requires current password)
  // If credentials started from ADMIN_USERNAME/ADMIN_PASSWORD env vars, the first change
  // verifies against the initial password and persists new scrypt-hashed credentials to data/admin.json.
  app.patch('/api/admin/credentials', requireAdmin, jsonStandard, (req, res) => {
    const existingAdmin = readAdminRecord();
    const envCreds = !existingAdmin ? getEnvAdminCredentials() : null;

    if (!existingAdmin && !envCreds) {
      res.status(404).json({ error: 'Admin account not found.' });
      return;
    }

    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const rawNewUsername =
      typeof req.body?.newUsername === 'string' ? req.body.newUsername.trim() : '';
    const newPassword =
      typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    const currentMatches = existingAdmin
      ? Boolean(currentPassword && verifyPassword(currentPassword, existingAdmin.passwordHash))
      : Boolean(currentPassword && envCreds && timingSafeStringEqual(currentPassword, envCreds.password));

    if (!currentMatches) {
      res.status(401).json({ error: 'Your current password is incorrect.' });
      return;
    }

    if (!rawNewUsername && !newPassword) {
      res.status(400).json({ error: 'Enter a new username or a new password to update.' });
      return;
    }

    let nextUsername = existingAdmin ? existingAdmin.username : (envCreds?.username ?? '');
    if (rawNewUsername) {
      if (rawNewUsername.length < 3 || rawNewUsername.length > 60) {
        res.status(400).json({ error: 'Username must be between 3 and 60 characters.' });
        return;
      }
      if (!/^[a-zA-Z0-9._@-]+$/.test(rawNewUsername)) {
        res.status(400).json({
          error: 'Username can only use letters, numbers, dots, underscores, @, or hyphens.',
        });
        return;
      }
      nextUsername = rawNewUsername;
    }

    if (newPassword && newPassword.length < 6) {
      res.status(400).json({ error: 'New password must be at least 6 characters long.' });
      return;
    }

    const nextPasswordHash = newPassword
      ? hashPassword(newPassword)
      : existingAdmin
        ? existingAdmin.passwordHash
        : hashPassword(envCreds!.password);

    const nextRecord: AdminRecord = {
      username: nextUsername,
      passwordHash: nextPasswordHash,
      credVersion: existingAdmin ? existingAdmin.credVersion + 1 : envCredVersion + 1,
      updatedAt: new Date().toISOString(),
    };

    if (!existingAdmin) {
      envCredVersion += 1;
    }

    writeJsonAtomic(ADMIN_FILE, nextRecord, 0o600);
    clearRevokedSessions();

    const token = signToken({
      u: nextRecord.username,
      v: nextRecord.credVersion,
      sid: crypto.randomUUID(),
    });
    setAdminSessionCookie(req, res, token);

    res.json({ token, username: nextRecord.username, envManaged: false });
  });

  // Upload product image (base64 data URL from browser FileReader)
  app.post('/api/admin/upload', requireAdmin, jsonUpload, (req, res) => {
    const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    const match = /^data:(image\/(?:jpeg|png|webp|gif));base64,([A-Za-z0-9+/=]+)$/.exec(
      dataUrl
    );
    if (!match) {
      res.status(400).json({ error: 'Please choose a JPG, PNG, WEBP, or GIF image file.' });
      return;
    }

    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');
    if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
      res.status(400).json({ error: 'Image must be smaller than 5 MB.' });
      return;
    }

    const detected = detectImageExtension(buffer);
    if (!detected) {
      res.status(400).json({ error: 'The selected file is not a valid image.' });
      return;
    }

    const filename = `${crypto.randomUUID()}.${detected.ext}`;
    const targetPath = path.resolve(UPLOAD_DIR, filename);
    if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid upload destination.' });
      return;
    }

    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({ url: `/api/uploads/${filename}` });
  });

  // Add new category
  app.post('/api/admin/categories', requireAdmin, jsonStandard, (req, res) => {
    const name = sanitizeShortText(req.body?.name, 80);
    if (name.length < 2) {
      res.status(400).json({ error: 'Category name must be at least 2 characters.' });
      return;
    }

    const catalog = readCatalog();
    const exists = catalog.categories.some((c) => c.toLowerCase() === name.toLowerCase());
    if (exists) {
      res.status(409).json({ error: `Category "${name}" already exists.` });
      return;
    }

    catalog.categories.push(name);
    saveCatalog(catalog);
    res.status(201).json(catalog);
  });

  // Rename existing category (and update all products belonging to it)
  app.patch('/api/admin/categories/:name', requireAdmin, jsonStandard, (req, res) => {
    const oldName = req.params.name;
    const newName = sanitizeShortText(req.body?.name, 80);
    if (newName.length < 2) {
      res.status(400).json({ error: 'New category name must be at least 2 characters.' });
      return;
    }

    const catalog = readCatalog();
    const idx = catalog.categories.findIndex((c) => c === oldName);
    if (idx === -1) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }

    const conflict = catalog.categories.some(
      (c, i) => i !== idx && c.toLowerCase() === newName.toLowerCase()
    );
    if (conflict) {
      res.status(409).json({ error: `Category "${newName}" already exists.` });
      return;
    }

    catalog.categories[idx] = newName;
    catalog.products = catalog.products.map((p) =>
      p.category === oldName ? { ...p, category: newName } : p
    );
    saveCatalog(catalog);
    res.json(catalog);
  });

  // Delete category (optionally delete products inside or require empty)
  app.delete('/api/admin/categories/:name', requireAdmin, (req, res) => {
    const targetName = req.params.name;
    const deleteProducts = req.query.deleteProducts === 'true';

    const catalog = readCatalog();
    const idx = catalog.categories.findIndex((c) => c === targetName);
    if (idx === -1) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }

    const productCount = catalog.products.filter((p) => p.category === targetName).length;
    if (productCount > 0 && !deleteProducts) {
      res.status(409).json({
        error: `This category still has ${productCount} product${productCount === 1 ? '' : 's'}. Move or delete them first.`,
        productCount,
      });
      return;
    }

    catalog.categories.splice(idx, 1);
    if (deleteProducts) {
      catalog.products = catalog.products.filter((p) => p.category !== targetName);
    }
    saveCatalog(catalog);
    res.json(catalog);
  });

  // Add new product
  app.post('/api/admin/products', requireAdmin, jsonStandard, (req, res) => {
    const body = req.body ?? {};
    const name = sanitizeShortText(body.name, 120);
    const category = sanitizeShortText(body.category, 80);
    const primaryFabric = sanitizeShortText(body.primaryFabric, 60) || 'Cotton';
    const description = sanitizeShortText(body.description, 400) || `Signature product from Rudra Overseas.`;
    const fabricNote = sanitizeShortText(body.fabricNote, 120) || '100% AZO & PCP Free';
    const dimensionNote = sanitizeShortText(body.dimensionNote, 80);
    const image = sanitizeShortText(body.image, 500);
    const featured = Boolean(body.featured);

    const availableFabrics = Array.isArray(body.availableFabrics)
      ? body.availableFabrics
          .filter((f: unknown): f is string => typeof f === 'string' && f.trim().length > 0)
          .map((f: string) => f.trim().slice(0, 60))
          .slice(0, 15)
      : [primaryFabric];

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter a product name.' });
      return;
    }
    if (!category) {
      res.status(400).json({ error: 'Please choose a category.' });
      return;
    }
    if (!image || !isSafeImageUrl(image)) {
      res.status(400).json({ error: 'Please upload a photo or enter a valid image URL.' });
      return;
    }

    const catalog = readCatalog();
    if (!catalog.categories.includes(category)) {
      catalog.categories.push(category);
    }

    const baseId = slugify(`${category}-${name}`) || 'product';
    let id = baseId;
    if (catalog.products.some((p) => p.id === id)) {
      id = `${baseId}-${crypto.randomUUID().slice(0, 6)}`;
    }

    const newProduct: ProductItem = {
      id,
      name,
      category,
      primaryFabric,
      availableFabrics: availableFabrics.includes(primaryFabric)
        ? availableFabrics
        : [primaryFabric, ...availableFabrics],
      description,
      fabricNote,
      ...(dimensionNote ? { dimensionNote } : {}),
      image,
      fallbackImage: IMAGES.scarvesApparel,
      imageAlt: `Rudra Overseas ${name}`,
      featured,
    };

    catalog.products.push(newProduct);
    saveCatalog(catalog);
    res.status(201).json({ product: newProduct, catalog });
  });

  // Update existing product
  app.patch('/api/admin/products/:id', requireAdmin, jsonStandard, (req, res) => {
    const productId = req.params.id;
    const body = req.body ?? {};
    const catalog = readCatalog();
    const idx = catalog.products.findIndex((p) => p.id === productId);
    if (idx === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    const existing = catalog.products[idx];
    const name =
      body.name !== undefined ? sanitizeShortText(body.name, 120) : existing.name;
    const category =
      body.category !== undefined ? sanitizeShortText(body.category, 80) : existing.category;
    const primaryFabric =
      body.primaryFabric !== undefined
        ? sanitizeShortText(body.primaryFabric, 60)
        : existing.primaryFabric;
    const description =
      body.description !== undefined
        ? sanitizeShortText(body.description, 400)
        : existing.description;
    const fabricNote =
      body.fabricNote !== undefined
        ? sanitizeShortText(body.fabricNote, 120)
        : existing.fabricNote;
    const dimensionNote =
      body.dimensionNote !== undefined
        ? sanitizeShortText(body.dimensionNote, 80)
        : existing.dimensionNote ?? '';
    const image =
      body.image !== undefined ? sanitizeShortText(body.image, 500) : existing.image;
    const featured =
      body.featured !== undefined ? Boolean(body.featured) : Boolean(existing.featured);

    if (name.length < 2) {
      res.status(400).json({ error: 'Product name must be at least 2 characters.' });
      return;
    }
    if (!category) {
      res.status(400).json({ error: 'Please select a category.' });
      return;
    }
    if (!image || !isSafeImageUrl(image)) {
      res.status(400).json({ error: 'Please upload a valid photo or image URL.' });
      return;
    }

    const availableFabrics = Array.isArray(body.availableFabrics)
      ? body.availableFabrics
          .filter((f: unknown): f is string => typeof f === 'string' && f.trim().length > 0)
          .map((f: string) => f.trim().slice(0, 60))
          .slice(0, 15)
      : existing.availableFabrics;

    if (!catalog.categories.includes(category)) {
      catalog.categories.push(category);
    }

    const updated: ProductItem = {
      ...existing,
      name,
      category,
      primaryFabric: primaryFabric || 'Cotton',
      availableFabrics: availableFabrics.includes(primaryFabric || 'Cotton')
        ? availableFabrics
        : [primaryFabric || 'Cotton', ...availableFabrics],
      description,
      fabricNote,
      image,
      imageAlt: `Rudra Overseas ${name}`,
      featured,
    };

    if (dimensionNote) {
      updated.dimensionNote = dimensionNote;
    } else {
      delete updated.dimensionNote;
    }

    catalog.products[idx] = updated;
    saveCatalog(catalog);
    res.json({ product: updated, catalog });
  });

  // Delete product
  app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
    const productId = req.params.id;
    const catalog = readCatalog();
    const idx = catalog.products.findIndex((p) => p.id === productId);
    if (idx === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    catalog.products.splice(idx, 1);
    saveCatalog(catalog);
    res.json({ catalog });
  });

  // Return 404 JSON for unknown API routes
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  // Vite dev middleware vs. production static build
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(DIST_DIR, {
        etag: true,
        lastModified: true,
        setHeaders(res, filePath) {
          const normalized = filePath.replace(/\\/g, '/');
          if (normalized.endsWith('/index.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (normalized.includes('/assets/') && /\.(js|css|woff2?)$/i.test(normalized)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(jpe?g|png|webp|gif|svg|mp4|webm)$/i.test(normalized)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Rudra Overseas server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
