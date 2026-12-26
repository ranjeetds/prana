const API_BASE = "https://api.sarvam.ai";

export const LANGUAGES = {
  "hi-IN": "Hindi (हिन्दी)",
  "mr-IN": "Marathi (मराठी)",
  "ta-IN": "Tamil (தமிழ்)",
  "te-IN": "Telugu (తెలుగు)",
  "bn-IN": "Bengali (বাংলা)",
  "gu-IN": "Gujarati (ગુજરાતી)",
  "kn-IN": "Kannada (ಕನ್ನಡ)",
  "ml-IN": "Malayalam (മലയാളം)",
  "pa-IN": "Punjabi (ਪੰਜਾਬੀ)",
  "od-IN": "Odia (ଓଡ଼ିଆ)",
  "as-IN": "Assamese (অসমীয়া)",
  "ur-IN": "Urdu (اردو)",
  "en-IN": "English",
};

const BULBUL_LANGS = new Set(["hi-IN", "mr-IN", "ta-IN", "te-IN", "bn-IN", "gu-IN", "kn-IN", "ml-IN", "pa-IN", "od-IN", "en-IN"]);

function apiHeaders(apiKey, extra = {}) {
  return { "api-subscription-key": apiKey, ...extra };
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

// 1. Text LID
export async function identifyLanguage(text, apiKey) {
  try {
    const resp = await fetch(`${API_BASE}/text-lid`, {
      method: "POST",
      headers: apiHeaders(apiKey, { "content-type": "application/json" }),
      body: JSON.stringify({ input: (text || "").slice(0, 500) }),
    });
    if (!resp.ok) return "en-IN";
    const data = await resp.json();
    return data.language_code || "en-IN";
  } catch {
    return "en-IN";
  }
}

// 2. Document AI (sarvam-vision-v1) — Lab Reports, Gym PDFs, Nutrition Labels
export async function parseDocAI(file, language, apiKey) {
  const fd = new FormData();
  fd.append("file", file, file.name || "health_doc.png");
  fd.append("language", language || "en-IN");
  fd.append("output_format", "md");
  fd.append("model", "sarvam-vision-v1");

  const startResp = await fetch(`${API_BASE}/doc-ai/v1/job/parse`, {
    method: "POST",
    headers: apiHeaders(apiKey),
    body: fd,
  });
  if (!startResp.ok) throw new Error(`Document AI start failed (${startResp.status})`);
  const { job_id } = await startResp.json();

  for (let i = 0; i < 30; i++) {
    const stResp = await fetch(`${API_BASE}/doc-ai/v1/job/${job_id}/status`, { headers: apiHeaders(apiKey) });
    const st = await stResp.json();
    const state = String(st.job_state || "").toLowerCase();
    if (["completed", "succeeded", "done", "partiallycompleted"].includes(state)) break;
    if (["failed", "error"].includes(state)) throw new Error("Document AI job failed");
    await new Promise((r) => setTimeout(r, 1500));
  }

  const resResp = await fetch(`${API_BASE}/doc-ai/v1/job/${job_id}/results?format=json`, { headers: apiHeaders(apiKey) });
  if (!resResp.ok) throw new Error(`Document AI results failed (${resResp.status})`);
  const res = await resResp.json();
  const blocks = [];
  for (const page of res.pages || []) {
    for (const blk of page.blocks || []) {
      if (blk.text) blocks.push(blk.text);
    }
  }
  return blocks.join("\n") || JSON.stringify(res);
}

// 3. Token Factory Vision (Gemma 4 31B) — Cal AI style Desi Thali Photo Scanner!
export async function scanDesiPlateVision(imageFile, userGoal, apiKey) {
  const b64 = arrayBufferToBase64(await imageFile.arrayBuffer());
  const mime = imageFile.type || "image/jpeg";
  const resp = await fetch(`${API_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: apiHeaders(apiKey, { "content-type": "application/json" }),
    body: JSON.stringify({
      model: "gemma4",
      temperature: 0.1,
      max_tokens: 900,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `You are Prana Thali AI (Indian Cal AI). Identify every Indian food item visible on this plate/label, estimate realistic Indian portion sizes in grams/katoris/rotis, and describe total calories, protein, carbs, fat, and hidden oil/ghee/sugar. User goal: ${userGoal}. Return a clear structured breakdown.`,
            },
            {
              type: "image_url",
              image_url: { url: `data:${mime};base64,${b64}` },
            },
          ],
        },
      ],
    }),
  });
  if (!resp.ok) throw new Error(`Token Factory Vision (gemma4) failed (${resp.status})`);
  const data = await resp.json();
  return (data.choices?.[0]?.message?.content || "").trim();
}

// 4. Token Factory Embeddings (EmbeddingGemma 2) — Semantic search across workouts & meals
export async function embedTextTokenFactory(text, apiKey) {
  try {
    const resp = await fetch(`${API_BASE}/v2/embeddings`, {
      method: "POST",
      headers: apiHeaders(apiKey, { "content-type": "application/json" }),
      body: JSON.stringify({ model: "embeddinggemma-2", input: (text || "").slice(0, 1500) }),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return data.data?.[0]?.embedding || null;
  } catch {
    return null;
  }
}

// 5. Sarvam Prism (Decisions API) — Prana Readiness & Risk Engine
export async function scoreFitnessPrism(text, apiKey) {
  const payload = {
    model: "sarvam-prism",
    state: text.slice(0, 6000),
    questions: [
      {
        id: "injury_or_overtraining_risk",
        type: "choice",
        instructions: "Does this log mention joint/muscle pain, poor recovery, extreme fatigue, or unsafe volume?",
        criteria: { yes: "Pain, strain, dizziness, or overtraining signs present", no: "Normal safe training or nutrition log" },
      },
      {
        id: "protein_deficit_or_junk_calories",
        type: "choice",
        instructions: "Does this meal or label show low protein density, excess sugar, or ultra-processed junk calories?",
        criteria: { yes: "Low protein (<15g) with high carbs/sugar/oil", no: "Well-balanced protein or workout-only entry" },
      },
      {
        id: "medical_flag_needs_doctor",
        type: "choice",
        instructions: "Does this blood test, prescription, or symptom indicate an abnormal medical marker requiring a doctor?",
        criteria: { yes: "Abnormal lab values (high HbA1c, severe Vitamin D/B12 deficiency, chest pain)", no: "No urgent medical red flag" },
      },
      {
        id: "sustainable_progressive_overload",
        type: "choice",
        instructions: "Does this show healthy, structured fitness progress or disciplined nutrition?",
        criteria: { yes: "Clear sets/reps/effort or balanced high-protein Indian meal", no: "Unstructured, skipped, or unhealthy pattern" },
      },
    ],
  };
  const resp = await fetch(`${API_BASE}/v2/systemone`, {
    method: "POST",
    headers: apiHeaders(apiKey, { "content-type": "application/json" }),
    body: JSON.stringify(payload),
  });
  if (!resp.ok) throw new Error(`Sarvam Prism failed (${resp.status})`);
  return await resp.json();
}

// 6. Sarvam 105B — Structured Workout / Desi Meal / Lab Analysis
export async function analyzeFitnessLog105B(rawText, mode, prismScores, userGoal, apiKey) {
  const systemPrompt =
    mode === "workout"
      ? `You are Prana, a desi strength & conditioning coach (like Hevy + Whoop for India). Parse the user's workout note/plan into strict JSON:
{
  "title": string,
  "muscle_group": "Push|Pull|Legs|Full Body|Cardio|Mobility",
  "duration_min": number,
  "calories_burned": number,
  "exercises": [{"name": string, "sets": number, "reps": string, "weight_kg": number}],
  "pr_highlight": string (any Personal Record or milestone achieved),
  "form_cues": [string],
  "next_session_target": string,
  "short_spoken_summary_en": string (max 45 words, energizing gym coach tone)
}
Output ONLY valid JSON.`
      : `You are Prana Thali AI, an Indian sports nutritionist & blood-test coach (like Cal AI for Indian kitchens). Parse the user's meal, thali photo description, nutrition label, or blood-test report into strict JSON:
{
  "meal_name": string,
  "meal_type": "Breakfast|Lunch|Dinner|Snack|Lab Report",
  "calories": number,
  "protein_g": number,
  "carbs_g": number,
  "fat_g": number,
  "flags": [string],
  "desi_protein_swap": string (one specific Indian kitchen upgrade like curd/paneer/eggs/sprouts/soya chunks),
  "tips": [string],
  "short_spoken_summary_en": string (max 45 words, practical Indian kitchen & fitness advice)
}
Output ONLY valid JSON.`;

  const resp = await fetch(`${API_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: apiHeaders(apiKey, { "content-type": "application/json" }),
    body: JSON.stringify({
      model: "sarvam-105b",
      temperature: 0.1,
      max_tokens: 1800,
      reasoning_effort: "low",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `User goal: ${userGoal}\nPrism signals: ${JSON.stringify(prismScores)}\n\nInput:\n${rawText.slice(0, 6000)}` },
      ],
    }),
  });
  if (!resp.ok) throw new Error(`Sarvam 105B failed (${resp.status})`);
  const data = await resp.json();
  const content = (data.choices?.[0]?.message?.content || "{}").trim();
  const cleaned = content.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  return JSON.parse(cleaned);
}

// 7. Mayura + Sarvam-Translate (22 Indian Languages!)
export async function translateMayura(text, targetLang, apiKey) {
  if (!text || !targetLang || targetLang === "en-IN") return text;
  const useMayura = BULBUL_LANGS.has(targetLang);
  const resp = await fetch(`${API_BASE}/translate`, {
    method: "POST",
    headers: apiHeaders(apiKey, { "content-type": "application/json" }),
    body: JSON.stringify({
      input: text.slice(0, 1000),
      source_language_code: "en-IN",
      target_language_code: targetLang,
      model: useMayura ? "mayura:v1" : "sarvam-translate:v1",
      mode: useMayura ? "modern-colloquial" : "formal",
    }),
  });
  if (!resp.ok) return text;
  const data = await resp.json();
  return data.translated_text || text;
}

// 8. Bulbul v3 TTS — Spoken Gym Coach over Headphones
export async function synthesizeBulbul(text, targetLang, apiKey) {
  if (!text) return null;
  const lang = BULBUL_LANGS.has(targetLang) ? targetLang : "hi-IN";
  const resp = await fetch(`${API_BASE}/text-to-speech`, {
    method: "POST",
    headers: apiHeaders(apiKey, { "content-type": "application/json" }),
    body: JSON.stringify({
      text: text.slice(0, 480),
      target_language_code: lang,
      model: "bulbul:v3",
      speaker: "shubh",
      output_audio_codec: "wav",
    }),
  });
  if (!resp.ok) return null;
  const data = await resp.json();
  return data.audios?.[0] || null;
}

// 9. Saaras v4 + Dictate — Hands-free Voice Logging & Dictation
export async function transcribeSaaras(audioFile, apiKey, mode = "codemix") {
  const fd = new FormData();
  fd.append("file", audioFile, audioFile.name || "voice.webm");
  fd.append("model", "saaras:v4");
  fd.append("mode", mode);
  fd.append("language_code", "unknown");

  const resp = await fetch(`${API_BASE}/speech-to-text`, {
    method: "POST",
    headers: apiHeaders(apiKey),
    body: fd,
  });
  if (!resp.ok) throw new Error(`Saaras v4 failed (${resp.status})`);
  const data = await resp.json();
  return data.transcript || "";
}

// 10. Voice Agent (Sarvam 105B Conversations) — Low-Latency Real-Time Gym Coach Dialogue
export async function answerVoiceAgent105B(question, workouts, meals, user, apiKey) {
  const resp = await fetch(`${API_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: apiHeaders(apiKey, { "content-type": "application/json" }),
    body: JSON.stringify({
      model: "sarvam-105b-conversations",
      temperature: 0.3,
      max_tokens: 400,
      messages: [
        {
          role: "system",
          content: "You are Prana, a real-time desi gym & home-diet voice agent (like a personal trainer in the user's headphones). Use exact numbers from their D1 logged workouts, meals, and daily protein/calorie targets. Reply in crisp, motivating English under 65 words so it sounds natural spoken aloud.",
        },
        {
          role: "user",
          content: `Targets: goal=${user.goal}, protein=${user.daily_protein_g}g/day, calories=${user.daily_calories}/day\nRecent workouts: ${JSON.stringify(workouts)}\nRecent meals: ${JSON.stringify(meals)}\n\nUser asks: ${question}`,
        },
      ],
    }),
  });
  if (!resp.ok) throw new Error(`Voice Agent (105B Conversations) failed (${resp.status})`);
  const data = await resp.json();
  return (data.choices?.[0]?.message?.content || "").trim();
}

// 11. Sarvam 105B — 4-Week Progressive Overload Plan Builder with Indian Protein Pairings
export async function generateTrainingPlan105B({ goal, days_per_week, equipment, diet_pref }, apiKey) {
  const days = Math.max(2, Math.min(7, Number(days_per_week) || 4));
  const resp = await fetch(`${API_BASE}/v2/chat/completions`, {
    method: "POST",
    headers: apiHeaders(apiKey, { "content-type": "application/json" }),
    body: JSON.stringify({
      model: "sarvam-105b",
      temperature: 0.2,
      reasoning_effort: "low",
      max_tokens: 2200,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are Prana, an elite Indian strength & conditioning coach. Build a structured 4-week progressive overload training plan tailored to Indian kitchens.
Return STRICT JSON with exact keys:
{
  "name": string,
  "split_type": string (e.g. "Push/Pull/Legs", "Upper/Lower", "Full Body"),
  "days_per_week": integer,
  "goal": string,
  "progression_rule": string (1 crisp sentence on weekly weight/rep progression),
  "weekly_schedule": [
    {
      "day": string (e.g. "Day 1"),
      "focus": string,
      "exercises": [{"name": string, "sets": integer, "reps": string, "rest_sec": integer}],
      "desi_protein_pairing": string (specific Indian post-workout meal with approx protein grams)
    }
  ],
  "recovery_protocol": [string],
  "summary_en": string (2 crisp sentences summarizing the 4-week block)
}
Output ONLY valid JSON.`,
        },
        {
          role: "user",
          content: `Goal: ${goal || "Lean Muscle & Fat Loss"}\nDays per week: ${days}\nEquipment: ${equipment || "Full Commercial Gym"}\nDiet preference: ${diet_pref || "Indian Vegetarian + Eggs"}`,
        },
      ],
    }),
  });
  if (!resp.ok) throw new Error(`Sarvam 105B plan builder failed (${resp.status})`);
  const data = await resp.json();
  const content = (data.choices?.[0]?.message?.content || "{}").trim();
  const cleaned = content.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  let parsed = {};
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const m = cleaned.match(/\{[\s\S]*\}/);
    parsed = m ? JSON.parse(m[0]) : {};
  }
  return {
    name: String(parsed.name || `4-Week ${goal || "Lean Muscle"} Plan`).trim(),
    split_type: String(parsed.split_type || "Push/Pull/Legs").trim(),
    days_per_week: Math.max(2, Math.min(7, Number(parsed.days_per_week) || days)),
    goal: String(parsed.goal || goal || "Lean Muscle & Fat Loss").trim(),
    progression_rule: String(
      parsed.progression_rule || "Add 2.5 kg to compound lifts once you hit the top of the rep range cleanly."
    ).trim(),
    weekly_schedule: Array.isArray(parsed.weekly_schedule) ? parsed.weekly_schedule : [],
    recovery_protocol: Array.isArray(parsed.recovery_protocol) ? parsed.recovery_protocol : [],
    summary_en: String(parsed.summary_en || "4-week progressive overload split ready with Indian high-protein pairings.").trim(),
  };
}
