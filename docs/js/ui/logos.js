/* ==========================================================================
   Project brand marks: Money Vault / SignalMap logos and the 22 mini thumbs
   used by the Projects grid (window, carousel tab and full page)
   ========================================================================== */

let thumbUid = 0;

export function renderMoneyVaultLogo() {
  const id = `mv${++thumbUid}`;
  return `
    <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
      <defs>
        <linearGradient id="${id}a" x1="28" y1="10" x2="128" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#f0fdf4"/>
        </linearGradient>
        <linearGradient id="${id}b" x1="48" y1="22" x2="108" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#0d9488"/>
        </linearGradient>
      </defs>
      <!-- Crisp light-emerald vault plate -->
      <rect x="28" y="10" width="100" height="76" rx="22" fill="url(#${id}a)" stroke="#6ee7b7" stroke-width="1.8"/>
      <rect x="35" y="17" width="86" height="62" rx="16" stroke="#a7f3d0" stroke-width="1.3"/>
      <!-- Corner rivets -->
      <circle cx="43" cy="25" r="2.2" fill="#99f6e4"/>
      <circle cx="113" cy="25" r="2.2" fill="#99f6e4"/>
      <circle cx="43" cy="71" r="2.2" fill="#99f6e4"/>
      <circle cx="113" cy="71" r="2.2" fill="#99f6e4"/>
      <!-- Combination dial & emerald core -->
      <circle cx="78" cy="48" r="24" fill="#ecfdf5" stroke="url(#${id}b)" stroke-width="2.8"/>
      <circle cx="78" cy="48" r="16" stroke="#34d399" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="4 4"/>
      <!-- Vault spokes -->
      <line x1="78" y1="29" x2="78" y2="36" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="78" y1="60" x2="78" y2="67" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="59" y1="48" x2="66" y2="48" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="90" y1="48" x2="97" y2="48" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Keyhole core -->
      <circle cx="78" cy="48" r="9.5" fill="url(#${id}b)"/>
      <circle cx="78" cy="46.5" r="2.6" fill="#ffffff"/>
      <rect x="76.7" y="48" width="2.6" height="5" rx="1.3" fill="#ffffff"/>
    </svg>`;
}

export function renderSignalMapLogo() {
  const id = `sm${++thumbUid}`;
  return `
    <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
      <defs>
        <linearGradient id="${id}a" x1="22" y1="14" x2="134" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#8b5cf6"/>
          <stop offset="55%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#ec4899"/>
        </linearGradient>
        <linearGradient id="${id}b" x1="26" y1="42" x2="130" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#f472b6" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <!-- Crisp white rounded badge base -->
      <rect x="16" y="10" width="124" height="76" rx="20" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.5"/>
      <!-- Subtle radar rings centered on peak signal -->
      <circle cx="104" cy="34" r="24" stroke="#c4b5fd" stroke-opacity="0.45" stroke-width="1.3" stroke-dasharray="3 3"/>
      <circle cx="104" cy="34" r="14" fill="#ede9fe" fill-opacity="0.7"/>
      <!-- Soft area gradient under signal wave -->
      <path d="M28 66 C44 66, 48 46, 64 50 C80 54, 86 34, 104 34 C116 34, 120 42, 128 28 L128 74 L28 74 Z" fill="url(#${id}b)"/>
      <!-- Smooth glowing brand signal curve -->
      <path d="M28 66 C44 66, 48 46, 64 50 C80 54, 86 34, 104 34 C116 34, 120 42, 128 28" stroke="url(#${id}a)" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Signal provenance nodes -->
      <circle cx="64" cy="50" r="5" fill="#ffffff" stroke="#8b5cf6" stroke-width="2.4"/>
      <circle cx="104" cy="34" r="6.5" fill="url(#${id}a)" stroke="#ffffff" stroke-width="2.2"/>
      <circle cx="128" cy="28" r="4.5" fill="#ec4899" stroke="#ffffff" stroke-width="1.8"/>
      <!-- Tiny live tag pill -->
      <rect x="26" y="20" width="38" height="14" rx="7" fill="#f5f3ff"/>
      <circle cx="34" cy="27" r="2.6" fill="#8b5cf6"/>
      <rect x="40" y="25.5" width="18" height="3" rx="1.5" fill="#c4b5fd"/>
    </svg>`;
}

export function renderProjectMiniThumb(p, idx) {
  const t = p.title;
  const badge = p.studyId ? '<span class="proj-thumb-badge">Case Study</span>' : '';
  const u = `pt${++thumbUid}`;

  if (t === 'Agent Office') {
    return `
      <div class="proj-thumb pt-indigo">
        ${badge}
        <svg viewBox="0 0 150 86" fill="none" style="width:88%;max-height:88px;">
          <polygon points="75,10 132,30 75,50 18,30" fill="#ffffff" stroke="#818cf8" stroke-width="1.6"/>
          <polygon points="75,34 132,54 75,74 18,54" fill="#c7d2fe" fill-opacity="0.55" stroke="#6366f1" stroke-width="1.4"/>
          <rect x="69" y="14" width="12" height="50" rx="4" fill="#4f46e5"/>
          <circle cx="52" cy="30" r="5.5" fill="#f97316"/>
          <circle cx="98" cy="32" r="5.5" fill="#0ea5e9"/>
          <circle cx="75" cy="54" r="4.5" fill="#fde047"/>
        </svg>
      </div>`;
  }
  if (t === 'Coach Rules & SoccerVision') {
    return `
      <div class="proj-thumb pt-emerald">
        ${badge}
        <svg viewBox="0 0 150 86" fill="none" style="width:88%;max-height:88px;">
          <rect x="6" y="8" width="138" height="70" rx="12" fill="#0b4634"/>
          <line x1="75" y1="8" x2="75" y2="78" stroke="#6ee7b7" stroke-opacity="0.45" stroke-width="1.2"/>
          <circle cx="75" cy="43" r="14" stroke="#6ee7b7" stroke-opacity="0.45" stroke-width="1.2"/>
          <path d="M32 58 Q72 24 114 28" stroke="#fde047" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>
          <circle cx="32" cy="58" r="6" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
          <circle cx="114" cy="28" r="6" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
          <circle cx="90" cy="50" r="5.5" fill="#fb7185" stroke="#fff" stroke-width="1.5"/>
        </svg>
      </div>`;
  }
  if (t === 'Next-Gen AI Grading Platform') {
    return `
      <div class="proj-thumb pt-sky">
        ${badge}
        <div class="proj-thumb-miniwin">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
            <span style="padding:3px 9px;border-radius:999px;background:#dcfce7;color:#166534;font-family:var(--font-mono);font-size:10px;font-weight:600;">&#10003; κ 0.58</span>
            <span style="font-family:var(--font-mono);font-size:10px;color:#4f46e5;">68ms</span>
          </div>
          <div style="height:6px;border-radius:999px;background:#e2e8f0;overflow:hidden;">
            <div style="width:82%;height:100%;background:linear-gradient(90deg,#4f46e5,#22c55e);border-radius:999px;"></div>
          </div>
        </div>
      </div>`;
  }
  if (t === 'Fieldwork') {
    return `
      <div class="proj-thumb pt-amber">
        ${badge}
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="20" y1="14" x2="128" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#f97316"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <!-- Layered notebook / filing card -->
          <rect x="26" y="16" width="104" height="68" rx="18" fill="#ffffff" stroke="#fed7aa" stroke-width="1.6"/>
          <rect x="34" y="24" width="38" height="7" rx="3.5" fill="#ffedd5"/>
          <circle cx="116" cy="27.5" r="4.5" fill="#fb923c"/>
          <!-- Sculpted data bars -->
          <rect x="38" y="54" width="12" height="20" rx="4" fill="#fde68a"/>
          <rect x="55" y="45" width="12" height="29" rx="4" fill="#fdba74"/>
          <rect x="72" y="36" width="12" height="38" rx="4" fill="url(#${u}a)"/>
          <rect x="89" y="48" width="12" height="26" rx="4" fill="#fed7aa"/>
          <rect x="106" y="39" width="12" height="35" rx="4" fill="#ea580c"/>
          <!-- Forecast trend arc -->
          <path d="M42 50 Q74 26 112 34" stroke="#9a3412" stroke-width="2.2" stroke-dasharray="4 3" stroke-linecap="round"/>
          <circle cx="112" cy="34" r="3.5" fill="#fff" stroke="#9a3412" stroke-width="2"/>
        </svg>
      </div>`;
  }
  if (t === 'Money Vault') {
    return `
      <div class="proj-thumb pt-mint">
        ${badge}
        ${renderMoneyVaultLogo()}
      </div>`;
  }
  if (t === 'SignalMap') {
    return `
      <div class="proj-thumb pt-violet">
        ${badge}
        ${renderSignalMapLogo()}
      </div>`;
  }
  if (t === 'Odds Lab') {
    return `
      <div class="proj-thumb pt-indigo">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="26" y1="74" x2="128" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="55%" stop-color="#6366f1"/>
              <stop offset="100%" stop-color="#ec4899"/>
            </linearGradient>
          </defs>
          <rect x="18" y="10" width="120" height="76" rx="20" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.6"/>
          <!-- Subtle calibration grid -->
          <line x1="34" y1="72" x2="122" y2="72" stroke="#e2e8f0" stroke-width="1.4"/>
          <line x1="34" y1="22" x2="34" y2="72" stroke="#e2e8f0" stroke-width="1.4"/>
          <!-- Perfect 45-deg fair-odds line -->
          <line x1="36" y1="70" x2="118" y2="24" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
          <!-- Smooth S-calibration curve -->
          <path d="M36 70 C54 68, 66 56, 78 46 C90 36, 102 25, 118 23" stroke="url(#${u}a)" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Calibration data points -->
          <circle cx="58" cy="60" r="4.2" fill="#0284c7" stroke="#ffffff" stroke-width="1.8"/>
          <circle cx="78" cy="46" r="5.4" fill="#6366f1" stroke="#ffffff" stroke-width="2"/>
          <circle cx="101" cy="29" r="4.2" fill="#ec4899" stroke="#ffffff" stroke-width="1.8"/>
          <!-- Soft pastel delta pill -->
          <rect x="92" y="56" width="34" height="14" rx="7" fill="#eef2ff" stroke="#c7d2fe" stroke-width="1"/>
          <path d="M102 65.5 L106 60 L110 65.5 Z" fill="#4f46e5"/>
          <rect x="113" y="61.8" width="7" height="2.6" rx="1.3" fill="#10b981"/>
        </svg>
      </div>`;
  }
  if (t === 'Game Explainer') {
    return `
      <div class="proj-thumb pt-rose">
        ${badge}
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="20" y1="14" x2="132" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#f43f5e"/>
              <stop offset="100%" stop-color="#fb923c"/>
            </linearGradient>
          </defs>
          <!-- Playbook card emblem -->
          <rect x="20" y="14" width="96" height="68" rx="18" fill="#ffffff" stroke="#fda4af" stroke-width="1.6"/>
          <!-- Stylized court / pitch arc -->
          <path d="M32 68 V28 H104 V68" stroke="#fecdd3" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M50 68 A18 18 0 0 1 86 68" stroke="#fda4af" stroke-width="1.6" fill="#fff1f2"/>
          <!-- Play diagram X, O, and arrow -->
          <circle cx="44" cy="48" r="6" fill="#fb7185" stroke="#ffffff" stroke-width="1.6"/>
          <path d="M49 44 Q68 28 84 38" stroke="url(#${u}a)" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M80 33 L86 39 L78 41" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M86 52 L94 60 M94 52 L86 60" stroke="#9f1239" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Floating AI explainer chat spark bubble -->
          <rect x="92" y="10" width="44" height="32" rx="12" fill="url(#${u}a)"/>
          <path d="M102 41 L98 48 L108 42" fill="#f43f5e"/>
          <path d="M114 19 L116 24.5 L121.5 26.5 L116 28.5 L114 34 L112 28.5 L106.5 26.5 L112 24.5 Z" fill="#ffffff"/>
        </svg>
      </div>`;
  }
  if (t === 'Athletic Club Sales Commission Portal') {
    return `
      <div class="proj-thumb pt-mint">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="34" y1="12" x2="122" y2="86" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#10b981"/>
              <stop offset="100%" stop-color="#0d9488"/>
            </linearGradient>
          </defs>
          <!-- Club tier crest shield -->
          <rect x="24" y="12" width="108" height="72" rx="20" fill="#ffffff" stroke="#99f6e4" stroke-width="1.6"/>
          <!-- Shield badge on left -->
          <path d="M56 24 L74 30 V46 C74 58 65 65 56 69 C47 65 38 58 38 46 V30 Z" fill="url(#${u}a)"/>
          <path d="M49 46 L54 51 L64 40" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Ascending commission tiers on right -->
          <rect x="86" y="54" width="10" height="16" rx="4" fill="#a7f3d0"/>
          <rect x="100" y="42" width="10" height="28" rx="4" fill="#34d399"/>
          <rect x="114" y="28" width="10" height="42" rx="4" fill="#0f766e"/>
          <circle cx="119" cy="22" r="3" fill="#f59e0b"/>
        </svg>
      </div>`;
  }
  if (t === 'Faster Study Experiences (Inference Latency)') {
    return `
      <div class="proj-thumb pt-sky">
        ${badge}
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="36" y1="16" x2="120" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2563eb"/>
              <stop offset="100%" stop-color="#06b6d4"/>
            </linearGradient>
          </defs>
          <circle cx="78" cy="48" r="36" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.6"/>
          <!-- Speedometer progress arc -->
          <path d="M50 64 A30 30 0 1 1 106 64" stroke="#e0f2fe" stroke-width="6" stroke-linecap="round"/>
          <path d="M50 64 A30 30 0 0 1 102 30" stroke="url(#${u}a)" stroke-width="6" stroke-linecap="round"/>
          <!-- Crisp electric lightning bolt emblem -->
          <path d="M81 26 L66 50 H77 L74 70 L91 45 H80 Z" fill="url(#${u}a)"/>
          <!-- Tiny speed badge -->
          <rect x="100" y="64" width="38" height="18" rx="9" fill="#1d4ed8"/>
          <path d="M111 73 H126 M121 69 L126 73 L121 77" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>`;
  }
  if (t === 'AI Study Question Quality Initiative') {
    return `
      <div class="proj-thumb pt-sunset">
        ${badge}
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="40" y1="12" x2="116" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#ea580c"/>
            </linearGradient>
          </defs>
          <!-- Soft white rubric card behind seal -->
          <rect x="22" y="14" width="112" height="68" rx="20" fill="#ffffff" stroke="#fed7aa" stroke-width="1.6"/>
          <rect x="34" y="30" width="36" height="6" rx="3" fill="#ffedd5"/>
          <rect x="34" y="44" width="28" height="6" rx="3" fill="#fde68a"/>
          <rect x="34" y="58" width="34" height="6" rx="3" fill="#ffedd5"/>
          <!-- Glowing AI Judge quality seal -->
          <circle cx="102" cy="48" r="24" fill="url(#${u}a)"/>
          <circle cx="102" cy="48" r="18.5" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="3 3"/>
          <path d="M93 48 L99.5 54.5 L112 41" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Floating AI sparkle -->
          <path d="M124 18 L125.8 22.8 L130.5 24.5 L125.8 26.2 L124 31 L122.2 26.2 L117.5 24.5 L122.2 22.8 Z" fill="#f59e0b"/>
        </svg>
      </div>`;
  }
  if (t === 'Diagram Flashcards & Workspaces Alignment') {
    return `
      <div class="proj-thumb pt-indigo">
        ${badge}
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <!-- Stacked perspective flashcards -->
          <rect x="22" y="22" width="96" height="60" rx="15" transform="rotate(-6 70 52)" fill="#c7d2fe" stroke="#818cf8" stroke-width="1.4"/>
          <rect x="34" y="16" width="100" height="62" rx="16" fill="#ffffff" stroke="#6366f1" stroke-width="1.6"/>
          <!-- Connected diagram nodes inside card -->
          <path d="M58 46 L86 35 L108 55 L74 60 Z" fill="#eef2ff" stroke="#818cf8" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="58" cy="46" r="6.5" fill="#4f46e5" stroke="#ffffff" stroke-width="1.8"/>
          <circle cx="86" cy="35" r="6.5" fill="#ec4899" stroke="#ffffff" stroke-width="1.8"/>
          <circle cx="108" cy="55" r="6.5" fill="#10b981" stroke="#ffffff" stroke-width="1.8"/>
          <circle cx="74" cy="60" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.6"/>
        </svg>
      </div>`;
  }
  if (t === 'Making Quizlet Search Smarter') {
    return `
      <div class="proj-thumb pt-emerald">
        ${badge}
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="40" y1="16" x2="112" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#10b981"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <!-- Ranked search cards backdrop -->
          <rect x="20" y="16" width="92" height="64" rx="18" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
          <rect x="32" y="29" width="52" height="9" rx="4.5" fill="#d1fae5"/>
          <rect x="32" y="44" width="40" height="7" rx="3.5" fill="#e2e8f0"/>
          <rect x="32" y="57" width="34" height="7" rx="3.5" fill="#f1f5f9"/>
          <!-- Crisp magnifying glass logo mark -->
          <circle cx="96" cy="46" r="22" fill="#ecfdf5" stroke="url(#${u}a)" stroke-width="4.5"/>
          <path d="M112 62 L126 76" stroke="url(#${u}a)" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Sparkle inside lens -->
          <path d="M96 36 L98.5 43.5 L106 46 L98.5 48.5 L96 56 L93.5 48.5 L86 46 L93.5 43.5 Z" fill="#059669"/>
        </svg>
      </div>`;
  }
  if (t === 'Study Behavior Segmentation') {
    return `
      <div class="proj-thumb pt-violet">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <!-- Layered translucent Venn / cohort emblem -->
          <rect x="20" y="10" width="116" height="76" rx="20" fill="#ffffff" stroke="#e9d5ff" stroke-width="1.5"/>
          <circle cx="64" cy="42" r="21" fill="#8b5cf6" fill-opacity="0.26" stroke="#7c3aed" stroke-width="2"/>
          <circle cx="92" cy="42" r="21" fill="#38bdf8" fill-opacity="0.26" stroke="#0284c7" stroke-width="2"/>
          <circle cx="78" cy="60" r="19" fill="#f472b6" fill-opacity="0.26" stroke="#db2777" stroke-width="2"/>
          <!-- Glowing intersection centroid -->
          <circle cx="78" cy="48" r="6" fill="#4c1d95" stroke="#ffffff" stroke-width="2"/>
        </svg>
      </div>`;
  }
  if (t === 'Fortune 500 AI Analytics Dashboard') {
    return `
      <div class="proj-thumb pt-violet">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="22" y1="16" x2="128" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#6d28d9"/>
              <stop offset="100%" stop-color="#a855f7"/>
            </linearGradient>
          </defs>
          <!-- Executive glass dashboard bento -->
          <rect x="20" y="16" width="106" height="66" rx="18" fill="#ffffff" stroke="#ddd6fe" stroke-width="1.6"/>
          <rect x="30" y="26" width="38" height="22" rx="8" fill="#f5f3ff"/>
          <path d="M36 42 L44 34 L50 38 L61 30" stroke="#7c3aed" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="74" y="26" width="42" height="22" rx="8" fill="#ede9fe"/>
          <rect x="81" y="37" width="7" height="7" rx="2" fill="#8b5cf6"/>
          <rect x="91" y="33" width="7" height="11" rx="2" fill="#6d28d9"/>
          <rect x="101" y="30" width="7" height="14" rx="2" fill="#c084fc"/>
          <rect x="30" y="54" width="86" height="18" rx="8" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.2"/>
          <circle cx="40" cy="63" r="3.5" fill="#10b981"/>
          <rect x="49" y="61" width="54" height="4" rx="2" fill="#d8b4fe"/>
          <!-- Floating AI Copilot Spark Badge -->
          <circle cx="122" cy="24" r="15" fill="url(#${u}a)" stroke="#ffffff" stroke-width="2.4"/>
          <path d="M122 16 L124 22 L130 24 L124 26 L122 32 L120 26 L114 24 L120 22 Z" fill="#ffffff"/>
        </svg>
      </div>`;
  }
  if (t === 'PhishSense: AI Phishing Detection') {
    return `
      <div class="proj-thumb pt-sunset">
        ${badge}
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="76" y1="14" x2="132" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#ea580c"/>
            </linearGradient>
          </defs>
          <!-- Crisp white mail card behind shield -->
          <rect x="20" y="24" width="86" height="54" rx="14" fill="#ffffff" stroke="#fdba74" stroke-width="1.6"/>
          <path d="M24 30 L63 54 L102 30" stroke="#fb923c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Warm Golden AI Shield Crest -->
          <path d="M104 14 L132 24 V48 C132 65 119 76 104 82 C89 76 76 65 76 48 V24 Z" fill="url(#${u}a)" stroke="#ffffff" stroke-width="2.4"/>
          <path d="M93 47 L101 55 L116 39" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>`;
  }
  if (t === 'Predicting Customer Churn') {
    return `
      <div class="proj-thumb pt-rose">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="36" y1="16" x2="120" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ec4899"/>
              <stop offset="100%" stop-color="#f43f5e"/>
            </linearGradient>
          </defs>
          <rect x="20" y="10" width="116" height="76" rx="20" fill="#ffffff" stroke="#fbcfe8" stroke-width="1.5"/>
          <!-- Neural network diamond web -->
          <path d="M44 30 L78 48 L112 28 M44 66 L78 48 L112 68 M44 30 L78 24 L112 28 M44 66 L78 72 L112 68" stroke="#f9a8d4" stroke-width="1.8"/>
          <circle cx="44" cy="30" r="6" fill="#fff1f2" stroke="#db2777" stroke-width="2.2"/>
          <circle cx="44" cy="66" r="6" fill="#fff1f2" stroke="#db2777" stroke-width="2.2"/>
          <circle cx="78" cy="24" r="5" fill="#fbcfe8" stroke="#ec4899" stroke-width="1.8"/>
          <circle cx="78" cy="72" r="5" fill="#fbcfe8" stroke="#ec4899" stroke-width="1.8"/>
          <circle cx="112" cy="28" r="6" fill="#fff1f2" stroke="#e11d48" stroke-width="2.2"/>
          <circle cx="112" cy="68" r="6" fill="#fff1f2" stroke="#e11d48" stroke-width="2.2"/>
          <!-- Glowing central neural core -->
          <circle cx="78" cy="48" r="12" fill="url(#${u}a)" stroke="#ffffff" stroke-width="2.4"/>
          <path d="M72 48 H75 L77 43 L80 53 L82 48 H84.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>`;
  }
  if (t === 'Data Clustering for Course Content') {
    return `
      <div class="proj-thumb pt-sky">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <rect x="20" y="10" width="116" height="76" rx="20" fill="#ffffff" stroke="#bae6fd" stroke-width="1.5"/>
          <!-- Three cluster halos -->
          <circle cx="52" cy="38" r="18" fill="#dbeafe" fill-opacity="0.7" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="3 3"/>
          <circle cx="104" cy="36" r="17" fill="#ccfbf1" fill-opacity="0.7" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="3 3"/>
          <circle cx="78" cy="64" r="15" fill="#fef3c7" fill-opacity="0.8" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 3"/>
          <!-- Cluster dots -->
          <circle cx="46" cy="33" r="4" fill="#2563eb"/><circle cx="58" cy="36" r="4.5" fill="#1d4ed8"/><circle cx="50" cy="45" r="3.5" fill="#60a5fa"/>
          <circle cx="99" cy="31" r="4" fill="#0d9488"/><circle cx="110" cy="37" r="4.5" fill="#0f766e"/><circle cx="101" cy="43" r="3.5" fill="#14b8a6"/>
          <circle cx="72" cy="62" r="4" fill="#d97706"/><circle cx="84" cy="65" r="4.5" fill="#f59e0b"/>
        </svg>
      </div>`;
  }
  if (t === 'Car Rental Database System') {
    return `
      <div class="proj-thumb pt-slate">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="42" y1="16" x2="114" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#475569"/>
              <stop offset="100%" stop-color="#1e293b"/>
            </linearGradient>
          </defs>
          <!-- Stacked 3D glossy relational discs -->
          <path d="M44 26 V68 C44 74.6 59.2 80 78 80 C96.8 80 112 74.6 112 68 V26" fill="#ffffff" stroke="#475569" stroke-width="2.2"/>
          <ellipse cx="78" cy="26" rx="34" ry="11" fill="url(#${u}a)" stroke="#334155" stroke-width="2"/>
          <path d="M44 41 C44 47.6 59.2 53 78 53 C96.8 53 112 47.6 112 41" stroke="#94a3b8" stroke-width="2"/>
          <path d="M44 55 C44 61.6 59.2 67 78 67 C96.8 67 112 61.6 112 55" stroke="#cbd5e1" stroke-width="2"/>
          <!-- Status LED dots -->
          <circle cx="98" cy="45" r="2.6" fill="#10b981"/>
          <circle cx="98" cy="59" r="2.6" fill="#38bdf8"/>
          <!-- Linked key emblem badge -->
          <circle cx="114" cy="66" r="13" fill="#0f172a" stroke="#ffffff" stroke-width="2.2"/>
          <circle cx="111" cy="66" r="3.4" stroke="#38bdf8" stroke-width="2"/>
          <path d="M114.5 66 H121 M119 66 V69" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>`;
  }
  if (t === 'Computer Networking Client-Server') {
    return `
      <div class="proj-thumb pt-sky">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="48" y1="30" x2="108" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="100%" stop-color="#8b5cf6"/>
            </linearGradient>
          </defs>
          <!-- Left Client Node -->
          <rect x="16" y="24" width="38" height="48" rx="12" fill="#ffffff" stroke="#93c5fd" stroke-width="1.8"/>
          <rect x="24" y="34" width="22" height="14" rx="4" fill="#e0f2fe"/>
          <circle cx="28" cy="58" r="2.6" fill="#0284c7"/>
          <rect x="34" y="56.5" width="12" height="3" rx="1.5" fill="#93c5fd"/>
          <!-- Right Server Node -->
          <rect x="102" y="24" width="38" height="48" rx="12" fill="#ffffff" stroke="#a5b4fc" stroke-width="1.8"/>
          <rect x="110" y="34" width="22" height="6" rx="3" fill="#ede9fe"/>
          <rect x="110" y="44" width="22" height="6" rx="3" fill="#e0e7ff"/>
          <circle cx="114" cy="58" r="2.6" fill="#10b981"/>
          <rect x="120" y="56.5" width="12" height="3" rx="1.5" fill="#a5b4fc"/>
          <!-- Bidirectional glowing packet arcs -->
          <path d="M58 38 Q78 24 98 38" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M93 33 L98 38 L92 40" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M98 58 Q78 72 58 58" stroke="#8b5cf6" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M63 63 L58 58 L64 56" stroke="#8b5cf6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Central packet diamond -->
          <rect x="73" y="43" width="10" height="10" rx="3" transform="rotate(45 78 48)" fill="url(#${u}a)"/>
        </svg>
      </div>`;
  }
  if (t === 'Smart Resume Booth Prototype') {
    return `
      <div class="proj-thumb pt-amber">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="48" y1="12" x2="108" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#d97706"/>
            </linearGradient>
          </defs>
          <!-- Architectural smart booth silhouette -->
          <rect x="44" y="10" width="68" height="76" rx="18" fill="#ffffff" stroke="url(#${u}a)" stroke-width="2.4"/>
          <!-- Glowing screen frame -->
          <rect x="54" y="20" width="48" height="32" rx="9" fill="#fef3c7" stroke="#fbbf24" stroke-width="1.4"/>
          <!-- Avatar + resume lines on screen -->
          <circle cx="67" cy="36" r="6" fill="#f59e0b"/>
          <rect x="77" y="31" width="18" height="3.5" rx="1.75" fill="#b45309"/>
          <rect x="77" y="38" width="13" height="3" rx="1.5" fill="#d97706"/>
          <!-- Scan glow line -->
          <line x1="56" y1="62" x2="100" y2="62" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round"/>
          <rect x="64" y="70" width="28" height="5" rx="2.5" fill="#fde68a"/>
          <!-- Spark badge -->
          <circle cx="110" cy="24" r="10" fill="#ea580c" stroke="#ffffff" stroke-width="2"/>
          <path d="M110 19 L111.4 22.6 L115 24 L111.4 25.4 L110 29 L108.6 25.4 L105 24 L108.6 22.6 Z" fill="#ffffff"/>
        </svg>
      </div>`;
  }
  if (t === '360° VR Employee Training Platform') {
    return `
      <div class="proj-thumb pt-violet">
        <svg class="proj-logo-svg" viewBox="0 0 156 96" fill="none">
          <defs>
            <linearGradient id="${u}a" x1="36" y1="24" x2="120" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="50%" stop-color="#8b5cf6"/>
              <stop offset="100%" stop-color="#ec4899"/>
            </linearGradient>
          </defs>
          <!-- 360 orbital ring behind visor -->
          <ellipse cx="78" cy="50" rx="58" ry="20" transform="rotate(-10 78 50)" stroke="#a78bfa" stroke-width="2" stroke-dasharray="6 4"/>
          <!-- Sculpted pastel-white VR visor with gradient rim -->
          <path d="M36 42 C36 30 46 24 60 24 H96 C110 24 120 30 120 42 V54 C120 65 112 72 100 72 C92 72 87 68 83 62 C80.5 58.5 75.5 58.5 73 62 C69 68 64 72 56 72 C44 72 36 65 36 54 Z" fill="#ffffff" stroke="url(#${u}a)" stroke-width="3"/>
          <!-- Soft glowing inner visor reflection -->
          <path d="M48 40 C54 34 64 33 78 33 C92 33 102 34 108 40" stroke="#8b5cf6" stroke-opacity="0.65" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="58" cy="49" r="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
          <circle cx="98" cy="49" r="5" fill="#fae8ff" stroke="#a855f7" stroke-width="1.8"/>
          <!-- Orbit satellite glint -->
          <circle cx="132" cy="40" r="4.5" fill="#ec4899"/>
        </svg>
      </div>`;
  }

  const palettes = ['pt-slate', 'pt-amber', 'pt-mint', 'pt-rose', 'pt-sky', 'pt-sunset'];
  return `
    <div class="proj-thumb ${palettes[idx % palettes.length]}">
      <div class="proj-thumb-stat">
        <strong>${p.year}</strong>
        <span>${p.tags[0] || 'Project'}</span>
      </div>
    </div>`;
}
