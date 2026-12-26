export const PRANA_APP_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#ffffff" />
<link rel="manifest" href="/manifest.webmanifest" />
<title>Prana — Minimal Gym &amp; Thali OS</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/lucide@latest"></script>
<script>
tailwind.config = {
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
    background: #FAFAFA;
    color: #111827;
  }
  h1, h2, h3 { letter-spacing: -0.025em; }
  .tabular { font-variant-numeric: tabular-nums; }
  .nav-btn { color: #4b5563; transition: background 160ms ease-out, color 160ms ease-out, border-color 160ms ease-out; }
  .nav-btn:hover { background: #f3f4f6; color: #111827; }
  .nav-btn.active {
    background: #f0fdfa;
    color: #0f766e;
    border-color: #99f6e4;
    font-weight: 600;
  }
  .mob-btn { color: #6b7280; transition: color 160ms ease-out; }
  .mob-btn.active { color: #0f766e; font-weight: 600; }
  .tab-panel { animation: pranaFade 180ms ease-out; }
  @keyframes pranaFade {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .card {
    background: #ffffff;
    border: 1px solid #e5e7eb;
    box-shadow: 0 1px 2px rgba(17, 24, 39, 0.03);
  }
  @media print {
    aside, header, nav, .no-print, #toastStack, #flexModal { display: none !important; }
    body, main { background: #ffffff !important; padding: 0 !important; }
  }
</style>
</head>
<body class="bg-[#FAFAFA] text-[#111827] antialiased">

<div class="min-h-screen flex flex-col lg:flex-row">
  <!-- Pure White Desktop Sidebar -->
  <aside class="hidden lg:flex lg:w-64 bg-white border-r border-gray-200 flex-col shrink-0">
    <div class="p-5 border-b border-gray-200 flex items-center justify-between">
      <a href="/" class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center text-white font-bold text-sm">प्र</div>
        <div>
          <div class="font-bold text-gray-900 tracking-tight leading-none text-base">Prana</div>
          <div class="text-[10px] font-mono uppercase tracking-wider text-[#0F766E] mt-1">Cloud D1 · 10 AI</div>
        </div>
      </a>
    </div>

    <nav class="flex-1 p-3 space-y-1 text-xs font-medium">
      <button data-tab="home" class="nav-btn active w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="layout-dashboard" class="w-4 h-4 shrink-0"></i><span>Today &amp; Readiness</span>
      </button>
      <button data-tab="gym" class="nav-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="dumbbell" class="w-4 h-4 shrink-0"></i><span>Gym Log &amp; PRs</span>
      </button>
      <button data-tab="thali" class="nav-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="utensils" class="w-4 h-4 shrink-0"></i><span>Thali AI Scanner</span>
      </button>
      <button data-tab="plans" class="nav-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="calendar-range" class="w-4 h-4 shrink-0"></i><span>Plans &amp; Biometrics</span>
      </button>
      <button data-tab="coach" class="nav-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="headphones" class="w-4 h-4 shrink-0"></i><span>Voice Coach</span>
      </button>
      <button data-tab="bots" class="nav-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="bot" class="w-4 h-4 shrink-0"></i><span>Bots &amp; Channels</span>
      </button>
      <button data-tab="exports" class="nav-btn w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-transparent text-left">
        <i data-lucide="code-2" class="w-4 h-4 shrink-0"></i><span>Exports &amp; API</span>
      </button>
    </nav>

    <div class="p-4 m-3 rounded-xl bg-[#FAFAFA] border border-gray-200 space-y-2.5">
      <div>
        <div id="userName" class="text-xs font-semibold text-gray-900 truncate">Loading...</div>
        <div id="userEmail" class="text-[11px] text-gray-500 truncate"></div>
      </div>
      <div class="flex items-center justify-between text-[11px] font-mono text-gray-600">
        <span>Goal</span>
        <span id="userGoalBadge" class="text-[#0F766E] font-semibold truncate max-w-[120px]">Hypertrophy</span>
      </div>
      <button id="logoutBtn" class="w-full py-1.5 rounded-lg bg-white hover:bg-gray-100 border border-gray-200 text-xs text-gray-700 font-medium transition">Sign Out</button>
    </div>
  </aside>

  <!-- Main Workspace -->
  <div class="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
    <!-- Minimal White Topbar -->
    <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <div class="lg:hidden w-7 h-7 rounded-lg bg-[#0F766E] flex items-center justify-center text-white font-bold text-xs">प्र</div>
        <div>
          <h1 id="pageTitle" class="text-sm sm:text-base font-bold text-gray-900">Today &amp; Readiness</h1>
          <div class="text-[11px] text-gray-500 font-mono">Cloud D1 Synced · 10 Sarvam AI Models</div>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <select id="langSelect" class="rounded-lg bg-white border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-gray-800 focus:outline-none focus:border-[#0F766E]">
          <option value="hi-IN">Hindi (हिन्दी)</option>
          <option value="mr-IN">Marathi (मराठी)</option>
          <option value="en-IN">English</option>
          <option value="ta-IN">Tamil (தமிழ்)</option>
          <option value="te-IN">Telugu (తెలుగు)</option>
          <option value="bn-IN">Bengali (বাংলা)</option>
          <option value="gu-IN">Gujarati (ગુજરાતી)</option>
          <option value="kn-IN">Kannada (ಕನ್ನಡ)</option>
          <option value="ml-IN">Malayalam (മലയാളം)</option>
          <option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option>
          <option value="od-IN">Odia (ଓଡ଼ିଆ)</option>
          <option value="as-IN">Assamese (অসমীয়া)</option>
          <option value="ur-IN">Urdu (اردو)</option>
        </select>
        <button id="openFlexBtn" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">
          <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
          Flex Card
        </button>
      </div>
    </header>

    <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 space-y-6">

      <!-- TAB 1: TODAY & READINESS -->
      <section id="tab-home" class="tab-panel space-y-6">
        <!-- Readiness & Macro Rings -->
        <div class="grid md:grid-cols-3 gap-4">
          <!-- Readiness Ring -->
          <div class="card rounded-2xl p-5 flex items-center gap-4">
            <div class="relative w-20 h-20 shrink-0">
              <svg viewBox="0 0 80 80" class="w-20 h-20 -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#E5E7EB" stroke-width="6" />
                <circle id="readinessRing" cx="40" cy="40" r="34" fill="none" stroke="#0F766E" stroke-width="6" stroke-linecap="round" stroke-dasharray="213.6" stroke-dashoffset="42" />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span id="readinessScore" class="font-mono text-lg font-bold text-gray-900 tabular">--</span>
                <span class="text-[9px] font-mono text-gray-500 uppercase">Prism</span>
              </div>
            </div>
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Readiness Score</div>
              <div id="readinessStatus" class="text-sm font-semibold text-gray-900 mt-0.5">Prime to Lift</div>
              <p id="readinessNote" class="text-xs text-gray-500 mt-1">Calibrated from sleep, volume, and protein intake.</p>
            </div>
          </div>

          <!-- Protein Ring -->
          <div class="card rounded-2xl p-5 flex items-center gap-4">
            <div class="relative w-20 h-20 shrink-0">
              <svg viewBox="0 0 80 80" class="w-20 h-20 -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#E5E7EB" stroke-width="6" />
                <circle id="proteinRing" cx="40" cy="40" r="34" fill="none" stroke="#0F766E" stroke-width="6" stroke-linecap="round" stroke-dasharray="213.6" stroke-dashoffset="100" />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span id="proteinVal" class="font-mono text-base font-bold text-gray-900 tabular">0g</span>
                <span class="text-[9px] font-mono text-gray-500 uppercase">Protein</span>
              </div>
            </div>
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-gray-500">Daily Protein</div>
              <div id="proteinTargetLabel" class="text-sm font-semibold text-gray-900 mt-0.5 tabular">0g / 140g</div>
              <p class="text-xs text-gray-500 mt-1">Indian dal, paneer, eggs, chicken &amp; whey tracked.</p>
            </div>
          </div>

          <!-- Calorie Ring -->
          <div class="card rounded-2xl p-5 flex items-center gap-4">
            <div class="relative w-20 h-20 shrink-0">
              <svg viewBox="0 0 80 80" class="w-20 h-20 -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#E5E7EB" stroke-width="6" />
                <circle id="calorieRing" cx="40" cy="40" r="34" fill="none" stroke="#111827" stroke-width="6" stroke-linecap="round" stroke-dasharray="213.6" stroke-dashoffset="110" />
              </svg>
              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <span id="calVal" class="font-mono text-sm font-bold text-gray-900 tabular">0</span>
                <span class="text-[9px] font-mono text-gray-500 uppercase">kcal</span>
              </div>
            </div>
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-gray-500">Daily Energy</div>
              <div id="calTargetLabel" class="text-sm font-semibold text-gray-900 mt-0.5 tabular">0 / 2,200 kcal</div>
              <div class="flex items-center gap-2 mt-1.5">
                <button id="mobileFlexBtn" class="sm:hidden text-[11px] font-semibold text-[#0F766E] underline">Share Flex Card</button>
                <span id="volumeLabel" class="text-xs font-mono text-gray-500 tabular">0 kg volume</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Semantic Training & Meal Search (EmbedGemma 2) -->
        <div class="card rounded-2xl p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">EmbedGemma 2 Semantic Search</div>
              <h2 class="text-sm font-bold text-gray-900">Search workouts &amp; Indian meals by meaning</h2>
            </div>
          </div>
          <form id="searchForm" class="flex gap-2">
            <input id="searchInput" placeholder="e.g. heavy chest PRs, high protein vegetarian lunch, leg day..." class="flex-1 rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none px-3.5 py-2 text-xs text-gray-900" />
            <button type="submit" class="px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Search</button>
          </form>
          <div id="searchResults" class="hidden space-y-2 pt-1 text-xs"></div>
        </div>

        <!-- Recent Workouts + Recent Meals -->
        <div class="grid lg:grid-cols-2 gap-5">
          <div class="card rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-gray-900">Recent Sets &amp; PRs</h3>
              <button data-jump="gym" class="text-xs font-semibold text-[#0F766E] hover:underline">+ Log Set</button>
            </div>
            <div id="homeWorkoutsList" class="space-y-2 text-xs"></div>
          </div>

          <div class="card rounded-2xl p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-gray-900">Recent Thali &amp; Meal Scans</h3>
              <button data-jump="thali" class="text-xs font-semibold text-[#0F766E] hover:underline">+ Scan Thali</button>
            </div>
            <div id="homeMealsList" class="space-y-2 text-xs"></div>
          </div>
        </div>
      </section>

      <!-- TAB 2: GYM LOG & PRs -->
      <section id="tab-gym" class="tab-panel hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-5">
          <div class="lg:col-span-7 card rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Saaras v4 + Sarvam 105B</div>
                <h2 class="text-base font-bold text-gray-900">Hands-Free Voice &amp; Text Gym Logger</h2>
              </div>
              <button id="gymVoiceBtn" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0F766E] text-xs font-semibold transition">
                <i data-lucide="mic" class="w-3.5 h-3.5"></i>
                <span id="gymVoiceLabel">Dictate Set</span>
              </button>
            </div>

            <form id="gymLogForm" class="space-y-3">
              <textarea id="gymTextInput" rows="3" placeholder="e.g. Bench press 80kg 3 sets of 8 reps, RPE 8, felt strong on the last set..." class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none p-3.5 text-xs text-gray-900"></textarea>
              <div class="flex flex-wrap gap-2">
                <button type="button" class="gym-chip px-2.5 py-1 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700" data-text="Bench press 85kg 3 sets 6 reps">Bench 85kg 3×6</button>
                <button type="button" class="gym-chip px-2.5 py-1 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700" data-text="Barbell squat 110kg 4 sets 5 reps">Squat 110kg 4×5</button>
                <button type="button" class="gym-chip px-2.5 py-1 rounded-lg bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-[11px] text-gray-700" data-text="Romanian deadlift 90kg 3 sets 10 reps">RDL 90kg 3×10</button>
              </div>
              <button id="gymSubmitBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Log Workout &amp; Check PR</button>
            </form>

            <div id="gymFeedbackBox" class="hidden p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-gray-800 space-y-2"></div>
          </div>

          <!-- Minimal Rest Timer -->
          <div class="lg:col-span-5 card rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-gray-500">Between-Set Recovery</div>
              <h3 class="text-base font-bold text-gray-900">Rest Timer</h3>
            </div>
            <div class="text-center py-4 bg-[#FAFAFA] rounded-2xl border border-gray-200">
              <div id="restTimerDisplay" class="font-mono text-4xl font-bold text-gray-900 tabular">01:30</div>
              <div id="restTimerState" class="text-[11px] font-mono text-gray-500 mt-1">Ready</div>
            </div>
            <div class="grid grid-cols-3 gap-2 text-xs font-mono">
              <button type="button" data-rest="60" class="rest-preset py-2 rounded-xl bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-gray-800">60s</button>
              <button type="button" data-rest="90" class="rest-preset py-2 rounded-xl bg-teal-50 border border-teal-200 text-[#0F766E] font-semibold">90s</button>
              <button type="button" data-rest="120" class="rest-preset py-2 rounded-xl bg-[#FAFAFA] hover:bg-gray-100 border border-gray-200 text-gray-800">120s</button>
            </div>
            <div class="flex gap-2">
              <button id="restStartBtn" type="button" class="flex-1 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Start</button>
              <button id="restResetBtn" type="button" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold transition">Reset</button>
            </div>
          </div>
        </div>

        <div class="card rounded-2xl p-5 space-y-3">
          <h3 class="text-sm font-bold text-gray-900">Workout History &amp; Personal Records</h3>
          <div id="gymHistoryList" class="space-y-2 text-xs"></div>
        </div>
      </section>

      <!-- TAB 3: THALI AI SCANNER -->
      <section id="tab-thali" class="tab-panel hidden space-y-6">
        <!-- Sunlit Editorial Thali Banner -->
        <div class="card rounded-2xl overflow-hidden grid md:grid-cols-12">
          <div class="md:col-span-5">
            <img src="/assets/prana-thali.jpg" alt="Sunlit Indian Thali Macro Scanner" class="w-full h-full min-h-[190px] object-cover" />
          </div>
          <div class="md:col-span-7 p-6 flex flex-col justify-center space-y-2.5">
            <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Gemma 4 Vision + Document AI</div>
            <h2 class="text-lg font-bold text-gray-900">Indian Thali Photo &amp; Diet PDF Macro Scanner</h2>
            <p class="text-xs text-gray-600 leading-relaxed">
              Upload any photo of a home thali, tiffin box, protein shake, or restaurant meal — or attach a nutritionist PDF. Prana estimates calories, protein, carbs, and fat for every Indian dish and saves directly to Cloud D1.
            </p>
          </div>
        </div>

        <div class="card rounded-2xl p-5 space-y-4">
          <form id="thaliForm" class="space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1.5">Thali Photo or Diet PDF</label>
                <input id="thaliFileInput" type="file" accept="image/*,.pdf" class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 text-xs text-gray-700" />
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-700 mb-1.5">Or Describe Your Meal</label>
                <input id="thaliTextInput" placeholder="e.g. 200g paneer bhurji, 2 phulka roti, 1 bowl dal, curd" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none px-3.5 py-2 text-xs text-gray-900" />
              </div>
            </div>
            <button id="thaliSubmitBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Scan Thali Macros</button>
          </form>
          <div id="thaliResultBox" class="hidden p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-gray-800 space-y-2"></div>
        </div>

        <div class="card rounded-2xl p-5 space-y-3">
          <h3 class="text-sm font-bold text-gray-900">Logged Meals &amp; Macros</h3>
          <div id="thaliHistoryList" class="space-y-2 text-xs"></div>
        </div>
      </section>

      <!-- TAB 4: PLANS & BIOMETRICS (NEW BAKU BHAU ROUTES) -->
      <section id="tab-plans" class="tab-panel hidden space-y-6">
        <div class="grid lg:grid-cols-12 gap-5">
          <!-- AI 4-Week Split Generator -->
          <div class="lg:col-span-7 card rounded-2xl p-5 space-y-4">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Sarvam 105B + Mayura</div>
              <h2 class="text-base font-bold text-gray-900">AI 4-Week Progressive Overload Split Generator</h2>
              <p class="text-xs text-gray-500 mt-0.5">Generates a personalized split, progression rule, and Indian recovery protocol saved to Cloud D1.</p>
            </div>
            <form id="planGenForm" class="grid sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block text-gray-700 font-medium mb-1">Training Goal</label>
                <input id="planGoal" value="Lean Muscle & Fat Loss" required class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 text-gray-900 focus:border-[#0F766E] focus:outline-none" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-1">Days / Week</label>
                <select id="planDays" class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 text-gray-900">
                  <option value="3">3 Days / Week</option>
                  <option value="4" selected>4 Days / Week</option>
                  <option value="5">5 Days / Week</option>
                  <option value="6">6 Days / Week</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-1">Equipment</label>
                <input id="planEquip" value="Full Commercial Gym" class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 text-gray-900 focus:border-[#0F766E] focus:outline-none" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-1">Indian Diet Preference</label>
                <input id="planDiet" value="Indian Vegetarian + Eggs" class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 text-gray-900 focus:border-[#0F766E] focus:outline-none" />
              </div>
              <div class="sm:col-span-2 pt-1">
                <button id="planGenBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold transition">Generate 4-Week AI Split</button>
              </div>
            </form>
          </div>

          <!-- Daily Biometrics Tracker -->
          <div class="lg:col-span-5 card rounded-2xl p-5 space-y-4">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Daily Recovery Signals</div>
              <h2 class="text-base font-bold text-gray-900">Biometrics Log</h2>
            </div>
            <form id="bioForm" class="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block text-gray-700 font-medium mb-1">Weight (kg)</label>
                <input id="bioWeight" type="number" step="0.1" placeholder="74.5" required class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 font-mono text-gray-900" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-1">Sleep (hrs)</label>
                <input id="bioSleep" type="number" step="0.1" placeholder="7.5" required class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 font-mono text-gray-900" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-1">Water (L)</label>
                <input id="bioWater" type="number" step="0.1" placeholder="3.2" required class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 font-mono text-gray-900" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-1">Steps</label>
                <input id="bioSteps" type="number" placeholder="9500" required class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 font-mono text-gray-900" />
              </div>
              <div class="col-span-2">
                <button id="bioSaveBtn" type="submit" class="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold transition">Save Today's Biometrics</button>
              </div>
            </form>
            <div id="bioHistoryList" class="space-y-1.5 text-xs pt-2 border-t border-gray-200 max-h-40 overflow-y-auto"></div>
          </div>
        </div>

        <!-- Saved Training Plans -->
        <div class="card rounded-2xl p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-sm font-bold text-gray-900">Saved Training Plans</h3>
            <span id="plansCountBadge" class="text-[11px] font-mono text-gray-500">0 plans</span>
          </div>
          <div id="plansList" class="space-y-3 text-xs"></div>
        </div>
      </section>

      <!-- TAB 5: VOICE COACH -->
      <section id="tab-coach" class="tab-panel hidden space-y-5">
        <div class="card rounded-2xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Sarvam 105B Convo + Bulbul v3</div>
              <h2 class="text-base font-bold text-gray-900">Desi Gym &amp; Nutrition Voice Coach</h2>
            </div>
            <button id="coachVoiceBtn" type="button" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0F766E] text-xs font-semibold transition">
              <i data-lucide="mic" class="w-3.5 h-3.5"></i>
              <span id="coachVoiceLabel">Ask by Voice</span>
            </button>
          </div>

          <div id="coachFeed" class="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200 min-h-[220px] max-h-[380px] overflow-y-auto space-y-3 text-xs">
            <div class="text-gray-500">Ask anything about progressive overload, Indian vegetarian protein swaps, creatine, or recovery.</div>
          </div>

          <form id="coachForm" class="flex gap-2">
            <input id="coachInput" placeholder="e.g. How do I hit 140g vegetarian protein without whey?" class="flex-1 rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none px-3.5 py-2.5 text-xs text-gray-900" />
            <button id="coachSendBtn" type="submit" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Ask Coach</button>
          </form>
        </div>
      </section>

      <!-- TAB 6: BOTS & CHANNELS (NEW BAKU BHAU ROUTES) -->
      <section id="tab-bots" class="tab-panel hidden space-y-6">
        <div class="card rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div class="space-y-1 max-w-2xl">
            <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Telegram &amp; WhatsApp Webhooks</div>
            <h2 class="text-lg font-bold text-gray-900">Omnichannel Gym Coach Bot</h2>
            <p class="text-xs text-gray-600 leading-relaxed">
              Connect Telegram or WhatsApp so every workout or meal text is parsed by Sarvam 105B, answered with Bulbul v3 voice coaching, and logged straight into Cloud D1.
            </p>
          </div>
          <span id="botEventsStat" class="px-3 py-1.5 rounded-lg bg-[#FAFAFA] border border-gray-200 font-mono text-[11px] text-gray-700">0 webhook events</span>
        </div>

        <div class="grid lg:grid-cols-12 gap-5">
          <!-- Webhook Config -->
          <div class="lg:col-span-5 card rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-gray-900">Webhook Configuration</h3>
              <select id="botPlatformSelect" class="rounded-lg bg-white border border-gray-300 px-2.5 py-1 text-xs font-semibold text-gray-900">
                <option value="telegram">Telegram</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
            <div class="space-y-1.5">
              <label class="text-[11px] font-mono text-gray-500">LIVE WEBHOOK URL</label>
              <div class="flex gap-2">
                <input id="botWebhookUrl" readonly class="flex-1 rounded-xl bg-[#FAFAFA] border border-gray-200 px-3 py-2 font-mono text-[11px] text-gray-700" />
                <button id="copyWebhookBtn" type="button" class="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800">Copy</button>
              </div>
            </div>
            <form id="botConfigForm" class="space-y-3 text-xs">
              <div>
                <label class="block text-gray-700 font-medium mb-1">Bot Token (Optional)</label>
                <input id="botTokenInput" placeholder="123456:ABC-DEF..." class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 font-mono text-xs" />
              </div>
              <div>
                <label class="block text-gray-700 font-medium mb-1">Chat ID / Phone</label>
                <input id="botChatIdInput" placeholder="@ranjeet_gym or +91..." class="w-full rounded-xl bg-white border border-gray-300 px-3 py-2 font-mono text-xs" />
              </div>
              <div class="flex gap-2">
                <button type="submit" class="flex-1 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold transition">Save Bot</button>
                <button id="rotateSecretBtn" type="button" class="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold transition">Rotate Secret</button>
              </div>
            </form>
          </div>

          <!-- Interactive Bot Sandbox Simulator -->
          <div class="lg:col-span-7 card rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div class="flex items-center justify-between border-b border-gray-200 pb-3">
              <div>
                <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Live Interactive Sandbox</div>
                <h3 class="text-sm font-bold text-gray-900">Simulate Telegram / WhatsApp Gym Message</h3>
              </div>
              <span class="text-[11px] font-mono text-gray-500">Bulbul v3 Audio</span>
            </div>

            <div id="botSimFeed" class="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200 min-h-[200px] max-h-[320px] overflow-y-auto space-y-3 text-xs">
              <div class="text-gray-500">Send a test message like "Deadlift 120kg 3x5" or "Ate 4 egg whites and 2 toast" to test the live webhook handler.</div>
            </div>

            <form id="botSimForm" class="flex gap-2">
              <input id="botSimInput" placeholder="e.g. Incline dumbbell press 28kg 3 sets of 10" class="flex-1 rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none px-3.5 py-2.5 text-xs text-gray-900" />
              <button id="botSimBtn" type="submit" class="px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Simulate</button>
            </form>
          </div>
        </div>
      </section>

      <!-- TAB 7: EXPORTS & DEVELOPER API (NEW BAKU BHAU ROUTES) -->
      <section id="tab-exports" class="tab-panel hidden space-y-6">
        <div class="grid md:grid-cols-2 gap-5">
          <div class="card rounded-2xl p-6 space-y-3">
            <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">Portable Training Data</div>
            <h2 class="text-base font-bold text-gray-900">CSV Export &amp; Printable Summary</h2>
            <p class="text-xs text-gray-600 leading-relaxed">Download your complete Cloud D1 workouts, thali macros, and biometrics log as CSV, or print a clean coaching summary.</p>
            <div class="flex flex-wrap gap-2 pt-2">
              <a href="/api/export/csv" download="prana-export.csv" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                Download CSV
              </a>
              <button id="printSummaryBtn" type="button" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold transition">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i>
                Print Summary
              </button>
            </div>
          </div>

          <div class="card rounded-2xl p-6 space-y-3">
            <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">REST Quickstart</div>
            <h2 class="text-base font-bold text-gray-900">Query Prana with Bearer Token</h2>
            <pre id="curlSnippet" class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 font-mono text-[11px] text-gray-800 overflow-x-auto">curl -H "Authorization: Bearer pr_live_YOUR_KEY" \\
  https://prana.ranjeetrdhumal.workers.dev/api/me</pre>
            <button id="copyCurlBtn" type="button" class="px-3.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold transition">Copy cURL</button>
          </div>
        </div>

        <div class="card rounded-2xl p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-gray-900">Developer API Keys</h3>
              <p class="text-xs text-gray-500">Keys are SHA-256 hashed in Cloudflare D1 and displayed once upon creation.</p>
            </div>
            <form id="createKeyForm" class="flex gap-2">
              <input id="newKeyName" placeholder="Key label (e.g. Apple Watch)" required class="rounded-xl bg-white border border-gray-300 px-3 py-1.5 text-xs text-gray-900" />
              <button type="submit" class="px-4 py-1.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Mint Key</button>
            </form>
          </div>

          <div id="newKeyReveal" class="hidden p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-2 text-xs">
            <div class="font-semibold text-[#0F766E]">Copy your new API key now — it will not be shown again:</div>
            <div class="flex gap-2">
              <input id="revealedKeyInput" readonly class="flex-1 rounded-lg bg-white border border-teal-200 px-3 py-1.5 font-mono text-xs text-gray-900" />
              <button id="copyNewKeyBtn" type="button" class="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold">Copy</button>
            </div>
          </div>

          <div id="apiKeysList" class="space-y-2 text-xs"></div>
        </div>
      </section>

    </main>
  </div>
</div>

<!-- Minimal White Fixed Mobile Bottom Bar -->
<nav class="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-gray-200 grid grid-cols-5 h-16 px-1 text-[10px]">
  <button data-tab="home" class="mob-btn active flex flex-col items-center justify-center gap-1"><i data-lucide="layout-dashboard" class="w-4 h-4"></i><span>Today</span></button>
  <button data-tab="gym" class="mob-btn flex flex-col items-center justify-center gap-1"><i data-lucide="dumbbell" class="w-4 h-4"></i><span>Gym</span></button>
  <button data-tab="thali" class="mob-btn flex flex-col items-center justify-center gap-1"><i data-lucide="utensils" class="w-4 h-4"></i><span>Thali</span></button>
  <button data-tab="plans" class="mob-btn flex flex-col items-center justify-center gap-1"><i data-lucide="calendar-range" class="w-4 h-4"></i><span>Plans</span></button>
  <button data-tab="bots" class="mob-btn flex flex-col items-center justify-center gap-1"><i data-lucide="bot" class="w-4 h-4"></i><span>Bots</span></button>
</nav>

<!-- Light Editorial 1080x1350 Workout Flex Card Modal -->
<div id="flexModal" class="hidden fixed inset-0 z-50 bg-gray-900/30 backdrop-blur-sm flex items-center justify-center p-4">
  <div class="bg-white border border-gray-200 rounded-3xl max-w-md w-full p-5 space-y-4 shadow-xl">
    <div class="flex items-center justify-between">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-wider text-[#0F766E]">1080×1350 Editorial PNG</div>
        <h3 class="text-sm font-bold text-gray-900">Shareable Prana Flex Card</h3>
      </div>
      <button id="closeFlexBtn" class="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs text-gray-700">Close</button>
    </div>
    <canvas id="flexCanvas" width="1080" height="1350" class="w-full rounded-2xl border border-gray-200"></canvas>
    <div class="flex gap-2">
      <button id="downloadFlexBtn" class="flex-1 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Download PNG</button>
    </div>
  </div>
</div>

<!-- Toast Stack -->
<div id="toastStack" class="fixed bottom-20 lg:bottom-5 right-5 z-50 space-y-2 max-w-xs w-full pointer-events-none"></div>

<script>
const STATE = {
  user: null,
  workouts: [],
  meals: [],
  plans: [],
  biometrics: [],
  bots: [],
  keys: [],
  summary: { readiness: 86, protein_g: 0, calories: 0, volume_kg: 0, protein_target: 140, calorie_target: 2200 },
  restSec: 90,
  restInterval: null,
};

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

function showToast(msg, type = "ok") {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  const cls = type === "err"
    ? "bg-white border-rose-300 text-rose-700"
    : "bg-white border-teal-300 text-gray-900";
  el.className = "pointer-events-auto px-4 py-3 rounded-xl border shadow-md text-xs font-medium " + cls;
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; setTimeout(() => el.remove(), 220); }, 3200);
}

function playB64Audio(b64) {
  if (!b64) return;
  try {
    const a = new Audio("data:audio/wav;base64," + b64);
    a.play().catch(() => {});
  } catch {}
}

function renderAudioBtn(b64) {
  if (!b64) return "";
  const id = "aud_" + Math.random().toString(36).slice(2, 8);
  window[id] = b64;
  return \`<button type="button" onclick="playB64Audio(window['\${id}'])" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-teal-200 text-[#0F766E] text-[11px] font-mono font-semibold hover:bg-teal-50">Play Bulbul v3 Voice</button>\`;
}

// Tab switching
const TITLES = {
  home: "Today & Readiness",
  gym: "Gym Log & Personal Records",
  thali: "Thali AI Macro Scanner",
  plans: "Plans & Biometrics",
  coach: "Desi Voice Coach",
  bots: "Bots & Channels",
  exports: "Exports & Developer API",
};

function switchTab(tab) {
  document.querySelectorAll(".tab-panel").forEach((el) => el.classList.add("hidden"));
  const target = document.getElementById("tab-" + tab);
  if (target) target.classList.remove("hidden");
  document.getElementById("pageTitle").textContent = TITLES[tab] || "Prana";
  document.querySelectorAll("[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-tab") === tab);
  });
  if (tab === "plans") loadPlansAndBio();
  if (tab === "bots") loadBots();
  if (tab === "exports") loadKeys();
}

document.querySelectorAll("[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
});
document.querySelectorAll("[data-jump]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.getAttribute("data-jump")));
});

// Load main /api/me state
async function loadMe() {
  const r = await fetch("/api/me");
  if (r.status === 401) { window.location.href = "/login"; return; }
  const data = await r.json();
  STATE.user = data.user || {};
  STATE.workouts = data.workouts || [];
  STATE.meals = data.meals || [];
  STATE.plans = data.training_plans || [];
  STATE.biometrics = data.biometrics || [];
  const s = data.summary || data.today || {};
  const pTarget = Number(STATE.user.protein_target_g || s.protein_target_g || 140);
  const cTarget = Number(STATE.user.calorie_target || s.calorie_target || 2200);
  const pVal = Number(s.protein_g ?? STATE.meals.reduce((a, m) => a + Number(m.protein_g || 0), 0));
  const cVal = Number(s.calories ?? STATE.meals.reduce((a, m) => a + Number(m.calories || 0), 0));
  const vVal = Number(s.volume_kg ?? STATE.workouts.reduce((a, w) => a + Number(w.volume_kg || 0), 0));
  const readiness = Number(s.readiness_score || s.readiness || 88);
  STATE.summary = { readiness, protein_g: pVal, calories: cVal, volume_kg: vVal, protein_target: pTarget, calorie_target: cTarget };

  document.getElementById("userName").textContent = STATE.user.name || "Athlete";
  document.getElementById("userEmail").textContent = STATE.user.email || "";
  document.getElementById("userGoalBadge").textContent = STATE.user.goal || "Lean Muscle";
  if (STATE.user.preferred_lang) document.getElementById("langSelect").value = STATE.user.preferred_lang;

  // Update rings (circumference = 2 * pi * 34 = 213.6)
  const C = 213.6;
  document.getElementById("readinessScore").textContent = readiness;
  document.getElementById("readinessRing").style.strokeDashoffset = C * (1 - Math.min(1, readiness / 100));
  document.getElementById("readinessStatus").textContent = readiness >= 80 ? "Prime to Lift" : readiness >= 60 ? "Moderate Session" : "Active Recovery";

  document.getElementById("proteinVal").textContent = Math.round(pVal) + "g";
  document.getElementById("proteinTargetLabel").textContent = \`\${Math.round(pVal)}g / \${pTarget}g\`;
  document.getElementById("proteinRing").style.strokeDashoffset = C * (1 - Math.min(1, pVal / Math.max(1, pTarget)));

  document.getElementById("calVal").textContent = Math.round(cVal);
  document.getElementById("calTargetLabel").textContent = \`\${Math.round(cVal).toLocaleString("en-IN")} / \${cTarget.toLocaleString("en-IN")} kcal\`;
  document.getElementById("calorieRing").style.strokeDashoffset = C * (1 - Math.min(1, cVal / Math.max(1, cTarget)));
  document.getElementById("volumeLabel").textContent = \`\${Math.round(vVal).toLocaleString("en-IN")} kg volume\`;

  renderWorkouts();
  renderMeals();
  renderPlans();
  renderBiometrics();
}

function renderWorkouts() {
  const html = STATE.workouts.length ? STATE.workouts.map((w) => \`
    <div class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 flex items-center justify-between gap-3">
      <div>
        <div class="font-semibold text-gray-900 flex items-center gap-2">
          <span>\${esc(w.exercise || w.title || "Workout")}</span>
          \${w.is_pr ? '<span class="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-[#0F766E] font-mono text-[10px]">PR</span>' : ""}
        </div>
        <div class="text-[11px] text-gray-500 font-mono tabular mt-0.5">
          \${Number(w.sets || 0)} sets × \${Number(w.reps || 0)} reps @ \${Number(w.weight_kg || 0)}kg · Vol \${Math.round(Number(w.volume_kg || 0))}kg
        </div>
      </div>
      <div class="text-right font-mono text-[11px] text-[#0F766E] tabular">
        \${w.est_1rm_kg ? "1RM " + Math.round(w.est_1rm_kg) + "kg" : ""}
      </div>
    </div>\`).join("") : '<div class="text-gray-500 py-4 text-center">No sets logged yet. Dictate your first set in Gym Log.</div>';
  document.getElementById("homeWorkoutsList").innerHTML = STATE.workouts.slice(0, 5).length ? html : html;
  document.getElementById("gymHistoryList").innerHTML = html;
}

function renderMeals() {
  const html = STATE.meals.length ? STATE.meals.map((m) => \`
    <div class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 flex items-center justify-between gap-3">
      <div>
        <div class="font-semibold text-gray-900">\${esc(m.meal_name || m.title || "Indian Meal")}</div>
        <div class="text-[11px] text-gray-500 font-mono tabular mt-0.5">
          \${Math.round(Number(m.calories || 0))} kcal · P \${Math.round(Number(m.protein_g || 0))}g · C \${Math.round(Number(m.carbs_g || 0))}g · F \${Math.round(Number(m.fat_g || 0))}g
        </div>
      </div>
      <span class="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] font-mono text-[10px] tabular">\${Math.round(Number(m.protein_g || 0))}g P</span>
    </div>\`).join("") : '<div class="text-gray-500 py-4 text-center">No meals scanned yet. Snap a thali photo in Thali AI.</div>';
  document.getElementById("homeMealsList").innerHTML = html;
  document.getElementById("thaliHistoryList").innerHTML = html;
}

// Semantic Search
document.getElementById("searchForm").onsubmit = async (e) => {
  e.preventDefault();
  const q = document.getElementById("searchInput").value.trim();
  if (!q) return;
  const box = document.getElementById("searchResults");
  box.classList.remove("hidden");
  box.innerHTML = '<div class="text-gray-500">Searching with EmbedGemma 2...</div>';
  try {
    const r = await fetch("/api/search", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ query: q })
    });
    const d = await r.json();
    const items = d.results || d.matches || [];
    box.innerHTML = items.length ? items.map((it) => \`
      <div class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 flex items-center justify-between gap-2">
        <div>
          <span class="font-mono text-[10px] uppercase text-[#0F766E] mr-2">\${esc(it.type || "match")}</span>
          <span class="font-semibold text-gray-900">\${esc(it.title || it.exercise || it.meal_name || it.text || "")}</span>
        </div>
        <span class="font-mono text-[10px] text-gray-500 tabular">\${it.score ? Math.round(it.score * 100) + "%" : ""}</span>
      </div>\`).join("") : '<div class="text-gray-500">No semantic matches found.</div>';
  } catch {
    box.innerHTML = '<div class="text-rose-600">Search failed.</div>';
  }
};

// Voice Recorder Helper
async function recordShortVoice(btnLabelEl, onBlob) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("Microphone unavailable in this browser", "err");
    return;
  }
  const orig = btnLabelEl.textContent;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks = [];
    rec.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      btnLabelEl.textContent = orig;
      onBlob(new Blob(chunks, { type: "audio/webm" }));
    };
    btnLabelEl.textContent = "Listening (5s)...";
    rec.start();
    setTimeout(() => { if (rec.state !== "inactive") rec.stop(); }, 5000);
  } catch {
    btnLabelEl.textContent = orig;
    showToast("Microphone permission denied", "err");
  }
}

// Gym Log Submit + Voice + Chips
document.querySelectorAll(".gym-chip").forEach((b) => {
  b.addEventListener("click", () => { document.getElementById("gymTextInput").value = b.getAttribute("data-text"); });
});

async function submitWorkout(blob, text) {
  const btn = document.getElementById("gymSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Logging with Sarvam AI...";
  try {
    const fd = new FormData();
    if (blob) fd.append("audio", blob, "set.webm");
    if (text) fd.append("text", text);
    fd.append("language", document.getElementById("langSelect").value);
    const r = await fetch("/api/workout/log", { method: "POST", body: fd });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Failed to log workout");
    const box = document.getElementById("gymFeedbackBox");
    box.classList.remove("hidden");
    box.innerHTML = \`<div class="font-semibold text-gray-900">\${esc(d.coach_note || d.reply || "Workout logged to Cloud D1.")}</div>\${renderAudioBtn(d.audio_b64)}\`;
    if (d.audio_b64) playB64Audio(d.audio_b64);
    document.getElementById("gymTextInput").value = "";
    showToast("Workout logged to Cloud D1");
    await loadMe();
  } catch (err) {
    showToast(err.message, "err");
  } finally {
    btn.disabled = false;
    btn.textContent = "Log Workout & Check PR";
  }
}

document.getElementById("gymLogForm").onsubmit = (e) => {
  e.preventDefault();
  const txt = document.getElementById("gymTextInput").value.trim();
  if (!txt) return;
  submitWorkout(null, txt);
};
document.getElementById("gymVoiceBtn").onclick = () => {
  recordShortVoice(document.getElementById("gymVoiceLabel"), (blob) => submitWorkout(blob, ""));
};

// Rest Timer
function formatSec(s) {
  const m = String(Math.floor(s / 60)).padStart(2, "0");
  const r = String(s % 60).padStart(2, "0");
  return m + ":" + r;
}
document.querySelectorAll(".rest-preset").forEach((b) => {
  b.addEventListener("click", () => {
    clearInterval(STATE.restInterval);
    STATE.restInterval = null;
    STATE.restSec = Number(b.getAttribute("data-rest"));
    document.getElementById("restTimerDisplay").textContent = formatSec(STATE.restSec);
    document.getElementById("restTimerState").textContent = "Ready";
  });
});
document.getElementById("restStartBtn").onclick = () => {
  if (STATE.restInterval) return;
  document.getElementById("restTimerState").textContent = "Resting...";
  STATE.restInterval = setInterval(() => {
    STATE.restSec = Math.max(0, STATE.restSec - 1);
    document.getElementById("restTimerDisplay").textContent = formatSec(STATE.restSec);
    if (STATE.restSec === 0) {
      clearInterval(STATE.restInterval);
      STATE.restInterval = null;
      document.getElementById("restTimerState").textContent = "Next Set Ready";
      showToast("Rest complete — hit your next set!");
    }
  }, 1000);
};
document.getElementById("restResetBtn").onclick = () => {
  clearInterval(STATE.restInterval);
  STATE.restInterval = null;
  STATE.restSec = 90;
  document.getElementById("restTimerDisplay").textContent = formatSec(90);
  document.getElementById("restTimerState").textContent = "Ready";
};

// Thali AI Scanner
document.getElementById("thaliForm").onsubmit = async (e) => {
  e.preventDefault();
  const btn = document.getElementById("thaliSubmitBtn");
  const file = document.getElementById("thaliFileInput").files[0];
  const text = document.getElementById("thaliTextInput").value.trim();
  if (!file && !text) { showToast("Add a thali photo, PDF, or description", "err"); return; }
  btn.disabled = true;
  btn.textContent = "Scanning with Gemma 4...";
  try {
    const fd = new FormData();
    if (file) fd.append("file", file);
    if (text) fd.append("text", text);
    fd.append("language", document.getElementById("langSelect").value);
    const r = await fetch("/api/meal/scan", { method: "POST", body: fd });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Scan failed");
    const m = d.meal || d;
    const box = document.getElementById("thaliResultBox");
    box.classList.remove("hidden");
    box.innerHTML = \`
      <div class="font-semibold text-gray-900">\${esc(m.meal_name || "Scanned Thali")} — \${Math.round(Number(m.calories || 0))} kcal · \${Math.round(Number(m.protein_g || 0))}g Protein</div>
      <div class="text-gray-600">\${esc(d.coach_note || m.notes || "")}</div>
      \${renderAudioBtn(d.audio_b64)}\`;
    document.getElementById("thaliFileInput").value = "";
    document.getElementById("thaliTextInput").value = "";
    showToast("Thali macros saved to Cloud D1");
    await loadMe();
  } catch (err) {
    showToast(err.message, "err");
  } finally {
    btn.disabled = false;
    btn.textContent = "Scan Thali Macros";
  }
};

// Plans & Biometrics
async function loadPlansAndBio() {
  try {
    const [pr, br] = await Promise.all([fetch("/api/plans"), fetch("/api/biometrics")]);
    if (pr.ok) { const pd = await pr.json(); STATE.plans = pd.training_plans || []; }
    if (br.ok) { const bd = await br.json(); STATE.biometrics = bd.biometrics || []; }
    renderPlans();
    renderBiometrics();
  } catch {}
}

function renderPlans() {
  document.getElementById("plansCountBadge").textContent = \`\${STATE.plans.length} plan\${STATE.plans.length === 1 ? "" : "s"}\`;
  const el = document.getElementById("plansList");
  if (!STATE.plans.length) {
    el.innerHTML = '<div class="text-gray-500 py-4 text-center">No plans yet. Generate your first 4-week progressive overload split above.</div>';
    return;
  }
  el.innerHTML = STATE.plans.map((p) => \`
    <div class="p-4 rounded-2xl bg-[#FAFAFA] border border-gray-200 space-y-2.5">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div class="font-bold text-gray-900 text-sm">\${esc(p.name)}</div>
          <div class="text-[11px] font-mono text-[#0F766E] mt-0.5">\${esc(p.split_type)} · \${Number(p.days_per_week || 4)} days/wk · \${esc(p.goal)}</div>
        </div>
        <button type="button" onclick="deletePlan('\${esc(p.id)}')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 border border-gray-200 text-rose-600 text-[11px] font-medium">Delete</button>
      </div>
      \${p.summary ? \`<p class="text-xs text-gray-600 leading-relaxed">\${esc(p.summary)}</p>\` : ""}
      \${p.progression_rule ? \`<div class="p-2.5 rounded-xl bg-white border border-gray-200 text-[11px] text-gray-700"><span class="font-mono font-semibold text-[#0F766E]">Progression:</span> \${esc(p.progression_rule)}</div>\` : ""}
      \${(p.weekly_schedule || []).length ? \`<div class="grid sm:grid-cols-2 gap-2 pt-1">\${p.weekly_schedule.map((d) => \`
        <div class="p-2.5 rounded-xl bg-white border border-gray-200">
          <div class="font-semibold text-gray-900 text-[11px]">\${esc(d.day || d.name || "Day")}: \${esc(d.focus || "")}</div>
          <div class="text-[11px] text-gray-500 mt-1">\${esc(Array.isArray(d.exercises) ? d.exercises.map((x) => typeof x === "string" ? x : (x.name || "")).join(", ") : (d.exercises || ""))}</div>
        </div>\`).join("")}</div>\` : ""}
    </div>\`).join("");
}

window.deletePlan = async (id) => {
  await fetch("/api/plans/" + encodeURIComponent(id), { method: "DELETE" });
  showToast("Plan removed");
  loadPlansAndBio();
};

document.getElementById("planGenForm").onsubmit = async (e) => {
  e.preventDefault();
  const btn = document.getElementById("planGenBtn");
  btn.disabled = true;
  btn.textContent = "Generating with Sarvam 105B...";
  try {
    const r = await fetch("/api/plans/generate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        goal: document.getElementById("planGoal").value.trim(),
        days_per_week: Number(document.getElementById("planDays").value),
        equipment: document.getElementById("planEquip").value.trim(),
        diet_pref: document.getElementById("planDiet").value.trim(),
        language: document.getElementById("langSelect").value,
      })
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "Plan generation failed");
    showToast("4-week AI split generated!");
    await loadPlansAndBio();
  } catch (err) {
    showToast(err.message, "err");
  } finally {
    btn.disabled = false;
    btn.textContent = "Generate 4-Week AI Split";
  }
};

function renderBiometrics() {
  const el = document.getElementById("bioHistoryList");
  if (!STATE.biometrics.length) {
    el.innerHTML = '<div class="text-gray-500">No biometrics logged yet.</div>';
    return;
  }
  el.innerHTML = STATE.biometrics.slice(0, 7).map((b) => \`
    <div class="flex items-center justify-between py-1.5 border-b border-gray-100 font-mono text-[11px] tabular">
      <span class="text-gray-500">\${esc(b.logged_date)}</span>
      <span class="text-gray-900">\${Number(b.weight_kg || 0)}kg · \${Number(b.sleep_hours || 0)}h · \${Number(b.water_liters || 0)}L · \${Number(b.steps || 0).toLocaleString("en-IN")} steps</span>
    </div>\`).join("");
}

document.getElementById("bioForm").onsubmit = async (e) => {
  e.preventDefault();
  const r = await fetch("/api/biometrics", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      weight_kg: Number(document.getElementById("bioWeight").value),
      sleep_hours: Number(document.getElementById("bioSleep").value),
      water_liters: Number(document.getElementById("bioWater").value),
      steps: Number(document.getElementById("bioSteps").value),
    })
  });
  if (r.ok) {
    showToast("Biometrics saved to Cloud D1");
    loadPlansAndBio();
  } else {
    showToast("Could not save biometrics", "err");
  }
};

// Voice Coach
async function sendCoach(blob, text) {
  const feed = document.getElementById("coachFeed");
  if (text) {
    feed.innerHTML += \`<div class="flex justify-end"><div class="max-w-[80%] rounded-2xl rounded-tr-sm bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-gray-900">\${esc(text)}</div></div>\`;
  }
  const fd = new FormData();
  if (blob) fd.append("audio", blob, "coach.webm");
  if (text) fd.append("message", text);
  fd.append("language", document.getElementById("langSelect").value);
  const r = await fetch("/api/coach", { method: "POST", body: fd });
  const d = await r.json();
  feed.innerHTML += \`<div class="flex justify-start"><div class="max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-gray-200 px-3.5 py-2.5 text-gray-800 space-y-2"><div>\${esc(d.reply || d.error || "No response")}</div>\${renderAudioBtn(d.audio_b64)}</div></div>\`;
  feed.scrollTop = feed.scrollHeight;
  if (d.audio_b64) playB64Audio(d.audio_b64);
}
document.getElementById("coachForm").onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById("coachInput");
  const txt = inp.value.trim();
  if (!txt) return;
  inp.value = "";
  sendCoach(null, txt);
};
document.getElementById("coachVoiceBtn").onclick = () => {
  recordShortVoice(document.getElementById("coachVoiceLabel"), (blob) => sendCoach(blob, ""));
};

// Bots & Channels
async function loadBots() {
  const r = await fetch("/api/bots");
  if (!r.ok) return;
  const d = await r.json();
  STATE.bots = d.bots || [];
  const totalEvents = STATE.bots.reduce((a, b) => a + Number(b.events_count || 0), 0);
  document.getElementById("botEventsStat").textContent = \`\${totalEvents} webhook event\${totalEvents === 1 ? "" : "s"}\`;
  syncBotForm();
}
function syncBotForm() {
  const plat = document.getElementById("botPlatformSelect").value;
  const bot = STATE.bots.find((b) => b.platform === plat);
  document.getElementById("botWebhookUrl").value = bot ? bot.webhook_url : "";
  document.getElementById("botChatIdInput").value = bot ? (bot.chat_id || "") : "";
  document.getElementById("botTokenInput").value = "";
}
document.getElementById("botPlatformSelect").onchange = syncBotForm;
document.getElementById("copyWebhookBtn").onclick = () => {
  navigator.clipboard.writeText(document.getElementById("botWebhookUrl").value);
  showToast("Webhook URL copied");
};
document.getElementById("botConfigForm").onsubmit = async (e) => {
  e.preventDefault();
  const r = await fetch("/api/bots", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      platform: document.getElementById("botPlatformSelect").value,
      bot_token: document.getElementById("botTokenInput").value.trim() || undefined,
      chat_id: document.getElementById("botChatIdInput").value.trim(),
      enabled: true,
    })
  });
  if (r.ok) { showToast("Bot configuration saved"); loadBots(); }
};
document.getElementById("rotateSecretBtn").onclick = async () => {
  const r = await fetch("/api/bots", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ platform: document.getElementById("botPlatformSelect").value, rotate_secret: true })
  });
  if (r.ok) { showToast("Webhook secret rotated"); loadBots(); }
};

document.getElementById("botSimForm").onsubmit = async (e) => {
  e.preventDefault();
  const inp = document.getElementById("botSimInput");
  const msg = inp.value.trim();
  if (!msg) return;
  inp.value = "";
  const feed = document.getElementById("botSimFeed");
  feed.innerHTML += \`<div class="flex justify-end"><div class="max-w-[80%] rounded-2xl rounded-tr-sm bg-teal-50 border border-teal-200 px-3.5 py-2.5 text-gray-900">\${esc(msg)}</div></div>\`;
  const btn = document.getElementById("botSimBtn");
  btn.disabled = true;
  try {
    const r = await fetch("/api/bots/simulate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        platform: document.getElementById("botPlatformSelect").value,
        message: msg,
        language: document.getElementById("langSelect").value,
      })
    });
    const d = await r.json();
    feed.innerHTML += \`<div class="flex justify-start"><div class="max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-gray-200 px-3.5 py-2.5 text-gray-800 space-y-2"><div>\${esc(d.reply || d.error || "Processed")}</div>\${renderAudioBtn(d.audio_b64)}</div></div>\`;
    feed.scrollTop = feed.scrollHeight;
    if (d.audio_b64) playB64Audio(d.audio_b64);
    loadBots();
    loadMe();
  } finally {
    btn.disabled = false;
  }
};

// Exports & API Keys
async function loadKeys() {
  const r = await fetch("/api/keys");
  if (!r.ok) return;
  const d = await r.json();
  STATE.keys = d.keys || [];
  const el = document.getElementById("apiKeysList");
  el.innerHTML = STATE.keys.length ? STATE.keys.map((k) => \`
    <div class="p-3 rounded-xl bg-[#FAFAFA] border border-gray-200 flex items-center justify-between gap-3">
      <div>
        <div class="font-semibold text-gray-900">\${esc(k.name)}</div>
        <div class="font-mono text-[11px] text-gray-500">\${esc(k.key_prefix)}••••••••</div>
      </div>
      <button type="button" onclick="revokeKey('\${esc(k.id)}')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 border border-gray-200 text-rose-600 text-[11px] font-medium">Revoke</button>
    </div>\`).join("") : '<div class="text-gray-500">No active API keys yet.</div>';
}
window.revokeKey = async (id) => {
  await fetch("/api/keys/" + encodeURIComponent(id), { method: "DELETE" });
  showToast("API key revoked");
  loadKeys();
};
document.getElementById("createKeyForm").onsubmit = async (e) => {
  e.preventDefault();
  const name = document.getElementById("newKeyName").value.trim();
  if (!name) return;
  const r = await fetch("/api/keys", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name })
  });
  const d = await r.json();
  if (r.ok && d.api_key) {
    document.getElementById("newKeyName").value = "";
    document.getElementById("revealedKeyInput").value = d.api_key;
    document.getElementById("newKeyReveal").classList.remove("hidden");
    document.getElementById("curlSnippet").textContent = \`curl -H "Authorization: Bearer \${d.api_key}" \\\\\n  \${window.location.origin}/api/me\`;
    showToast("API key minted");
    loadKeys();
  }
};
document.getElementById("copyNewKeyBtn").onclick = () => {
  navigator.clipboard.writeText(document.getElementById("revealedKeyInput").value);
  showToast("API key copied");
};
document.getElementById("copyCurlBtn").onclick = () => {
  navigator.clipboard.writeText(document.getElementById("curlSnippet").textContent);
  showToast("cURL command copied");
};
document.getElementById("printSummaryBtn").onclick = () => window.print();

// Light Editorial 1080x1350 Workout Flex Card
function renderFlexCard() {
  const c = document.getElementById("flexCanvas");
  const ctx = c.getContext("2d");
  const W = 1080, H = 1350;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#FAFAFA";
  ctx.fillRect(54, 54, W - 108, H - 108);
  ctx.strokeStyle = "#E5E7EB";
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 54, W - 108, H - 108);

  // Brand mark
  ctx.fillStyle = "#0F766E";
  ctx.fillRect(102, 102, 74, 74);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 38px Inter, sans-serif";
  ctx.fillText("प्र", 121, 152);

  ctx.fillStyle = "#111827";
  ctx.font = "800 44px Inter, sans-serif";
  ctx.fillText("PRANA", 196, 142);
  ctx.fillStyle = "#6B7280";
  ctx.font = "600 21px JetBrains Mono, monospace";
  ctx.fillText("MINIMAL INDIAN GYM & THALI OS", 196, 174);

  // Readiness hero metric
  ctx.fillStyle = "#0F766E";
  ctx.font = "700 22px JetBrains Mono, monospace";
  ctx.fillText("SARVAM PRISM READINESS", 102, 290);
  ctx.fillStyle = "#111827";
  ctx.font = "800 132px JetBrains Mono, monospace";
  ctx.fillText(String(STATE.summary.readiness) + " / 100", 102, 430);

  // 3 clean stat cards
  const box = (x, y, w, h, label, val) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = "#6B7280";
    ctx.font = "600 21px Inter, sans-serif";
    ctx.fillText(label, x + 32, y + 52);
    ctx.fillStyle = "#0F766E";
    ctx.font = "700 54px JetBrains Mono, monospace";
    ctx.fillText(val, x + 32, y + 124);
  };
  box(102, 500, 418, 165, "DAILY PROTEIN", Math.round(STATE.summary.protein_g) + "g");
  box(560, 500, 418, 165, "DAILY ENERGY", Math.round(STATE.summary.calories) + " kcal");
  box(102, 700, 876, 165, "TOTAL LIFTED VOLUME", Math.round(STATE.summary.volume_kg).toLocaleString("en-IN") + " kg");

  ctx.fillStyle = "#374151";
  ctx.font = "700 21px JetBrains Mono, monospace";
  ctx.fillText("10 LIVE SARVAM AI SERVICES · CLOUDFLARE D1", 102, 950);

  ctx.fillStyle = "#6B7280";
  ctx.font = "500 22px Inter, sans-serif";
  ctx.fillText("Athlete: " + (STATE.user?.name || "Prana Athlete"), 102, 1020);
  ctx.fillText("prana.ranjeetrdhumal.workers.dev", 102, 1235);
}

function openFlex() {
  renderFlexCard();
  document.getElementById("flexModal").classList.remove("hidden");
}
document.getElementById("openFlexBtn").onclick = openFlex;
document.getElementById("mobileFlexBtn").onclick = openFlex;
document.getElementById("closeFlexBtn").onclick = () => document.getElementById("flexModal").classList.add("hidden");
document.getElementById("downloadFlexBtn").onclick = () => {
  const a = document.createElement("a");
  a.download = "prana-flex-card.png";
  a.href = document.getElementById("flexCanvas").toDataURL("image/png");
  a.click();
};

// Logout
document.getElementById("logoutBtn").onclick = async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.href = "/login";
};

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}
if (window.lucide) lucide.createIcons();
loadMe();
</script>
</body>
</html>`;
