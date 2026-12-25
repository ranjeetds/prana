export const PRANA_APP_HTML = `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, viewport-fit=cover" />
<title>Prana — AI Gym, Diet &amp; Lab Coach</title>
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#059669" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
<script>
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
};
</script>
<style>
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: #05080f;
    color: #f1f5f9;
    -webkit-tap-highlight-color: transparent;
  }
  .tabular { font-variant-numeric: tabular-nums; }
  .card {
    background: linear-gradient(180deg, rgba(15, 23, 42, 0.78), rgba(9, 13, 24, 0.94));
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04) inset;
  }
  .ring-progress { transition: stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
  @keyframes micPulse {
    0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.55); }
    70% { box-shadow: 0 0 0 18px rgba(16, 185, 129, 0); }
    100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
  }
  .recording-pulse { animation: micPulse 1.4s infinite; }
  .safe-bottom { padding-bottom: max(0.5rem, env(safe-area-inset-bottom)); }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.25); border-radius: 999px; }
</style>
</head>
<body class="min-h-screen antialiased selection:bg-emerald-500/30 selection:text-emerald-200">

<div class="min-h-screen lg:flex">
  <!-- Desktop Sidebar -->
  <aside class="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#070b14] border-r border-white/[0.07] p-4 z-30">
    <div class="flex items-center justify-between px-2 pb-5 border-b border-white/[0.07]">
      <a href="/app" class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg shadow-emerald-500/20">प्रा</div>
        <div>
          <div class="font-extrabold text-base tracking-tight text-white leading-none">Prana</div>
          <div class="text-[10px] font-mono text-emerald-400 mt-0.5">AI GYM &amp; THALI COACH</div>
        </div>
      </a>
    </div>

    <nav class="flex-1 py-4 space-y-1" id="desktopNav">
      <button type="button" data-tab="today" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition text-left">
        <span class="text-base">⚡</span><span>Today</span>
      </button>
      <button type="button" data-tab="thali" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition text-left">
        <span class="text-base">🍛</span><span>Thali AI</span>
      </button>
      <button type="button" data-tab="gym" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition text-left">
        <span class="text-base">🏋️</span><span>Gym Log</span>
      </button>
      <button type="button" data-tab="coach" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition text-left">
        <span class="text-base">🎧</span><span>Voice Coach</span>
      </button>
      <button type="button" data-tab="flex" class="nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition text-left">
        <span class="text-base">🔥</span><span>Flex Card</span>
      </button>
    </nav>

    <div class="pt-4 border-t border-white/[0.07] space-y-3">
      <div>
        <label class="block text-[10px] font-mono uppercase text-slate-400 mb-1 px-1">Voice &amp; Brief Language</label>
        <select id="langDesktop" class="lang-select w-full rounded-xl bg-slate-900 border border-white/10 px-3 py-2 text-xs text-slate-200 focus:border-emerald-400 focus:outline-none"></select>
      </div>
      <div class="flex items-center justify-between gap-2 px-1">
        <div class="min-w-0">
          <div id="sidebarUserName" class="text-xs font-bold text-white truncate">Lifter</div>
          <div id="sidebarUserGoal" class="text-[11px] text-slate-400 truncate">Loading targets...</div>
        </div>
        <button type="button" id="openGoalsDesktop" class="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[11px] font-semibold text-slate-200 transition">Goals</button>
      </div>
      <button type="button" id="logoutDesktop" class="w-full py-2 rounded-xl bg-white/[0.04] hover:bg-rose-500/15 hover:text-rose-300 border border-white/[0.07] text-xs font-semibold text-slate-400 transition">Sign out</button>
    </div>
  </aside>

  <!-- Main Column -->
  <div class="flex-1 lg:pl-64 flex flex-col min-h-screen">
    <!-- Mobile Top Bar -->
    <header class="lg:hidden sticky top-0 z-30 bg-[#05080f]/85 backdrop-blur-xl border-b border-white/[0.07] px-4 h-14 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 font-black text-sm">प्रा</div>
        <span class="font-extrabold text-base tracking-tight text-white">Prana</span>
      </div>
      <div class="flex items-center gap-2">
        <span id="mobileStreakPill" class="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold tabular">🔥 0d</span>
        <select id="langMobile" class="lang-select rounded-lg bg-slate-900 border border-white/10 px-2 py-1 text-[11px] text-slate-200 max-w-[105px]"></select>
        <button type="button" id="openGoalsMobile" class="p-1.5 rounded-lg bg-white/[0.06] text-xs" title="Goals">⚙️</button>
      </div>
    </header>

    <!-- Content Container -->
    <main class="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-28 lg:pb-12">
      <!-- Global Toast -->
      <div id="toast" class="hidden fixed top-16 lg:top-5 right-4 z-50 max-w-sm px-4 py-3 rounded-xl bg-slate-900 border border-emerald-500/40 text-xs font-medium text-emerald-200 shadow-2xl"></div>

      <!-- TAB 1: TODAY -->
      <section id="tab-today" class="tab-panel space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-widest text-emerald-400" id="todayDateLabel">TODAY</div>
            <h1 class="text-2xl sm:text-3xl font-black tracking-tight text-white" id="todayGreeting">Namaste, Lifter</h1>
          </div>
          <div class="flex items-center gap-2">
            <div id="desktopStreakBadge" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold tabular">🔥 0-day streak</div>
            <button type="button" data-jump="thali" class="px-3 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold transition">+ Scan Thali</button>
            <button type="button" data-jump="gym" class="px-3 py-1.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-white border border-white/10 text-xs font-semibold transition">🎙️ Log Set</button>
          </div>
        </div>

        <!-- Readiness + Macro Rings -->
        <div class="grid md:grid-cols-12 gap-4">
          <!-- Whoop-style Readiness Gauge -->
          <div class="md:col-span-5 card rounded-3xl p-5 flex items-center gap-5">
            <div class="relative w-28 h-28 shrink-0">
              <svg class="w-28 h-28 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10"></circle>
                <circle id="readinessRing" cx="60" cy="60" r="50" fill="none" stroke="#10b981" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16" class="ring-progress"></circle>
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span id="readinessValue" class="font-mono text-2xl font-black text-white tabular">--</span>
                <span class="text-[9px] font-mono uppercase tracking-wider text-emerald-400">PRANA</span>
              </div>
            </div>
            <div class="space-y-1.5 min-w-0">
              <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400">Sarvam Prism Readiness</div>
              <div id="readinessTitle" class="text-base font-extrabold text-white">Primed to Push</div>
              <p id="readinessSub" class="text-xs text-slate-400 leading-relaxed">Scored from overload, injury &amp; protein signals.</p>
              <div id="readinessPills" class="flex flex-wrap gap-1.5 pt-1"></div>
            </div>
          </div>

          <!-- Daily Protein & Calorie Progress Rings -->
          <div class="md:col-span-7 card rounded-3xl p-5 grid grid-cols-2 gap-4 items-center">
            <div class="flex items-center gap-3.5">
              <div class="relative w-20 h-20 shrink-0">
                <svg class="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="9"></circle>
                  <circle id="proteinRing" cx="50" cy="50" r="40" fill="none" stroke="#34d399" stroke-width="9" stroke-linecap="round" stroke-dasharray="251.33" stroke-dashoffset="251.33" class="ring-progress"></circle>
                </svg>
                <div class="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-emerald-300 tabular" id="proteinPct">0%</div>
              </div>
              <div class="min-w-0">
                <div class="text-[10px] font-mono uppercase text-slate-400">Protein</div>
                <div id="proteinVal" class="font-mono text-lg font-extrabold text-white tabular">0g</div>
                <div id="proteinTarget" class="text-[11px] text-slate-400 tabular">/ 110g goal</div>
              </div>
            </div>

            <div class="flex items-center gap-3.5">
              <div class="relative w-20 h-20 shrink-0">
                <svg class="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="9"></circle>
                  <circle id="calRing" cx="50" cy="50" r="40" fill="none" stroke="#06b6d4" stroke-width="9" stroke-linecap="round" stroke-dasharray="251.33" stroke-dashoffset="251.33" class="ring-progress"></circle>
                </svg>
                <div class="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-cyan-300 tabular" id="calPct">0%</div>
              </div>
              <div class="min-w-0">
                <div class="text-[10px] font-mono uppercase text-slate-400">Calories</div>
                <div id="calVal" class="font-mono text-lg font-extrabold text-white tabular">0</div>
                <div id="calTarget" class="text-[11px] text-slate-400 tabular">/ 2100 kcal</div>
              </div>
            </div>

            <div class="col-span-2 grid grid-cols-2 gap-3 pt-2 border-t border-white/[0.06] text-xs">
              <div class="flex items-center justify-between bg-white/[0.03] rounded-xl px-3 py-2">
                <span class="text-slate-400">Carbs</span>
                <span id="carbsVal" class="font-mono font-bold text-white tabular">0g</span>
              </div>
              <div class="flex items-center justify-between bg-white/[0.03] rounded-xl px-3 py-2">
                <span class="text-slate-400">Fat</span>
                <span id="fatVal" class="font-mono font-bold text-white tabular">0g</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Semantic Search Bar (EmbeddingGemma 2) -->
        <div class="card rounded-2xl p-4 space-y-3">
          <form id="searchForm" class="flex gap-2">
            <input id="searchInput" type="text" placeholder="Semantic search logs (e.g. 'shoulder pain', 'high protein lunch', 'squat')..." class="flex-1 rounded-xl bg-slate-950/90 border border-white/10 focus:border-emerald-400 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500" />
            <button type="submit" class="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs transition shrink-0">Search AI</button>
          </form>
          <div id="searchResults" class="hidden space-y-1.5"></div>
        </div>

        <!-- Chart + Recent Activity -->
        <div class="grid lg:grid-cols-12 gap-4">
          <div class="lg:col-span-5 card rounded-3xl p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-bold text-white">Protein &amp; Burn Trend</h2>
              <span class="text-[10px] font-mono text-slate-400">RECENT LOGS</span>
            </div>
            <div class="h-48"><canvas id="macroChart"></canvas></div>
          </div>

          <div class="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div class="card rounded-3xl p-5 space-y-3">
              <div class="flex items-center justify-between">
                <h2 class="text-sm font-bold text-white">Recent Workouts</h2>
                <button type="button" data-jump="gym" class="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300">Log new →</button>
              </div>
              <div id="todayWorkoutsList" class="space-y-2.5 text-xs"></div>
            </div>
            <div class="card rounded-3xl p-5 space-y-3">
              <div class="flex items-center justify-between">
                <h2 class="text-sm font-bold text-white">Recent Meals &amp; Labs</h2>
                <button type="button" data-jump="thali" class="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300">Scan new →</button>
              </div>
              <div id="todayMealsList" class="space-y-2.5 text-xs"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 2: THALI AI -->
      <section id="tab-thali" class="tab-panel hidden space-y-5">
        <div>
          <div class="text-[11px] font-mono uppercase tracking-widest text-cyan-400">Gemma 4 Vision · Document AI · Sarvam Prism</div>
          <h1 class="text-2xl font-black tracking-tight text-white">Thali AI &amp; Lab Report Scanner</h1>
          <p class="text-xs text-slate-400 mt-0.5">Snap any Indian plate, packaged nutrition label, or Vitamin D / B12 / HbA1c lab PDF.</p>
        </div>

        <div class="grid lg:grid-cols-12 gap-5">
          <form id="mealForm" class="lg:col-span-6 card rounded-3xl p-5 space-y-4">
            <div class="grid grid-cols-2 gap-2">
              <label class="cursor-pointer flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl bg-slate-950/90 border border-dashed border-emerald-500/40 hover:border-emerald-400 transition text-center">
                <span class="text-2xl">📸</span>
                <span class="text-xs font-bold text-white">Thali / Meal Photo</span>
                <span class="text-[10px] text-slate-400">Gemma 4 Vision</span>
                <input id="mealImageInput" type="file" accept="image/*" capture="environment" class="hidden" />
              </label>
              <label class="cursor-pointer flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl bg-slate-950/90 border border-dashed border-cyan-500/40 hover:border-cyan-400 transition text-center">
                <span class="text-2xl">🧪</span>
                <span class="text-xs font-bold text-white">Lab PDF / Label</span>
                <span class="text-[10px] text-slate-400">Sarvam Document AI</span>
                <input id="mealDocInput" type="file" accept="image/*,application/pdf" class="hidden" />
              </label>
            </div>

            <div id="mealFilePreview" class="hidden p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <img id="mealThumb" class="hidden w-12 h-12 rounded-lg object-cover border border-white/10" alt="Meal preview" />
                <div class="min-w-0">
                  <div id="mealFileName" class="text-xs font-semibold text-white truncate"></div>
                  <div id="mealFileType" class="text-[10px] font-mono text-emerald-400"></div>
                </div>
              </div>
              <button type="button" id="clearMealFiles" class="text-xs text-rose-400 hover:text-rose-300 font-semibold px-2">Clear</button>
            </div>

            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <label class="text-xs font-semibold text-slate-300">Describe meal or speak in your language</label>
                <button type="button" id="mealMicBtn" class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold transition">🎙️ Speak Meal</button>
              </div>
              <textarea id="mealText" rows="3" placeholder="e.g. 2 boiled eggs, 1 bowl kanda poha, masala chai with 1 tsp sugar..." class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-emerald-400 focus:outline-none p-3 text-xs sm:text-sm text-white placeholder:text-slate-500"></textarea>
              <div class="flex flex-wrap gap-1.5">
                <button type="button" class="meal-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-text="150g paneer bhurji, 2 multigrain rotis, 1 katori dahi">Paneer + 2 Roti</button>
                <button type="button" class="meal-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-text="1 plate chicken biryani with raita and 2 boiled eggs">Chicken Biryani</button>
                <button type="button" class="meal-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-text="Blood test report: Vitamin D 14 ng/mL, Vitamin B12 185 pg/mL, HbA1c 5.8%">Lab: Vit D/B12</button>
              </div>
            </div>

            <div class="flex items-center justify-between pt-1">
              <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input id="mealAudioToggle" type="checkbox" checked class="accent-emerald-400 w-4 h-4 rounded" />
                <span>Speak brief (Bulbul v3)</span>
              </label>
              <button id="mealSubmitBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/20">Scan &amp; Score →</button>
            </div>
          </form>

          <!-- Meal Result + History -->
          <div class="lg:col-span-6 space-y-4">
            <div id="mealResultCard" class="hidden card rounded-3xl p-5 space-y-3 border-emerald-500/30"></div>
            <div class="card rounded-3xl p-5 space-y-3">
              <h2 class="text-sm font-bold text-white">Logged Meals &amp; Scans</h2>
              <div id="mealsHistoryList" class="space-y-2.5 text-xs"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 3: GYM LOG -->
      <section id="tab-gym" class="tab-panel hidden space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-widest text-emerald-400">Saaras v4 · Sarvam 105B · PR Detector</div>
            <h1 class="text-2xl font-black tracking-tight text-white">Hands-Free Gym Set Logger</h1>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-5">
          <!-- Voice Logger + Rest Timer -->
          <div class="lg:col-span-6 space-y-4">
            <form id="workoutForm" class="card rounded-3xl p-5 space-y-4">
              <div class="flex flex-col items-center justify-center py-3 space-y-2.5">
                <button type="button" id="workoutMicBtn" class="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 flex flex-col items-center justify-center shadow-xl shadow-emerald-500/25 transition">
                  <span id="workoutMicIcon" class="text-2xl">🎙️</span>
                  <span id="workoutMicText" class="text-[10px] font-mono font-bold uppercase">Tap</span>
                </button>
                <div id="workoutMicStatus" class="text-xs text-slate-400 font-mono">Speak sets in Hindi, Marathi, Tamil or Hinglish</div>
              </div>

              <textarea id="workoutText" rows="3" placeholder="e.g. Bench press 3 sets 10 reps 65kg, incline dumbbell 3x12 22.5kg, lateral raises 3x15 10kg..." class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-emerald-400 focus:outline-none p-3 text-xs sm:text-sm text-white placeholder:text-slate-500"></textarea>

              <div class="flex flex-wrap gap-1.5">
                <button type="button" class="wk-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-text="Bench press 3 sets 10 reps 65kg, incline dumbbell 3x12 22kg, shoulder thoda tight hai">Push PR (Hinglish)</button>
                <button type="button" class="wk-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-text="Barbell squat 4 sets 8 reps 80kg, Romanian deadlift 3x10 65kg, calf raises 3x15">Leg Day PR</button>
                <button type="button" class="wk-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-text="Aaj pull day kela: pullups 4x8, barbell row 3x10 55kg, bicep curls 3x12 12.5kg">Pull Day (Marathi)</button>
              </div>

              <div class="flex items-center justify-between pt-1">
                <label class="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input id="workoutAudioToggle" type="checkbox" checked class="accent-emerald-400 w-4 h-4 rounded" />
                  <span>Headphone brief (Bulbul v3)</span>
                </label>
                <button id="workoutSubmitBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm transition shadow-lg shadow-emerald-500/20">Log Workout →</button>
              </div>
            </form>

            <!-- Built-in Rest Timer -->
            <div class="card rounded-3xl p-5 flex items-center justify-between gap-4">
              <div class="space-y-2">
                <div class="text-[10px] font-mono uppercase tracking-wider text-emerald-400">Between-Set Rest Timer</div>
                <div id="restTimerDisplay" class="font-mono text-3xl font-black text-white tabular">01:30</div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" class="rest-preset px-2.5 py-1 rounded-lg bg-white/[0.07] hover:bg-emerald-400 hover:text-slate-950 text-xs font-mono font-bold transition" data-sec="60">60s</button>
                  <button type="button" class="rest-preset px-2.5 py-1 rounded-lg bg-white/[0.07] hover:bg-emerald-400 hover:text-slate-950 text-xs font-mono font-bold transition" data-sec="90">90s</button>
                  <button type="button" class="rest-preset px-2.5 py-1 rounded-lg bg-white/[0.07] hover:bg-emerald-400 hover:text-slate-950 text-xs font-mono font-bold transition" data-sec="120">120s</button>
                  <button type="button" id="restStopBtn" class="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-mono font-bold">Reset</button>
                </div>
              </div>
              <div class="relative w-20 h-20 shrink-0">
                <svg class="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="8"></circle>
                  <circle id="restRing" cx="50" cy="50" r="40" fill="none" stroke="#10b981" stroke-width="8" stroke-linecap="round" stroke-dasharray="251.33" stroke-dashoffset="0" class="ring-progress"></circle>
                </svg>
                <div class="absolute inset-0 flex items-center justify-center text-lg">⏱️</div>
              </div>
            </div>
          </div>

          <!-- Workout Result + History -->
          <div class="lg:col-span-6 space-y-4">
            <div id="workoutResultCard" class="hidden card rounded-3xl p-5 space-y-3 border-emerald-500/30"></div>
            <div class="card rounded-3xl p-5 space-y-3">
              <div class="flex items-center justify-between">
                <h2 class="text-sm font-bold text-white">Workout History &amp; 🏆 PRs</h2>
                <span id="prCountBadge" class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300">0 PRs</span>
              </div>
              <div id="workoutsHistoryList" class="space-y-3 text-xs"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 4: VOICE COACH -->
      <section id="tab-coach" class="tab-panel hidden space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-widest text-emerald-400">Sarvam 105B Conversations · Bulbul v3</div>
            <h1 class="text-2xl font-black tracking-tight text-white">Headphone Voice Coach</h1>
          </div>
          <button type="button" id="coachMicBtn" class="px-4 py-2.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition">
            <span>🎙️</span><span id="coachMicLabel">Talk to Coach</span>
          </button>
        </div>

        <div class="card rounded-3xl p-4 sm:p-5 flex flex-col h-[62vh] min-h-[420px]">
          <div id="coachMessages" class="flex-1 overflow-y-auto space-y-3 pr-1"></div>

          <div class="flex flex-wrap gap-1.5 py-2.5 border-t border-white/[0.06] mt-2">
            <button type="button" class="coach-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-q="Aaj kitna protein bacha hai aur dinner mein kya khaaun?">Protein left today?</button>
            <button type="button" class="coach-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-q="Should I increase bench press weight in my next push session?">Next bench weight?</button>
            <button type="button" class="coach-chip px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-[11px] text-slate-300" data-q="Give me a 35g veg Indian post-workout meal under 450 kcal">35g veg dinner idea</button>
          </div>

          <form id="coachForm" class="flex gap-2">
            <input id="coachInput" type="text" placeholder="Ask your coach in English, Hindi, Marathi, Tamil..." class="flex-1 rounded-xl bg-slate-950/90 border border-white/10 focus:border-emerald-400 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500" />
            <button id="coachSendBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm transition">Ask →</button>
          </form>
        </div>
      </section>

      <!-- TAB 5: FLEX CARD -->
      <section id="tab-flex" class="tab-panel hidden space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-widest text-amber-400">Strava × Duolingo · WhatsApp &amp; IG Stories</div>
            <h1 class="text-2xl font-black tracking-tight text-white">Daily Streak &amp; Flex Card</h1>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="flex-theme px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-semibold" data-theme="emerald">Emerald</button>
            <button type="button" class="flex-theme px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 text-xs font-semibold" data-theme="saffron">Saffron</button>
            <button type="button" class="flex-theme px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 text-xs font-semibold" data-theme="cyan">Cyan</button>
          </div>
        </div>

        <div class="grid lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-6 flex justify-center">
            <canvas id="flexCanvas" width="1080" height="1350" class="w-full max-w-[360px] rounded-3xl border border-white/15 shadow-2xl"></canvas>
          </div>
          <div class="lg:col-span-6 card rounded-3xl p-6 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold" id="flexStreakHeadline">🔥 0-DAY STREAK</div>
            <h2 class="text-xl font-extrabold text-white">Share your lift &amp; protein hit</h2>
            <p class="text-xs text-slate-400 leading-relaxed">Generated live on your device in crisp 1080×1350 PNG from your D1 workout PRs, daily macro rings, and Sarvam Prism Readiness score.</p>
            <div class="flex flex-wrap gap-3 pt-2">
              <button type="button" id="downloadFlexBtn" class="px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm transition shadow-lg shadow-emerald-500/20">⬇️ Download PNG</button>
              <button type="button" id="shareFlexBtn" class="px-5 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/15 font-bold text-sm transition">📲 Share to WhatsApp / IG</button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Mobile Fixed Bottom Tab Bar -->
    <nav id="mobileNav" class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#070b14]/95 backdrop-blur-xl border-t border-white/[0.08] safe-bottom">
      <div class="grid grid-cols-5 max-w-lg mx-auto px-1 pt-1.5 pb-1">
        <button type="button" data-tab="today" class="mob-btn flex flex-col items-center gap-0.5 py-1 rounded-xl text-[10px] font-semibold transition">
          <span class="text-lg leading-none">⚡</span><span>Today</span>
        </button>
        <button type="button" data-tab="thali" class="mob-btn flex flex-col items-center gap-0.5 py-1 rounded-xl text-[10px] font-semibold transition">
          <span class="text-lg leading-none">🍛</span><span>Thali AI</span>
        </button>
        <button type="button" data-tab="gym" class="mob-btn flex flex-col items-center gap-0.5 py-1 rounded-xl text-[10px] font-semibold transition">
          <span class="text-lg leading-none">🏋️</span><span>Gym Log</span>
        </button>
        <button type="button" data-tab="coach" class="mob-btn flex flex-col items-center gap-0.5 py-1 rounded-xl text-[10px] font-semibold transition">
          <span class="text-lg leading-none">🎧</span><span>Coach</span>
        </button>
        <button type="button" data-tab="flex" class="mob-btn flex flex-col items-center gap-0.5 py-1 rounded-xl text-[10px] font-semibold transition">
          <span class="text-lg leading-none">🔥</span><span>Flex</span>
        </button>
      </div>
    </nav>
  </div>
</div>

<!-- Profile / Goals Modal -->
<div id="goalsModal" class="hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
  <div class="w-full max-w-md card rounded-3xl p-6 space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-base font-extrabold text-white">Fitness Targets &amp; Profile</h2>
      <button type="button" id="closeGoalsModal" class="text-slate-400 hover:text-white text-sm">✕</button>
    </div>
    <form id="profileForm" class="space-y-3.5">
      <div>
        <label class="block text-xs text-slate-400 mb-1">Primary Goal</label>
        <select id="profGoal" class="w-full rounded-xl bg-slate-950 border border-white/10 px-3 py-2.5 text-sm text-white">
          <option value="Build Muscle">Build Muscle</option>
          <option value="Fat Loss &amp; Recomp">Fat Loss &amp; Recomp</option>
          <option value="Strength &amp; PRs">Strength &amp; PRs</option>
          <option value="General Fitness">General Fitness</option>
        </select>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs text-slate-400 mb-1">Daily Protein (g)</label>
          <input id="profProtein" type="number" min="30" max="350" class="w-full rounded-xl bg-slate-950 border border-white/10 px-3 py-2.5 text-sm text-white font-mono" />
        </div>
        <div>
          <label class="block text-xs text-slate-400 mb-1">Daily Calories</label>
          <input id="profCalories" type="number" min="1000" max="6000" class="w-full rounded-xl bg-slate-950 border border-white/10 px-3 py-2.5 text-sm text-white font-mono" />
        </div>
      </div>
      <div class="flex items-center justify-between pt-2">
        <button type="button" id="logoutMobile" class="text-xs text-rose-400 hover:text-rose-300 font-semibold">Sign out</button>
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs">Save Targets</button>
      </div>
    </form>
  </div>
</div>

<script>
(function () {
  var LANGS = [
    ["hi-IN", "Hindi (हिन्दी)"],
    ["mr-IN", "Marathi (मराठी)"],
    ["en-IN", "English (India)"],
    ["ta-IN", "Tamil (தமிழ்)"],
    ["te-IN", "Telugu (తెలుగు)"],
    ["bn-IN", "Bengali (বাংলা)"],
    ["gu-IN", "Gujarati (ગુજરાતી)"],
    ["kn-IN", "Kannada (ಕನ್ನಡ)"],
    ["ml-IN", "Malayalam (മലയാളം)"],
    ["pa-IN", "Punjabi (ਪੰਜਾਬੀ)"],
    ["od-IN", "Odia (ଓଡ଼ିଆ)"],
    ["as-IN", "Assamese (অসমীয়া)"],
    ["ur-IN", "Urdu (اردو)"]
  ];

  var state = {
    tab: "today",
    lang: "hi-IN",
    flexTheme: "emerald",
    user: { name: "Lifter", goal: "Build Muscle", daily_protein_g: 110, daily_calories: 2100, preferred_lang: "hi-IN" },
    workouts: [],
    meals: [],
    coach_messages: [],
    streak_days: 0,
    chart: null,
    mealAudioBlob: null,
    workoutAudioBlob: null,
    recorder: null,
    recChunks: [],
    recTarget: null,
    restTotal: 90,
    restLeft: 90,
    restInterval: null
  };

  function el(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseMaybeJson(val, fallback) {
    if (val == null) return fallback;
    if (typeof val === "object") return val;
    try { return JSON.parse(val); } catch (e) { return fallback; }
  }

  function showToast(msg) {
    var t = el("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.classList.add("hidden"); }, 3400);
  }

  function audioPlayerHtml(b64) {
    if (!b64) return "";
    var src = b64.indexOf("data:") === 0 ? b64 : "data:audio/wav;base64," + b64;
    return '<audio controls autoplay class="w-full h-9 mt-2 rounded-lg" src="' + src + '"></audio>';
  }

  function populateLangSelects() {
    var opts = LANGS.map(function (p) {
      return '<option value="' + p[0] + '">' + p[1] + '</option>';
    }).join("");
    document.querySelectorAll(".lang-select").forEach(function (sel) {
      sel.innerHTML = opts;
      sel.value = state.lang;
      sel.onchange = function () {
        state.lang = sel.value;
        document.querySelectorAll(".lang-select").forEach(function (s2) { s2.value = state.lang; });
      };
    });
  }

  function setTab(name) {
    state.tab = name;
    document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.add("hidden"); });
    var activePanel = el("tab-" + name);
    if (activePanel) activePanel.classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach(function (b) {
      var active = b.getAttribute("data-tab") === name;
      b.className = "nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition text-left " +
        (active ? "bg-emerald-400/15 text-emerald-300 border border-emerald-400/25" : "text-slate-400 hover:text-white hover:bg-white/[0.04]");
    });

    document.querySelectorAll(".mob-btn").forEach(function (b) {
      var active = b.getAttribute("data-tab") === name;
      b.className = "mob-btn flex flex-col items-center gap-0.5 py-1 rounded-xl text-[10px] font-semibold transition " +
        (active ? "text-emerald-400 bg-emerald-400/10" : "text-slate-400");
    });

    if (name === "flex") drawFlexCard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function computePRMap(workouts) {
    var best = {};
    workouts.forEach(function (w) {
      var exs = parseMaybeJson(w.exercises || w.exercises_json, []);
      exs.forEach(function (ex) {
        var key = String(ex.name || "").trim().toLowerCase();
        var wt = Number(ex.weight_kg || 0);
        if (key && wt > 0) {
          if (!best[key] || wt > best[key]) best[key] = wt;
        }
      });
    });
    return best;
  }

  function computeReadiness() {
    var score = 84;
    var pills = [];
    var latestW = state.workouts[0];
    if (latestW) {
      var wp = parseMaybeJson(latestW.prism || latestW.prism_json, null);
      var ans = wp && wp.answers ? wp.answers : wp;
      if (ans && ans.sustainable_progressive_overload && ans.sustainable_progressive_overload.probabilities) {
        var ov = Math.round((ans.sustainable_progressive_overload.probabilities.yes || 0.8) * 100);
        score = Math.round(score * 0.4 + ov * 0.6);
        pills.push({ text: "Overload " + ov + "%", cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" });
      }
      if (ans && ans.injury_or_overtraining_risk && ans.injury_or_overtraining_risk.probabilities) {
        var inj = Math.round((ans.injury_or_overtraining_risk.probabilities.yes || 0) * 100);
        if (inj >= 45) {
          score -= 18;
          pills.push({ text: "Injury Risk " + inj + "%", cls: "bg-amber-500/15 text-amber-300 border-amber-500/30" });
        } else {
          pills.push({ text: "Low Injury Risk", cls: "bg-white/[0.06] text-slate-300 border-white/10" });
        }
      }
    }
    var latestM = state.meals[0];
    if (latestM) {
      var mp = parseMaybeJson(latestM.prism || latestM.prism_json, null);
      var mans = mp && mp.answers ? mp.answers : mp;
      if (mans && mans.protein_deficit_or_junk_calories && mans.protein_deficit_or_junk_calories.choice === "yes") {
        score -= 8;
        pills.push({ text: "Boost Protein", cls: "bg-rose-500/15 text-rose-300 border-rose-500/30" });
      }
    }
    score = Math.max(25, Math.min(99, score));
    return { score: score, pills: pills };
  }

  function todayTotals() {
    var todayStr = new Date().toISOString().slice(0, 10);
    var todays = state.meals.filter(function (m) { return String(m.date || "").slice(0, 10) === todayStr; });
    var list = todays.length ? todays : state.meals.slice(0, 3);
    var p = 0, c = 0, carbs = 0, fat = 0;
    list.forEach(function (m) {
      p += Number(m.protein_g || 0);
      c += Number(m.calories || 0);
      carbs += Number(m.carbs_g || 0);
      fat += Number(m.fat_g || 0);
    });
    return { protein: Math.round(p), calories: Math.round(c), carbs: Math.round(carbs), fat: Math.round(fat) };
  }

  function renderAll() {
    var u = state.user || {};
    var firstName = (u.name || "Lifter").split(" ")[0];
    el("todayGreeting").textContent = "Namaste, " + firstName;
    el("todayDateLabel").textContent = new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }).toUpperCase();
    el("sidebarUserName").textContent = u.name || "Lifter";
    el("sidebarUserGoal").textContent = (u.goal || "Build Muscle") + " · " + (u.daily_protein_g || 110) + "g P";

    var streak = Number(state.streak_days || 0);
    el("mobileStreakPill").textContent = "🔥 " + streak + "d";
    el("desktopStreakBadge").textContent = "🔥 " + streak + "-day streak";
    el("flexStreakHeadline").textContent = "🔥 " + streak + "-DAY STREAK";

    // Readiness ring
    var r = computeReadiness();
    el("readinessValue").textContent = r.score;
    el("readinessRing").style.strokeDashoffset = String(314.16 * (1 - r.score / 100));
    el("readinessRing").style.stroke = r.score >= 75 ? "#10b981" : (r.score >= 55 ? "#f59e0b" : "#f43f5e");
    el("readinessTitle").textContent = r.score >= 75 ? "Primed to Push" : (r.score >= 55 ? "Moderate Recovery" : "Prioritize Recovery");
    el("readinessPills").innerHTML = r.pills.map(function (pi) {
      return '<span class="px-2 py-0.5 rounded-full border text-[10px] font-mono ' + pi.cls + '">' + esc(pi.text) + '</span>';
    }).join("");

    // Macro rings
    var totals = todayTotals();
    var pGoal = Number(u.daily_protein_g || 110);
    var cGoal = Number(u.daily_calories || 2100);
    var pPct = Math.min(100, Math.round((totals.protein / Math.max(1, pGoal)) * 100));
    var cPct = Math.min(100, Math.round((totals.calories / Math.max(1, cGoal)) * 100));
    el("proteinVal").textContent = totals.protein + "g";
    el("proteinTarget").textContent = "/ " + pGoal + "g goal";
    el("proteinPct").textContent = pPct + "%";
    el("proteinRing").style.strokeDashoffset = String(251.33 * (1 - pPct / 100));

    el("calVal").textContent = totals.calories.toLocaleString();
    el("calTarget").textContent = "/ " + cGoal.toLocaleString() + " kcal";
    el("calPct").textContent = cPct + "%";
    el("calRing").style.strokeDashoffset = String(251.33 * (1 - cPct / 100));
    el("carbsVal").textContent = totals.carbs + "g";
    el("fatVal").textContent = totals.fat + "g";

    // Profile modal defaults
    el("profGoal").value = u.goal || "Build Muscle";
    el("profProtein").value = pGoal;
    el("profCalories").value = cGoal;

    renderWorkouts();
    renderMeals();
    renderCoachMessages();
    renderChart();
    if (state.tab === "flex") drawFlexCard();
  }

  function renderWorkouts() {
    var prMap = computePRMap(state.workouts);
    var prTotal = Object.keys(prMap).length;
    el("prCountBadge").textContent = prTotal + " PRs tracked";

    var shortHtml = state.workouts.slice(0, 4).map(function (w) {
      return '<div class="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between gap-2">' +
        '<div class="min-w-0">' +
          '<div class="font-semibold text-white truncate">' + esc(w.title || "Workout") + '</div>' +
          '<div class="text-[11px] text-slate-400 font-mono">' + esc(w.date || "") + ' · ' + esc(w.muscle_group || "Gym") + ' · ' + (w.calories_burned || 0) + ' kcal</div>' +
        '</div>' +
        '<button type="button" data-del-wk="' + esc(w.id) + '" class="text-slate-500 hover:text-rose-400 text-xs px-1.5" title="Delete">✕</button>' +
      '</div>';
    }).join("") || '<div class="text-slate-500 py-4 text-center">No workouts logged yet. Tap Log Set!</div>';
    el("todayWorkoutsList").innerHTML = shortHtml;

    var fullHtml = state.workouts.map(function (w) {
      var exs = parseMaybeJson(w.exercises || w.exercises_json, []);
      var exRows = exs.map(function (ex) {
        var key = String(ex.name || "").trim().toLowerCase();
        var wt = Number(ex.weight_kg || 0);
        var isPr = wt > 0 && prMap[key] === wt;
        return '<div class="flex items-center justify-between py-1 border-t border-white/[0.05] text-[11px]">' +
          '<span class="text-slate-200">' + esc(ex.name) + (isPr ? ' <span class="ml-1 px-1.5 py-0.5 rounded bg-amber-400/15 text-amber-300 font-mono text-[9px] font-bold">🏆 PR</span>' : '') + '</span>' +
          '<span class="font-mono text-slate-400 tabular">' + esc(ex.sets) + '×' + esc(ex.reps) + (wt ? ' @ ' + wt + 'kg' : '') + '</span>' +
        '</div>';
      }).join("");
      return '<div class="p-4 rounded-2xl bg-slate-950/80 border border-white/[0.08] space-y-2">' +
        '<div class="flex items-start justify-between gap-2">' +
          '<div>' +
            '<div class="font-bold text-white text-sm">' + esc(w.title || "Workout") + '</div>' +
            '<div class="text-[11px] font-mono text-emerald-400">' + esc(w.date || "") + ' · ' + esc(w.muscle_group || "Strength") + ' · ' + (w.duration_min || 45) + ' min</div>' +
          '</div>' +
          '<button type="button" data-del-wk="' + esc(w.id) + '" class="text-slate-500 hover:text-rose-400 text-xs px-2 py-1">Delete</button>' +
        '</div>' +
        exRows +
        (w.localized_brief ? '<p class="text-[11px] text-slate-300 bg-white/[0.03] rounded-xl p-2.5 mt-1">' + esc(w.localized_brief) + '</p>' : '') +
      '</div>';
    }).join("") || '<div class="text-slate-500 py-6 text-center">Speak your first set above to start tracking PRs.</div>';
    el("workoutsHistoryList").innerHTML = fullHtml;
  }

  function renderMeals() {
    var shortHtml = state.meals.slice(0, 4).map(function (m) {
      return '<div class="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between gap-2">' +
        '<div class="min-w-0">' +
          '<div class="font-semibold text-white truncate">' + esc(m.meal_name || "Meal") + '</div>' +
          '<div class="text-[11px] font-mono text-emerald-400 tabular">' + (m.protein_g || 0) + 'g P · ' + (m.calories || 0) + ' kcal <span class="text-slate-500">· ' + esc(m.date || "") + '</span></div>' +
        '</div>' +
        '<button type="button" data-del-ml="' + esc(m.id) + '" class="text-slate-500 hover:text-rose-400 text-xs px-1.5" title="Delete">✕</button>' +
      '</div>';
    }).join("") || '<div class="text-slate-500 py-4 text-center">No meals scanned yet. Snap your thali!</div>';
    el("todayMealsList").innerHTML = shortHtml;

    var fullHtml = state.meals.map(function (m) {
      var analysis = parseMaybeJson(m.analysis || m.analysis_json, {});
      var tips = (analysis && analysis.tips) ? analysis.tips : [];
      return '<div class="p-4 rounded-2xl bg-slate-950/80 border border-white/[0.08] space-y-2">' +
        '<div class="flex items-start justify-between gap-2">' +
          '<div>' +
            '<div class="font-bold text-white text-sm">' + esc(m.meal_name || "Meal") + '</div>' +
            '<div class="text-[11px] font-mono text-slate-400">' + esc(m.date || "") + ' · ' + esc(m.meal_type || "Meal") + '</div>' +
          '</div>' +
          '<button type="button" data-del-ml="' + esc(m.id) + '" class="text-slate-500 hover:text-rose-400 text-xs px-2 py-1">Delete</button>' +
        '</div>' +
        '<div class="grid grid-cols-4 gap-1.5 text-center font-mono text-[11px]">' +
          '<div class="p-1.5 rounded-lg bg-white/[0.04]"><div class="font-bold text-white">' + (m.calories || 0) + '</div><div class="text-[9px] text-slate-400">kcal</div></div>' +
          '<div class="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-300"><div class="font-bold">' + (m.protein_g || 0) + 'g</div><div class="text-[9px]">Protein</div></div>' +
          '<div class="p-1.5 rounded-lg bg-white/[0.04]"><div class="font-bold text-white">' + (m.carbs_g || 0) + 'g</div><div class="text-[9px] text-slate-400">Carbs</div></div>' +
          '<div class="p-1.5 rounded-lg bg-white/[0.04]"><div class="font-bold text-white">' + (m.fat_g || 0) + 'g</div><div class="text-[9px] text-slate-400">Fat</div></div>' +
        '</div>' +
        (m.localized_brief ? '<p class="text-[11px] text-slate-300 bg-white/[0.03] rounded-xl p-2.5">' + esc(m.localized_brief) + '</p>' : '') +
        (tips.length ? '<div class="text-[11px] text-emerald-300">💡 ' + esc(tips[0]) + '</div>' : '') +
      '</div>';
    }).join("") || '<div class="text-slate-500 py-6 text-center">Upload a thali photo or lab PDF to see macro intelligence.</div>';
    el("mealsHistoryList").innerHTML = fullHtml;
  }

  function renderCoachMessages() {
    var box = el("coachMessages");
    if (!state.coach_messages.length) {
      box.innerHTML = '<div class="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">' +
        '<div class="text-3xl">🎧</div>' +
        '<div class="text-sm font-bold text-white">Your Desi Gym &amp; Nutrition Voice Coach</div>' +
        '<p class="text-xs text-slate-400 max-w-sm">Ask about remaining protein, progressive overload, soreness, or vegetarian swaps in any of 13 Indian languages.</p>' +
      '</div>';
      return;
    }
    box.innerHTML = state.coach_messages.map(function (msg) {
      var isUser = (msg.role || msg.sender) === "user";
      var txt = msg.content || msg.message || msg.text || "";
      return '<div class="flex ' + (isUser ? 'justify-end' : 'justify-start') + '">' +
        '<div class="max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ' +
          (isUser ? 'bg-emerald-400 text-slate-950 font-semibold' : 'bg-white/[0.06] border border-white/10 text-slate-100') + '">' +
          '<div>' + esc(txt) + '</div>' +
          (msg.audio_b64 ? audioPlayerHtml(msg.audio_b64) : '') +
        '</div>' +
      '</div>';
    }).join("");
    box.scrollTop = box.scrollHeight;
  }

  function renderChart() {
    var canvas = el("macroChart");
    if (!canvas || typeof Chart === "undefined") return;
    var byDate = {};
    state.meals.forEach(function (m) {
      var d = String(m.date || "").slice(5, 10) || "Day";
      if (!byDate[d]) byDate[d] = { p: 0, b: 0 };
      byDate[d].p += Number(m.protein_g || 0);
    });
    state.workouts.forEach(function (w) {
      var d = String(w.date || "").slice(5, 10) || "Day";
      if (!byDate[d]) byDate[d] = { p: 0, b: 0 };
      byDate[d].b += Number(w.calories_burned || 0);
    });
    var labels = Object.keys(byDate).sort().slice(-7);
    if (!labels.length) labels = ["Today"];
    var proteinData = labels.map(function (k) { return byDate[k] ? byDate[k].p : 0; });
    var burnData = labels.map(function (k) { return byDate[k] ? Math.round(byDate[k].b / 5) : 0; });

    if (state.chart) state.chart.destroy();
    state.chart = new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          { label: "Protein (g)", data: proteinData, backgroundColor: "rgba(16,185,129,0.8)", borderRadius: 6 },
          { label: "Burn (kcal/5)", data: burnData, backgroundColor: "rgba(6,182,212,0.55)", borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: "#94a3b8", font: { size: 10 } } } },
        scales: {
          x: { ticks: { color: "#94a3b8", font: { size: 10 } }, grid: { display: false } },
          y: { ticks: { color: "#64748b", font: { size: 10 } }, grid: { color: "rgba(255,255,255,0.06)" } }
        }
      }
    });
  }

  function drawFlexCard() {
    var c = el("flexCanvas");
    if (!c) return;
    var ctx = c.getContext("2d");
    var W = c.width, H = c.height;
    var palettes = {
      emerald: { bg1: "#042f2e", bg2: "#05080f", accent: "#10b981", accent2: "#34d399" },
      saffron: { bg1: "#451a03", bg2: "#090807", accent: "#f59e0b", accent2: "#fbbf24" },
      cyan: { bg1: "#083344", bg2: "#05080f", accent: "#06b6d4", accent2: "#38bdf8" }
    };
    var pal = palettes[state.flexTheme] || palettes.emerald;

    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.bg1);
    g.addColorStop(0.55, pal.bg2);
    g.addColorStop(1, "#020617");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Subtle grid
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 2;
    for (var x = 0; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (var y = 0; y < H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // Header brand
    ctx.fillStyle = pal.accent;
    ctx.font = "900 44px Inter, sans-serif";
    ctx.fillText("प्रा  PRANA", 76, 120);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "600 26px JetBrains Mono, monospace";
    ctx.fillText(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }).toUpperCase(), 76, 166);

    // Streak pill
    var streakText = "🔥 " + (state.streak_days || 0) + "-DAY STREAK";
    ctx.fillStyle = "rgba(245,158,11,0.18)";
    ctx.beginPath(); ctx.roundRect(650, 74, 355, 68, 34); ctx.fill();
    ctx.strokeStyle = "rgba(245,158,11,0.5)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#fcd34d";
    ctx.font = "700 28px JetBrains Mono, monospace";
    ctx.fillText(streakText, 692, 118);

    // Readiness Ring
    var r = computeReadiness();
    var cx = 240, cy = 430, rad = 145;
    ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.1)"; ctx.lineWidth = 26; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (r.score / 100));
    ctx.strokeStyle = pal.accent2; ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 92px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.fillText(String(r.score), cx, cy + 20);
    ctx.fillStyle = pal.accent2;
    ctx.font = "700 24px JetBrains Mono, monospace";
    ctx.fillText("READINESS", cx, cy + 62);
    ctx.textAlign = "left";

    // Right stats
    var totals = todayTotals();
    var u = state.user || {};
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 50px Inter, sans-serif";
    ctx.fillText((u.name || "Lifter").slice(0, 18), 440, 360);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "500 28px Inter, sans-serif";
    ctx.fillText("Goal: " + (u.goal || "Build Muscle"), 440, 408);

    ctx.fillStyle = pal.accent2;
    ctx.font = "800 52px JetBrains Mono, monospace";
    ctx.fillText(totals.protein + "g / " + (u.daily_protein_g || 110) + "g", 440, 495);
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.font = "600 24px JetBrains Mono, monospace";
    ctx.fillText("DAILY PROTEIN  ·  " + totals.calories + " KCAL", 440, 534);

    // Latest Workout Card
    var latestW = state.workouts[0];
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.beginPath(); ctx.roundRect(76, 650, W - 152, 430, 36); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = pal.accent2;
    ctx.font = "700 26px JetBrains Mono, monospace";
    ctx.fillText("LATEST SESSION & TOP LIFTS", 120, 720);

    if (latestW) {
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 44px Inter, sans-serif";
      ctx.fillText(String(latestW.title || "Gym Session").slice(0, 32), 120, 785);
      var exs = parseMaybeJson(latestW.exercises || latestW.exercises_json, []).slice(0, 3);
      var yPos = 860;
      exs.forEach(function (ex) {
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "600 32px Inter, sans-serif";
        ctx.fillText("🏆 " + String(ex.name || "").slice(0, 24), 120, yPos);
        ctx.fillStyle = pal.accent2;
        ctx.font = "700 30px JetBrains Mono, monospace";
        ctx.textAlign = "right";
        ctx.fillText(ex.sets + "x" + ex.reps + (ex.weight_kg ? " · " + ex.weight_kg + "kg" : ""), W - 120, yPos);
        ctx.textAlign = "left";
        yPos += 66;
      });
    } else {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 34px Inter, sans-serif";
      ctx.fillText("Log a workout to showcase your lifts!", 120, 820);
    }

    // Footer watermark
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = "600 24px JetBrains Mono, monospace";
    ctx.fillText("POWERED BY PRANA × SARVAM AI · HIT THE GYM", 76, H - 90);
  }

  // Voice recording helper
  async function toggleRecording(target, onStop) {
    if (state.recorder && state.recorder.state === "recording") {
      state.recorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("Microphone unavailable in this browser. Type your log instead.");
      return;
    }
    try {
      var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.recChunks = [];
      state.recTarget = target;
      var rec = new MediaRecorder(stream);
      state.recorder = rec;
      rec.ondataavailable = function (ev) { if (ev.data.size > 0) state.recChunks.push(ev.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (tr) { tr.stop(); });
        var blob = new Blob(state.recChunks, { type: rec.mimeType || "audio/webm" });
        state.recorder = null;
        onStop(blob);
      };
      rec.start();
    } catch (e) {
      showToast("Mic permission denied. You can type your log below.");
    }
  }

  // Rest timer with Web Audio beep
  function playBeep() {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {}
  }

  function updateRestUi() {
    var m = Math.floor(state.restLeft / 60);
    var s = state.restLeft % 60;
    el("restTimerDisplay").textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    var pct = state.restTotal > 0 ? state.restLeft / state.restTotal : 0;
    el("restRing").style.strokeDashoffset = String(251.33 * (1 - pct));
  }

  function startRest(sec) {
    clearInterval(state.restInterval);
    state.restTotal = sec;
    state.restLeft = sec;
    updateRestUi();
    state.restInterval = setInterval(function () {
      state.restLeft -= 1;
      if (state.restLeft <= 0) {
        state.restLeft = 0;
        clearInterval(state.restInterval);
        updateRestUi();
        playBeep();
        showToast("⏱️ Rest complete! Next set!");
      } else {
        updateRestUi();
      }
    }, 1000);
  }

  // Load initial data
  async function loadMe() {
    try {
      var r = await fetch("/api/me");
      if (r.status === 401) { window.location.href = "/login"; return; }
      var d = await r.json();
      if (d.user) {
        state.user = d.user;
        if (d.user.preferred_lang) {
          state.lang = d.user.preferred_lang;
          document.querySelectorAll(".lang-select").forEach(function (s) { s.value = state.lang; });
        }
      }
      state.workouts = d.workouts || [];
      state.meals = d.meals || [];
      state.coach_messages = d.coach_messages || [];
      state.streak_days = d.streak_days || 0;
      renderAll();
    } catch (e) {
      showToast("Failed to load workspace data.");
    }
  }

  // Event wiring
  populateLangSelects();
  document.querySelectorAll("[data-tab]").forEach(function (b) {
    b.onclick = function () { setTab(b.getAttribute("data-tab")); };
  });
  document.querySelectorAll("[data-jump]").forEach(function (b) {
    b.onclick = function () { setTab(b.getAttribute("data-jump")); };
  });
  setTab("today");

  // Goals modal
  el("openGoalsDesktop").onclick = function () { el("goalsModal").classList.remove("hidden"); };
  el("openGoalsMobile").onclick = function () { el("goalsModal").classList.remove("hidden"); };
  el("closeGoalsModal").onclick = function () { el("goalsModal").classList.add("hidden"); };

  el("profileForm").onsubmit = async function (e) {
    e.preventDefault();
    var payload = {
      goal: el("profGoal").value,
      daily_protein_g: Number(el("profProtein").value || 110),
      daily_calories: Number(el("profCalories").value || 2100),
      preferred_lang: state.lang
    };
    var r = await fetch("/api/profile", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (r.ok) {
      state.user = Object.assign({}, state.user, payload);
      el("goalsModal").classList.add("hidden");
      renderAll();
      showToast("Targets saved!");
    } else {
      showToast("Could not save profile.");
    }
  };

  async function doLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }
  el("logoutDesktop").onclick = doLogout;
  el("logoutMobile").onclick = doLogout;

  // Delete handlers (delegated)
  document.addEventListener("click", async function (e) {
    var wkBtn = e.target.closest("[data-del-wk]");
    if (wkBtn) {
      var id = wkBtn.getAttribute("data-del-wk");
      var r = await fetch("/api/workouts/" + encodeURIComponent(id), { method: "DELETE" });
      if (r.ok) { showToast("Workout deleted"); loadMe(); }
      return;
    }
    var mlBtn = e.target.closest("[data-del-ml]");
    if (mlBtn) {
      var mid = mlBtn.getAttribute("data-del-ml");
      var r2 = await fetch("/api/meals/" + encodeURIComponent(mid), { method: "DELETE" });
      if (r2.ok) { showToast("Meal deleted"); loadMe(); }
    }
  });

  // Semantic Search
  el("searchForm").onsubmit = async function (e) {
    e.preventDefault();
    var q = el("searchInput").value.trim();
    if (!q) return;
    var box = el("searchResults");
    box.classList.remove("hidden");
    box.innerHTML = '<div class="text-xs text-slate-400 font-mono">Searching with EmbeddingGemma 2...</div>';
    try {
      var r = await fetch("/api/search", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: q })
      });
      var d = await r.json();
      var res = d.results || [];
      if (!res.length) {
        box.innerHTML = '<div class="text-xs text-slate-500">No matching logs found.</div>';
        return;
      }
      box.innerHTML = res.map(function (item) {
        var pct = Math.round(Number(item.score || 0) * 100);
        return '<div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] text-xs">' +
          '<div><span class="uppercase font-mono text-[10px] text-emerald-400 mr-2">' + esc(item.type) + '</span><span class="text-white font-semibold">' + esc(item.title) + '</span> <span class="text-slate-500">· ' + esc(item.date || "") + '</span></div>' +
          '<span class="font-mono text-[11px] text-cyan-300">' + pct + '%</span>' +
        '</div>';
      }).join("");
    } catch (err) {
      box.innerHTML = '<div class="text-xs text-rose-400">Search error.</div>';
    }
  };

  // Meal file preview
  function showMealPreview(file, label) {
    if (!file) return;
    el("mealFilePreview").classList.remove("hidden");
    el("mealFileName").textContent = file.name;
    el("mealFileType").textContent = label;
    if (file.type && file.type.indexOf("image/") === 0) {
      el("mealThumb").src = URL.createObjectURL(file);
      el("mealThumb").classList.remove("hidden");
    } else {
      el("mealThumb").classList.add("hidden");
    }
  }
  el("mealImageInput").onchange = function () {
    el("mealDocInput").value = "";
    showMealPreview(this.files[0], "Gemma 4 Vision · Thali Photo");
  };
  el("mealDocInput").onchange = function () {
    el("mealImageInput").value = "";
    showMealPreview(this.files[0], "Sarvam Document AI · Lab/Label");
  };
  el("clearMealFiles").onclick = function () {
    el("mealImageInput").value = "";
    el("mealDocInput").value = "";
    state.mealAudioBlob = null;
    el("mealFilePreview").classList.add("hidden");
  };
  document.querySelectorAll(".meal-chip").forEach(function (c) {
    c.onclick = function () { el("mealText").value = c.getAttribute("data-text"); };
  });

  el("mealMicBtn").onclick = function () {
    var btn = el("mealMicBtn");
    if (state.recorder && state.recorder.state === "recording") {
      state.recorder.stop();
      btn.textContent = "🎙️ Speak Meal";
      btn.classList.remove("recording-pulse");
      return;
    }
    btn.textContent = "⏹ Stop Recording";
    btn.classList.add("recording-pulse");
    toggleRecording("meal", function (blob) {
      state.mealAudioBlob = blob;
      btn.textContent = "✓ Voice Ready";
      btn.classList.remove("recording-pulse");
      showToast("Voice note captured! Tap Scan & Score.");
    });
  };

  el("mealForm").onsubmit = async function (e) {
    e.preventDefault();
    var btn = el("mealSubmitBtn");
    var fd = new FormData();
    if (el("mealImageInput").files[0]) fd.append("image", el("mealImageInput").files[0]);
    if (el("mealDocInput").files[0]) fd.append("doc", el("mealDocInput").files[0]);
    if (state.mealAudioBlob) fd.append("audio", state.mealAudioBlob, "meal.webm");
    var txt = el("mealText").value.trim();
    if (txt) fd.append("text", txt);
    fd.append("language", state.lang);
    fd.append("generate_audio", el("mealAudioToggle").checked ? "1" : "0");

    if (!el("mealImageInput").files[0] && !el("mealDocInput").files[0] && !state.mealAudioBlob && !txt) {
      showToast("Add a photo, lab PDF, voice note, or description first.");
      return;
    }

    btn.disabled = true;
    btn.textContent = "⏳ Scanning...";
    try {
      var r = await fetch("/api/meal/scan", { method: "POST", body: fd });
      var d = await r.json();
      if (!r.ok) { showToast(d.error || "Scan failed"); return; }
      var m = d.saved_meal || {};
      var rc = el("mealResultCard");
      rc.classList.remove("hidden");
      rc.innerHTML =
        '<div class="flex items-center justify-between"><span class="text-[10px] font-mono uppercase text-emerald-400">Scan Complete · ' + esc(d.detected_lang || state.lang) + '</span><span class="text-xs font-mono text-white">' + (m.calories || 0) + ' kcal</span></div>' +
        '<div class="text-base font-extrabold text-white">' + esc(m.meal_name || "Analyzed Meal / Report") + '</div>' +
        '<div class="grid grid-cols-3 gap-2 text-center font-mono text-xs">' +
          '<div class="p-2 rounded-xl bg-emerald-500/15 text-emerald-300 font-bold">' + (m.protein_g || 0) + 'g P</div>' +
          '<div class="p-2 rounded-xl bg-white/[0.05] text-white">' + (m.carbs_g || 0) + 'g C</div>' +
          '<div class="p-2 rounded-xl bg-white/[0.05] text-white">' + (m.fat_g || 0) + 'g F</div>' +
        '</div>' +
        (d.localized_brief ? '<p class="text-xs text-slate-200 leading-relaxed">' + esc(d.localized_brief) + '</p>' : '') +
        (d.vision_raw ? '<details class="text-[11px] text-slate-400"><summary class="cursor-pointer text-cyan-400">View Vision / OCR details</summary><pre class="whitespace-pre-wrap mt-1 p-2 rounded-lg bg-slate-950">' + esc(d.vision_raw) + '</pre></details>' : '') +
        audioPlayerHtml(d.audio_b64);

      state.mealAudioBlob = null;
      el("mealText").value = "";
      el("mealImageInput").value = "";
      el("mealDocInput").value = "";
      el("mealFilePreview").classList.add("hidden");
      el("mealMicBtn").textContent = "🎙️ Speak Meal";
      showToast("Meal logged & scored!");
      loadMe();
    } catch (err) {
      showToast("Network error during scan.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Scan & Score →";
    }
  };

  // Workout voice & submit
  document.querySelectorAll(".wk-chip").forEach(function (c) {
    c.onclick = function () { el("workoutText").value = c.getAttribute("data-text"); };
  });
  document.querySelectorAll(".rest-preset").forEach(function (b) {
    b.onclick = function () { startRest(Number(b.getAttribute("data-sec") || 90)); };
  });
  el("restStopBtn").onclick = function () {
    clearInterval(state.restInterval);
    state.restLeft = state.restTotal;
    updateRestUi();
  };

  el("workoutMicBtn").onclick = function () {
    var btn = el("workoutMicBtn");
    if (state.recorder && state.recorder.state === "recording") {
      state.recorder.stop();
      btn.classList.remove("recording-pulse");
      el("workoutMicIcon").textContent = "🎙️";
      el("workoutMicText").textContent = "Tap";
      return;
    }
    btn.classList.add("recording-pulse");
    el("workoutMicIcon").textContent = "⏹";
    el("workoutMicText").textContent = "Stop";
    el("workoutMicStatus").textContent = "Listening... tap again to stop";
    toggleRecording("workout", function (blob) {
      state.workoutAudioBlob = blob;
      btn.classList.remove("recording-pulse");
      el("workoutMicIcon").textContent = "✓";
      el("workoutMicText").textContent = "Ready";
      el("workoutMicStatus").textContent = "Voice recorded! Tap Log Workout →";
    });
  };

  el("workoutForm").onsubmit = async function (e) {
    e.preventDefault();
    var btn = el("workoutSubmitBtn");
    var txt = el("workoutText").value.trim();
    if (!txt && !state.workoutAudioBlob) {
      showToast("Speak or type your workout sets first.");
      return;
    }
    var fd = new FormData();
    if (state.workoutAudioBlob) fd.append("audio", state.workoutAudioBlob, "workout.webm");
    if (txt) fd.append("text", txt);
    fd.append("language", state.lang);
    fd.append("generate_audio", el("workoutAudioToggle").checked ? "1" : "0");

    btn.disabled = true;
    btn.textContent = "⏳ Scoring...";
    try {
      var r = await fetch("/api/workout/log", { method: "POST", body: fd });
      var d = await r.json();
      if (!r.ok) { showToast(d.error || "Workout log failed"); return; }
      var w = d.saved_workout || {};
      var rc = el("workoutResultCard");
      rc.classList.remove("hidden");
      rc.innerHTML =
        '<div class="flex items-center justify-between"><span class="text-[10px] font-mono uppercase text-emerald-400">Logged · ' + esc(d.detected_lang || state.lang) + '</span><span class="text-xs font-mono text-amber-300">🏆 PR Check Live</span></div>' +
        '<div class="text-base font-extrabold text-white">' + esc(w.title || "Workout Saved") + '</div>' +
        (d.transcript ? '<div class="text-[11px] text-slate-400 italic">"' + esc(d.transcript) + '"</div>' : '') +
        (d.localized_brief ? '<p class="text-xs text-slate-200 leading-relaxed">' + esc(d.localized_brief) + '</p>' : '') +
        audioPlayerHtml(d.audio_b64);

      state.workoutAudioBlob = null;
      el("workoutText").value = "";
      el("workoutMicIcon").textContent = "🎙️";
      el("workoutMicText").textContent = "Tap";
      el("workoutMicStatus").textContent = "Speak sets in Hindi, Marathi, Tamil or Hinglish";
      showToast("Workout logged!");
      loadMe();
    } catch (err) {
      showToast("Network error logging workout.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Log Workout →";
    }
  };

  // Voice Coach
  async function sendCoach(question, audioBlob) {
    var btn = el("coachSendBtn");
    var fd = new FormData();
    if (audioBlob) fd.append("audio", audioBlob, "coach.webm");
    if (question) fd.append("question", question);
    fd.append("language", state.lang);

    state.coach_messages.push({ role: "user", content: question || "🎙️ Voice question..." });
    renderCoachMessages();
    btn.disabled = true;
    btn.textContent = "...";
    try {
      var r = await fetch("/api/coach", { method: "POST", body: fd });
      var d = await r.json();
      if (!r.ok) { showToast(d.error || "Coach error"); return; }
      if (d.transcript && !question) {
        state.coach_messages[state.coach_messages.length - 1].content = d.transcript;
      }
      state.coach_messages.push({ role: "assistant", content: d.answer || "Keep pushing!", audio_b64: d.audio_b64 });
      renderCoachMessages();
    } catch (err) {
      showToast("Coach connection failed.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Ask →";
    }
  }

  el("coachForm").onsubmit = function (e) {
    e.preventDefault();
    var q = el("coachInput").value.trim();
    if (!q) return;
    el("coachInput").value = "";
    sendCoach(q, null);
  };
  document.querySelectorAll(".coach-chip").forEach(function (c) {
    c.onclick = function () { sendCoach(c.getAttribute("data-q"), null); };
  });
  el("coachMicBtn").onclick = function () {
    var btn = el("coachMicBtn");
    if (state.recorder && state.recorder.state === "recording") {
      state.recorder.stop();
      btn.classList.remove("recording-pulse");
      el("coachMicLabel").textContent = "Talk to Coach";
      return;
    }
    btn.classList.add("recording-pulse");
    el("coachMicLabel").textContent = "Stop & Send";
    toggleRecording("coach", function (blob) {
      btn.classList.remove("recording-pulse");
      el("coachMicLabel").textContent = "Talk to Coach";
      sendCoach("", blob);
    });
  };

  // Flex Card controls
  document.querySelectorAll(".flex-theme").forEach(function (b) {
    b.onclick = function () {
      state.flexTheme = b.getAttribute("data-theme");
      document.querySelectorAll(".flex-theme").forEach(function (x) {
        x.className = "flex-theme px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 text-xs font-semibold";
      });
      b.className = "flex-theme px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-semibold";
      drawFlexCard();
    };
  });

  el("downloadFlexBtn").onclick = function () {
    drawFlexCard();
    var a = document.createElement("a");
    a.download = "prana-flex-card.png";
    a.href = el("flexCanvas").toDataURL("image/png");
    a.click();
    showToast("Flex Card PNG downloaded!");
  };

  el("shareFlexBtn").onclick = async function () {
    drawFlexCard();
    var c = el("flexCanvas");
    if (navigator.share && c.toBlob) {
      c.toBlob(async function (blob) {
        try {
          var file = new File([blob], "prana-flex-card.png", { type: "image/png" });
          await navigator.share({ title: "My Prana Gym Flex", text: "Crushing my streak with Prana AI!", files: [file] });
        } catch (e) {
          el("downloadFlexBtn").click();
        }
      }, "image/png");
    } else {
      el("downloadFlexBtn").click();
    }
  };

  updateRestUi();
  loadMe();
})();
</script>
</body>
</html>`;
