export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#ffffff" />
<link rel="manifest" href="/manifest.webmanifest" />
<title>Prana — Voice-First Indian Gym &amp; Thali Nutrition Companion</title>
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
    background: #ffffff;
    color: #111827;
  }
  h1, h2, h3 { letter-spacing: -0.03em; }
  .tabular { font-variant-numeric: tabular-nums; }
  .card-minimal {
    background: #ffffff;
    border: 1px solid #e5e7eb;
    box-shadow: 0 1px 2px rgba(17, 24, 39, 0.03);
    transition: border-color 180ms ease-out, box-shadow 180ms ease-out;
  }
  .card-minimal:hover {
    border-color: #d1d5db;
    box-shadow: 0 8px 24px -12px rgba(17, 24, 39, 0.08);
  }
  .reveal {
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .reveal.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
</style>
</head>
<body class="bg-white text-[#111827] antialiased selection:bg-teal-100 selection:text-teal-900">

<!-- Pure Minimal Light Navigation -->
<header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200">
  <div class="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2.5">
      <div class="w-8 h-8 rounded-lg bg-[#0F766E] flex items-center justify-center text-white font-bold text-sm">प्र</div>
      <span class="font-bold text-base tracking-tight text-gray-900">Prana</span>
      <span class="hidden sm:inline-block text-[11px] font-mono text-gray-500 border border-gray-200 bg-gray-50 px-2 py-0.5 rounded-full">Hit the Gym</span>
    </a>
    <nav class="hidden md:flex items-center gap-7 text-xs font-medium text-gray-600">
      <a href="#features" class="hover:text-gray-900 transition">Features</a>
      <a href="#bots" class="hover:text-gray-900 transition">Coach Bots</a>
      <a href="#sarvam" class="hover:text-gray-900 transition">Sarvam AI</a>
      <a href="https://github.com/ranjeetds/prana" target="_blank" class="hover:text-gray-900 transition inline-flex items-center gap-1">
        GitHub <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
      </a>
    </nav>
    <div class="flex items-center gap-2.5">
      <a href="/login" class="text-xs font-medium text-gray-600 hover:text-gray-900 px-3 py-2 transition">Sign in</a>
      <a href="/signup" class="px-4 py-2 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition">Start training</a>
    </div>
  </div>
</header>

<!-- Sunlit Kinfolk/Apple Editorial Hero -->
<section class="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24 grid lg:grid-cols-12 gap-12 items-center">
  <div class="lg:col-span-6 space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] text-[11px] font-mono">
      <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
      10 LIVE SARVAM AI SERVICES · INSTALLABLE PWA
    </div>

    <h1 class="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-[1.06]">
      Log sets by voice.<br />
      <span class="text-[#0F766E]">Track real Indian thalis.</span>
    </h1>

    <p class="text-base text-gray-600 leading-relaxed max-w-lg">
      Speak your bench press in Hinglish, Marathi, or Tamil while catching your breath. Snap a photo of dal, roti, paneer, or dosa for exact protein and calorie macros, generate 4-week progressive overload splits, and log via Telegram or WhatsApp.
    </p>

    <div class="flex flex-wrap items-center gap-3 pt-1">
      <a href="/signup" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-sm transition">
        Create free account
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </a>
      <button id="heroDemoBtn" class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 font-semibold text-sm transition">
        <i data-lucide="play" class="w-4 h-4 text-[#0F766E]"></i>
        Launch instant demo
      </button>
    </div>

    <div class="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200 max-w-md">
      <div>
        <div class="font-mono text-2xl font-bold text-gray-900 tabular"><span class="kpi-counter" data-target="10">0</span></div>
        <div class="text-[11px] text-gray-500 mt-1">Sarvam AI models</div>
      </div>
      <div>
        <div class="font-mono text-2xl font-bold text-[#0F766E] tabular"><span class="kpi-counter" data-target="22">0</span></div>
        <div class="text-[11px] text-gray-500 mt-1">Indian languages</div>
      </div>
      <div>
        <div class="font-mono text-2xl font-bold text-gray-900 tabular">100%</div>
        <div class="text-[11px] text-gray-500 mt-1">Cloud D1 synced</div>
      </div>
    </div>
  </div>

  <!-- Sunlit Editorial Indian Thali Photo -->
  <div class="lg:col-span-6">
    <div class="relative rounded-3xl overflow-hidden border border-gray-200 bg-[#FAFAFA] shadow-[0_24px_60px_-24px_rgba(17,24,39,0.12)]">
      <img src="/assets/prana-thali.jpg" alt="Sunlit Indian Thali AI macro scan preview" class="w-full aspect-[16/10] object-cover" />
      <div class="p-4 sm:p-5 bg-white border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E] shrink-0">
            <i data-lucide="scan" class="w-4 h-4"></i>
          </div>
          <div>
            <div class="font-mono text-xs font-bold text-gray-900 tabular">Paneer Bhurji · 2 Roti · Dal · Curd</div>
            <div class="text-[11px] text-gray-500 font-mono">680 kcal · 44g Protein · Gemma 4 Vision + Prism</div>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] font-mono text-[11px] font-semibold">Readiness 88</span>
      </div>
    </div>
  </div>
</section>

<!-- Core Features -->
<section id="features" class="bg-[#FAFAFA] border-y border-gray-200 py-16 reveal">
  <div class="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-[#0F766E]">Minimal Athlete OS</div>
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">Everything you need in the gym, nothing in your way</h2>
      </div>
      <p class="text-sm text-gray-600 max-w-md">Installable PWA with offline-ready shell, hands-free voice logging, and full developer export APIs.</p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
          <i data-lucide="mic" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">Voice Gym Log + PRs</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Dictate sets in Hinglish or Marathi via Saaras v4. Automatic Epley 1RM, PR detection, and built-in rest timer.</p>
      </div>

      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
          <i data-lucide="camera" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">Thali AI Camera &amp; PDF</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Gemma 4 Vision breaks down dal, roti, paneer, idli, and biryani; Document AI reads nutritionist diet PDFs.</p>
      </div>

      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
          <i data-lucide="calendar-range" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">4-Week AI Splits &amp; Biometrics</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Generate personalized progressive overload splits with Sarvam 105B and track daily weight, sleep, water, and steps.</p>
      </div>

      <div class="card-minimal rounded-2xl p-6 space-y-3">
        <div class="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E]">
          <i data-lucide="bot" class="w-4 h-4"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-sm">Bots, CSV &amp; API Keys</h3>
        <p class="text-xs text-gray-600 leading-relaxed">Log workouts via Telegram or WhatsApp webhook bots, export clean CSVs, and mint SHA-256 hashed developer keys.</p>
      </div>
    </div>
  </div>
</section>

<!-- Coach Bot Preview -->
<section id="bots" class="max-w-6xl mx-auto px-5 sm:px-8 py-16 reveal">
  <div class="grid lg:grid-cols-12 gap-10 items-center">
    <div class="lg:col-span-5 space-y-4">
      <div class="text-[11px] font-mono uppercase tracking-widest text-[#0F766E]">Telegram &amp; WhatsApp Coach</div>
      <h2 class="text-2xl sm:text-3xl font-bold text-gray-900">Text your sets between rounds.</h2>
      <p class="text-sm text-gray-600 leading-relaxed">
        Don't open five screens between deadlift sets. Send a message on Telegram or WhatsApp — Prana parses the exercise, checks for a new personal record, replies with Bulbul v3 voice coaching, and syncs directly to Cloud D1.
      </p>
    </div>
    <div class="lg:col-span-7 rounded-2xl bg-[#FAFAFA] border border-gray-200 overflow-hidden">
      <div class="px-5 py-3.5 bg-white border-b border-gray-200 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-[#0F766E] font-bold text-xs">प्र</div>
          <div>
            <div class="text-xs font-semibold text-gray-900">@PranaCoachBot · Telegram &amp; WhatsApp</div>
            <div class="text-[10px] font-mono text-[#0F766E]">Online · 105B + Prism + Bulbul v3</div>
          </div>
        </div>
        <i data-lucide="activity" class="w-4 h-4 text-[#0F766E]"></i>
      </div>
      <div class="p-5 space-y-3.5 text-xs">
        <div class="flex justify-end">
          <div class="max-w-[82%] rounded-2xl rounded-tr-sm bg-teal-50 border border-teal-200 px-4 py-3 text-gray-900">
            "Incline dumbbell press 30kg 3 sets of 10 reps, aur lunch mein 200g paneer bhurji + 2 roti."
          </div>
        </div>
        <div class="flex justify-start">
          <div class="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-gray-200 px-4 py-3.5 text-gray-700 space-y-2">
            <div class="flex items-center justify-between gap-3">
              <span class="font-semibold text-gray-900">Logged to Cloud D1 · New PR</span>
              <span class="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-teal-50 text-[#0F766E] border border-teal-200 tabular">Est. 1RM 40kg</span>
            </div>
            <p class="leading-relaxed">Saved Incline Dumbbell Press (900kg volume) and updated today's protein total to <span class="font-mono text-gray-900">112g / 140g</span>. 28g remaining — add 1 scoop whey or 150g curd tonight.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 10 Sarvam AI Services -->
<section id="sarvam" class="bg-[#FAFAFA] border-y border-gray-200 py-16 reveal">
  <div class="max-w-6xl mx-auto px-5 sm:px-8 space-y-7">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-[#0F766E]">Sarvam AI Architecture</div>
        <h2 class="text-2xl font-bold text-gray-900 mt-1">All 10 Live Sarvam AI Services Wired End-to-End</h2>
      </div>
      <span class="text-xs font-mono text-gray-500">Cloudflare Workers + D1</span>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">01 · Saaras v4</div><div class="text-gray-600 text-[11px] mt-1">Hands-free gym voice STT</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">02 · Gemma 4 Vision</div><div class="text-gray-600 text-[11px] mt-1">Indian Thali macro scanner</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">03 · Document AI</div><div class="text-gray-600 text-[11px] mt-1">Diet &amp; lab PDF parser</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">04 · Sarvam 105B</div><div class="text-gray-600 text-[11px] mt-1">4-week splits &amp; PR parsing</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">05 · 105B Convo</div><div class="text-gray-600 text-[11px] mt-1">Desi gym &amp; nutrition coach</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">06 · Sarvam Prism</div><div class="text-gray-600 text-[11px] mt-1">Readiness &amp; recovery score</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">07 · EmbedGemma 2</div><div class="text-gray-600 text-[11px] mt-1">Semantic training search</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">08 · Mayura + 22L</div><div class="text-gray-600 text-[11px] mt-1">sarvam-translate:v1</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">09 · Bulbul v3</div><div class="text-gray-600 text-[11px] mt-1">Voice coach &amp; bot audio</div></div>
      <div class="card-minimal p-3.5 rounded-xl"><div class="font-mono text-[11px] text-[#0F766E] font-semibold">10 · Text LID</div><div class="text-gray-600 text-[11px] mt-1">Instant script detection</div></div>
    </div>
  </div>
</section>

<footer class="py-8 text-center text-xs text-gray-500">
  Prana · Sarvam Year-End Hackathon 2026 (Hit the Gym Track) · Powered by 10 Live Sarvam AI Services &amp; Cloudflare D1
</footer>

<script>
if (window.lucide) lucide.createIcons();
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

document.querySelectorAll(".kpi-counter").forEach((el) => {
  const target = Number(el.getAttribute("data-target") || 0);
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / 800);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});

document.getElementById("heroDemoBtn").onclick = async function () {
  this.disabled = true;
  this.textContent = "Opening Prana...";
  try {
    const r = await fetch("/api/auth/demo", { method: "POST" });
    if (r.ok) { window.location.href = "/app"; return; }
  } catch {}
  this.disabled = false;
  this.textContent = "Launch instant demo";
};
</script>
</body>
</html>`;

export function authPageHtml(mode = "login") {
  const isSignup = mode === "signup";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${isSignup ? "Create Account" : "Sign In"} — Prana</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<style>body { font-family: 'Inter', system-ui, sans-serif; background: #FAFAFA; color: #111827; }</style>
</head>
<body class="min-h-screen flex items-center justify-center p-4 antialiased">
  <div class="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-7 sm:p-8 shadow-sm space-y-6">
    <div class="text-center space-y-2">
      <a href="/" class="inline-flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-lg bg-[#0F766E] flex items-center justify-center text-white font-bold text-base">प्र</div>
        <span class="font-bold text-lg tracking-tight text-gray-900">Prana</span>
      </a>
      <h1 class="text-xl font-bold text-gray-900 pt-1">${isSignup ? "Start your training log" : "Sign in to Prana"}</h1>
      <p class="text-xs text-gray-500">${isSignup ? "Voice gym logger, Thali AI macros, 4-week plans &amp; coaching bots." : "Access your Cloud D1 workouts, thalis, biometrics &amp; splits."}</p>
    </div>

    <form id="authForm" class="space-y-4">
      ${isSignup ? `<div><label class="block text-xs font-medium text-gray-700 mb-1.5">Full Name</label><input id="nameInput" required placeholder="Ranjeet Dhumal" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" /></div>` : ""}
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-1.5">Email</label>
        <input id="emailInput" type="email" required placeholder="you@example.com" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" />
      </div>
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-1.5">Password</label>
        <input id="passInput" type="password" required minlength="6" placeholder="••••••••" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#0F766E] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" />
      </div>
      ${isSignup ? `<div><label class="block text-xs font-medium text-gray-700 mb-1.5">Preferred Language</label><select id="langInput" class="w-full rounded-xl bg-white border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900"><option value="hi-IN">Hindi (हिन्दी)</option><option value="mr-IN">Marathi (मराठी)</option><option value="en-IN">English</option><option value="ta-IN">Tamil (தமிழ்)</option><option value="te-IN">Telugu (తెలుగు)</option><option value="bn-IN">Bengali (বাংলা)</option><option value="gu-IN">Gujarati (ગુજરાતી)</option><option value="kn-IN">Kannada (ಕನ್ನಡ)</option><option value="ml-IN">Malayalam (മലയാളം)</option><option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option><option value="od-IN">Odia (ଓଡ଼ିଆ)</option><option value="as-IN">Assamese (অসমীয়া)</option><option value="ur-IN">Urdu (اردو)</option></select></div>` : ""}
      <div id="errMsg" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700"></div>
      <button id="submitBtn" type="submit" class="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-semibold text-sm transition">${isSignup ? "Create Free Account" : "Sign In"}</button>
    </form>

    <div class="relative flex items-center justify-center">
      <div class="border-t border-gray-200 w-full"></div>
      <span class="px-3 text-[11px] font-mono text-gray-400 bg-white">OR</span>
      <div class="border-t border-gray-200 w-full"></div>
    </div>

    <button id="demoBtn" class="w-full py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-900 transition">Try Instant Demo Athlete</button>

    <p class="text-center text-xs text-gray-500">
      ${isSignup
        ? 'Already have an account? <a href="/login" class="text-[#0F766E] font-semibold hover:underline">Sign In</a>'
        : 'New to Prana? <a href="/signup" class="text-[#0F766E] font-semibold hover:underline">Create Free Account</a>'}
    </p>
  </div>

<script>
document.getElementById("authForm").onsubmit = async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("errMsg");
  errEl.classList.add("hidden");
  const btn = document.getElementById("submitBtn");
  btn.disabled = true;
  try {
    const payload = {
      email: document.getElementById("emailInput").value.trim(),
      password: document.getElementById("passInput").value,
      ${isSignup ? 'name: document.getElementById("nameInput").value.trim(), preferred_lang: document.getElementById("langInput").value,' : ""}
    };
    const resp = await fetch("${isSignup ? "/api/auth/signup" : "/api/auth/login"}", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Authentication failed");
    window.location.href = "/app";
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
    btn.disabled = false;
  }
};

document.getElementById("demoBtn").onclick = async () => {
  const btn = document.getElementById("demoBtn");
  btn.disabled = true;
  btn.textContent = "Opening demo...";
  const resp = await fetch("/api/auth/demo", { method: "POST" });
  if (resp.ok) window.location.href = "/app";
  else { btn.disabled = false; btn.textContent = "Try Instant Demo Athlete"; }
};
</script>
</body>
</html>`;
}
