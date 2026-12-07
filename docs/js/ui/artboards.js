/* ==========================================================================
   Full-bleed flagship artboards (Carousel big tabs, Fidget rail tiles and
   case-study fallback visuals) for the 4 featured projects
   ========================================================================== */

export function renderArtboard(p) {
  const id = p.id;

  if (id === 'quizlet-ai') {
    return `
      <div class="artboard ab-quizlet">
        <div class="ab-quizlet-clouds" aria-hidden="true"></div>
        <div class="showcase-pill">
          <span class="showcase-pill-icon" style="background:#eef2ff;color:#4f46e5;">Q</span>
          <span>
            <span class="showcase-pill-title">${p.pillTagline}</span>
            <span class="showcase-pill-sub">${p.pillAction} &rarr;</span>
          </span>
        </div>
        <div class="ab-qz-app">
          <aside class="ab-qz-side">
            <div class="ab-qz-user">
              <span class="ab-qz-avatar">DH</span>
              <span>Quizlet AI</span>
            </div>
            <div class="ab-qz-nav active"><span class="ab-qz-dot" style="background:#4f46e5"></span>Written Grading</div>
            <div class="ab-qz-nav"><span class="ab-qz-dot" style="background:#10b981"></span>Latency &amp; Scale</div>
            <div class="ab-qz-nav"><span class="ab-qz-dot" style="background:#f59e0b"></span>MCQ Quality Judge</div>
            <div class="ab-qz-nav"><span class="ab-qz-dot" style="background:#ec4899"></span>Diagram Cards</div>
            <div class="ab-qz-nav"><span class="ab-qz-dot" style="background:#0ea5e9"></span>Search Relevance</div>
            <div class="ab-qz-nav" style="margin-top:auto;font-family:var(--font-mono);font-size:11px;color:#94a3b8;">60M+ students</div>
          </aside>
          <div class="ab-qz-main">
            <div class="ab-qz-heading">
              <h3>Written Grading · V5</h3>
              <span class="ab-qz-chip">+33% κ · 68ms</span>
            </div>
            <div class="ab-qz-rows">
              <div class="ab-qz-row">
                <strong>ATP Synthase</strong>
                <span class="muted">"Protons flow down the gradient through the rotor to phosphorylate ADP"</span>
                <span class="ab-qz-pill green">&#10003; Correct · 49ms</span>
              </div>
              <div class="ab-qz-row">
                <strong>Self-Hosted GPU Eval</strong>
                <span class="muted">Benchmarked quantized 32B models at 100 RPS real peak load</span>
                <span class="ab-qz-pill">68ms p95</span>
              </div>
              <div class="ab-qz-row">
                <strong>Event-Loop Fix</strong>
                <span class="muted">Replaced blocking Pydantic serialization with raw passthrough</span>
                <span class="ab-qz-pill green">&gt;50% faster</span>
              </div>
              <div class="ab-qz-row">
                <strong>MCQ Distractor Study</strong>
                <span class="muted">Evaluated 5,200+ AI distractors across 9 generation sources</span>
                <span class="ab-qz-pill amber">+228M terms/mo</span>
              </div>
              <div class="ab-qz-row">
                <strong>Diagram Flashcards</strong>
                <span class="muted">Unlocked multi-sided diagram questions across study generators</span>
                <span class="ab-qz-pill">Shipped</span>
              </div>
              <div class="ab-qz-row">
                <strong>Search Ranking</strong>
                <span class="muted">Analyzed terabytes of learner search sessions for ranking gains</span>
                <span class="ab-qz-pill green">+20% relevance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (id === 'coach-rules') {
    return `
      <div class="artboard ab-coach">
        <div class="showcase-pill">
          <span class="showcase-pill-icon" style="background:#d1fae5;color:#065f46;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="12 7.5 16 10.4 14.5 15 9.5 15 8 10.4" fill="currentColor" fill-opacity="0.2"/></svg>
          </span>
          <span>
            <span class="showcase-pill-title">${p.pillTagline}</span>
            <span class="showcase-pill-sub">${p.pillAction} &rarr;</span>
          </span>
        </div>

        <div class="ab-coach-trio">
          <!-- Left floating panel -->
          <div class="ab-coach-sidecard left">
            <div style="font-family:var(--font-mono);font-size:10.5px;color:#0f766e;margin-bottom:8px;">VISION WORKER · 10HZ</div>
            <div style="font-size:15px;font-weight:600;margin-bottom:6px;">Tracking Pipeline</div>
            <div class="ab-mini-list">
              <div class="ab-mini-row"><span>YOLOv8n + Pose</span><span class="ab-mini-pill">ONNX</span></div>
              <div class="ab-mini-row"><span>BoT-SORT ReID</span><span class="ab-mini-pill">Active</span></div>
              <div class="ab-mini-row"><span>SigLIP Kits</span><span class="ab-mini-pill">2 teams</span></div>
              <div class="ab-mini-row"><span>29-pt Homography</span><span class="ab-mini-pill">Pitch XY</span></div>
            </div>
          </div>

          <!-- Hero center screen -->
          <div class="ab-coach-center">
            <div class="ab-coach-bar">
              <span>Clip · 00:42</span>
              <span style="font-family:var(--font-mono);font-size:10px;color:#059669;background:#dcfce7;padding:2px 8px;border-radius:999px;font-weight:600;">2D + 3D</span>
            </div>
            <div class="ab-coach-pitch">
              <svg viewBox="0 0 340 200" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block;">
                <rect x="6" y="6" width="328" height="188" rx="14" stroke="#6ee7b7" stroke-opacity="0.4" stroke-width="1.4"/>
                <line x1="170" y1="6" x2="170" y2="194" stroke="#a7f3d0" stroke-opacity="0.35" stroke-width="1.2"/>
                <circle cx="170" cy="100" r="30" stroke="#a7f3d0" stroke-opacity="0.35" stroke-width="1.2"/>
                <rect x="6" y="54" width="42" height="92" stroke="#a7f3d0" stroke-opacity="0.35" stroke-width="1.2"/>
                <rect x="292" y="54" width="42" height="92" stroke="#a7f3d0" stroke-opacity="0.35" stroke-width="1.2"/>
                <polygon points="148,48 250,36 274,116 184,142" fill="#34d399" fill-opacity="0.18" stroke="#6ee7b7" stroke-dasharray="4 4"/>
                <path class="pass-line" d="M88 128 Q 150 78 220 66" stroke="#fde047" stroke-width="2.4" stroke-dasharray="6 6" stroke-linecap="round"/>
                <path class="pass-line" d="M220 66 Q 252 94 264 124" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="6 6" stroke-linecap="round"/>
                <circle cx="88" cy="128" r="9.5" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
                <circle cx="220" cy="66" r="16" fill="#e879f9" fill-opacity="0.28" stroke="#f0abfc" stroke-width="1.3"/>
                <circle cx="220" cy="66" r="10" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
                <circle cx="264" cy="124" r="9.5" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
                <circle cx="178" cy="92" r="9" fill="#fb7185" stroke="#fff" stroke-width="1.8"/>
                <circle cx="238" cy="138" r="9" fill="#fb7185" stroke="#fff" stroke-width="1.8"/>
                <circle cx="146" cy="94" r="5" fill="#fde047" stroke="#064e3b" stroke-width="1.4"/>
              </svg>
            </div>
            <div class="ab-coach-headline">Honest Match Telemetry &amp; 3D Player Pose</div>
            <p class="ab-coach-copy">Every track, tactical rule, and SOMA-X 3D body fit carries explicit provenance. No hallucinated stats when a detector misses.</p>
          </div>

          <!-- Right floating panel -->
          <div class="ab-coach-sidecard right">
            <div style="font-family:var(--font-mono);font-size:10.5px;color:#9333ea;margin-bottom:8px;">3D FIELD · MOTIONBRICKS</div>
            <div style="font-size:15px;font-weight:600;margin-bottom:6px;">SOMA-X Skeleton Fit</div>
            <div class="ab-mini-list">
              <div class="ab-mini-row"><span>H-10 Body Pose</span><span class="ab-mini-pill" style="background:#fae8ff;color:#86198f;">14.2mm</span></div>
              <div class="ab-mini-row"><span>Pressing Compactness</span><span class="ab-mini-pill" style="background:#dcfce7;color:#166534;">High</span></div>
              <div class="ab-mini-row"><span>Passing Lane #2</span><span class="ab-mini-pill">Open</span></div>
              <div class="ab-mini-row"><span>Source Check</span><span class="ab-mini-pill">rules</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (id === 'agent-office') {
    return `
      <div class="artboard ab-office">
        <div class="showcase-pill">
          <span class="showcase-pill-icon" style="background:#ede9fe;color:#5b21b6;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 3 21 8 12 13 3 8"/><polyline points="3 13 12 18 21 13"/><polyline points="3 17.5 12 22 21 17.5"/></svg>
          </span>
          <span>
            <span class="showcase-pill-title">${p.pillTagline}</span>
            <span class="showcase-pill-sub">${p.pillAction} &rarr;</span>
          </span>
        </div>

        <div class="ab-office-frame">
          <div class="ab-office-canvas">
            <div class="ab-office-hud" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-family:var(--font-mono);font-size:10.5px;color:#4338ca;background:#e0e7ff;padding:4px 10px;border-radius:999px;font-weight:600;white-space:nowrap;">● 4F Huddle</span>
              <span style="font-family:var(--font-mono);font-size:10.5px;color:#64748b;white-space:nowrap;">1F–4F</span>
            </div>
            <svg viewBox="0 0 360 270" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;flex:1;min-height:0;">
              <ellipse cx="180" cy="242" rx="134" ry="20" fill="#6366f1" opacity="0.14"/>
              <!-- 1F -->
              <polygon points="180,174 304,209 180,244 56,209" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
              <polygon points="56,158 180,123 180,174 56,209" fill="#e2e8f0" stroke="#cbd5e1"/>
              <polygon points="180,123 304,158 304,209 180,174" fill="#f1f5f9" stroke="#cbd5e1"/>
              <polygon points="94,202 132,191 144,199 106,210" fill="#fb923c"/>
              <circle cx="117" cy="193" r="6.5" fill="#1e293b"/>
              <!-- 2F -->
              <polygon points="180,120 304,155 180,190 56,155" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
              <polygon points="56,104 180,69 180,120 56,155" fill="#dbeafe" stroke="#bfdbfe"/>
              <polygon points="180,69 304,104 304,155 180,120" fill="#eff6ff" stroke="#bfdbfe"/>
              <polygon points="98,144 134,134 150,141 114,151" fill="#e2e8f0" stroke="#cbd5e1"/>
              <rect x="114" y="126" width="15" height="10" rx="2.5" fill="#6366f1"/>
              <circle cx="106" cy="136" r="6.5" fill="#ec4899"/>
              <polygon points="204,138 240,148 224,156 188,146" fill="#e2e8f0" stroke="#cbd5e1"/>
              <rect x="211" y="130" width="15" height="10" rx="2.5" fill="#0ea5e9"/>
              <circle cx="229" cy="143" r="6.5" fill="#10b981"/>
              <!-- 4F -->
              <polygon points="180,64 304,99 180,134 56,99" fill="#ffffff" stroke="#818cf8" stroke-width="1.4"/>
              <polygon points="56,48 180,13 180,64 56,99" fill="#e0e7ff" stroke="#c7d2fe"/>
              <polygon points="180,13 304,48 304,99 180,64" fill="#eef2ff" stroke="#c7d2fe"/>
              <polygon points="94,45 156,28 156,56 94,73" fill="#ffffff" stroke="#a5b4fc" stroke-width="1.2"/>
              <line x1="102" y1="51" x2="144" y2="39" stroke="#6366f1" stroke-width="2.6" stroke-linecap="round"/>
              <line x1="102" y1="59" x2="136" y2="49" stroke="#0ea5e9" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="102" y1="65" x2="128" y2="58" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
              <!-- Animated Elevator -->
              <rect x="169" y="30" width="22" height="184" rx="6" fill="#6366f1" fill-opacity="0.12" stroke="#818cf8" stroke-opacity="0.5"/>
              <g class="elev-cab">
                <rect x="172" y="148" width="16" height="24" rx="4" fill="#6366f1"/>
                <circle cx="180" cy="158" r="3" fill="#fde047"/>
              </g>
              <circle cx="130" cy="92" r="7.5" fill="#f97316"/>
              <circle cx="150" cy="98" r="7.5" fill="#0ea5e9"/>
              <circle cx="212" cy="94" r="7.5" fill="#8b5cf6"/>
              <g transform="translate(216, 40)">
                <rect width="88" height="24" rx="12" fill="#fef08a" stroke="#eab308" stroke-opacity="0.4"/>
                <text x="12" y="15.5" fill="#713f12" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="9.5" font-weight="600">! Approve PR</text>
              </g>
            </svg>
          </div>
          <aside class="ab-office-feed">
            <div class="ab-feed-title">Live Office Feed</div>
            <div class="ab-feed-item approval">
              <strong>Waiting on you · Lead</strong>
              Approve architecture decision D-14 before agents ship PR #204.
            </div>
            <div class="ab-feed-item">
              <strong>4F Huddle · 3 agents</strong>
              Whiteboard plan locked with 2 matching ballots.
            </div>
            <div class="ab-feed-item">
              <strong>2F Build · Elevator</strong>
              Reviewer riding down to 1F coffee bar after CI went green.
            </div>
            <div class="ab-feed-item">
              <strong>Auto-Camera</strong>
              Following active speaker · Denver daylight mode.
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  // fieldwork (bold coral-orange stepped workspace like Skiff!)
  return `
    <div class="artboard ab-fieldwork">
      <div class="showcase-pill pill-left">
        <span class="showcase-pill-icon" style="background:#ffedd5;color:#c2410c;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="13" width="4" height="7" rx="1.5" fill="currentColor" fill-opacity="0.45"/><rect x="10" y="9" width="4" height="11" rx="1.5" fill="currentColor" fill-opacity="0.72"/><rect x="16" y="4" width="4" height="16" rx="1.5" fill="currentColor"/></svg>
        </span>
        <span>
          <span class="showcase-pill-title">${p.pillTagline}</span>
          <span class="showcase-pill-sub">${p.pillAction} &rarr;</span>
        </span>
      </div>

      <div class="ab-fw-step1">
        <div class="ab-fw-toolbar">
          <span class="ab-fw-toolbar-title">Fieldwork <span class="ab-fw-toolbar-sub">· Research &amp; Pilot</span></span>
          <div class="ab-fw-toolbar-btns">
            <span class="ab-fw-btn">Notebook</span>
            <span class="ab-fw-btn dark">9 Chapters</span>
          </div>
        </div>
        <div class="ab-fw-tiles">
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t1">
              <div class="fw-thumb-top">
                <span class="fw-thumb-pill amber">State Filings</span>
                <span class="fw-thumb-dot" style="background:#f97316;"></span>
              </div>
              <svg class="fw-thumb-svg" viewBox="0 0 120 48" fill="none">
                <rect x="6" y="28" width="12" height="16" rx="4" fill="#fde68a"/>
                <rect x="24" y="22" width="12" height="22" rx="4" fill="#fdba74"/>
                <rect x="42" y="14" width="12" height="30" rx="4" fill="#fb923c"/>
                <rect x="60" y="9" width="12" height="35" rx="4" fill="#ea580c"/>
                <rect x="78" y="19" width="12" height="25" rx="4" fill="#fed7aa"/>
                <rect x="96" y="12" width="12" height="32" rx="4" fill="#f97316"/>
                <path d="M12 24 Q44 6 66 7 T102 10" stroke="#9a3412" stroke-width="1.8" stroke-dasharray="3 3" stroke-linecap="round"/>
                <circle cx="102" cy="10" r="3" fill="#ffffff" stroke="#9a3412" stroke-width="1.8"/>
              </svg>
            </div>
            <strong>Market Explorer</strong>
            <span>2024 – 2026 series</span>
          </div>
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t2">
              <div class="fw-thumb-top">
                <span class="fw-thumb-pill indigo">Opt-in</span>
                <span class="fw-mini-toggle" aria-hidden="true"><i></i></span>
              </div>
              <div class="fw-mini-ui">
                <div class="fw-mini-ui-title">Your record</div>
                <div class="fw-mini-ui-bar"><i style="width:74%;"></i></div>
              </div>
            </div>
            <strong>Pilot Prototype</strong>
            <span>Phone + Desktop</span>
          </div>
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t3">
              <span class="fw-thumb-pill indigo" style="align-self:flex-start;">12 Rolling</span>
              <svg viewBox="0 0 120 52" fill="none" style="width:100%;">
                <path d="M4 42 L26 30 L48 34 L72 18 L96 22 L116 8" stroke="#4f46e5" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M4 44 L26 38 L48 39 L72 30 L96 32 L116 24" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 4"/>
              </svg>
            </div>
            <strong>Forecast Eval</strong>
            <span>MAE vs baselines</span>
          </div>
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t7">
              <span class="fw-thumb-pill sky" style="align-self:flex-start;">Reproducible</span>
              <div class="fw-mini-ui" style="font-size:9.5px;line-height:1.45;color:#334155;">
                r = pearson(x, y)<br>
                diff = yoy(series)
              </div>
            </div>
            <strong>Live Notebook</strong>
            <span>JS + Python</span>
          </div>
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t5">
              <span style="font-family:var(--font-mono);font-size:9px;color:#be185d;">GUARDRAILS</span>
              <div style="font-size:12px;font-weight:600;color:#831843;">Auto-pause personalization for at-risk accounts</div>
            </div>
            <strong>Safety Rules</strong>
            <span>Ethical design</span>
          </div>
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t6">
              <span style="font-family:var(--font-mono);font-size:9px;color:#065f46;">CALENDAR</span>
              <div style="font-size:12px;font-weight:600;color:#064e3b;">Matched league game-day &amp; event spikes</div>
            </div>
            <strong>League Splits</strong>
            <span>Event benchmarks</span>
          </div>
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t4">
              <span style="font-family:var(--font-mono);font-size:9px;color:#64748b;">9 PERSONAS</span>
              <div style="font-size:12px;font-weight:600;color:#1e293b;">Walkthrough with linked speaker notes</div>
            </div>
            <strong>Demo Deck</strong>
            <span>3 concept skins</span>
          </div>
          <div class="ab-fw-card">
            <div class="ab-fw-thumb t8">
              <span style="font-family:var(--font-mono);font-size:9px;color:#b45309;">SOURCES</span>
              <div style="font-size:12px;font-weight:600;color:#78350f;">Primary state filings &amp; CSV pilot analyzer</div>
            </div>
            <strong>Source Register</strong>
            <span>Zero API keys</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
