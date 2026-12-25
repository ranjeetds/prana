const enc = new TextEncoder();

function toHex(buf) {
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function randomId(prefix = "") {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return (prefix ? prefix + "_" : "") + toHex(bytes);
}

export async function hashPassword(password, saltHex = null) {
  const salt = saltHex || toHex(crypto.getRandomValues(new Uint8Array(16)));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 },
    key,
    256
  );
  return { hash: toHex(bits), salt };
}

export async function verifyPassword(password, expectedHash, salt) {
  const { hash } = await hashPassword(password, salt);
  return hash === expectedHash;
}

export function parseCookie(request, name) {
  const header = request.headers.get("cookie") || "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return null;
}

export async function createSession(db, userId) {
  const token = randomId("psess");
  const expires = new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString();
  await db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").bind(token, userId, expires).run();
  return token;
}

export async function getSessionUser(request, db) {
  const token = parseCookie(request, "prana_session");
  if (!token) return null;
  return await db
    .prepare(
      `SELECT u.id, u.name, u.email, u.preferred_lang, u.goal, u.daily_protein_g, u.daily_calories
       FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > datetime('now')`
    )
    .bind(token)
    .first();
}

export function sessionCookieHeader(token) {
  return `prana_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=604800`;
}

export function clearSessionCookieHeader() {
  return "prana_session=; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=0";
}

export async function seedStarterFitnessData(db, userId) {
  const starterWorkouts = [
    {
      date: "2026-12-25",
      title: "Upper Body Push (Chest & Shoulders)",
      muscle_group: "Push",
      duration_min: 48,
      calories_burned: 345,
      exercises: [
        { name: "Flat Barbell Bench Press", sets: 3, reps: "10", weight_kg: 60 },
        { name: "Incline Dumbbell Press", sets: 3, reps: "12", weight_kg: 20 },
        { name: "Lateral Raises", sets: 3, reps: "15", weight_kg: 7.5 }
      ],
      prism: {
        answers: {
          injury_or_overtraining_risk: { choice: "no", probabilities: { yes: 0.14, no: 0.86 } },
          sustainable_progressive_overload: { choice: "yes", probabilities: { yes: 0.91, no: 0.09 } },
          medical_flag_needs_doctor: { choice: "no", probabilities: { yes: 0.02, no: 0.98 } }
        }
      },
      brief: "Solid push session with clean progressive overload. Next session, try 62.5 kg on bench press for 8-10 reps."
    },
    {
      date: "2026-12-24",
      title: "Lower Body & Core Strength",
      muscle_group: "Legs",
      duration_min: 52,
      calories_burned: 410,
      exercises: [
        { name: "Barbell Back Squat", sets: 4, reps: "8", weight_kg: 75 },
        { name: "Romanian Deadlift", sets: 3, reps: "10", weight_kg: 60 },
        { name: "Plank Hold", sets: 3, reps: "60s", weight_kg: 0 }
      ],
      prism: {
        answers: {
          injury_or_overtraining_risk: { choice: "no", probabilities: { yes: 0.18, no: 0.82 } },
          sustainable_progressive_overload: { choice: "yes", probabilities: { yes: 0.88, no: 0.12 } },
          medical_flag_needs_doctor: { choice: "no", probabilities: { yes: 0.03, no: 0.97 } }
        }
      },
      brief: "Strong leg volume. Prioritize 7.5h sleep and 110g+ protein today for recovery."
    }
  ];

  for (const w of starterWorkouts) {
    await db
      .prepare(
        `INSERT INTO workouts (id, user_id, date, title, muscle_group, duration_min, calories_burned, exercises_json, prism_json, localized_brief, detected_lang)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'en-IN')`
      )
      .bind(randomId("wk"), userId, w.date, w.title, w.muscle_group, w.duration_min, w.calories_burned, JSON.stringify(w.exercises), JSON.stringify(w.prism), w.brief)
      .run();
  }

  const starterMeals = [
    {
      date: "2026-12-25",
      meal_name: "Paneer Bhurji (150g) + 2 Multigrain Rotis + Curd",
      meal_type: "Lunch",
      calories: 620,
      protein_g: 36,
      carbs_g: 52,
      fat_g: 26,
      prism: { answers: { protein_deficit_or_junk_calories: { choice: "no", probabilities: { yes: 0.12, no: 0.88 } } } },
      analysis: { tips: ["Great protein density for a vegetarian Indian lunch.", "Swap full-fat paneer for low-fat paneer to save ~90 kcal."], flags: [] },
      brief: "Balanced high-protein lunch (36g protein, 620 kcal). Keeps you right on track for your 110g daily target."
    },
    {
      date: "2026-12-25",
      meal_name: "Kanda Poha + Masala Chai (2 tsp sugar)",
      meal_type: "Breakfast",
      calories: 410,
      protein_g: 8,
      carbs_g: 68,
      fat_g: 11,
      prism: { answers: { protein_deficit_or_junk_calories: { choice: "yes", probabilities: { yes: 0.81, no: 0.19 } } } },
      analysis: { tips: ["Add 2 boiled eggs or 1 scoop whey / sprouted moong to add +20g protein.", "Cut chai sugar from 2 tsp to 0.5 tsp."], flags: ["Low protein-to-calorie ratio (only 8g protein for 410 kcal)"] },
      brief: "Carb-heavy breakfast with only 8g protein. Add sprouts, eggs, or curd so you don't crash before lunch."
    }
  ];

  for (const m of starterMeals) {
    await db
      .prepare(
        `INSERT INTO meals (id, user_id, date, meal_name, meal_type, calories, protein_g, carbs_g, fat_g, prism_json, analysis_json, localized_brief)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(randomId("ml"), userId, m.date, m.meal_name, m.meal_type, m.calories, m.protein_g, m.carbs_g, m.fat_g, JSON.stringify(m.prism), JSON.stringify(m.analysis), m.brief)
      .run();
  }
}
