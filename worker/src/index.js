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
  generateTrainingPlan105B,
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

const WEBHOOK_ORIGIN = "https://prana.ranjeetrdhumal.workers.dev";
let extraTablesReady = false;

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

function toFloat(val, fallback = 0) {
  const n = Number(val);
  return Number.isFinite(n) ? Number(n.toFixed(2)) : fallback;
}

function isFileLike(v) {
  return Boolean(v && typeof v === "object" && typeof v.arrayBuffer === "function" && v.size > 0);
}

function shouldGenerateAudio(val, defaultVal = true) {
  if (val === null || val === undefined || val === "") return defaultVal;
  const s = String(val).trim().toLowerCase();
  return !["0", "false", "no", "off"].includes(s);
}

function toHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256Hex(str) {
  const bytes = new TextEncoder().encode(String(str));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return toHex(digest);
}

function generateApiKey() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return `pr_live_${toHex(bytes)}`;
}

function csvCell(val) {
  const s = String(val ?? "");
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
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

function hydratePlanRow(r) {
  const plan = safeJsonParse(r.plan_json, {});
  return {
    id: r.id,
    name: r.name,
    split_type: r.split_type,
    days_per_week: r.days_per_week,
    goal: r.goal,
    plan,
    weekly_schedule: Array.isArray(plan.weekly_schedule) ? plan.weekly_schedule : [],
    progression_rule: plan.progression_rule || "",
    recovery_protocol: Array.isArray(plan.recovery_protocol) ? plan.recovery_protocol : [],
    summary: plan.summary || plan.summary_en || "",
    created_at: r.created_at,
  };
}

function formatBotRow(r) {
  const platform = String(r.platform || "telegram").toLowerCase();
  return {
    id: r.id,
    platform,
    webhook_secret: r.webhook_secret,
    webhook_url: `${WEBHOOK_ORIGIN}/api/webhook/${platform}/${r.webhook_secret}`,
    bot_token: r.bot_token ? `••••${String(r.bot_token).slice(-4)}` : "",
    has_bot_token: Boolean(r.bot_token),
    chat_id: r.chat_id || "",
    enabled: Boolean(r.enabled),
    events_count: Number(r.events_count || 0),
    last_event_at: r.last_event_at || "",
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

async function ensureExtraTables(db) {
  if (extraTablesReady) return;
  try {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS bot_integrations (
           id TEXT PRIMARY KEY,
           user_id TEXT,
           platform TEXT,
           webhook_secret TEXT,
           bot_token TEXT DEFAULT '',
           chat_id TEXT DEFAULT '',
           enabled INTEGER DEFAULT 1,
           events_count INTEGER DEFAULT 0,
           last_event_at TEXT DEFAULT '',
           created_at TEXT DEFAULT CURRENT_TIMESTAMP
         )`
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS training_plans (
           id TEXT PRIMARY KEY,
           user_id TEXT,
           name TEXT,
           split_type TEXT DEFAULT 'Push/Pull/Legs',
           days_per_week INTEGER DEFAULT 4,
           goal TEXT DEFAULT 'Lean Muscle',
           plan_json TEXT,
           created_at TEXT DEFAULT CURRENT_TIMESTAMP
         )`
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS biometrics (
           id TEXT PRIMARY KEY,
           user_id TEXT,
           logged_date TEXT,
           weight_kg REAL DEFAULT 0,
           sleep_hours REAL DEFAULT 0,
           water_liters REAL DEFAULT 0,
           steps INTEGER DEFAULT 0,
           created_at TEXT DEFAULT CURRENT_TIMESTAMP
         )`
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS api_keys (
           id TEXT PRIMARY KEY,
           user_id TEXT,
           name TEXT,
           key_prefix TEXT,
           key_hash TEXT,
           created_at TEXT DEFAULT CURRENT_TIMESTAMP
         )`
      )
      .run();
    extraTablesReady = true;
  } catch (err) {
    extraTablesReady = false;
    throw err;
  }
}

async function ensureUserDefaults(db, user) {
  await ensureExtraTables(db);

  // Ensure every user has 1 default Telegram Gym Coach bot integration
  const botCountRow = await db
    .prepare("SELECT COUNT(*) AS cnt FROM bot_integrations WHERE user_id = ?")
    .bind(user.id)
    .first();
  if (!botCountRow || Number(botCountRow.cnt) === 0) {
    await db
      .prepare(
        `INSERT INTO bot_integrations (id, user_id, platform, webhook_secret, bot_token, chat_id, enabled, events_count, last_event_at)
         VALUES (?, ?, 'telegram', ?, '', '', 1, 0, '')`
      )
      .bind(randomId("bot"), user.id, randomId("whsec"))
      .run();
  }

  // Auto-seed Demo Athlete training plan & 5-day biometrics if empty
  if (user.email === "demo@prana.app") {
    const planCountRow = await db
      .prepare("SELECT COUNT(*) AS cnt FROM training_plans WHERE user_id = ?")
      .bind(user.id)
      .first();
    if (!planCountRow || Number(planCountRow.cnt) === 0) {
      const starterPlan = {
        name: "4-Week Push/Pull/Legs + Desi Recovery",
        split_type: "Push/Pull/Legs",
        days_per_week: 4,
        goal: "Lean Muscle & Fat Loss",
        progression_rule: "Add 2.5 kg to barbell compounds once all sets hit the top of the rep range with clean form.",
        weekly_schedule: [
          {
            day: "Day 1",
            focus: "Upper Push (Chest, Shoulders, Triceps)",
            exercises: [
              { name: "Flat Barbell Bench Press", sets: 4, reps: "8-10", rest_sec: 120 },
              { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", rest_sec: 90 },
              { name: "Seated Dumbbell Overhead Press", sets: 3, reps: "10-12", rest_sec: 90 },
              { name: "Cable Lateral Raises", sets: 3, reps: "15", rest_sec: 60 },
            ],
            desi_protein_pairing: "150g low-fat Paneer Bhurji + 2 multigrain rotis + 1 katori curd (~38g protein)",
          },
          {
            day: "Day 2",
            focus: "Upper Pull (Back, Rear Delts, Biceps)",
            exercises: [
              { name: "Weighted Pull-Ups / Lat Pulldown", sets: 4, reps: "8-10", rest_sec: 120 },
              { name: "Chest-Supported Dumbbell Row", sets: 3, reps: "10-12", rest_sec: 90 },
              { name: "Face Pulls", sets: 3, reps: "15", rest_sec: 60 },
              { name: "Incline Dumbbell Curl", sets: 3, reps: "12", rest_sec: 60 },
            ],
            desi_protein_pairing: "3 boiled eggs + 50g soya chunks pulao + cucumber raita (~40g protein)",
          },
          {
            day: "Day 3",
            focus: "Legs & Core Strength",
            exercises: [
              { name: "Barbell Back Squat", sets: 4, reps: "6-8", rest_sec: 150 },
              { name: "Romanian Deadlift", sets: 3, reps: "8-10", rest_sec: 120 },
              { name: "Bulgarian Split Squat", sets: 3, reps: "10/leg", rest_sec: 90 },
              { name: "Weighted Plank Hold", sets: 3, reps: "60s", rest_sec: 60 },
            ],
            desi_protein_pairing: "1 scoop whey + moong dal chilla (2) with mint chutney (~36g protein)",
          },
          {
            day: "Day 4",
            focus: "Full-Body Conditioning & Desi Recovery",
            exercises: [
              { name: "Kettlebell Swings", sets: 4, reps: "15", rest_sec: 60 },
              { name: "Incline Treadmill Walk (Zone 2)", sets: 1, reps: "25 min", rest_sec: 0 },
              { name: "Thoracic & Hip Mobility Flow", sets: 2, reps: "8 min", rest_sec: 30 },
            ],
            desi_protein_pairing: "Sprouted moong & chana chaat + 200ml chaas + roasted makhana (~24g protein)",
          },
        ],
        recovery_protocol: [
          "Aim for 7.5+ hours of sleep and 3.0L+ water daily.",
          "Hit 110g+ daily protein spread across 3 main meals and 1 post-workout snack.",
          "Take 5 min rotator-cuff warm-up before every push day.",
        ],
        summary: "Structured 4-day Push/Pull/Legs block paired with high-protein Indian kitchen meals and Zone 2 recovery.",
      };

      await db
        .prepare(
          `INSERT INTO training_plans (id, user_id, name, split_type, days_per_week, goal, plan_json)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          randomId("pln"),
          user.id,
          starterPlan.name,
          starterPlan.split_type,
          starterPlan.days_per_week,
          starterPlan.goal,
          JSON.stringify(starterPlan)
        )
        .run();
    }

    const bioCountRow = await db
      .prepare("SELECT COUNT(*) AS cnt FROM biometrics WHERE user_id = ?")
      .bind(user.id)
      .first();
    if (!bioCountRow || Number(bioCountRow.cnt) === 0) {
      const demoBios = [
        { logged_date: "2026-12-26", weight_kg: 74.2, sleep_hours: 7.6, water_liters: 3.1, steps: 9420 },
        { logged_date: "2026-12-25", weight_kg: 74.4, sleep_hours: 7.2, water_liters: 2.9, steps: 8850 },
        { logged_date: "2026-12-24", weight_kg: 74.6, sleep_hours: 6.8, water_liters: 2.7, steps: 10210 },
        { logged_date: "2026-12-23", weight_kg: 74.7, sleep_hours: 7.5, water_liters: 3.0, steps: 7940 },
        { logged_date: "2026-12-22", weight_kg: 74.9, sleep_hours: 7.1, water_liters: 2.8, steps: 8310 },
      ];
      for (const b of demoBios) {
        await db
          .prepare(
            `INSERT INTO biometrics (id, user_id, logged_date, weight_kg, sleep_hours, water_liters, steps)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(randomId("bio"), user.id, b.logged_date, b.weight_kg, b.sleep_hours, b.water_liters, b.steps)
          .run();
      }
    }
  }
}

async function getApiKeyUser(request, db) {
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const rawKey = auth.slice("Bearer ".length).trim();
  if (!rawKey.startsWith("pr_live_")) return null;
  await ensureExtraTables(db);
  const keyHash = await sha256Hex(rawKey);
  return await db
    .prepare(
      `SELECT u.id, u.name, u.email, u.preferred_lang, u.goal, u.daily_protein_g, u.daily_calories
       FROM api_keys k JOIN users u ON u.id = k.user_id
       WHERE k.key_hash = ?`
    )
    .bind(keyHash)
    .first();
}

async function getAuthenticatedUser(request, db) {
  const sessionUser = await getSessionUser(request, db);
  if (sessionUser) return sessionUser;
  return await getApiKeyUser(request, db);
}

async function logWorkoutAndSave(db, user, rawText, targetLang, genAudio, apiKey) {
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

  return {
    detected_lang: detectedLang,
    saved_workout: savedWorkout,
    prism_scores: prismScores,
    localized_brief: localizedBrief,
    audio_b64: audioB64,
  };
}

async function logMealAndSave(db, user, rawText, targetLang, genAudio, apiKey, defaultMealType = "Meal") {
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
  const mealType = String(analysis.meal_type || defaultMealType).trim();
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

  return {
    detected_lang: detectedLang,
    saved_meal: savedMeal,
    prism_scores: prismScores,
    localized_brief: localizedBrief,
    audio_b64: audioB64,
  };
}

function classifyGymBotMessage(text) {
  const s = String(text || "").trim();
  const isQuestion =
    s.endsWith("?") ||
    /\b(how much|kitna|should i|can i|what should|suggest|recommend|remaining|left today|advice)\b/i.test(s);
  if (isQuestion) return "coach";

  const isWorkout =
    /\b(\d+\s*x\s*\d+|sets?|reps?|kg|bench|squat|deadlift|press|curl|row|pull[\s-]?up|push[\s-]?up|plank|cardio|treadmill|run|ran|km|dumbbell|barbell|workout|gym|leg day|push day|pull day)\b/i.test(
      s
    );
  const isMeal =
    /\b(egg|eggs|oats|paneer|roti|chapati|dal|rice|chawal|chicken|whey|protein|chai|poha|idli|dosa|paratha|curd|dahi|thali|sabzi|salad|sprouts|soya|khichdi|breakfast|lunch|dinner|snack|ate|had|kcal|calories|milk|banana)\b/i.test(
      s
    );

  if (isWorkout && !isMeal) return "workout";
  if (isMeal && !isWorkout) return "meal";
  if (isWorkout) return "workout";
  return "coach";
}

async function handleGymBotMessage(db, user, bot, messageText, targetLang, genAudio, apiKey, incomingChatId = "") {
  const nowIso = new Date().toISOString();
  const intent = classifyGymBotMessage(messageText);
  let reply = "";
  let loggedItem = null;
  let audioB64 = null;

  if (intent === "workout") {
    const res = await logWorkoutAndSave(db, user, messageText, targetLang, genAudio, apiKey);
    loggedItem = { type: "workout", ...res.saved_workout };
    reply = res.localized_brief;
    audioB64 = res.audio_b64;
  } else if (intent === "meal") {
    const res = await logMealAndSave(db, user, messageText, targetLang, genAudio, apiKey, "Meal");
    loggedItem = { type: "meal", ...res.saved_meal };
    reply = res.localized_brief;
    audioB64 = res.audio_b64;
  } else {
    const detectedLang = await identifyLanguage(messageText, apiKey);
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
    const ansEn = await answerVoiceAgent105B(messageText, workoutsSummary, mealsRes.results || [], user, apiKey);
    reply = await translateMayura(ansEn, targetLang, apiKey);
    audioB64 = genAudio ? await synthesizeBulbul(reply, targetLang, apiKey) : null;

    await db
      .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'user', ?, ?)")
      .bind(randomId("msg"), user.id, messageText, detectedLang)
      .run();
    await db
      .prepare("INSERT INTO coach_messages (id, user_id, role, content, detected_lang) VALUES (?, ?, 'assistant', ?, ?)")
      .bind(randomId("msg"), user.id, reply, targetLang)
      .run();
  }

  const nextCount = Number(bot.events_count || 0) + 1;
  const chatIdToSave = bot.chat_id || String(incomingChatId || "");
  await db
    .prepare("UPDATE bot_integrations SET events_count = ?, last_event_at = ?, chat_id = ? WHERE id = ?")
    .bind(nextCount, nowIso, chatIdToSave, bot.id)
    .run();

  return {
    reply,
    logged_item: loggedItem,
    audio_b64: audioB64,
    events_count: nextCount,
  };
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
      // Real Telegram Gym Coach Webhook (authenticated via webhook_secret in URL)
      if (request.method === "POST" && path.startsWith("/api/webhook/telegram/")) {
        const secret = decodeURIComponent(path.slice("/api/webhook/telegram/".length)).trim();
        if (!secret) return json({ error: "Missing webhook secret" }, 400);
        await ensureExtraTables(db);

        const bot = await db
          .prepare("SELECT * FROM bot_integrations WHERE webhook_secret = ? AND platform = 'telegram' AND enabled = 1")
          .bind(secret)
          .first();
        if (!bot) return json({ error: "Webhook not found or disabled" }, 404);

        const user = await db
          .prepare("SELECT id, name, email, preferred_lang, goal, daily_protein_g, daily_calories FROM users WHERE id = ?")
          .bind(bot.user_id)
          .first();
        if (!user) return json({ error: "User not found" }, 404);

        const update = await request.json().catch(() => ({}));
        const msg = update?.message || update?.edited_message || {};
        const text = String(msg?.text || update?.text || "").trim();
        const chatId = msg?.chat?.id ? String(msg.chat.id) : bot.chat_id || "";

        if (!text) return json({ ok: true, ignored: true });
        const apiKey = env.SARVAM_API_KEY;
        if (!apiKey) return json({ error: "SARVAM_API_KEY not configured" }, 500);

        const targetLang = user.preferred_lang || "hi-IN";
        const result = await handleGymBotMessage(db, user, bot, text, targetLang, false, apiKey, chatId);

        let telegramSent = false;
        if (bot.bot_token && chatId) {
          try {
            const tgResp = await fetch(`https://api.telegram.org/bot${bot.bot_token}/sendMessage`, {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                chat_id: chatId,
                text: result.reply,
              }),
            });
            telegramSent = tgResp.ok;
          } catch {
            telegramSent = false;
          }
        }

        return json({
          ok: true,
          reply: result.reply,
          logged_item: result.logged_item,
          events_count: result.events_count,
          telegram_sent: telegramSent,
        });
      }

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
        await ensureUserDefaults(db, { id: userId, email });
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
        let user = await db.prepare("SELECT id, email FROM users WHERE email = ?").bind(demoEmail).first();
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
          user = { id: userId, email: demoEmail };
        }
        await ensureUserDefaults(db, user);
        const token = await createSession(db, user.id);
        return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader(token) });
      }

      if (request.method === "POST" && path === "/api/auth/logout") {
        const token = parseCookie(request, "prana_session");
        if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
        return json({ ok: true }, 200, { "set-cookie": clearSessionCookieHeader() });
      }

      // Authenticated API guard (supports session cookie AND Authorization: Bearer pr_live_...)
      const user = await getAuthenticatedUser(request, db);
      if (!user) return json({ error: "Unauthorized" }, 401);

      if (request.method === "GET" && path === "/api/me") {
        await ensureUserDefaults(db, user);
        const [workoutsRes, mealsRes, coachRes, dateRowsRes, plansRes, bioRes, botsRes] = await Promise.all([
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
          db
            .prepare("SELECT * FROM training_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 20")
            .bind(user.id)
            .all(),
          db
            .prepare("SELECT * FROM biometrics WHERE user_id = ? ORDER BY logged_date DESC, created_at DESC LIMIT 60")
            .bind(user.id)
            .all(),
          db
            .prepare("SELECT * FROM bot_integrations WHERE user_id = ? ORDER BY created_at ASC")
            .bind(user.id)
            .all(),
        ]);

        const streakDays = computeStreakDays((dateRowsRes.results || []).map((r) => r.date));
        return json({
          user,
          workouts: (workoutsRes.results || []).map(hydrateWorkoutRow),
          meals: (mealsRes.results || []).map(hydrateMealRow),
          coach_messages: coachRes.results || [],
          streak_days: streakDays,
          training_plans: (plansRes.results || []).map(hydratePlanRow),
          biometrics: bioRes.results || [],
          bots: (botsRes.results || []).map(formatBotRow),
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

      // CSV Fitness Log Export (Workouts + Meals)
      if (request.method === "GET" && path === "/api/export/csv") {
        const [workoutsRes, mealsRes] = await Promise.all([
          db.prepare("SELECT * FROM workouts WHERE user_id = ? ORDER BY date DESC, created_at DESC").bind(user.id).all(),
          db.prepare("SELECT * FROM meals WHERE user_id = ? ORDER BY date DESC, created_at DESC").bind(user.id).all(),
        ]);
        const header = [
          "type",
          "id",
          "date",
          "title_or_meal",
          "category_or_muscle",
          "duration_min",
          "calories",
          "protein_g",
          "carbs_g",
          "fat_g",
          "localized_brief",
        ].join(",");

        const combined = [];
        for (const w of workoutsRes.results || []) {
          combined.push({
            date: w.date || "",
            row: [
              "workout",
              w.id,
              w.date,
              w.title,
              w.muscle_group,
              w.duration_min,
              w.calories_burned,
              "",
              "",
              "",
              w.localized_brief || "",
            ],
          });
        }
        for (const m of mealsRes.results || []) {
          combined.push({
            date: m.date || "",
            row: [
              "meal",
              m.id,
              m.date,
              m.meal_name,
              m.meal_type,
              "",
              m.calories,
              m.protein_g,
              m.carbs_g,
              m.fat_g,
              m.localized_brief || "",
            ],
          });
        }
        combined.sort((a, b) => String(b.date).localeCompare(String(a.date)));
        const csv = [header, ...combined.map((item) => item.row.map(csvCell).join(","))].join("\n") + "\n";

        return new Response(csv, {
          status: 200,
          headers: {
            "content-type": "text/csv; charset=utf-8",
            "content-disposition": 'attachment; filename="prana-fitness-log.csv"',
          },
        });
      }

      // Developer API Keys CRUD (pr_live_...)
      if (request.method === "GET" && path === "/api/keys") {
        await ensureExtraTables(db);
        const keysRes = await db
          .prepare("SELECT id, name, key_prefix, created_at FROM api_keys WHERE user_id = ? ORDER BY created_at DESC")
          .bind(user.id)
          .all();
        return json({ keys: keysRes.results || [] });
      }

      if (request.method === "POST" && path === "/api/keys") {
        await ensureExtraTables(db);
        const body = await request.json().catch(() => ({}));
        const name = String(body.name || "Prana API Key").trim() || "Prana API Key";
        const plaintext = generateApiKey();
        const keyPrefix = `${plaintext.slice(0, 15)}...`;
        const keyHash = await sha256Hex(plaintext);
        const id = randomId("key");
        const createdAt = new Date().toISOString();
        await db
          .prepare("INSERT INTO api_keys (id, user_id, name, key_prefix, key_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(id, user.id, name, keyPrefix, keyHash, createdAt)
          .run();
        return json({
          ok: true,
          id,
          name,
          key_prefix: keyPrefix,
          api_key: plaintext,
          created_at: createdAt,
        });
      }

      if (request.method === "DELETE" && path.startsWith("/api/keys/")) {
        await ensureExtraTables(db);
        const keyId = decodeURIComponent(path.slice("/api/keys/".length));
        await db.prepare("DELETE FROM api_keys WHERE id = ? AND user_id = ?").bind(keyId, user.id).run();
        return json({ ok: true });
      }

      // Bot Integrations Config (GET & POST)
      if (request.method === "GET" && path === "/api/bots") {
        await ensureUserDefaults(db, user);
        const botsRes = await db
          .prepare("SELECT * FROM bot_integrations WHERE user_id = ? ORDER BY created_at ASC")
          .bind(user.id)
          .all();
        const bots = (botsRes.results || []).map(formatBotRow);
        const tg = bots.find((b) => b.platform === "telegram") || bots[0] || null;
        return json({
          bots,
          webhook_url: tg ? tg.webhook_url : "",
        });
      }

      if (request.method === "POST" && path === "/api/bots") {
        await ensureExtraTables(db);
        const body = await request.json();
        const platform = String(body.platform || "telegram").trim().toLowerCase() === "whatsapp" ? "whatsapp" : "telegram";
        const rawToken = typeof body.bot_token === "string" ? body.bot_token.trim() : "";
        const chatId = String(body.chat_id || "").trim();
        const enabled = body.enabled === undefined ? 1 : body.enabled ? 1 : 0;

        const existing = await db
          .prepare("SELECT * FROM bot_integrations WHERE user_id = ? AND platform = ?")
          .bind(user.id, platform)
          .first();

        let botId;
        if (existing) {
          botId = existing.id;
          const nextSecret = body.rotate_secret ? randomId("whsec") : existing.webhook_secret;
          const nextToken = rawToken && !rawToken.startsWith("••••") ? rawToken : existing.bot_token || "";
          await db
            .prepare(
              "UPDATE bot_integrations SET webhook_secret = ?, bot_token = ?, chat_id = ?, enabled = ? WHERE id = ? AND user_id = ?"
            )
            .bind(nextSecret, nextToken, chatId || existing.chat_id || "", enabled, botId, user.id)
            .run();
        } else {
          botId = randomId("bot");
          const webhookSecret = randomId("whsec");
          const tokenToSave = rawToken.startsWith("••••") ? "" : rawToken;
          await db
            .prepare(
              `INSERT INTO bot_integrations (id, user_id, platform, webhook_secret, bot_token, chat_id, enabled, events_count, last_event_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, 0, '')`
            )
            .bind(botId, user.id, platform, webhookSecret, tokenToSave, chatId, enabled)
            .run();
        }

        const saved = await db.prepare("SELECT * FROM bot_integrations WHERE id = ?").bind(botId).first();
        const formatted = formatBotRow(saved);
        return json({ ok: true, bot: formatted, webhook_url: formatted.webhook_url });
      }

      // Training Plans Read & Delete
      if (request.method === "GET" && path === "/api/plans") {
        await ensureUserDefaults(db, user);
        const plansRes = await db
          .prepare("SELECT * FROM training_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 20")
          .bind(user.id)
          .all();
        return json({ training_plans: (plansRes.results || []).map(hydratePlanRow) });
      }

      if (request.method === "DELETE" && path.startsWith("/api/plans/")) {
        await ensureExtraTables(db);
        const planId = decodeURIComponent(path.slice("/api/plans/".length));
        await db.prepare("DELETE FROM training_plans WHERE id = ? AND user_id = ?").bind(planId, user.id).run();
        return json({ ok: true });
      }

      // Biometrics Tracker CRUD
      if (request.method === "GET" && path === "/api/biometrics") {
        await ensureUserDefaults(db, user);
        const bioRes = await db
          .prepare("SELECT * FROM biometrics WHERE user_id = ? ORDER BY logged_date DESC, created_at DESC LIMIT 60")
          .bind(user.id)
          .all();
        return json({ biometrics: bioRes.results || [] });
      }

      if (request.method === "POST" && path === "/api/biometrics") {
        await ensureExtraTables(db);
        const body = await request.json();
        const loggedDate = String(body.logged_date || todayISTDate()).slice(0, 10);
        const weightKg = Math.max(0, toFloat(body.weight_kg, 0));
        const sleepHours = Math.max(0, toFloat(body.sleep_hours, 0));
        const waterLiters = Math.max(0, toFloat(body.water_liters, 0));
        const steps = Math.max(0, toInt(body.steps, 0));

        const existing = await db
          .prepare("SELECT id FROM biometrics WHERE user_id = ? AND logged_date = ?")
          .bind(user.id, loggedDate)
          .first();

        let bioId;
        if (existing) {
          bioId = existing.id;
          await db
            .prepare(
              "UPDATE biometrics SET weight_kg = ?, sleep_hours = ?, water_liters = ?, steps = ? WHERE id = ? AND user_id = ?"
            )
            .bind(weightKg, sleepHours, waterLiters, steps, bioId, user.id)
            .run();
        } else {
          bioId = randomId("bio");
          await db
            .prepare(
              `INSERT INTO biometrics (id, user_id, logged_date, weight_kg, sleep_hours, water_liters, steps)
               VALUES (?, ?, ?, ?, ?, ?, ?)`
            )
            .bind(bioId, user.id, loggedDate, weightKg, sleepHours, waterLiters, steps)
            .run();
        }

        const saved = await db.prepare("SELECT * FROM biometrics WHERE id = ?").bind(bioId).first();
        return json({ ok: true, biometric: saved });
      }

      // Sarvam AI endpoints
      const apiKey = env.SARVAM_API_KEY;
      if (!apiKey) return json({ error: "SARVAM_API_KEY not configured" }, 500);

      // Live Gym Bot Sandbox Simulator
      if (request.method === "POST" && path === "/api/bots/simulate") {
        await ensureUserDefaults(db, user);
        const fd = await readFormOrJson(request);
        const platform = String(fd.get("platform") || "telegram").trim().toLowerCase() === "whatsapp" ? "whatsapp" : "telegram";
        const message = String(fd.get("message") || "").trim();
        const targetLang = String(fd.get("language") || user.preferred_lang || "hi-IN");
        if (!message) return json({ error: "Please enter a workout, meal, or coaching message." }, 400);

        let bot = await db
          .prepare("SELECT * FROM bot_integrations WHERE user_id = ? AND platform = ?")
          .bind(user.id, platform)
          .first();
        if (!bot) {
          const botId = randomId("bot");
          await db
            .prepare(
              `INSERT INTO bot_integrations (id, user_id, platform, webhook_secret, bot_token, chat_id, enabled, events_count, last_event_at)
               VALUES (?, ?, ?, ?, '', '', 1, 0, '')`
            )
            .bind(botId, user.id, platform, randomId("whsec"))
            .run();
          bot = await db.prepare("SELECT * FROM bot_integrations WHERE id = ?").bind(botId).first();
        }

        const result = await handleGymBotMessage(db, user, bot, message, targetLang, true, apiKey);
        return json({
          reply: result.reply,
          logged_item: result.logged_item,
          audio_b64: result.audio_b64,
          events_count: result.events_count,
        });
      }

      // AI 4-Week Progressive Overload Plan Generator
      if (request.method === "POST" && path === "/api/plans/generate") {
        await ensureExtraTables(db);
        const body = await request.json().catch(() => ({}));
        const goal = String(body.goal || user.goal || "Lean Muscle & Fat Loss").trim();
        const daysPerWeek = Math.max(2, Math.min(7, toInt(body.days_per_week, 4)));
        const equipment = String(body.equipment || "Full Commercial Gym").trim();
        const dietPref = String(body.diet_pref || "Indian Vegetarian + Eggs").trim();
        const targetLang = String(body.language || user.preferred_lang || "hi-IN");

        const generated = await generateTrainingPlan105B(
          { goal, days_per_week: daysPerWeek, equipment, diet_pref: dietPref },
          apiKey
        );
        const localizedSummary = await translateMayura(generated.summary_en, targetLang, apiKey);
        const planPayload = { ...generated, summary: localizedSummary };

        const planId = randomId("pln");
        await db
          .prepare(
            `INSERT INTO training_plans (id, user_id, name, split_type, days_per_week, goal, plan_json)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          )
          .bind(
            planId,
            user.id,
            generated.name,
            generated.split_type,
            generated.days_per_week,
            generated.goal,
            JSON.stringify(planPayload)
          )
          .run();

        const saved = await db.prepare("SELECT * FROM training_plans WHERE id = ?").bind(planId).first();
        return json({ ok: true, plan: hydratePlanRow(saved) });
      }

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

        const res = await logWorkoutAndSave(db, user, rawText, targetLang, genAudio, apiKey);
        return json({
          transcript,
          ...res,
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

        const res = await logMealAndSave(
          db,
          user,
          rawText,
          targetLang,
          genAudio,
          apiKey,
          docRaw ? "Lab Report" : "Meal"
        );
        return json({
          transcript,
          vision_raw: visionRaw || docRaw || "",
          ...res,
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
