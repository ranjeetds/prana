import {
  identifyLanguage,
  parseDocAI,
  scanDesiPlateVision,
  embedTextTokenFactory,
  scoreFitnessPrism,
  analyzeFitnessLog105B,
  translateMayura,
  synthesizeBulbul,
  transcribeSaaras,
  answerVoiceAgent105B,
} from "./sarvam.js";
import {
  randomId,
  hashPassword,
  verifyPassword,
  createSession,
  getSessionUser,
  parseCookie,
  sessionCookieHeader,
  clearSessionCookieHeader,
  seedStarterFitnessData,
} from "./auth.js";
import { LANDING_HTML, authPageHtml } from "./landing.js";
import { PRANA_APP_HTML } from "./ui.js";

const PRANA_ICON_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">' +
      '<rect width="512" height="512" rx="112" fill="#059669"/>' +
      '<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#020617" font-family="sans-serif" font-weight="800" font-size="220">प्रा</text>' +
      "</svg>"
  );

const PWA_MANIFEST = {
  name: "Prana — Indian-Language AI Gym, Diet & Lab Coach",
  short_name: "Prana",
  description:
    "Hands-free Indian-language AI gym, desi diet, and lab report coach powered by Sarvam AI.",
  start_url: "/app",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  theme_color: "#059669",
  background_color: "#020617",
  icons: [
    { src: PRANA_ICON_SVG, sizes: "192x192", type: "image/svg+xml", purpose: "any maskable" },
    { src: PRANA_ICON_SVG, sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" },
  ],
};

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...extraHeaders },
  });
}

function html(body, status = 200) {
  return new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function safeJsonParse(raw, fallback) {
  if (!raw || typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function todayISTDate() {
  return new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

function toInt(val, fallback = 0) {
  const n = Number(val);
  return Number.isFinite(n) ? Math.round(n) : fallback;
}

function isFileLike(v) {
  return Boolean(v && typeof v === "object" && typeof v.arrayBuffer === "function" && v.size > 0);
}

function shouldGenerateAudio(val, defaultVal = true) {
  if (val === null || val === undefined || val === "") return defaultVal;
  const s = String(val).trim().toLowerCase();
  return !["0", "false", "no", "off"].includes(s);
}

function hydrateWorkoutRow(r) {
  return {
    id: r.id,
    date: r.date,
    title: r.title,
    muscle_group: r.muscle_group,
    duration_min: r.duration_min,
    calories_burned: r.calories_burned,
    exercises: safeJsonParse(r.exercises_json, []),
    prism_scores: safeJsonParse(r.prism_json, {}),
    localized_brief: r.localized_brief || "",
    detected_lang: r.detected_lang || "en-IN",
    created_at: r.created_at,
  };
}

function hydrateMealRow(r) {
  const analysis = safeJsonParse(r.analysis_json, {});
  return {
    id: r.id,
    date: r.date,
    meal_name: r.meal_name,
    meal_type: r.meal_type,
    calories: r.calories,
    protein_g: r.protein_g,
    carbs_g: r.carbs_g,
    fat_g: r.fat_g,
    prism_scores: safeJsonParse(r.prism_json, {}),
    analysis,
    flags: Array.isArray(analysis.flags) ? analysis.flags : [],
    tips: Array.isArray(analysis.tips) ? analysis.tips : [],
    desi_protein_swap: analysis.desi_protein_swap || "",
    localized_brief: r.localized_brief || "",
    created_at: r.created_at,
  };
}

function parseIsoDayMs(dateStr) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || "").slice(0, 10));
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function computeStreakDays(dates) {
  const daySet = new Set();
  for (const d of dates) {
    const ms = parseIsoDayMs(d);
    if (ms !== null) daySet.add(ms);
  }
  if (daySet.size === 0) return 0;

  const sorted = Array.from(daySet).sort((a, b) => b - a);
  const DAY_MS = 24 * 3600 * 1000;
  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i - 1] - sorted[i] === DAY_MS) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

function cosineSimilarity(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length === 0 || a.length !== b.length) {
    return 0;
  }
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    const x = Number(a[i]) || 0;
    const y = Number(b[i]) || 0;
    dot += x * y;
    normA += x * x;
    normB += y * y;
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function keywordScore(query, haystack) {
  const q = String(query || "").toLowerCase().trim();
  const h = String(haystack || "").toLowerCase();
  if (!q || !h) return 0;
  if (h.includes(q)) return 0.95;
  const tokens = q.split(/[\s,.;:!?/+-]+/).filter((t) => t.length >= 2);
  if (tokens.length === 0) return 0;
  let matched = 0;
  for (const tok of tokens) {
    if (h.includes(tok)) matched++;
  }
  return matched > 0 ? Number((0.25 + 0.65 * (matched / tokens.length)).toFixed(4)) : 0;
}

async function readFormOrJson(request) {
  const ct = (request.headers.get("content-type") || "").toLowerCase();
  if (ct.includes("application/json")) {
    const obj = await request.json();
    return {
      get(key) {
        return obj && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : null;
      },
    };
  }
  return await request.formData();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const db = env.DB;

    // Public pages & PWA manifest
    if (request.method === "GET" && path === "/") {
      return html(LANDING_HTML);
    }
    if (request.method === "GET" && path === "/login") {
      return html(authPageHtml("login"));
    }
    if (request.method === "GET" && path === "/signup") {
      return html(authPageHtml("signup"));
    }
    if (request.method === "GET" && path === "/manifest.json") {
      return new Response(JSON.stringify(PWA_MANIFEST, null, 2), {
        status: 200,
        headers: {
          "content-type": "application/manifest+json; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      });
    }
    if (request.method === "GET" && path === "/app") {
      const user = await getSessionUser(request, db);
      if (!user) return Response.redirect(new URL("/login", url), 302);
      return html(PRANA_APP_HTML);
    }

    try {
      // Auth endpoints
      if (request.method === "POST" && path === "/api/auth/signup") {
        const body = await request.json();
        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const lang = String(body.preferred_lang || "hi-IN");
        const goal = String(body.goal || "Lean Muscle & Fat Loss").trim() || "Lean Muscle & Fat Loss";
        const dailyProtein = Math.max(20, toInt(body.daily_protein_g, 110));
        const dailyCalories = Math.max(800, toInt(body.daily_calories, 2100));

        if (!name || !email || password.length < 6) {
          return json({ error: "Name, valid email, and password (6+ chars) are required." }, 400);
        }
        const exists = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
        if (exists) return json({ error: "An account with this email already exists." }, 409);

        const userId = randomId("usr");
        const { hash, salt } = await hashPassword(password);
        await db
          .prepare(
            `INSERT INTO users (id, name, email, password_hash, password_salt, preferred_lang, goal, daily_protein_g, daily_calories)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(userId, name, email, hash, salt, lang, goal, dailyProtein, dailyCalories)
          .run();
        await seedStarterFitnessData(db, userId);
        const token = await createSession(db, userId);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/login") {
        const body = await request.json();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const user = await db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
        if (!user || !(await verifyPassword(password, user.password_hash, user.password_salt))) {
          return json({ error: "Invalid email or password." }, 401);
        }
        const token = await createSession(db, user.id);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/demo") {
        const demoEmail = "demo@prana.app";
        let user = await db.prepare("SELECT id FROM users WHERE email = ?").bind(demoEmail).first();
        if (!user) {
          const userId = randomId("usr");
          const { hash, salt } = await hashPassword("prana-demo-2026");
          await db
            .prepare(
              `INSERT INTO users (id, name, email, password_hash, password_salt, preferred_lang, goal, daily_protein_g, daily_calories)
               VALUES (?, ?, ?, ?, ?, 'hi-IN', 'Lean Muscle & Fat Loss', 110, 2100)`
            )
            .bind(userId, "Demo Athlete", demoEmail, hash, salt)
            .run();
          await seedStarterFitnessData(db, userId);
          user = { id: userId };
        }
        const token = await createSession(db, user.id);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/logout") {
        const token = parseCookie(request, "prana_session");
        if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
        return json({ ok: true }, 200, { "set-cookie": clearSessionCookieHeader() });
      }

      // Authenticated API guard
      const user = await getSessionUser(request, db);
      if (!user) return json({ error: "Unauthorized" }, 401);

      if (request.method === "GET" && path === "/api/me") {
        const [workoutsRes, mealsRes, coachRes, dateRowsRes] = await Promise.all([
          db
            .prepare("SELECT * FROM workouts WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT 100")
            .bind(user.id)
            .all(),
          db
            .prepare("SELECT * FROM meals WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT 100")
            .bind(user.id)
            .all(),
          db
            .prepare(
              "SELECT id, role, content, detected_lang, created_at FROM coach_messages WHERE user_id = ? ORDER BY created_at ASC LIMIT 50"
            )
            .bind(user.id)
            .all(),
          db
            .prepare(
              `SELECT date FROM workouts WHERE user_id = ?
               UNION
               SELECT date FROM meals WHERE user_id = ?`
            )
            .bind(user.id, user.id)
            .all(),
        ]);

        const streakDays = computeStreakDays((dateRowsRes.results || []).map((r) => r.date));
        return json({
          user,
          workouts: (workoutsRes.results || []).map(hydrateWorkoutRow),
          meals: (mealsRes.results || []).map(hydrateMealRow),
          coach_messages: coachRes.results || [],
          streak_days: streakDays,
        });
      }

      if (request.method === "POST" && path === "/api/profile") {
        const body = await request.json();
        const goal = String(body.goal ?? user.goal ?? "Lean Muscle & Fat Loss").trim() || user.goal;
        const dailyProtein = Math.max(20, toInt(body.daily_protein_g, user.daily_protein_g || 110));
        const dailyCalories = Math.max(800, toInt(body.daily_calories, user.daily_calories || 2100));
        const preferredLang = String(body.preferred_lang ?? user.preferred_lang ?? "hi-IN").trim() || "hi-IN";

        await db
          .prepare(
            "UPDATE users SET goal = ?, daily_protein_g = ?, daily_calories = ?, preferred_lang = ? WHERE id = ?"
          )
          .bind(goal, dailyProtein, dailyCalories, preferredLang, user.id)
          .run();

        return json({
          ok: true,
          user: {
            ...user,
            goal,
            daily_protein_g: dailyProtein,
            daily_calories: dailyCalories,
            preferred_lang: preferredLang,
          },
        });
      }

      if (request.method === "DELETE" && path.startsWith("/api/workouts/")) {
        const workoutId = decodeURIComponent(path.slice("/api/workouts/".length));
        if (!workoutId) return json({ error: "Missing workout id" }, 400);
        await db.prepare("DELETE FROM workouts WHERE id = ? AND user_id = ?").bind(workoutId, user.id).run();
        return json({ ok: true });
      }

      if (request.method === "DELETE" && path.startsWith("/api/meals/")) {
        const mealId = decodeURIComponent(path.slice("/api/meals/".length));
        if (!mealId) return json({ error: "Missing meal id" }, 400);
        await db.prepare("DELETE FROM meals WHERE id = ? AND user_id = ?").bind(mealId, user.id).run();
        return json({ ok: true });
      }

      // Sarvam AI endpoints
      const apiKey = env.SARVAM_API_KEY;
      if (!apiKey) return json({ error: "SARVAM_API_KEY not configured" }, 500);

      if (request.method === "POST" && path === "/api/workout/log") {
        const fd = await readFormOrJson(request);
        const audio = fd.get("audio");
        const text = String(fd.get("text") || "").trim();
        const targetLang = String(fd.get("language") || user.preferred_lang || "hi-IN");
        const genAudio = shouldGenerateAudio(fd.get("generate_audio"), true);

        let transcript = "";
        if (isFileLike(audio)) {
          transcript = await transcribeSaaras(audio, apiKey);
        }
        const rawText = [transcript, text].filter(Boolean).join("\n").trim();
        if (!rawText) return json({ error: "Please provide workout audio or text." }, 400);

        const detectedLang = await identifyLanguage(rawText, apiKey);
        const prismScores = await scoreFitnessPrism(rawText, apiKey);
        const analysis = await analyzeFitnessLog105B(rawText, "workout", prismScores, user.goal, apiKey);

        const summaryEn =
          analysis.short_spoken_summary_en || "Workout logged. Solid consistency — stay hydrated and hit your protein target.";
        const localizedBrief = await translateMayura(summaryEn, targetLang, apiKey);
        const audioB64 = genAudio ? await synthesizeBulbul(localizedBrief, targetLang, apiKey) : null;

        const id = randomId("wk");
        const date = todayISTDate();
        const title = String(analysis.title || "Gym Session").trim();
        const muscleGroup = String(analysis.muscle_group || "Full Body").trim();
        const durationMin = Math.max(1, toInt(analysis.duration_min, 45));
        const caloriesBurned = Math.max(0, toInt(analysis.calories_burned, 300));
        const exercises = Array.isArray(analysis.exercises) ? analysis.exercises : [];

        await db
          .prepare(
            `INSERT INTO workouts (
               id, user_id, date, title, muscle_group, duration_min, calories_burned,
               exercises_json, prism_json, localized_brief, detected_lang
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            id,
            user.id,
            date,
            title,
            muscleGroup,
            durationMin,
            caloriesBurned,
            JSON.stringify(exercises),
            JSON.stringify(prismScores),
            localizedBrief,
            detectedLang
          )
          .run();

        const savedWorkout = {
          id,
          date,
          title,
          muscle_group: muscleGroup,
          duration_min: durationMin,
          calories_burned: caloriesBurned,
          exercises,
          prism_scores: prismScores,
          localized_brief: localizedBrief,
          detected_lang: detectedLang,
          pr_highlight: analysis.pr_highlight || "",
          form_cues: Array.isArray(analysis.form_cues) ? analysis.form_cues : [],
          next_session_target: analysis.next_session_target || "",
        };

        return json({
          transcript,
          detected_lang: detectedLang,
          saved_workout: savedWorkout,
          prism_scores: prismScores,
          localized_brief: localizedBrief,
          audio_b64: audioB64,
        });
      }

      if (request.method === "POST" && path === "/api/meal/scan") {
        const fd = await readFormOrJson(request);
        const image = fd.get("image");
        const doc = fd.get("doc");
        const audio = fd.get("audio");
        const text = String(fd.get("text") || "").trim();
        const targetLang = String(fd.get("language") || user.preferred_lang || "hi-IN");
        const genAudio = shouldGenerateAudio(fd.get("generate_audio"), true);

        let visionRaw = "";
        let docRaw = "";
        let transcript = "";

        if (isFileLike(image)) {
          visionRaw = await scanDesiPlateVision(image, user.goal, apiKey);
        }
        if (isFileLike(doc)) {
          docRaw = await parseDocAI(doc, targetLang, apiKey);
        }
        if (isFileLike(audio)) {
          transcript = await transcribeSaaras(audio, apiKey);
        }

        const parts = [];
        if (visionRaw) parts.push(`Plate/Photo Vision Analysis:\n${visionRaw}`);
        if (docRaw) parts.push(`Document/Lab Report OCR:\n${docRaw}`);
        if (transcript) parts.push(`Voice Note:\n${transcript}`);
        if (text) parts.push(`User Note:\n${text}`);
        const rawText = parts.join("\n\n").trim();

        if (!rawText) {
          return json({ error: "Please provide a meal photo, lab/label document, audio, or text." }, 400);
        }

        const detectedLang = await identifyLanguage(rawText, apiKey);
        const prismScores = await scoreFitnessPrism(rawText, apiKey);
        const analysis = await analyzeFitnessLog105B(rawText, "meal", prismScores, user.goal, apiKey);

        const summaryEn =
          analysis.short_spoken_summary_en || "Meal logged. Check your protein swap and daily macro progress.";
        const localizedBrief = await translateMayura(summaryEn, targetLang, apiKey);
        const audioB64 = genAudio ? await synthesizeBulbul(localizedBrief, targetLang, apiKey) : null;

        const id = randomId("ml");
        const date = todayISTDate();
        const mealName = String(analysis.meal_name || "Scanned Meal").trim();
        const mealType = String(analysis.meal_type || (docRaw ? "Lab Report" : "Meal")).trim();
        const calories = Math.max(0, toInt(analysis.calories, 0));
        const proteinG = Math.max(0, toInt(analysis.protein_g, 0));
        const carbsG = Math.max(0, toInt(analysis.carbs_g, 0));
        const fatG = Math.max(0, toInt(analysis.fat_g, 0));
        const analysisPayload = {
          flags: Array.isArray(analysis.flags) ? analysis.flags : [],
          desi_protein_swap: analysis.desi_protein_swap || "",
          tips: Array.isArray(analysis.tips) ? analysis.tips : [],
        };

        await db
          .prepare(
            `INSERT INTO meals (
               id, user_id, date, meal_name, meal_type, calories, protein_g, carbs_g, fat_g,
               prism_json, analysis_json, localized_brief
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            id,
            user.id,
            date,
            mealName,
            mealType,
            calories,
            proteinG,
            carbsG,
            fatG,
            JSON.stringify(prismScores),
            JSON.stringify(analysisPayload),
            localizedBrief
          )
          .run();

        const savedMeal = {
          id,
          date,
          meal_name: mealName,
          meal_type: mealType,
          calories,
          protein_g: proteinG,
          carbs_g: carbsG,
          fat_g: fatG,
          prism_scores: prismScores,
          analysis: analysisPayload,
          flags: analysisPayload.flags,
          tips: analysisPayload.tips,
          desi_protein_swap: analysisPayload.desi_protein_swap,
          localized_brief: localizedBrief,
        };

        return json({
          transcript,
          detected_lang: detectedLang,
          vision_raw: visionRaw || docRaw || "",
          saved_meal: savedMeal,
          prism_scores: prismScores,
          localized_brief: localizedBrief,
          audio_b64: audioB64,
        });
      }

      if (request.method === "POST" && path === "/api/search") {
        const body = await request.json();
        const query = String(body.query || "").trim();
        if (!query) return json({ results: [] });

        const [workoutsRes, mealsRes] = await Promise.all([
          db
            .prepare(
              "SELECT id, date, title, muscle_group, exercises_json, localized_brief FROM workouts WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT 25"
            )
            .bind(user.id)
            .all(),
          db
            .prepare(
              "SELECT id, date, meal_name, meal_type, calories, protein_g, analysis_json, localized_brief FROM meals WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT 25"
            )
            .bind(user.id)
            .all(),
        ]);

        const candidates = [];
        for (const w of workoutsRes.results || []) {
          const ex = safeJsonParse(w.exercises_json, [])
            .map((e) => e?.name)
            .filter(Boolean)
            .join(", ");
          candidates.push({
            type: "workout",
            id: w.id,
            title: w.title,
            date: w.date,
            text: `${w.title} ${w.muscle_group} ${ex} ${w.localized_brief || ""}`.trim(),
          });
        }
        for (const m of mealsRes.results || []) {
          const an = safeJsonParse(m.analysis_json, {});
          const extra = [...(an.tips || []), ...(an.flags || []), an.desi_protein_swap || ""].join(" ");
          candidates.push({
            type: "meal",
            id: m.id,
            title: m.meal_name,
            date: m.date,
            text: `${m.meal_name} ${m.meal_type} ${m.protein_g}g protein ${m.calories} kcal ${extra} ${m.localized_brief || ""}`.trim(),
          });
        }

        if (candidates.length === 0) return json({ results: [] });

        const queryEmb = await embedTextTokenFactory(query, apiKey);
        let scored = [];

        if (queryEmb) {
          const capped = candidates.slice(0, 20);
          const embs = await Promise.all(capped.map((c) => embedTextTokenFactory(c.text, apiKey)));
          const anyEmbedded = embs.some(Boolean);
          if (anyEmbedded) {
            scored = capped.map((c, idx) => ({
              type: c.type,
              id: c.id,
              title: c.title,
              date: c.date,
              score: Number(
                (embs[idx] ? cosineSimilarity(queryEmb, embs[idx]) : keywordScore(query, c.text)).toFixed(4)
              ),
            }));
          }
        }

        if (scored.length === 0) {
          scored = candidates
            .map((c) => ({
              type: c.type,
              id: c.id,
              title: c.title,
              date: c.date,
              score: keywordScore(query, c.text),
            }))
            .filter((r) => r.score > 0);
        }

        scored.sort((a, b) => b.score - a.score);
        return json({ results: scored.slice(0, 10) });
      }

      if (request.method === "POST" && path === "/api/coach") {
        const fd = await readFormOrJson(request);
        const audio = fd.get("audio");
        let question = String(fd.get("question") || "").trim();
        const targetLang = String(fd.get("language") || user.preferred_lang || "hi-IN");

        let transcript = "";
        if (isFileLike(audio)) {
          transcript = await transcribeSaaras(audio, apiKey);
          question = transcript || question;
        }
        if (!question) return json({ error: "Please ask a question by voice or text." }, 400);

        const detectedLang = await identifyLanguage(question, apiKey);
        const [workoutsRes, mealsRes] = await Promise.all([
          db
            .prepare(
              "SELECT date, title, muscle_group, duration_min, calories_burned, exercises_json FROM workouts WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT 15"
            )
            .bind(user.id)
            .all(),
          db
            .prepare(
              "SELECT date, meal_name, meal_type, calories, protein_g, carbs_g, fat_g FROM meals WHERE user_id = ? ORDER BY date DESC, created_at DESC LIMIT 20"
            )
            .bind(user.id)
            .all(),
        ]);

        const workoutsSummary = (workoutsRes.results || []).map((w) => ({
          date: w.date,
          title: w.title,
          muscle_group: w.muscle_group,
          duration_min: w.duration_min,
          calories_burned: w.calories_burned,
          exercises: safeJsonParse(w.exercises_json, []),
        }));

        const ansEn = await answerVoiceAgent105B(question, workoutsSummary, mealsRes.results || [], user, apiKey);
        const ansLocal = await translateMayura(ansEn, targetLang, apiKey);
        const audioB64 = await synthesizeBulbul(ansLocal, targetLang, apiKey);

        await db
          .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'user', ?, ?)")
          .bind(randomId("msg"), user.id, question, detectedLang)
          .run();
        await db
          .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'assistant', ?, ?)")
          .bind(randomId("msg"), user.id, ansLocal, targetLang)
          .run();

        return json({
          transcript,
          detected_lang: detectedLang,
          answer: ansLocal,
          audio_b64: audioB64,
        });
      }

      return json({ error: "Not found" }, 404);
    } catch (err) {
      return json({ error: err?.message || String(err) }, 500);
    }
  },
};
