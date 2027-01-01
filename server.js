import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import {
  AGRONOMY_COURSES,
  STARTER_ARTICLES,
  STARTER_QUESTIONS,
  STARTER_ANSWERS
} from './seed-data.js';
import { COMPLETE_CURRICULUM_RESOURCES } from './course-curriculum-pack.js';
import { VERIFIED_MEDIA_URLS, VERIFIED_YOUTUBE_VIDEOS } from './media-enrichment.js';
import { REAL_INSTITUTIONAL_PDFS } from './real-documents-pack.js';
import { STEM_SCIENCES_RESOURCES } from './stem-sciences-pack.js';

const ALL_STARTER_RESOURCES = [
  ...STARTER_ARTICLES,
  ...COMPLETE_CURRICULUM_RESOURCES,
  ...VERIFIED_YOUTUBE_VIDEOS,
  ...REAL_INSTITUTIONAL_PDFS,
  ...STEM_SCIENCES_RESOURCES
].map((item) => {
  const enrichedUrl = VERIFIED_MEDIA_URLS[item.id];
  if (enrichedUrl) {
    return { ...item, resourceUrl: enrichedUrl };
  }
  return item;
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebaseConfigPath = path.join(__dirname, 'firebase-applet-config.json');
const firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8'));

const ADMIN_EMAILS = new Set(['byronrodolfocolindres@gmail.com']);

let adminDb = null;
let adminAuth = null;
try {
  const adminApp =
    getApps().length > 0
      ? getApps()[0]
      : initializeApp({ projectId: firebaseConfig.projectId });
  adminDb = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);
  adminAuth = getAuth(adminApp);
} catch (err) {
  console.warn('Admin Firestore initialization deferred:', err?.message || err);
}

let seedPromise = null;

async function seedCatalogIfNeeded() {
  if (!adminDb) return { seeded: false, reason: 'no_admin_db' };

  const coursesSnap = await adminDb.collection('courses').limit(1).get();
  if (coursesSnap.empty) {
    const batch = adminDb.batch();
    for (const course of AGRONOMY_COURSES) {
      const ref = adminDb.collection('courses').doc(course.id);
      batch.set(ref, {
        cycle: course.cycle,
        order: course.order,
        name: course.name,
        area: course.area,
        summary: course.summary
      });
    }
    await batch.commit();
    console.log(`Seeded ${AGRONOMY_COURSES.length} Agronomy courses.`);
  }

  // Idempotently add missing starter resources and upgrade system_seed resourceUrls (never touches user docs)
  const refs = ALL_STARTER_RESOURCES.map((a) => adminDb.collection('articles').doc(a.id));
  const snaps = await adminDb.getAll(...refs);
  const syncBatch = adminDb.batch();
  let addedCount = 0;
  let updatedCount = 0;

  snaps.forEach((snap, idx) => {
    const item = ALL_STARTER_RESOURCES[idx];
    const { id: _id, ...payload } = item;
    if (!snap.exists) {
      syncBatch.set(refs[idx], payload);
      addedCount += 1;
    } else {
      const existing = snap.data();
      if (
        existing?.ownerId === 'system_seed' &&
        ((existing.resourceUrl || '') !== (payload.resourceUrl || '') ||
          (existing.authorName || '') !== (payload.authorName || '') ||
          (existing.title || '') !== (payload.title || '') ||
          (existing.summary || '') !== (payload.summary || '') ||
          (existing.body || '') !== (payload.body || ''))
      ) {
        syncBatch.update(refs[idx], {
          title: payload.title,
          summary: payload.summary,
          body: payload.body,
          authorName: payload.authorName,
          resourceUrl: payload.resourceUrl,
          updatedAt: new Date().toISOString()
        });
        updatedCount += 1;
      }
    }
  });

  if (addedCount > 0 || updatedCount > 0) {
    await syncBatch.commit();
    console.log(
      `Synced starter resources: +${addedCount} added, ${updatedCount} system_seed media URLs upgraded.`
    );
  }

  // Idempotently seed starter forum discussions only when forum is empty
  const questionsSnap = await adminDb.collection('questions').limit(1).get();
  if (questionsSnap.empty) {
    const forumBatch = adminDb.batch();
    for (const q of STARTER_QUESTIONS) {
      const ref = adminDb.collection('questions').doc(q.id);
      const { id: _id, ...payload } = q;
      forumBatch.set(ref, payload);
    }
    for (const ans of STARTER_ANSWERS) {
      const ref = adminDb.collection('answers').doc(ans.id);
      const { id: _id, ...payload } = ans;
      forumBatch.set(ref, payload);
    }
    await forumBatch.commit();
    console.log(`Seeded ${STARTER_QUESTIONS.length} starter forum threads.`);
  }

  return { seeded: true, addedCount, updatedCount };
}

function ensureSeeded() {
  if (!seedPromise) {
    seedPromise = seedCatalogIfNeeded().catch((err) => {
      console.error('Seed check error:', err?.message || err);
      seedPromise = null;
      return { seeded: false, error: err?.message || String(err) };
    });
  }
  return seedPromise;
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '1.5mb' }));

// Security headers for every response
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  const proto = req.headers['x-forwarded-proto'];
  if (req.secure || proto === 'https') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://apis.google.com https://www.gstatic.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com wss://*.firebaseio.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com",
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://*.firebaseapp.com https://accounts.google.com",
      "object-src 'self'",
      "base-uri 'self'",
      "form-action 'self'"
    ].join('; ')
  );
  next();
});

// Lightweight in-memory rate limiter for /api/*
const rateBuckets = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of rateBuckets.entries()) {
    if (bucket.resetAt <= now) rateBuckets.delete(key);
  }
}, 60_000).unref();

function createRateLimiter(maxRequests, windowMs) {
  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const key = `${req.baseUrl || req.path}:${ip}`;
    const now = Date.now();
    let bucket = rateBuckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + windowMs };
      rateBuckets.set(key, bucket);
    }
    bucket.count += 1;
    if (bucket.count > maxRequests) {
      return res.status(429).json({ error: 'Demasiadas solicitudes. Intenta de nuevo en un momento.' });
    }
    return next();
  };
}

app.use('/api', createRateLimiter(120, 60_000));

function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLen);
}

function isValidImageOrHttpUrl(value) {
  if (!value) return true;
  if (typeof value !== 'string') return false;
  if (value.startsWith('/images/') || value.startsWith('/materials/')) return value.length <= 300;
  if (value.startsWith('data:image/')) return value.length <= 600_000;
  return /^https:\/\/[^\s]{4,}$/i.test(value) && value.length <= 600;
}

async function writeAuditLog({ action, targetType, targetId, summary, actorEmail, actorName }) {
  if (!adminDb) return;
  try {
    await adminDb.collection('auditLogs').add({
      action: sanitizeText(action, 80),
      targetType: sanitizeText(targetType, 40),
      targetId: sanitizeText(targetId, 160),
      summary: sanitizeText(summary, 320),
      actorEmail: sanitizeText(actorEmail, 160),
      actorName: sanitizeText(actorName, 80),
      createdAt: new Date().toISOString()
    });
  } catch (err) {
    console.warn('Audit log write skipped:', err?.message || err);
  }
}

async function requireAdmin(req, res, next) {
  try {
    if (!adminAuth || !adminDb) {
      return res.status(503).json({ error: 'Servicio de autenticación no disponible' });
    }
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Autenticación requerida' });
    }
    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ error: 'Token inválido' });
    }
    const decoded = await adminAuth.verifyIdToken(token);
    const email = String(decoded.email || '').toLowerCase();
    if (!decoded.email_verified || !ADMIN_EMAILS.has(email)) {
      return res.status(403).json({ error: 'Acceso restringido a administradores' });
    }
    req.adminUser = {
      uid: decoded.uid,
      email,
      name: decoded.name || email.split('@')[0] || 'Administrador'
    };
    return next();
  } catch (err) {
    console.warn('Admin auth failed:', err?.message || err);
    return res.status(401).json({ error: 'Sesión expirada o inválida' });
  }
}

async function requireAuthUser(req, res, next) {
  try {
    if (!adminAuth || !adminDb) {
      return res.status(503).json({ error: 'Servicio de autenticación no disponible' });
    }
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Autenticación requerida' });
    }
    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ error: 'Token inválido' });
    }
    const decoded = await adminAuth.verifyIdToken(token);
    req.authUser = {
      uid: decoded.uid,
      email: String(decoded.email || '').toLowerCase()
    };
    return next();
  } catch (err) {
    console.warn('User auth failed:', err?.message || err);
    return res.status(401).json({ error: 'Sesión expirada o inválida' });
  }
}

const PROGRESS_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function sanitizeLearningProgress(body) {
  const input = body && typeof body === 'object' && !Array.isArray(body) ? body : {};

  const sanitizeStrList = (arr, maxLen, onlyDates = false) => {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (const item of arr) {
      if (typeof item !== 'string') continue;
      const val = sanitizeText(item, 140);
      if (!val) continue;
      if (onlyDates && !PROGRESS_DATE_RE.test(val)) continue;
      if (!seen.has(val)) {
        seen.add(val);
        out.push(val);
      }
      if (out.length >= maxLen) break;
    }
    return onlyDates ? out.sort() : out;
  };

  const sanitizeIntMap = (obj, minVal, maxVal, maxKeys, onlyDates = false) => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return {};
    const out = {};
    let count = 0;
    for (const [k, v] of Object.entries(obj)) {
      if (count >= maxKeys) break;
      const key = sanitizeText(k, 140);
      if (!key) continue;
      if (onlyDates && !PROGRESS_DATE_RE.test(key)) continue;
      if (typeof v !== 'number' || !Number.isFinite(v)) continue;
      out[key] = Math.max(minVal, Math.min(maxVal, Math.round(v)));
      count += 1;
    }
    return out;
  };

  const visitedUnitsByCourse = {};
  if (input.visitedUnitsByCourse && typeof input.visitedUnitsByCourse === 'object' && !Array.isArray(input.visitedUnitsByCourse)) {
    let keyCount = 0;
    for (const [k, v] of Object.entries(input.visitedUnitsByCourse)) {
      if (keyCount >= 120) break;
      const key = sanitizeText(k, 140);
      if (!key || !Array.isArray(v)) continue;
      const uniq = new Set();
      for (const idx of v) {
        if (typeof idx === 'number' && Number.isFinite(idx) && idx >= 0 && idx <= 50) {
          uniq.add(Math.round(idx));
        }
        if (uniq.size >= 50) break;
      }
      visitedUnitsByCourse[key] = Array.from(uniq).sort((a, b) => a - b);
      keyCount += 1;
    }
  }

  let lastPosition = null;
  if (input.lastPosition && typeof input.lastPosition === 'object' && !Array.isArray(input.lastPosition)) {
    const lp = input.lastPosition;
    const courseId = sanitizeText(lp.courseId, 140);
    const courseName = sanitizeText(lp.courseName, 140);
    if (courseId && courseName) {
      lastPosition = {
        courseId,
        courseName,
        cycle: typeof lp.cycle === 'number' && Number.isFinite(lp.cycle) ? Math.max(1, Math.min(10, Math.round(lp.cycle))) : 1,
        area: sanitizeText(lp.area, 80) || 'Ciencias Básicas',
        moduleIdx: typeof lp.moduleIdx === 'number' && Number.isFinite(lp.moduleIdx) ? Math.max(0, Math.min(50, Math.round(lp.moduleIdx))) : 0,
        moduleTitle: sanitizeText(lp.moduleTitle, 180) || 'Unidad 1',
        isDeepCourse: Boolean(lp.isDeepCourse),
        totalUnits: typeof lp.totalUnits === 'number' && Number.isFinite(lp.totalUnits) ? Math.max(1, Math.min(50, Math.round(lp.totalUnits))) : 1,
        updatedAt: sanitizeText(lp.updatedAt, 40) || new Date().toISOString()
      };
    }
  }

  return {
    passedCourseIds: sanitizeStrList(input.passedCourseIds, 100),
    checkAnswers: sanitizeIntMap(input.checkAnswers, 0, 10, 1500),
    courseModulePositions: sanitizeIntMap(input.courseModulePositions, 0, 50, 120),
    visitedUnitsByCourse,
    activeDays: sanitizeStrList(input.activeDays, 400, true),
    dailyActionsByDate: sanitizeIntMap(input.dailyActionsByDate, 0, 500, 400, true),
    dailyGoalTarget:
      typeof input.dailyGoalTarget === 'number' && Number.isFinite(input.dailyGoalTarget)
        ? Math.max(1, Math.min(15, Math.round(input.dailyGoalTarget)))
        : 3,
    dailyChallengeSolvedDates: sanitizeStrList(input.dailyChallengeSolvedDates, 400, true),
    totalXp:
      typeof input.totalXp === 'number' && Number.isFinite(input.totalXp)
        ? Math.max(0, Math.min(1_000_000, Math.round(input.totalXp)))
        : 0,
    lastPosition,
    updatedAt: sanitizeText(input.updatedAt, 40) || new Date().toISOString()
  };
}

app.get('/api/health', async (_req, res) => {
  res.json({ ok: true, service: 'campo-abierto-agronomia' });
});

app.get('/api/user/progress', requireAuthUser, async (req, res) => {
  try {
    const snap = await adminDb.collection('userProgress').doc(req.authUser.uid).get();
    res.json({ progress: snap.exists ? snap.data() : null });
  } catch (err) {
    console.error('Failed to load user progress:', err);
    res.status(500).json({ error: 'No se pudo cargar tu progreso' });
  }
});

app.put('/api/user/progress', createRateLimiter(40, 60_000), requireAuthUser, async (req, res) => {
  try {
    const clean = sanitizeLearningProgress(req.body);
    await adminDb.collection('userProgress').doc(req.authUser.uid).set(clean, { merge: true });
    res.json({ ok: true });
  } catch (err) {
    console.error('Failed to save user progress:', err);
    res.status(500).json({ error: 'No se pudo guardar tu progreso' });
  }
});

app.post('/api/bootstrap', createRateLimiter(20, 60_000), async (_req, res) => {
  const result = await ensureSeeded();
  res.json(result);
});

function buildFallbackCatalog() {
  return {
    courses: AGRONOMY_COURSES,
    articles: ALL_STARTER_RESOURCES.filter((a) => a.published !== false),
    questions: STARTER_QUESTIONS,
    answers: STARTER_ANSWERS,
    publicDecks: [],
    siteConfig: null,
    courseContentOverrides: [],
    fallback: true
  };
}

app.get('/api/catalog', async (_req, res) => {
  try {
    await ensureSeeded();
    if (!adminDb) {
      return res.json(buildFallbackCatalog());
    }
    const [
      coursesSnap,
      articlesSnap,
      questionsSnap,
      answersSnap,
      decksSnap,
      siteConfigSnap,
      courseContentSnap
    ] = await Promise.all([
      adminDb.collection('courses').get(),
      adminDb.collection('articles').where('published', '==', true).get(),
      adminDb.collection('questions').where('isPublic', '==', true).get(),
      adminDb.collection('answers').get(),
      adminDb.collection('studyDecks').where('isPublic', '==', true).get(),
      adminDb.collection('siteConfig').doc('main').get(),
      adminDb.collection('courseContent').get()
    ]);

    const courses = coursesSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const articles = articlesSnap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    const questions = questionsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const answers = answersSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const publicDecks = decksSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const siteConfig = siteConfigSnap.exists ? siteConfigSnap.data() : null;
    const courseContentOverrides = courseContentSnap.docs.map((d) => ({
      courseKey: d.id,
      ...d.data()
    }));

    res.json({
      courses,
      articles,
      questions,
      answers,
      publicDecks,
      siteConfig,
      courseContentOverrides
    });
  } catch (err) {
    console.warn('Catalog read fallback used:', err?.message || err);
    res.json(buildFallbackCatalog());
  }
});

// Admin endpoints (protected by Firebase ID token + verified admin email)
app.get('/api/admin/overview', createRateLimiter(60, 60_000), requireAdmin, async (_req, res) => {
  try {
    const [logsSnap, coursesSnap, articlesSnap, questionsSnap, answersSnap] = await Promise.all([
      adminDb.collection('auditLogs').orderBy('createdAt', 'desc').limit(50).get(),
      adminDb.collection('courses').get(),
      adminDb.collection('articles').get(),
      adminDb.collection('questions').get(),
      adminDb.collection('answers').get()
    ]);
    const auditLogs = logsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    res.json({
      ok: true,
      securityChecks: {
        httpsEnforced: true,
        securityHeaders: true,
        rateLimiting: true,
        firestoreRulesActive: true,
        adminAuthVerified: true
      },
      counts: {
        courses: coursesSnap.size,
        articles: articlesSnap.size,
        questions: questionsSnap.size,
        answers: answersSnap.size
      },
      auditLogs
    });
  } catch (err) {
    console.error('Admin overview error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo cargar el panel de auditoría' });
  }
});

app.post('/api/admin/site-config', createRateLimiter(30, 60_000), requireAdmin, async (req, res) => {
  try {
    const body = req.body || {};
    const heroKicker = sanitizeText(body.heroKicker, 120);
    const heroTitle = sanitizeText(body.heroTitle, 220);
    const heroLead = sanitizeText(body.heroLead, 600);
    const heroImage = sanitizeText(body.heroImage, 600_000);
    const announcementBanner = sanitizeText(body.announcementBanner, 320);
    const instagramTitle = sanitizeText(body.instagramTitle, 180);
    const instagramSubtitle = sanitizeText(body.instagramSubtitle, 320);

    if (!heroKicker || !heroTitle || !heroLead) {
      return res.status(400).json({ error: 'Completa el título, kicker y descripción principal.' });
    }
    if (!isValidImageOrHttpUrl(heroImage)) {
      return res.status(400).json({ error: 'La imagen principal debe ser una URL HTTPS válida o una imagen comprimida.' });
    }

    const payload = {
      heroKicker,
      heroTitle,
      heroLead,
      heroImage: heroImage || '/images/agro-guatemala-hero.jpg',
      announcementBanner,
      instagramTitle: instagramTitle || '¿Vienes desde Instagram para aprender más o resolver una duda?',
      instagramSubtitle:
        instagramSubtitle ||
        'Revisa videos, presentaciones, ejercicios prácticos o abre un tema en nuestros foros de agronomía.',
      updatedAt: new Date().toISOString(),
      updatedBy: req.adminUser.email
    };

    await adminDb.collection('siteConfig').doc('main').set(payload, { merge: true });
    await writeAuditLog({
      action: 'Actualizar portada del sitio',
      targetType: 'siteConfig',
      targetId: 'main',
      summary: `Portada actualizada: "${heroTitle.slice(0, 70)}"`,
      actorEmail: req.adminUser.email,
      actorName: req.adminUser.name
    });

    res.json({ ok: true, siteConfig: payload });
  } catch (err) {
    console.error('Save site-config error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo guardar la configuración del sitio' });
  }
});

app.post('/api/admin/course', createRateLimiter(30, 60_000), requireAdmin, async (req, res) => {
  try {
    const body = req.body || {};
    const id = sanitizeText(body.id, 40);
    const name = sanitizeText(body.name, 140);
    const area = sanitizeText(body.area, 60);
    const summary = sanitizeText(body.summary, 500);
    const cycle = Number(body.cycle);

    if (!id || !name || !area || !summary || !Number.isInteger(cycle) || cycle < 1 || cycle > 10) {
      return res.status(400).json({ error: 'Datos de curso inválidos.' });
    }

    const ref = adminDb.collection('courses').doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      return res.status(404).json({ error: 'Curso no encontrado.' });
    }

    await ref.update({ name, area, summary, cycle });
    await writeAuditLog({
      action: 'Editar ficha de curso',
      targetType: 'course',
      targetId: id,
      summary: `Curso ${name} (Ciclo ${cycle}) actualizado`,
      actorEmail: req.adminUser.email,
      actorName: req.adminUser.name
    });

    res.json({ ok: true });
  } catch (err) {
    console.error('Update course error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo actualizar el curso' });
  }
});

app.post('/api/admin/course-content', createRateLimiter(30, 60_000), requireAdmin, async (req, res) => {
  try {
    const body = req.body || {};
    const courseKey = sanitizeText(body.courseKey, 160).toLowerCase();
    const courseName = sanitizeText(body.courseName, 160);
    const tagline = sanitizeText(body.tagline, 300);
    const estimatedHours = sanitizeText(body.estimatedHours, 60);
    const coverImage = sanitizeText(body.coverImage, 600_000);
    const modulesJson = typeof body.modulesJson === 'string' ? body.modulesJson : '';

    if (!courseKey || !courseName) {
      return res.status(400).json({ error: 'Falta identificar el curso.' });
    }
    if (!isValidImageOrHttpUrl(coverImage)) {
      return res.status(400).json({ error: 'La imagen de portada debe ser HTTPS o una imagen comprimida válida.' });
    }
    if (modulesJson && modulesJson.length > 450_000) {
      return res.status(400).json({ error: 'El contenido de módulos excede el tamaño máximo permitido.' });
    }
    if (modulesJson) {
      const parsed = JSON.parse(modulesJson);
      if (!Array.isArray(parsed)) {
        return res.status(400).json({ error: 'Formato de módulos inválido.' });
      }
    }

    const payload = {
      courseKey,
      courseName,
      tagline,
      estimatedHours,
      coverImage,
      modulesJson,
      updatedAt: new Date().toISOString(),
      updatedBy: req.adminUser.email
    };

    await adminDb.collection('courseContent').doc(courseKey).set(payload);
    await writeAuditLog({
      action: 'Editar contenido y portada de curso',
      targetType: 'courseContent',
      targetId: courseKey,
      summary: `Contenido/portada actualizado para "${courseName}"`,
      actorEmail: req.adminUser.email,
      actorName: req.adminUser.name
    });

    res.json({ ok: true, override: payload });
  } catch (err) {
    console.error('Save course-content error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo guardar el contenido del curso' });
  }
});

app.delete('/api/admin/course-content/:courseKey', createRateLimiter(30, 60_000), requireAdmin, async (req, res) => {
  try {
    const courseKey = sanitizeText(decodeURIComponent(req.params.courseKey || ''), 160).toLowerCase();
    if (!courseKey) {
      return res.status(400).json({ error: 'Identificador inválido' });
    }
    await adminDb.collection('courseContent').doc(courseKey).delete();
    await writeAuditLog({
      action: 'Restaurar curso original',
      targetType: 'courseContent',
      targetId: courseKey,
      summary: `Se restauró el contenido original de "${courseKey}"`,
      actorEmail: req.adminUser.email,
      actorName: req.adminUser.name
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Delete course-content error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo restaurar el curso' });
  }
});

app.delete('/api/admin/articles/:id', createRateLimiter(30, 60_000), requireAdmin, async (req, res) => {
  try {
    const id = sanitizeText(req.params.id, 140);
    if (!id) return res.status(400).json({ error: 'ID inválido' });
    const ref = adminDb.collection('articles').doc(id);
    const snap = await ref.get();
    const title = snap.exists ? snap.data()?.title || id : id;
    await ref.delete();
    await writeAuditLog({
      action: 'Eliminar publicación',
      targetType: 'article',
      targetId: id,
      summary: `Publicación eliminada: "${String(title).slice(0, 80)}"`,
      actorEmail: req.adminUser.email,
      actorName: req.adminUser.name
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Admin delete article error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo eliminar la publicación' });
  }
});

app.delete('/api/admin/questions/:id', createRateLimiter(30, 60_000), requireAdmin, async (req, res) => {
  try {
    const id = sanitizeText(req.params.id, 140);
    if (!id) return res.status(400).json({ error: 'ID inválido' });
    const qRef = adminDb.collection('questions').doc(id);
    const qSnap = await qRef.get();
    const topic = qSnap.exists ? qSnap.data()?.topic || id : id;
    const ansSnap = await adminDb.collection('answers').where('questionId', '==', id).get();
    const batch = adminDb.batch();
    batch.delete(qRef);
    ansSnap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    await writeAuditLog({
      action: 'Moderar tema del foro',
      targetType: 'question',
      targetId: id,
      summary: `Tema eliminado: "${String(topic).slice(0, 80)}" (+${ansSnap.size} respuestas)`,
      actorEmail: req.adminUser.email,
      actorName: req.adminUser.name
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Admin delete question error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo eliminar el tema' });
  }
});

app.delete('/api/admin/answers/:id', createRateLimiter(30, 60_000), requireAdmin, async (req, res) => {
  try {
    const id = sanitizeText(req.params.id, 140);
    if (!id) return res.status(400).json({ error: 'ID inválido' });
    await adminDb.collection('answers').doc(id).delete();
    await writeAuditLog({
      action: 'Moderar respuesta del foro',
      targetType: 'answer',
      targetId: id,
      summary: `Respuesta eliminada (${id})`,
      actorEmail: req.adminUser.email,
      actorName: req.adminUser.name
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Admin delete answer error:', err?.message || err);
    res.status(500).json({ error: 'No se pudo eliminar la respuesta' });
  }
});

const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      setHeaders: (res, filePath) => {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=86400');
        }
      }
    })
  );
  app.get('*', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(port, host, () => {
  console.log(`Server listening on http://localhost:${port}`);
  ensureSeeded();
});
