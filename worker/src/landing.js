export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>Prana — Indian-Language AI Gym, Diet &amp; Lab Coach</title>
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#059669" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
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
  }
  .tabular { font-variant-numeric: tabular-nums; }
  .hero-glow {
    background:
      radial-gradient(60% 50% at 75% 15%, rgba(16, 185, 129, 0.16), transparent 65%),
      radial-gradient(45% 45% at 15% 25%, rgba(6, 182, 212, 0.10), transparent 60%),
      #05080f;
  }
  .glass-card {
    background: linear-gradient(180deg, rgba(15, 23, 42, 0.78), rgba(9, 13, 24, 0.92));
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 24px 48px -20px rgba(0, 0, 0, 0.75);
  }
  .phone-frame {
    background: linear-gradient(180deg, #0b1120 0%, #05080f 100%);
    border: 1px solid rgba(16, 185, 129, 0.24);
    box-shadow: 0 0 0 6px rgba(15, 23, 42, 0.9), 0 32px 72px -18px rgba(16, 185, 129, 0.22);
  }
  @keyframes pulseBar {
    0%, 100% { transform: scaleY(0.35); opacity: 0.55; }
    50% { transform: scaleY(1); opacity: 1; }
  }
  .wave-bar { animation: pulseBar 1.1s ease-in-out infinite; transform-origin: bottom; }
</style>
</head>
<body class="hero-glow antialiased selection:bg-emerald-500/30 selection:text-emerald-200">

<!-- Sticky Nav -->
<header class="sticky top-0 z-40 bg-[#05080f]/80 backdrop-blur-xl border-b border-white/[0.07]">
  <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
    <a href="/" class="flex items-center gap-2.5 group">
      <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg shadow-emerald-500/20">प्रा</div>
      <div class="leading-tight">
        <span class="font-extrabold text-lg tracking-tight text-white">Prana</span>
        <span class="hidden sm:inline-block ml-2 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">Hit the Gym</span>
      </div>
    </a>
    <nav class="hidden md:flex items-center gap-7 text-xs font-medium text-slate-400">
      <a href="#features" class="hover:text-white transition">Features</a>
      <a href="#architecture" class="hover:text-white transition">10 Sarvam Services</a>
      <a href="#how" class="hover:text-white transition">How it works</a>
    </nav>
    <div class="flex items-center gap-2.5">
      <a href="/login" class="text-xs sm:text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition">Sign in</a>
      <a href="/signup" class="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs sm:text-sm font-bold transition shadow-lg shadow-emerald-500/20">Start Free</a>
    </div>
  </div>
</header>

<!-- Hero -->
<section class="max-w-6xl mx-auto px-5 pt-12 pb-16 lg:pt-20 lg:pb-24 grid lg:grid-cols-12 gap-12 items-center">
  <div class="lg:col-span-7 space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px] font-mono tracking-wide">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
      SARVAM YEAR-END HACKATHON 2026 · 10 LIVE AI SERVICES · INSTALLABLE PWA
    </div>
    <h1 class="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tight leading-[1.06] text-white">
      Speak sets in Hinglish.<br/>
      <span class="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">Snap your desi thali.</span>
    </h1>
    <p class="text-base sm:text-lg text-slate-300/90 max-w-xl leading-relaxed">
      India's hands-free AI gym, nutrition &amp; blood-test coach in 13 languages. Log reps by voice between sets, scan dal-roti or Vitamin D PDFs in seconds, track Whoop-style readiness, and share daily flex cards.
    </p>
    <div class="flex flex-wrap items-center gap-3 pt-1">
      <a href="/signup" class="px-6 py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm transition shadow-xl shadow-emerald-500/25">
        Create Free Account →
      </a>
      <button id="demoBtn" class="px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-white border border-white/15 font-semibold text-sm transition flex items-center gap-2">
        <span>⚡</span><span>Launch Instant Demo</span>
      </button>
    </div>
    <div class="grid grid-cols-3 gap-4 pt-4 max-w-md border-t border-white/[0.08]">
      <div>
        <div class="font-mono text-xl font-bold text-white tabular">13</div>
        <div class="text-[11px] text-slate-400">Indian languages</div>
      </div>
      <div>
        <div class="font-mono text-xl font-bold text-emerald-400 tabular">10</div>
        <div class="text-[11px] text-slate-400">Sarvam AI services</div>
      </div>
      <div>
        <div class="font-mono text-xl font-bold text-white tabular">0–100</div>
        <div class="text-[11px] text-slate-400">Prism readiness</div>
      </div>
    </div>
  </div>

  <!-- Interactive Mobile Mockup -->
  <div class="lg:col-span-5 flex justify-center">
    <div class="w-full max-w-[360px] rounded-[2.25rem] phone-frame p-4 space-y-3.5">
      <div class="flex items-center justify-between px-1 pt-0.5 text-[11px] font-mono text-slate-400">
        <span class="flex items-center gap-1.5 text-emerald-400 font-semibold"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>PRANA PWA</span>
        <span>🔥 12d streak · 🎧 Bulbul v3</span>
      </div>

      <!-- Interactive Preview Switcher -->
      <div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.07] text-[11px] font-semibold">
        <button type="button" data-mock="gym" class="mock-tab py-1.5 rounded-lg bg-emerald-400 text-slate-950 transition">🎙️ Gym Log</button>
        <button type="button" data-mock="thali" class="mock-tab py-1.5 rounded-lg text-slate-300 hover:text-white transition">🍛 Thali AI</button>
        <button type="button" data-mock="flex" class="mock-tab py-1.5 rounded-lg text-slate-300 hover:text-white transition">🔥 Flex Card</button>
      </div>

      <!-- Panel: Gym -->
      <div id="mock-gym" class="mock-panel space-y-3">
        <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-white/[0.08] space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono uppercase tracking-wider text-emerald-400">Saaras v4 · Hinglish</span>
            <div class="flex items-end gap-0.5 h-3.5">
              <span class="w-0.5 h-full bg-emerald-400 rounded wave-bar" style="animation-delay:0s"></span>
              <span class="w-0.5 h-full bg-emerald-400 rounded wave-bar" style="animation-delay:0.15s"></span>
              <span class="w-0.5 h-full bg-emerald-400 rounded wave-bar" style="animation-delay:0.3s"></span>
              <span class="w-0.5 h-full bg-emerald-400 rounded wave-bar" style="animation-delay:0.45s"></span>
            </div>
          </div>
          <p class="text-xs text-slate-200 leading-relaxed">"Bench press 3 sets 10 reps 62.5kg, incline dumbbell 3×12 20kg, right shoulder thoda tight lag raha hai."</p>
          <div class="flex items-center gap-2 pt-0.5">
            <span class="px-2 py-0.5 rounded-md bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-mono font-bold">🏆 NEW PR · 62.5kg</span>
            <span class="px-2 py-0.5 rounded-md bg-white/[0.05] text-slate-300 text-[10px] font-mono">⏱ Rest 01:30</span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
            <div class="text-[10px] font-mono text-emerald-300">PRISM OVERLOAD</div>
            <div class="font-bold text-white mt-0.5 tabular">Optimal · 91%</div>
          </div>
          <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
            <div class="text-[10px] font-mono text-amber-300">INJURY SIGNAL</div>
            <div class="font-bold text-amber-200 mt-0.5">Warm-up Cuff</div>
          </div>
        </div>
      </div>

      <!-- Panel: Thali -->
      <div id="mock-thali" class="mock-panel hidden space-y-3">
        <div class="p-3.5 rounded-2xl bg-slate-950/90 border border-white/[0.08] space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono uppercase tracking-wider text-cyan-400">Gemma 4 Vision · Thali AI</span>
            <span class="text-[10px] font-mono text-emerald-400">Verified</span>
          </div>
          <div class="text-sm font-bold text-white">Paneer Bhurji + 2 Multigrain Rotis + Curd</div>
          <div class="grid grid-cols-4 gap-1.5 text-center pt-1">
            <div class="p-2 rounded-lg bg-white/[0.04]"><div class="font-mono text-xs font-bold text-white tabular">620</div><div class="text-[9px] text-slate-400">kcal</div></div>
            <div class="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/25"><div class="font-mono text-xs font-bold text-emerald-300 tabular">36g</div><div class="text-[9px] text-emerald-200">Protein</div></div>
            <div class="p-2 rounded-lg bg-white/[0.04]"><div class="font-mono text-xs font-bold text-white tabular">52g</div><div class="text-[9px] text-slate-400">Carbs</div></div>
            <div class="p-2 rounded-lg bg-white/[0.04]"><div class="font-mono text-xs font-bold text-white tabular">26g</div><div class="text-[9px] text-slate-400">Fat</div></div>
          </div>
          <div class="text-[11px] text-emerald-300 bg-emerald-500/10 rounded-lg px-2.5 py-1.5">
            💡 Desi Swap: Use low-fat paneer + roasted chana to hit 42g protein at 540 kcal.
          </div>
        </div>
      </div>

      <!-- Panel: Flex -->
      <div id="mock-flex" class="mock-panel hidden space-y-3">
        <div class="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/90 via-slate-950 to-teal-950/80 border border-emerald-500/30 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono uppercase tracking-widest text-emerald-300">PRANA DAILY FLEX</span>
            <span class="text-xs font-bold text-amber-300">🔥 12-DAY STREAK</span>
          </div>
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full border-4 border-emerald-400 flex flex-col items-center justify-center bg-slate-950/80">
              <span class="font-mono text-lg font-black text-white tabular">88</span>
              <span class="text-[8px] font-mono text-emerald-300">READY</span>
            </div>
            <div class="space-y-1">
              <div class="text-sm font-bold text-white">Upper Body Push</div>
              <div class="text-[11px] text-slate-300 font-mono">112g Protein · 🏆 62.5kg Bench</div>
              <div class="text-[10px] text-emerald-400">Ready to share on WhatsApp / IG →</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Macro Bar inside Phone -->
      <div class="p-3 rounded-xl bg-slate-950/90 border border-white/[0.07] space-y-1.5">
        <div class="flex items-center justify-between text-[11px]">
          <span class="text-slate-300 font-medium">Daily Protein Target</span>
          <span class="font-mono font-bold text-emerald-400 tabular">84g / 110g</span>
        </div>
        <div class="h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div class="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full" style="width:76%"></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Viral Features Bento -->
<section id="features" class="max-w-6xl mx-auto px-5 py-14 space-y-8">
  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
    <div>
      <div class="text-[11px] font-mono uppercase tracking-widest text-emerald-400">Global Viral Mechanics · Built for India</div>
      <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1">Four habits that keep lifters coming back daily</h2>
    </div>
  </div>
  <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="glass-card rounded-2xl p-5 space-y-3">
      <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-lg">🍛</div>
      <div class="text-[10px] font-mono uppercase text-emerald-400">Cal AI → Desi Edition</div>
      <h3 class="font-bold text-white text-base">Thali AI &amp; Lab Scanner</h3>
      <p class="text-xs text-slate-400 leading-relaxed">Snap poha, biryani, dal-roti, whey labels, or Vitamin D/B12 blood-test PDFs. Get instant macros and realistic Indian protein swaps.</p>
    </div>
    <div class="glass-card rounded-2xl p-5 space-y-3">
      <div class="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-lg">🎙️</div>
      <div class="text-[10px] font-mono uppercase text-cyan-400">Hevy → Hands-Free</div>
      <h3 class="font-bold text-white text-base">Voice Set Logger &amp; PRs</h3>
      <p class="text-xs text-slate-400 leading-relaxed">Talk in Hindi, Marathi, Tamil, or Hinglish between sets. Auto-logs sets/reps/kg, celebrates 🏆 Personal Records, and runs a 60/90/120s rest timer.</p>
    </div>
    <div class="glass-card rounded-2xl p-5 space-y-3">
      <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-lg">⚡</div>
      <div class="text-[10px] font-mono uppercase text-amber-400">Whoop → Prism Score</div>
      <h3 class="font-bold text-white text-base">Prana Readiness (0–100)</h3>
      <p class="text-xs text-slate-400 leading-relaxed">Sarvam Prism scores progressive overload, overtraining/injury risk, protein deficits, and medical flags from your real logs.</p>
    </div>
    <div class="glass-card rounded-2xl p-5 space-y-3">
      <div class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-lg">🔥</div>
      <div class="text-[10px] font-mono uppercase text-rose-400">Strava × Duolingo</div>
      <h3 class="font-bold text-white text-base">Streak Flame &amp; Flex Card</h3>
      <p class="text-xs text-slate-400 leading-relaxed">One-tap HD PNG workout &amp; macro flex cards for WhatsApp Status &amp; Instagram Stories, plus a live headphone Voice Coach.</p>
    </div>
  </div>
</section>

<!-- 10-Service Sarvam AI Architecture Strip -->
<section id="architecture" class="max-w-6xl mx-auto px-5 py-12">
  <div class="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-emerald-400">Full-Stack Sarvam AI Architecture</div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-white mt-1">10 Live Sarvam API Services Wired End-to-End</h2>
      </div>
      <span class="self-start sm:self-auto px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-300">Cloudflare Workers + D1</span>
    </div>
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">01 · Saaras v4</div><div class="text-slate-400 text-[11px] mt-0.5">Code-mixed voice STT</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">02 · Bulbul v3</div><div class="text-slate-400 text-[11px] mt-0.5">Headphone TTS coaching</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">03 · Sarvam 105B</div><div class="text-slate-400 text-[11px] mt-0.5">Structured log &amp; macro JSON</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">04 · 105B Convo</div><div class="text-slate-400 text-[11px] mt-0.5">Real-time Voice Agent</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-emerald-400 font-semibold">05 · Sarvam Prism</div><div class="text-slate-400 text-[11px] mt-0.5">Injury &amp; deficit scoring</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-cyan-400 font-semibold">06 · Document AI</div><div class="text-slate-400 text-[11px] mt-0.5">Lab PDF &amp; label OCR</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-cyan-400 font-semibold">07 · Gemma 4 Vision</div><div class="text-slate-400 text-[11px] mt-0.5">Desi Thali photo macros</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-cyan-400 font-semibold">08 · EmbedGemma 2</div><div class="text-slate-400 text-[11px] mt-0.5">Semantic log search</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-cyan-400 font-semibold">09 · Mayura + Trans</div><div class="text-slate-400 text-[11px] mt-0.5">22 Indian languages</div></div>
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><div class="font-mono text-cyan-400 font-semibold">10 · Text LID</div><div class="text-slate-400 text-[11px] mt-0.5">Auto language detection</div></div>
    </div>
  </div>
</section>

<!-- How It Works CTA -->
<section id="how" class="max-w-6xl mx-auto px-5 pt-8 pb-20 text-center space-y-5">
  <h2 class="text-2xl sm:text-3xl font-extrabold text-white">Ready to hit the gym with Prana?</h2>
  <p class="text-sm text-slate-400 max-w-lg mx-auto">Install on your phone home screen or test the pre-seeded demo account in one tap — zero setup required.</p>
  <div class="flex flex-wrap justify-center gap-3">
    <a href="/signup" class="px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm transition">Create Free Account →</a>
    <button id="demoBtn2" class="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-white border border-white/15 font-semibold text-sm transition">⚡ Launch Instant Demo</button>
  </div>
</section>

<footer class="border-t border-white/[0.07] py-6 text-center text-xs text-slate-500">
  Prana · Built for Sarvam Year-End Hackathon 2026 (Hit the Gym Track) · Powered by Sarvam AI &amp; Cloudflare D1
</footer>

<script>
document.querySelectorAll(".mock-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-mock");
    document.querySelectorAll(".mock-tab").forEach((b) => {
      b.className = "mock-tab py-1.5 rounded-lg text-slate-300 hover:text-white transition";
    });
    btn.className = "mock-tab py-1.5 rounded-lg bg-emerald-400 text-slate-950 transition";
    document.querySelectorAll(".mock-panel").forEach((p) => p.classList.add("hidden"));
    const target = document.getElementById("mock-" + key);
    if (target) target.classList.remove("hidden");
  });
});

async function runDemo(btn) {
  const orig = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = "⏳ Loading Demo...";
  try {
    const r = await fetch("/api/auth/demo", { method: "POST" });
    if (r.ok) { window.location.href = "/app"; return; }
  } catch {}
  btn.disabled = false;
  btn.innerHTML = orig;
}
document.getElementById("demoBtn").onclick = function () { runDemo(this); };
document.getElementById("demoBtn2").onclick = function () { runDemo(this); };
</script>
</body>
</html>`;

export function authPageHtml(mode = "login") {
  const isSignup = mode === "signup";
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>${isSignup ? "Sign Up" : "Sign In"} — Prana</title>
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#059669" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<style>
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: radial-gradient(60% 50% at 50% 0%, rgba(16,185,129,0.14), transparent 65%), #05080f;
  }
</style>
</head>
<body class="text-slate-100 min-h-screen flex items-center justify-center p-4 antialiased">
  <div class="w-full max-w-md bg-slate-900/85 backdrop-blur-xl rounded-3xl border border-white/10 p-7 sm:p-8 shadow-2xl space-y-6">
    <div class="text-center space-y-2">
      <a href="/" class="inline-flex items-center gap-2.5">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg shadow-emerald-500/20">प्रा</div>
        <span class="font-extrabold text-xl tracking-tight text-white">Prana</span>
      </a>
      <h1 class="text-xl font-bold text-white pt-1">${isSignup ? "Create your Prana account" : "Welcome back, lifter"}</h1>
      <p class="text-xs text-slate-400">${isSignup ? "Voice gym logs, Thali AI macros &amp; headphone coaching in 13 Indian languages." : "Sign in to your daily readiness, gym sets &amp; desi macro logs."}</p>
    </div>

    <form id="authForm" class="space-y-4">
      ${isSignup ? `<div><label class="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label><input id="name" required placeholder="Ranjeet Dhumal" class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-emerald-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500" /></div>` : ""}
      <div>
        <label class="block text-xs font-medium text-slate-300 mb-1.5">Email</label>
        <input id="email" type="email" required placeholder="you@example.com" class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-emerald-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500" />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
        <input id="password" type="password" required minlength="6" placeholder="••••••••" class="w-full rounded-xl bg-slate-950/90 border border-white/10 focus:border-emerald-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500" />
      </div>
      <div id="errBox" class="hidden p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200"></div>
      <button id="submitBtn" type="submit" class="w-full py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm transition shadow-lg shadow-emerald-500/20">${isSignup ? "Create Account →" : "Sign In →"}</button>
    </form>

    <div class="relative flex items-center justify-center">
      <div class="border-t border-white/10 w-full"></div>
      <span class="px-3 text-[11px] font-mono text-slate-500 bg-slate-900">OR</span>
      <div class="border-t border-white/10 w-full"></div>
    </div>

    <button id="demoBtn" class="w-full py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition">⚡ Try Instant Demo Account</button>

    <p class="text-center text-xs text-slate-400">
      ${isSignup ? 'Already registered? <a href="/login" class="text-emerald-400 hover:text-emerald-300 font-semibold">Sign in</a>' : 'New to Prana? <a href="/signup" class="text-emerald-400 hover:text-emerald-300 font-semibold">Create account</a>'}
    </p>
  </div>
<script>
document.getElementById("authForm").onsubmit = async (e) => {
  e.preventDefault();
  const btn = document.getElementById("submitBtn");
  const box = document.getElementById("errBox");
  box.classList.add("hidden");
  btn.disabled = true;
  const body = { email: document.getElementById("email").value, password: document.getElementById("password").value };
  if (${isSignup}) body.name = document.getElementById("name").value;
  try {
    const r = await fetch("${isSignup ? "/api/auth/signup" : "/api/auth/login"}", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      box.textContent = d.error || "Authentication failed";
      box.classList.remove("hidden");
      btn.disabled = false;
      return;
    }
    window.location.href = "/app";
  } catch {
    box.textContent = "Network error. Please retry.";
    box.classList.remove("hidden");
    btn.disabled = false;
  }
};
document.getElementById("demoBtn").onclick = async () => {
  const b = document.getElementById("demoBtn");
  b.disabled = true; b.textContent = "⏳ Loading Demo...";
  const r = await fetch("/api/auth/demo", { method: "POST" });
  if (r.ok) window.location.href = "/app";
  else { b.disabled = false; b.textContent = "⚡ Try Instant Demo Account"; }
};
</script>
</body>
</html>`;
}
