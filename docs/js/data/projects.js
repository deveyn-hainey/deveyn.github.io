/* ==========================================================================
   Project data: single source of truth for case studies & the project index
   - FEATURED_PROJECTS: 4 flagship case studies (Carousel tabs + Fidget rail)
   - EXTRA_CASE_STUDIES: 7 additional dedicated case studies
   - ALL_CASE_STUDIES: all 11 case studies, in "Next project" order
   - ALL_PROJECTS: the full 22-project index (Projects window & full page)
   ========================================================================== */

export const FEATURED_PROJECTS = [
  {
    id: 'quizlet-ai',
    navLabel: 'Quizlet AI',
    title: 'Quizlet AI Grading & Systems',
    pillTagline: 'Scaling AI grading & study speed for 60M+ students',
    pillAction: 'View Quizlet AI',
    subtitle: 'Production ML · Latency · Evaluation',
    heroBg: 'linear-gradient(145deg, #2563eb 0%, #4f46e5 55%, #6366f1 100%)',
    heroFg: '#ffffff',
    heroTag: 'Production ML Engineering · Quizlet',
    heroHeadline: 'Scaling fair AI grading and fast study loops for 60M+ students',
    heroSub: 'Three years progressing from Data Science Research Assistant to AI & ML Engineer, pairing statistical evaluation with production GPU serving and latency engineering.',
    meta: [
      ['Role', 'Engineer, AI & ML (previously ML Associate & Data Science Research Assistant)'],
      ['Timeline', 'June 2023 – 2026'],
      ['Focus Areas', 'LLM Serving & Quantization, Latency Profiling, LLM-as-Judge Evaluation, Product Analytics'],
      ['Scale', '60M+ monthly learners · 100+ RPS peak grading traffic · 373M terms/month']
    ],
    links: [],
    shots: [
      { type: 'video', src: 'assets/shots/demo-quizlet-grading-1.mp4', poster: 'assets/shots/demo-quizlet-grading-1-poster.jpg', cap: 'Instant free-text AI written answer grading in Quizlet Learn' },
      { type: 'video', src: 'assets/shots/demo-quizlet-grading-2.mp4', poster: 'assets/shots/demo-quizlet-grading-2-poster.jpg', cap: 'Smart grading feedback & relaxed grading evaluation in a full Learn session' }
    ],
    metrics: [
      { val: 'κ 0.44 → 0.58', lbl: '+33% relative grading accuracy' },
      { val: '68ms p95', lbl: 'Self-hosted GPU grading latency' },
      { val: '>50% Faster', lbl: 'Large-set inference optimization' },
      { val: '+228M/mo', lbl: 'Terms eligible for higher-quality AI' }
    ],
    sections: [
      {
        id: 'grading',
        toc: 'AI Grading Platform',
        heading: 'Validating a next-generation self-hosted grading architecture',
        paragraphs: [
          'When students type free-text answers in Learn, grading has to be both fast enough to feel instant and nuanced enough to recognize a paraphrased correct answer. When a hosted API dependency became unavailable, I owned the end-to-end validation to self-host a replacement grading model on cloud GPUs.',
          'I benchmarked quantized 32B and smaller dense/MoE candidates across multiple GPU classes against real production traffic patterns, combining Poisson arrival testing with 30-day variance-to-mean traffic analysis. The recommended architecture lifted grading agreement from <strong>Cohen\'s κ 0.44 to 0.58</strong> (+33% relative) while comfortably holding sub-100ms p95 latency at peak load.'
        ]
      },
      {
        id: 'latency',
        toc: 'Performance Engineering',
        heading: 'Unblocking the event loop on a 60M-user study service',
        paragraphs: [
          'As adaptive study migrated to server-driven question generation, tail latency spikes began queuing fast requests behind large study sets. Using APM traces and Python profiling, I isolated CPU-bound deserialization and redundant Pydantic validation blocking the asyncio event loop.',
          'Replacing heavy object re-materialization with a lightweight raw-payload passthrough path cut large-set latency by <strong>over 50%</strong> in benchmarks and sharply reduced event-loop lag across production traffic.'
        ]
      },
      {
        id: 'quality',
        toc: 'AI Quality & Product',
        heading: 'Measuring what actually helps students learn',
        paragraphs: [
          'Shipping AI features only counts when quality holds up for real learners. I evaluated <strong>5,200+ production multiple-choice distractors</strong> across nine generation sources using a fine-tuned LLM judge and BigQuery retention data, proving that expanding eligibility thresholds delivered +11pp to +40pp quality uplifts across answer lengths and unlocked <strong>+228M terms per month</strong>.',
          'Alongside evaluation, I unlocked diagram flashcard support across question generators, improved search relevance by <strong>+20%</strong>, and established a cross-team ML source-of-truth practice adopted across major AI product launches.'
        ]
      }
    ]
  },
  {
    id: 'coach-rules',
    navLabel: 'Coach Rules',
    title: 'Coach Rules & SoccerVision',
    pillTagline: 'Turning raw match footage into honest 2D & 3D tactics',
    pillAction: 'View Coach Rules',
    subtitle: 'Computer Vision · 2D/3D Tactics',
    heroBg: 'linear-gradient(150deg, #064e3b 0%, #0f766e 52%, #0c4a6e 100%)',
    heroFg: '#ecfdf5',
    heroTag: 'Computer Vision & Sports AI · 2026',
    heroHeadline: 'Turning raw match footage into honest tactical intelligence',
    heroSub: 'From SoccerVision Analytics to Coach Rules: a decoupled vision pipeline and synchronized 2D chalkboard + 3D field workbench built for real coaches and analysts.',
    meta: [
      ['Role', 'Creator, ML & Full-Stack Engineering'],
      ['Timeline', 'Mid – Late 2026'],
      ['Stack', 'Python, FastAPI, Ultralytics YOLO, ONNX Runtime, React, TypeScript, Next.js, Three.js, NVIDIA MotionBricks & 3D Body-Pose'],
      ['Repository', 'Open-source vision pipeline & match dashboard on GitHub']
    ],
    links: [
      { label: 'View SoccerVision on GitHub', href: 'https://github.com/deveyn-hainey/analysis', primary: true }
    ],
    shots: [
      { src: 'assets/shots/shot-soccer-dashboard.jpg', cap: 'Match Analysis Dashboard: live pitch tracking, event timeline, action stats, and team comparison' },
      { src: 'assets/shots/shot-soccer-report.jpg', cap: 'Vision AI Match Summary: calibrated expected goals, possession, and outcome profile' },
      { src: 'assets/shots/shot-soccer-network.jpg', cap: 'Tactical Frame & Pass Network: live formation shape alongside average positions and links' }
    ],
    metrics: [
      { val: '10 Hz', lbl: 'Dense player & ball tracking' },
      { val: '2D + 3D', lbl: 'Synchronized tactical timeline' },
      { val: '100% Honest', lbl: 'Explicit provenance on every output' }
    ],
    sections: [
      {
        id: 'intro',
        toc: 'Introduction',
        heading: 'Separating dense geometry from language reasoning',
        paragraphs: [
          'Vision-language models are great at describing a single frame in plain English, but tactical soccer analysis requires consistent player identities and true pitch geometry across hundreds of frames. A single camera pan or overlapping sprint breaks naive frame-by-frame prompting.',
          'I started with <strong>SoccerVision Analytics</strong>, splitting the system into a lightweight Next.js coaching dashboard and a dedicated Python computer-vision worker using YOLO detection, BoT-SORT with appearance ReID, SigLIP kit-color clustering, and 29-keypoint pitch homography.'
        ]
      },
      {
        id: 'evolution',
        toc: 'Coach Rules 2D/3D',
        heading: 'Evolving into a synchronized 2D board and 3D field',
        paragraphs: [
          'Building on those lessons, I created <strong>Coach Rules</strong>: a dual-view coaching workbench where a 2D tactical chalkboard (passing lanes, pressing zones, Laws of the Game checks) stays frame-locked with a 3D Three.js pitch.',
          'In video mode, YOLOv8n and YOLO11s-pose run locally via ONNX Runtime, feeding ground paths into NVIDIA MotionBricks locomotion and optional 3D Body-Pose skeleton fitting onto SOMA-X body meshes. In chalkboard mode, coaches can prompt tactical scenarios in natural language and step through animated plays.'
        ],
        bullets: [
          '<strong>Zero fake metrics:</strong> Every API response carries an explicit source provenance label (tracker, rules engine, 3D pose fit, or template). If a model cannot run, the UI says so honestly instead of fabricating numbers.',
          '<strong>Async job visibility:</strong> Long video passes report live stage progress (calibrating, tracking, postprocessing) with per-frame heartbeats so stalls are surfaced immediately.',
          '<strong>Multi-sport rebuild:</strong> Later refactored the combined platform into a clean-room, sport-agnostic architecture with plugin boundaries for future sports.'
        ]
      },
      {
        id: 'takeaways',
        toc: 'Engineering Lessons',
        heading: 'Honest systems earn trust faster than flashy demos',
        paragraphs: [
          'Working on non-broadcast match clips made one engineering truth unmistakable: detector recall and transparent failure modes matter far more than slick overlays. Designing an honesty check directly into CI kept every feature grounded in real measurements.'
        ]
      }
    ]
  },
  {
    id: 'agent-office',
    navLabel: 'Agent Office',
    title: 'Agent Office',
    pillTagline: 'Giving an autonomous AI agent team a 4-floor studio',
    pillAction: 'View Agent Office',
    subtitle: '3D Isometric AI Simulation · Three.js',
    heroBg: 'linear-gradient(145deg, #1e293b 0%, #312e81 55%, #4338ca 100%)',
    heroFg: '#f8fafc',
    heroTag: 'Interactive 3D Simulation · 2026',
    heroHeadline: 'Giving an AI agent team a place to live and work',
    heroSub: 'A browser-native multi-floor isometric cutaway office built in Three.js where autonomous agents walk, huddle at whiteboards, vote on decisions, and queue human approvals.',
    meta: [
      ['Role', 'Creator, Design & Engineering'],
      ['Timeline', 'Late 2026'],
      ['Stack', 'Three.js, Vanilla JS, Pathfinding, Isometric Camera Director, Static Web'],
      ['Highlights', 'Zero build step, 4 navigable floors, scripted replay + ambient office life']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-agent-office.jpg', cap: '4-floor cutaway isometric 3D office with Strategy, Review, Build/Ops, and Lobby floors' },
      { src: 'assets/shots/shot-agent-office-demo.jpg', cap: 'Demo Mode zoomed into 4F Strategy with active pathfinding, whiteboard, and live activity feed' }
    ],
    metrics: [
      { val: '4 Floors', lbl: 'Cutaway isometric building' },
      { val: '0 Build', lbl: 'Pure static ES modules + Three.js' },
      { val: 'Auto-Cam', lbl: 'Smart director camera follow' }
    ],
    sections: [
      {
        id: 'intro',
        toc: 'Introduction',
        heading: 'Making multi-agent workflows legible at a glance',
        paragraphs: [
          'Most AI agent interfaces look like scrolling terminal logs. When five or six specialized agents are planning, reviewing code, and waiting on human sign-off at the same time, raw logs hide the rhythm of the work.',
          'Agent Office reframes a multi-agent engineering team as a <strong>four-story cutaway office building</strong> you can pan, zoom, and inspect in real time. Agents navigate rooms with pathfinding, share an elevator car between floors, gather at the 4F whiteboard during planning huddles, grab coffee, and flag you with an approval indicator when a decision needs your sign-off.'
        ]
      },
      {
        id: 'interaction',
        toc: 'World & Controls',
        heading: 'Ambient life meets hands-free demo choreography',
        paragraphs: [
          'Opening the app drops you into live ambient office routines with Denver-time daylighting, water-cooler banter, naps on the lobby sofa, and hourly standups. Flipping on <strong>Demo Mode</strong> launches a full multi-chapter scenario replay complete with a timeline scrubber, speed controls (1x, 2x, 4x), and an auto-following camera director that yields control the second you touch the mouse.',
          'Clicking any agent opens a focused desk view with their task binder, live status, and a command box. Double-clicking the 4F whiteboard opens an X-Ray project map connecting tasks, owners, and pull requests.'
        ],
        bullets: [
          '<strong>Spatial state cues:</strong> Yellow approval badges pull you straight to pending decisions in the "Waiting on me" queue, while ballot popups visualize consensus votes on architecture decisions.',
          '<strong>Full keyboard and touch ergonomics:</strong> Quick-jump keys for floors 1F through 4F, clean view toggle, project map, chat drawer, and scrubber navigation.',
          '<strong>Lightweight architecture:</strong> Runs directly in any browser with zero npm build pipeline, keeping startup instant and scenario replays completely self-contained.'
        ]
      },
      {
        id: 'takeaways',
        toc: 'Takeaways',
        heading: 'What it taught me about agent UX',
        paragraphs: [
          'Spatial metaphors change how quickly people understand parallel AI work. Instead of reading 200 lines of trace output to figure out who is blocked, a single glance at who is standing by the whiteboard versus waiting at a desk tells the whole story.'
        ]
      }
    ]
  },
  {
    id: 'fieldwork',
    navLabel: 'Fieldwork',
    title: 'Fieldwork',
    pillTagline: 'Honest personalization backed by public market evidence',
    pillAction: 'View Fieldwork',
    subtitle: 'Personalization Research · Data Product',
    heroBg: 'linear-gradient(150deg, #9a3412 0%, #ea580c 52%, #f59e0b 100%)',
    heroFg: '#fffbeb',
    heroTag: 'Applied Research & Product Prototype · 2026',
    heroHeadline: 'Designing honest personalization backed by public market evidence',
    heroSub: 'A decision dashboard and reproducible research study asking when wagering behavior shifts, how calendar patterns shape volume, and how to test fan-first personalization responsibly.',
    meta: [
      ['Role', 'Researcher, Product Designer & Engineer'],
      ['Timeline', 'Late 2026'],
      ['Stack', 'JavaScript, Interactive Notebooks, Jupyter / Python, Multi-State Regulatory Filings, Static Web'],
      ['Deliverables', '9-chapter interactive demo, multi-state market explorer, forecast benchmark, pilot protocol']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-fieldwork-demo.jpg', cap: 'Interactive Before & After opt-in personalization prototype across phone and desktop personas' },
      { src: 'assets/shots/shot-fieldwork-study.jpg', cap: 'Study & evidence dashboard pairing key findings with multi-state public market filings' }
    ],
    metrics: [
      { val: '9 Chapters', lbl: 'Interactive prototype walkthrough' },
      { val: '12 Rolling', lbl: 'Forecast horizons vs. baselines' },
      { val: 'Zero Keys', lbl: 'Runs offline with public snapshot' }
    ],
    sections: [
      {
        id: 'intro',
        toc: 'The Question',
        heading: 'Connecting macro filings to ethical product decisions',
        paragraphs: [
          'Personalization in consumer sports products often optimizes blindly for short-term clicks. Fieldwork takes a more disciplined approach: start with multi-state public regulatory filings, measure real seasonal and league-driven demand patterns, and design a product pilot judged on whether users actually understand their own outcomes.',
          'The core recommendation is an opt-in <strong>"Your record"</strong> experience layered on top of a baseline <strong>"Your teams"</strong> feed, paired with clear guardrails that switch personalization off for at-risk accounts and evaluate success on honest comprehension rather than raw handle.'
        ]
      },
      {
        id: 'dashboard',
        toc: 'Research Platform',
        heading: 'Interactive analysis meets reproducible notebook code',
        paragraphs: [
          'Every analytical view in Fieldwork pairs visual charts with an inspectable <strong>Notebook tab</strong> showing the exact JavaScript calculation running in the browser, plus a downloadable companion Python Jupyter notebook carrying the same public-data snapshot.'
        ],
        bullets: [
          '<strong>Market & league explorers:</strong> Compare monthly reporting series, matched league game-days, and major event benchmarks across public state releases.',
          '<strong>Correlation & forecast lab:</strong> Inspect Pearson and rank correlations before and after annual differencing, and evaluate twelve rolling forecasts against naive baselines.',
          '<strong>Tappable prototype:</strong> Walk through phone and desktop concept views across sample personas, linked directly to speaker notes and supporting evidence.'
        ]
      },
      {
        id: 'takeaways',
        toc: 'Takeaways',
        heading: 'Research lands best when stakeholders can touch it',
        paragraphs: [
          'Putting the statistical evidence, the live calculations, and the interactive product prototype inside one cohesive artifact turns abstract research memos into concrete product conversations.'
        ]
      }
    ]
  }
];

export const EXTRA_CASE_STUDIES = [
  {
    id: 'money-vault',
    navLabel: 'Money Vault',
    title: 'Money Vault',
    pillTagline: 'Zero-knowledge personal finance built on Web Crypto & D1',
    pillAction: 'View Money Vault',
    subtitle: 'Zero-Knowledge Security · Cloudflare Edge',
    heroBg: 'linear-gradient(145deg, #065f46 0%, #059669 52%, #0d9488 100%)',
    heroFg: '#ecfdf5',
    heroTag: 'Zero-Knowledge Security & Finance · 2026',
    heroHeadline: 'A private personal finance vault the server can never read',
    heroSub: 'Client-side AES-256-GCM encryption, PBKDF2-SHA256 key derivation, and 4 KiB padded payloads on Cloudflare Workers and D1, built for paycheck-to-paycheck net worth tracking with zero bank links.',
    meta: [
      ['Role', 'Creator, Security & Full-Stack Engineering'],
      ['Timeline', '2026'],
      ['Stack', 'TypeScript, React, Web Crypto API, AES-256-GCM, PBKDF2-SHA256, Cloudflare Workers, Cloudflare D1'],
      ['Security Model', 'Zero-knowledge client encryption, 600,000 PBKDF2 iterations, 4 KiB block padding, 50 rollback snapshots']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-money-vault-overview.jpg', cap: 'Overview dashboard: net worth trajectory and retirement milestone goals (personal figures blurred)' },
      { src: 'assets/shots/shot-money-vault-accounts.jpg', cap: 'Accounts manager: cash, savings, and retirement tracking without third-party bank links (redacted)' },
      { src: 'assets/shots/shot-money-vault-budget.jpg', cap: 'Paycheck budget planner: interactive 50 / 30 / 20 allocation split across biweekly paychecks (blurred)' },
      { src: 'assets/shots/shot-money-vault.jpg', cap: 'Zero-knowledge vault unlock and passphrase key-derivation workflow in the browser' }
    ],
    metrics: [
      { val: 'AES-256-GCM', lbl: 'Authenticated browser encryption' },
      { val: '600,000', lbl: 'PBKDF2-SHA256 key iterations' },
      { val: '4 KiB Blocks', lbl: 'Padded ciphertext hides vault size' },
      { val: '50 Versions', lbl: 'Encrypted rollback snapshots' }
    ],
    sections: [
      {
        id: 'model',
        toc: 'Zero-Knowledge Model',
        heading: 'Why personal finance should not require trusting a server',
        paragraphs: [
          'Most personal finance apps force an uncomfortable trade-off: hand over bank credentials to a third-party aggregator or store plaintext balances in a cloud database. Money Vault was built around a strict <strong>zero-knowledge</strong> rule: the Cloudflare Worker and D1 database only ever store opaque ciphertext, and the encryption key never leaves browser memory.',
          'Every vault is unlocked locally using the browser\'s native <strong>Web Crypto API</strong>. Because decryption, balance math, and charting all run client-side, even full read access to the edge database reveals nothing about account names, institutions, or net worth.'
        ]
      },
      {
        id: 'crypto',
        toc: 'Crypto & Edge Sync',
        heading: 'Defense-in-depth encryption with versioned edge persistence',
        paragraphs: [
          'Before any state leaves the browser, Money Vault derives a 256-bit key via <strong>PBKDF2-SHA256 at 600,000 iterations</strong> with a per-vault salt, pads the serialized JSON payload to fixed <strong>4 KiB blocks</strong> so payload size changes do not leak activity, and seals it with <strong>AES-256-GCM</strong> using a fresh random IV on every save.',
          'On the edge, Cloudflare Workers validates optimistic version tags to prevent multi-device overwrites and retains the last <strong>50 encrypted snapshots</strong> in D1 so accidental edits can be rolled back cleanly without ever exposing plaintext.'
        ],
        bullets: [
          '<strong>Zero third-party bank aggregators:</strong> Eliminates credential sharing, broken OAuth tokens, and duplicate scraped transactions.',
          '<strong>Size-obfuscated syncing:</strong> Fixed 4 KiB ciphertext padding prevents passive traffic or storage-size analysis from inferring account additions.',
          '<strong>Portable ownership:</strong> Full local encrypted and plaintext JSON backup export keeps long-term financial history independent of any host.'
        ]
      },
      {
        id: 'workflow',
        toc: 'Paycheck Workflow',
        heading: 'Designed around biweekly paychecks instead of noisy receipts',
        paragraphs: [
          'Instead of categorizing hundreds of micro-transactions, the interface centers on the decisions that actually move net worth: a clean paycheck-to-paycheck <strong>50 / 30 / 20 budget planner</strong>, quick balance checkpoints across cash and retirement accounts, and visual progress bars toward long-term savings milestones.'
        ]
      }
    ]
  },
  {
    id: 'signalmap',
    navLabel: 'SignalMap',
    title: 'SignalMap',
    pillTagline: 'Traceable user signals, 3D tone timelines & theme history',
    pillAction: 'View SignalMap',
    subtitle: 'User-Signal Intelligence · Provenance',
    heroBg: 'linear-gradient(145deg, #581c87 0%, #7c3aed 52%, #db2777 100%)',
    heroFg: '#faf5ff',
    heroTag: 'User-Signal & Brand Intelligence · 2026',
    heroHeadline: 'Turning public community noise into traceable product signals',
    heroSub: 'An end-to-end Reddit intelligence workbench with explicit eligibility gates, pseudonymized storage, interactive 3D tone timelines, recurring theme history, and a human-in-the-loop audit trail.',
    meta: [
      ['Role', 'Creator, ML & Full-Stack Engineering'],
      ['Timeline', '2026'],
      ['Stack', 'Python, FastAPI, SQLite, React, TypeScript, NLP / LLM Classification, Interactive 3D & Sankey Visuals'],
      ['Focus Areas', 'Eligibility Provenance, Rate Normalization, Sentiment Baselines, Human Review Auditability']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-signalmap-overview.jpg', cap: 'Overview dashboard: eligible signal volume, candidate themes, time series, and signal mix' },
      { src: 'assets/shots/shot-signalmap-tone.jpg', cap: 'Interactive 3D Tone Timeline measuring rolling sentiment and MAD deviations against baseline' },
      { src: 'assets/shots/shot-signalmap-history.jpg', cap: 'Theme History: tracking recurring user pain points and persistence across weekly windows' },
      { src: 'assets/shots/shot-signalmap-pipeline.jpg', cap: 'Records through the pipeline: end-to-end Sankey flow from ingested items to validated themes' }
    ],
    metrics: [
      { val: '2,564', lbl: 'Eligible signals in view' },
      { val: '920', lbl: 'Distinct community authors' },
      { val: '39 Themes', lbl: 'Evidence-linked clusters' },
      { val: '100%', lbl: 'Traceable source provenance' }
    ],
    sections: [
      {
        id: 'provenance',
        toc: 'Eligibility & Provenance',
        heading: 'Fixing the blind spots of typical social listening dashboards',
        paragraphs: [
          'Most social-sentiment tools dump raw posts into a black-box word cloud and report percentages without showing what got filtered out or how big the sample actually was. SignalMap was designed around strict analytical honesty: every metric links directly back to the underlying records and displays explicit sample-size and partial-week warnings.',
          'Incoming public community records pass through deterministic pseudonymization to strip personally identifying details, followed by a transparent <strong>eligibility target gate</strong> that separates genuine product feedback from off-topic chatter and normalizes signal rates per 1,000 analyzed records.'
        ]
      },
      {
        id: 'visuals',
        toc: '3D Tone & Theme History',
        heading: 'Separating real product incidents from noisy news cycles',
        paragraphs: [
          'To make shifts in user sentiment legible over time, I built an interactive <strong>3D Tone Timeline</strong> that plots 7-day rolling tone and median absolute deviation (MAD) spikes against a dynamically recalculated community baseline, annotated directly with major sporting events and suspected availability incidents.',
          'Alongside tone, the <strong>Theme History</strong> view tracks candidate pain-point clusters week over week, distinguishing brief event-driven chatter from chronic friction that persists across releases.'
        ],
        bullets: [
          '<strong>Explicit pipeline accounting:</strong> The interactive Sankey view shows exactly how many ingested items were excluded at the target gate, classified by signal type (Friction, Suggestions, Questions, Positive, Noise), and grouped into candidate themes.',
          '<strong>Human-in-the-loop governance:</strong> Candidate themes stay explicitly labeled as "Needs review" until a reviewer inspects linked evidence and approves or rejects them in the Review queue.',
          '<strong>Immutable audit trail:</strong> Every ingestion run, model version, and reviewer decision is logged in an inspectable Audit view so insights remain reproducible.'
        ]
      },
      {
        id: 'takeaways',
        toc: 'Takeaways',
        heading: 'Provenance turns messy text into decisions teams trust',
        paragraphs: [
          'When product and engineering leaders can click any spike on a 3D chart and immediately inspect the exact eligible posts, baseline math, and review history behind it, qualitative community feedback becomes as actionable as telemetry.'
        ]
      }
    ]
  },
  {
    id: 'game-explainer',
    navLabel: 'Game Explainer',
    title: 'Game Explainer',
    pillTagline: 'Plain-language rules & guardrailed AI across 12 games',
    pillAction: 'View Game Explainer',
    subtitle: 'Guardrailed AI · Visual Learning',
    heroBg: 'linear-gradient(145deg, #9f1239 0%, #e11d48 52%, #fb7185 100%)',
    heroFg: '#fff1f2',
    heroTag: 'AI Product & Guardrailed UX · 2026',
    heroHeadline: 'Explaining 12 games in plain English with strict factual guardrails',
    heroSub: 'A visual rules library and scoped Claude chat companion pairing custom animated SVG "shape of the game" diagrams with hard prompt boundaries that never give advice, predictions, or strategy tips.',
    meta: [
      ['Role', 'Creator, Product Design & Engineering'],
      ['Timeline', '2026'],
      ['Stack', 'TypeScript, React, Vite, Anthropic Claude API, Animated SVG Diagrams, Local Storage'],
      ['Scope', '12 approved sports and table games, factual-only scoped AI assistant, local progress tracker']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-game-explainer.jpg', cap: 'Approved games library with instant search, category filters, and local reading progress' },
      { src: 'assets/shots/shot-game-explainer-detail.jpg', cap: 'Interactive game view pairing animated SVG "shape of the game" diagrams with a scoped factual AI chat' }
    ],
    metrics: [
      { val: '12 Games', lbl: 'Curated factual library' },
      { val: 'Zero Advice', lbl: 'Strict non-advisory guardrails' },
      { val: 'Animated SVG', lbl: 'Custom shape-of-play diagrams' }
    ],
    sections: [
      {
        id: 'clarity',
        toc: 'Visual Clarity',
        heading: 'Replacing dense rulebooks with scannable mental models',
        paragraphs: [
          'Trying to understand a new sport or table game online usually drops newcomers into 4,000-word rulebooks or noisy strategy blogs full of jargon. Game Explainer focuses strictly on the beginner\'s mental model: what the objective is, how a turn or period flows, what ends a round, and what key terms actually mean.',
          'Every entry in the 12-game catalog includes a bespoke <strong>animated SVG "shape of the game" diagram</strong> that visualizes scoring zones, turn loops, and win conditions at a glance.'
        ]
      },
      {
        id: 'guardrails',
        toc: 'Scoped AI Guardrails',
        heading: 'Designing an AI assistant that knows what not to answer',
        paragraphs: [
          'Each game page pairs its structured reference guide with a <strong>scoped Claude API chat companion</strong> grounded exclusively in that game\'s approved factual specification. Instead of acting like an open-ended chatbot, the assistant enforces tight topic and policy boundaries.',
          'Questions about rules, scoring edge cases, and terminology receive concise, plain-English explanations, while requests for predictions, wagering advice, or optimal strategy tips trigger clean, consistent refusals.'
        ],
        bullets: [
          '<strong>Single-game grounding:</strong> Context injection scopes every conversation to the active game\'s verified rule facts, preventing cross-game hallucinations.',
          '<strong>Non-advisory boundary:</strong> Hard prompt and validation constraints ensure the experience stays purely educational and compliant.',
          '<strong>Frictionless browsing:</strong> Local reading-progress tracking, starter question chips, and responsive split panes let readers watch the diagram while asking follow-up questions.'
        ]
      },
      {
        id: 'takeaways',
        toc: 'Takeaways',
        heading: 'Constraints make AI companions more trustworthy',
        paragraphs: [
          'In regulated or beginner-facing products, knowing exactly what an AI assistant refuses to say is just as important as what it explains. Pairing tight factual scope with visual diagrams creates an experience people actually feel comfortable learning from.'
        ]
      }
    ]
  },
  {
    id: 'phishsense',
    navLabel: 'PhishSense',
    title: 'PhishSense: AI Phishing Detection',
    pillTagline: 'EUReCA-funded Gmail add-on explaining phishing in plain English',
    pillAction: 'View PhishSense',
    subtitle: 'CU Denver Research · Cybersecurity AI',
    heroBg: 'linear-gradient(145deg, #b45309 0%, #ea580c 52%, #f59e0b 100%)',
    heroFg: '#fffbeb',
    heroTag: 'CU Denver Research · EUReCA Grant',
    heroHeadline: 'Turning opaque phishing warnings into plain-English teaching moments',
    heroSub: 'Awarded the CU Denver EUReCA Research Grant for co-developing a Gmail add-on powered by Vertex AI that explains why an email looks suspicious and builds a personal inbox threat dashboard.',
    meta: [
      ['Role', 'Assistant Researcher & Co-Developer (CU Denver)'],
      ['Timeline', 'September 2024 – May 2025'],
      ['Stack', 'JavaScript, Google Apps Script, Gmail API, Vertex AI, BigQuery, Node.js, Clasp'],
      ['Recognition', 'EUReCA Undergraduate Research Grant · Evaluated with 30+ faculty and students']
    ],
    links: [
      { label: 'View Gmail Add-on on GitHub', href: 'https://github.com/deveyn-hainey/phishsense', primary: true },
      { label: 'View Threat Dashboard Repo', href: 'https://github.com/deveyn-hainey/phishing-dashboard', primary: false }
    ],
    shots: [
      { src: 'assets/photo-eureca.jpg', cap: 'Presenting PhishSense research and live Gmail add-on results at the CU Denver EUReCA showcase' }
    ],
    metrics: [
      { val: 'EUReCA Grant', lbl: 'Funded CU Denver research' },
      { val: '30+ Testers', lbl: 'Faculty & student study' },
      { val: 'Vertex AI', lbl: 'Plain-English threat reasoning' }
    ],
    sections: [
      {
        id: 'motivation',
        toc: 'Research Motivation',
        heading: 'Why generic warning banners fail real inbox users',
        paragraphs: [
          'Phishing attacks targeted <strong>84% of businesses in 2024</strong>, yet most email security tools still rely on silent spam filtering or generic red banners that tell users an email is dangerous without explaining why. Over time, alert fatigue trains people to click past warnings.',
          'Backed by the <strong>CU Denver EUReCA Research Grant</strong>, we built PhishSense to test a human-centered alternative: surface AI-driven phishing analysis right inside the Gmail sidebar and translate technical red flags into clear, plain-English teaching moments.'
        ]
      },
      {
        id: 'architecture',
        toc: 'Gmail Add-on & Pipeline',
        heading: 'Real-time inbox analysis with cached AI explanations and BigQuery trends',
        paragraphs: [
          'PhishSense runs natively as a Google Workspace Gmail add-on deployed with <code>clasp</code> and Google Apps Script. When a user opens a message, the add-on extracts sender headers, participant details, and body signals, calls <strong>Vertex AI</strong> to generate a structured risk assessment and plain-English explanation card, and caches analysis results for instant repeat loads.',
          'Alongside per-message explanations, anonymized scan telemetry streams into <strong>BigQuery</strong> to power a companion personal threat dashboard showing recurring phishing tactics and inbox risk trends over time.'
        ],
        bullets: [
          '<strong>Modular Apps Script cards:</strong> Separate UI cards for email scanning, participant inspection, AI explanation breakdowns, and error fallback handling.',
          '<strong>Cache-backed responsiveness:</strong> Storing AI scan results avoids redundant model calls when users revisit threads.',
          '<strong>Automated test harness:</strong> Built synthetic phishing email generators and automated Node test workflows to validate parser and model handling before deployment.'
        ]
      },
      {
        id: 'study',
        toc: 'User Study & Showcase',
        heading: 'Testing explainable security with 30+ faculty and students',
        paragraphs: [
          'We evaluated PhishSense with <strong>30+ CU Denver faculty and students</strong> across realistic simulated campaigns and live inbox scenarios, gathering qualitative and usability feedback on explanation clarity and trust. Presenting the system at the university\'s EUReCA research showcase reinforced a core lesson I still carry into AI product engineering: explainability is a UX feature, not an afterthought.'
        ]
      }
    ]
  },
  {
    id: 'quizlet-quality',
    navLabel: 'AI Question Quality',
    title: 'AI Study Question Quality & LLM Judge',
    pillTagline: 'Evaluating 5,200+ distractors & unlocking +228M terms/mo',
    pillAction: 'View Question Quality',
    subtitle: 'LLM-as-Judge · Production Evaluation',
    heroBg: 'linear-gradient(145deg, #c2410c 0%, #ea580c 48%, #f59e0b 100%)',
    heroFg: '#fffbeb',
    heroTag: 'Quizlet · AI Evaluation & Product Analytics',
    heroHeadline: 'Evaluating 5,200+ AI distractors to unlock 228M better study terms a month',
    heroSub: 'Pairing a fine-tuned LLM-as-judge with stratified A/B eligibility experiments and BigQuery retention data at 373M terms/month scale to raise multiple-choice quality across Quizlet Learn.',
    meta: [
      ['Role', 'Engineer, AI & ML (Quizlet)'],
      ['Timeline', 'Late 2025 – 2026'],
      ['Stack', 'Python, BigQuery, SQL, LLM-as-Judge, Gemini 2.0 Flash FT, OpenAI GPT-4o-mini, GrowthBook, Stratified Sampling'],
      ['Scale', '373M terms/month · 5,200+ production distractors · 9 generation sources']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-quizlet-learn-mcq.jpg', cap: 'Quizlet Learn multiple-choice experience powered by quality-gated distractor selection' }
    ],
    metrics: [
      { val: '5,200+', lbl: 'Distractors evaluated across 9 sources' },
      { val: '+11pp to +40pp', lbl: 'Quality uplift across answer lengths' },
      { val: '+228M/mo', lbl: 'Newly eligible study terms' },
      { val: '373M/mo', lbl: 'Production term volume modeled' }
    ],
    sections: [
      {
        id: 'retention',
        toc: 'Difficulty & Retention',
        heading: 'Connecting distractor difficulty directly to learner retention',
        paragraphs: [
          'Good multiple-choice distractors live in a narrow sweet spot: if wrong answers are too obvious, learners skim without remembering; if they are unfairly confusing, learners get frustrated and quit. Using BigQuery at <strong>373M terms/month</strong> production scale, I evaluated <strong>5,200+ distractors across nine generation sources</strong> and defined a composite difficulty metric combining fooled rate and wrong-answer response time.',
          'The retention data made the product stakes unmistakable: learners hit with "very hard" first questions returned at noticeably lower rates on Day 1 (<strong>19.9% vs. 21.3%</strong>) and Day 28 (<strong>51% vs. 63%</strong>), while study-set creators outperformed non-creators by +4.2pp accuracy, confirming that correctness tracks genuine learning rather than random noise.'
        ]
      },
      {
        id: 'thresholds',
        toc: 'Stratified A/B Study',
        heading: 'Proving where to expand LLM eligibility and where to stop',
        paragraphs: [
          'Production LLM distractor generation was originally gated to answers with at least five words and under 260 characters, leaving the majority of short study terms on rule-based fallbacks. I designed a stratified evaluation testing minimum-word thresholds (0 through 5) and character caps on identical question-answer pairs judged by an <strong>LLM MCQ Judge</strong> with 95% confidence intervals.',
          'Every single answer-length bucket showed statistically significant quality gains over fallback: <strong>+17.0pp</strong> on 1-word answers, <strong>+21.4pp</strong> on 2-word answers, <strong>+26.8pp</strong> on 3-word answers, <strong>+39.9pp</strong> on 4-word answers, and <strong>+10.9pp</strong> on 5-word answers. Lowering the threshold from 5 to 2 words expanded LLM coverage from 27.5% to 61.3% (<strong>+228M terms/month</strong>) for ~$3.4K/month in incremental inference cost.'
        ],
        bullets: [
          '<strong>Data-backed restraint:</strong> Testing removal of the 260-character limit showed only +0.92pp coverage gain while excluded long terms scored 41.7% Good versus 66.1% overall (-24.5pp), leading to a clear recommendation to keep the character cap.',
          '<strong>Capacity forecasting:</strong> Modeled average and peak RPS multipliers across rollout phases to size production inference reservations with a 20% headroom buffer.',
          '<strong>Actionable onboarding insights:</strong> Recommended calibrating LLM distractors to moderate difficulty (15% to 17% fooled rate) and tailoring early-session difficulty for new learners.'
        ]
      },
      {
        id: 'judge',
        toc: 'Judge V2 & Rewrites',
        heading: 'Scaling multilingual evaluation and full-question rewrites',
        paragraphs: [
          'Building on the threshold study, I co-owned the next-generation LLM-as-judge rubric, preparing roughly <strong>8,000 to 9,000 labeled rows</strong> for subject-matter-expert validation across English and European language pairs, and led scoping for a full-MCQ rewrite initiative targeting "answer given away" failure modes.'
        ]
      }
    ]
  },
  {
    id: 'quizlet-search',
    navLabel: 'Quizlet Search',
    title: 'Making Quizlet Search Smarter',
    pillTagline: 'Intent-driven search ranking & 34M-doc discovery pipelines',
    pillAction: 'View Quizlet Search',
    subtitle: 'Search Ranking · Discovery & Data',
    heroBg: 'linear-gradient(145deg, #047857 0%, #059669 50%, #0284c7 100%)',
    heroFg: '#ecfdf5',
    heroTag: 'Quizlet · Search, Discovery & Recommendations',
    heroHeadline: 'Turning terabytes of student search logs into faster study discovery',
    heroSub: 'Reframing search quality around learner intent, debugging a 34M-document Vertex AI Search migration, and shipping analytics pipelines that lifted relevance by +20% and search adoption by +25%.',
    meta: [
      ['Role', 'Data Science Research Assistant → Machine Learning Associate'],
      ['Timeline', '2023 – 2025'],
      ['Stack', 'BigQuery, SQL, BQML, dbt, Airflow, Vertex AI Search, OpenAI Evals, Datadog, GrowthBook'],
      ['Scale', 'Terabytes of learner search logs · 34M-document search datastore']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-quizlet-search-results.jpg', cap: 'Ranked study set and textbook discovery results (+20% content relevance, +40% textbook discovery)' },
      { src: 'assets/shots/shot-quizlet-search-typeahead.jpg', cap: 'Query autocomplete and suggestion ranking powering a +25% lift in student search adoption' }
    ],
    metrics: [
      { val: '+20%', lbl: 'Search content relevance lift' },
      { val: '+25%', lbl: 'Increase in search adoption' },
      { val: '+40%', lbl: 'Textbook discovery quality' },
      { val: '34M Docs', lbl: 'Vertex AI Search scale' }
    ],
    sections: [
      {
        id: 'intent',
        toc: 'Intent-Driven Search',
        heading: 'Shifting search evaluation from raw clicks to genuine learner intent',
        paragraphs: [
          'When a student searches for a specific chapter of a math textbook or a biology exam review, a high click-through rate can still hide a frustrating experience if the top result is mismatched and forces an immediate bounce. Analyzing terabytes of search behavior in BigQuery, I helped shift search quality evaluation from purely engagement-driven metrics to an <strong>intent-driven rubric</strong>.',
          'Running combined LLM and subject-matter-expert evaluation cycles across ranking experiments contributed to a <strong>+20% lift in content relevance</strong>, a <strong>+25% increase in search adoption</strong>, and a <strong>+40% gain in textbook discovery quality</strong>.'
        ]
      },
      {
        id: 'vertex',
        toc: '34M-Doc Migration',
        heading: 'Debugging an index-mapping mystery at 34M-document scale',
        paragraphs: [
          'During a platform migration onto Google <strong>Vertex AI Search</strong>, verification checks surfaced a puzzling gap: over 300,000 source documents carried school-association metadata, yet only ~2,380 appeared verifiable inside the search datastore.',
          'Through systematic REST API reproduction and document-level inspection, I isolated the root cause to how the console and API exposed derived structured fields versus raw source payloads, led a multi-week vendor support escalation with reproducible evidence, and established BigQuery source-side validation as the dependable verification workflow.'
        ],
        bullets: [
          '<strong>Recommendations telemetry:</strong> Built production dbt models, Airflow backfills, and Datadog health-metric alerts powering new recommendation surfaces and search A/B tests.',
          '<strong>Evaluation infrastructure:</strong> Helped migrate automated evaluation pipelines onto OpenAI Evals for faster offline iteration.',
          '<strong>Learner segmentation:</strong> Built a BigQuery ML study-frequency segmentation model classifying Sporadic, Push-It, and Systematic studiers to connect discovery behavior to long-term retention.'
        ]
      },
      {
        id: 'takeaways',
        toc: 'Takeaways',
        heading: 'Great search starts with measuring the right user outcome',
        paragraphs: [
          'Working across analytics, data engineering, and ranking evaluation taught me that better metrics unlock faster engineering than any single algorithm tweak. Once teams agree on what a successful search session looks like, every experiment compounds.'
        ]
      }
    ]
  },
  {
    id: 'quizlet-diagrams-latency',
    navLabel: 'Diagrams & Latency',
    title: 'Diagram Flashcards & Faster Study Experiences',
    pillTagline: 'Multi-sided diagram study & >50% lower large-set latency',
    pillAction: 'View Diagrams & Latency',
    subtitle: 'Core Study Engine · Performance Engineering',
    heroBg: 'linear-gradient(145deg, #1d4ed8 0%, #4338ca 52%, #0284c7 100%)',
    heroFg: '#eff6ff',
    heroTag: 'Quizlet · Core Study Engine & Performance',
    heroHeadline: 'Unlocking diagram flashcards and cutting large-set study latency in half',
    heroSub: 'End-to-end engineering inside a high-traffic Python study inference service serving 60M+ learners: shipping multi-sided diagram question generation and eliminating asyncio event-loop blocking.',
    meta: [
      ['Role', 'Engineer, AI & ML (Quizlet)'],
      ['Timeline', '2026'],
      ['Stack', 'Python, FastAPI, Gunicorn, asyncio, Pydantic, orjson, Spanner, Kubernetes / GKE HPA, Datadog APM, pyinstrument'],
      ['Scale', '60M+ monthly learners · >50% large-set tail latency reduction']
    ],
    links: [],
    shots: [
      { src: 'assets/shots/shot-quizlet-diagram-overview.jpg', cap: 'Interactive diagram pins enabled across Flashcards, Learn, and Test study modes' },
      { src: 'assets/shots/shot-quizlet-diagram-pin.jpg', cap: 'Multi-sided term and definition popover linked to diagram pin coordinates' },
      { src: 'assets/shots/shot-quizlet-learn-mcq.jpg', cap: 'Quizlet Learn question serving running with >50% lower large-set tail latency' }
    ],
    metrics: [
      { val: '>50% Faster', lbl: 'Large-set inference tail latency' },
      { val: '3-Sided Cards', lbl: 'Full LOCATION diagram support' },
      { val: '8 Files / 3 Stages', lbl: 'Clean staged rollout boundaries' },
      { val: '60M+ Users', lbl: 'Production study service scale' }
    ],
    sections: [
      {
        id: 'diagrams',
        toc: 'Diagram Support',
        heading: 'Unblocking an entire category of visual study sets',
        paragraphs: [
          'Diagram flashcards carry a third side (<code>LOCATION</code>, representing pin coordinates on an image) alongside standard text <code>WORD</code> and <code>DEFINITION</code> sides. Because the server-driven question-generation service assumed two-sided cards, students studying anatomy, geography, or technical diagrams received zero generated questions.',
          'I authored the technical design plan, coordinated contracts across upstream studiable storage and downstream study clients, and decomposed the eight-file change into three clean rollback-safe milestones spanning data models, flashcard and written generators, preprocessing, and multi-sided test fixtures.'
        ]
      },
      {
        id: 'inset',
        toc: 'In-Set MCQs & Sorting',
        heading: 'Solving diagram distractors and three-sided precedence bugs',
        paragraphs: [
          'Text-based ML distractor models cannot generate image coordinates, so I implemented <strong>in-set multiple-choice selection</strong> that pairs a text prompt with other cards\' diagram pins from the same set, alongside graceful skips in text-only distractor generators.',
          'While validating three-sided cards end to end, I also caught and fixed a subtle precedence-sorting bug where ML answer buckets were silently discarding <code>LOCATION</code>-prompt fallback questions they never competed for, plus contributed cross-platform fixes for MCQ duplication and stale-question grading races.'
        ],
        bullets: [
          '<strong>Explicit 3-sided modeling:</strong> Added all valid flashcard side pairs (<code>LOCATION</code> with <code>WORD</code> and <code>DEFINITION</code>) and prompt-only written pairs since learners cannot type a diagram pin.',
          '<strong>Edge-case resilience:</strong> Hardened fixtures and generators for empty diagram shapes and cards missing a secondary text side.',
          '<strong>Cross-team alignment:</strong> Authored a comprehensive ML engineering source-of-truth guide synthesizing architecture decisions across product, backend, and platform teams.'
        ]
      },
      {
        id: 'latency',
        toc: 'Event-Loop Latency',
        heading: 'Cutting large-set study latency by over 50%',
        paragraphs: [
          'In parallel, tail latency spikes in the same Python study service were causing fast requests to queue behind large study sets. Using <strong>Datadog APM</strong> traces and <strong>pyinstrument</strong> profiling, I isolated CPU-bound JSON and Pydantic re-deserialization blocking the shared <code>asyncio</code> event loop.',
          'Replacing redundant object re-materialization on the hot path with a lightweight <strong>raw-bytes passthrough</strong> and executor offloading cut large-set inference latency by <strong>over 50%</strong> in benchmarks. I paired the fix with real-traffic Kubernetes HPA tuning and tiered Datadog SLO monitors so latency stayed well inside target headroom at peak school-year traffic.'
        ]
      }
    ]
  }
];

export const ALL_CASE_STUDIES = [...FEATURED_PROJECTS, ...EXTRA_CASE_STUDIES];

export const ALL_PROJECTS = [
  {
    title: 'Agent Office',
    year: '2026',
    featured: true,
    studyId: 'agent-office',
    category: 'ai',
    categoryLabel: 'Interactive 3D · AI Agents',
    desc: 'Multi-floor isometric cutaway office built in Three.js where an autonomous AI agent team walks with pathfinding, rides the elevator, huddles at whiteboards, votes on proposals, and queues human approvals.',
    tags: ['Three.js', 'JavaScript', 'Pathfinding', 'Agent UX'],
    shots: [
      { src: 'assets/shots/shot-agent-office.jpg', cap: '4-floor isometric cutaway' },
      { src: 'assets/shots/shot-agent-office-demo.jpg', cap: '4F Strategy live demo mode' }
    ]
  },
  {
    title: 'Coach Rules & SoccerVision',
    year: '2026',
    featured: true,
    studyId: 'coach-rules',
    category: 'ai',
    categoryLabel: 'Computer Vision · 2D/3D Tactics',
    desc: 'End-to-end soccer match video intelligence and synchronized 2D/3D tactics coaching workbench powered by YOLO tracking, BoT-SORT ReID, pitch homography, and NVIDIA 3D pose and locomotion.',
    tags: ['Python', 'YOLO', 'ONNX', 'Next.js', 'Three.js'],
    link: { label: 'GitHub', href: 'https://github.com/deveyn-hainey/analysis' },
    shots: [
      { src: 'assets/shots/shot-soccer-dashboard.jpg', cap: 'Match Analysis Dashboard' },
      { src: 'assets/shots/shot-soccer-report.jpg', cap: 'Vision AI Match Summary' }
    ]
  },
  {
    title: 'Next-Gen AI Grading Platform',
    year: '2025 – 2026',
    featured: true,
    studyId: 'quizlet-ai',
    category: 'quizlet',
    categoryLabel: 'Quizlet · AI & ML',
    desc: 'Owned end-to-end infrastructure and model validation for self-hosted freeform written-answer grading, lifting agreement from κ 0.44 to 0.58 (+33% relative) at 68ms p95 peak latency.',
    tags: ['Python', 'vLLM', 'Model Eval', 'Cloud GPUs'],
    shots: [
      { type: 'video', src: 'assets/shots/demo-quizlet-grading-1.mp4', poster: 'assets/shots/demo-quizlet-grading-1-poster.jpg', cap: 'Live AI written answer grading' },
      { type: 'video', src: 'assets/shots/demo-quizlet-grading-2.mp4', poster: 'assets/shots/demo-quizlet-grading-2-poster.jpg', cap: 'Relaxed grading & feedback loop' }
    ]
  },
  {
    title: 'Fieldwork',
    year: '2026',
    featured: true,
    studyId: 'fieldwork',
    category: 'ai',
    categoryLabel: 'Applied Research · Data Product',
    desc: 'Reproducible sportsbook personalization research dashboard combining multi-state public regulatory filings, rolling forecast evaluation, a companion Jupyter notebook, and an interactive honest-record UX prototype.',
    tags: ['JavaScript', 'Jupyter', 'Forecasting', 'Product Research'],
    shots: [
      { src: 'assets/shots/shot-fieldwork-demo.jpg', cap: 'Before & After opt-in prototype' },
      { src: 'assets/shots/shot-fieldwork-study.jpg', cap: 'Study & market evidence' }
    ]
  },
  {
    title: 'Money Vault',
    year: '2026',
    studyId: 'money-vault',
    category: 'security',
    categoryLabel: 'Full-Stack & Security',
    desc: 'Private, zero-knowledge personal finance tracker built on Cloudflare Workers and D1. Encrypts all financial data in the browser with AES-256-GCM and PBKDF2-SHA256 (600,000 iterations) before upload, pads payloads to 4 KiB blocks, tracks net worth paycheck-to-paycheck without bank links, and preserves 50 encrypted rollback versions.',
    tags: ['TypeScript', 'Web Crypto', 'AES-256-GCM', 'Cloudflare Workers', 'D1'],
    shots: [
      { src: 'assets/shots/shot-money-vault-overview.jpg', cap: 'Overview dashboard: net worth trend & retirement goals (amounts blurred)' },
      { src: 'assets/shots/shot-money-vault-accounts.jpg', cap: 'Accounts view: cash & retirement tracking without bank links (redacted)' },
      { src: 'assets/shots/shot-money-vault-budget.jpg', cap: 'Paycheck budget planner: 50 / 30 / 20 plan split (amounts blurred)' },
      { src: 'assets/shots/shot-money-vault.jpg', cap: 'Zero-knowledge client-side encrypted vault setup' }
    ]
  },
  {
    title: 'SignalMap',
    year: '2026',
    studyId: 'signalmap',
    category: 'ai',
    categoryLabel: 'AI & Data',
    desc: 'Turns public Reddit discussions into traceable user signals and pain-point themes across competing consumer brands. Normalizes signal rates per 1,000 analyzed records with explicit sample sizes, eligibility provenance, a 3D tone timeline, recurring theme history, and a human-in-the-loop audit trail.',
    tags: ['Python', 'NLP', 'React', 'Brand Analytics', 'Provenance'],
    shots: [
      { src: 'assets/shots/shot-signalmap-overview.jpg', cap: 'Overview dashboard: signal volume, KPIs & signal mix' },
      { src: 'assets/shots/shot-signalmap-tone.jpg', cap: 'Interactive 3D Tone Timeline vs. baseline' },
      { src: 'assets/shots/shot-signalmap-history.jpg', cap: 'Theme History: recurring patterns across weeks' },
      { src: 'assets/shots/shot-signalmap-pipeline.jpg', cap: 'Records through the pipeline: eligibility & classification Sankey' }
    ]
  },
  {
    title: 'Odds Lab',
    year: '2026',
    category: 'ai',
    categoryLabel: 'AI & Data',
    desc: 'Self-hostable NFL betting-market research lab built with FastAPI, SQLite, and React + Recharts. Measures implied-probability calibration, favourite-longshot bias, vig/hold, closing line value (CLV), and line movement across major sportsbooks with zero API keys.',
    tags: ['Python', 'FastAPI', 'SQLite', 'React', 'Statistics']
  },
  {
    title: 'Game Explainer',
    year: '2026',
    studyId: 'game-explainer',
    category: 'ai',
    categoryLabel: 'AI & Data',
    desc: 'Plain-language factual explainer and scoped Claude chat assistant covering 12 sports and games. Features custom animated SVG "shape of the game" diagrams, local reading-progress tracking, and strict prompt guardrails that keep answers factual and free of advice or predictions.',
    tags: ['TypeScript', 'React', 'Claude API', 'SVG Diagrams', 'Guardrails'],
    shots: [
      { src: 'assets/shots/shot-game-explainer.jpg', cap: 'Approved games library' },
      { src: 'assets/shots/shot-game-explainer-detail.jpg', cap: 'Interactive diagram & factual AI chat' }
    ]
  },
  {
    title: 'Athletic Club Sales Commission Portal',
    year: '2026',
    category: 'security',
    categoryLabel: 'Full-Stack & Security',
    desc: 'Role-based sales and commission tracking web application built for a Denver athletic club on Cloudflare Workers and D1. Sits behind Zero Trust JWT verification so sales reps view only their own commission metrics while administrators manage team-wide performance.',
    tags: ['JavaScript', 'Cloudflare Workers', 'D1', 'Zero Trust Auth', 'Analytics']
  },
  {
    title: 'Faster Study Experiences (Inference Latency)',
    year: '2026',
    studyId: 'quizlet-diagrams-latency',
    category: 'quizlet',
    categoryLabel: 'Quizlet · Engineering',
    desc: 'Root-caused an asyncio event-loop bottleneck in a high-traffic Python inference service serving 60M+ students. Replaced blocking Pydantic re-serialization on the hot path with a raw payload passthrough, cutting large-set latency by over 50%.',
    tags: ['Python', 'asyncio', 'Profiling', 'Performance', 'Datadog'],
    shots: [
      { src: 'assets/shots/shot-quizlet-learn-mcq.jpg', cap: 'Quizlet Learn question generation served with >50% lower large-set tail latency' }
    ]
  },
  {
    title: 'AI Study Question Quality Initiative',
    year: '2025 – 2026',
    studyId: 'quizlet-quality',
    category: 'quizlet',
    categoryLabel: 'Quizlet · AI Evaluation',
    desc: 'Evaluated 5,200+ AI-generated study distractors with a fine-tuned LLM judge and BigQuery retention analysis. Established new eligibility thresholds unlocking +228M improved terms per month and launched a rubric redesign grounded in real learner outcomes.',
    tags: ['LLM-as-Judge', 'BigQuery', 'SQL', 'A/B Analysis', 'OpenAI'],
    shots: [
      { src: 'assets/shots/shot-quizlet-learn-mcq.jpg', cap: 'Multiple-choice Learn question powered by quality-gated AI distractors' }
    ]
  },
  {
    title: 'Diagram Flashcards & Workspaces Alignment',
    year: '2026',
    studyId: 'quizlet-diagrams-latency',
    category: 'quizlet',
    categoryLabel: 'Quizlet · Product Engineering',
    desc: 'Unlocked multi-sided diagram flashcards across question-generation pipelines and authored a cross-team ML source-of-truth framework that aligned engineering, data, and product stakeholders across major AI launches.',
    tags: ['Python', 'Data Modeling', 'Product Strategy', 'Cross-Team Alignment'],
    shots: [
      { src: 'assets/shots/shot-quizlet-diagram-overview.jpg', cap: 'Interactive diagram pins across Flashcards, Learn & Test' },
      { src: 'assets/shots/shot-quizlet-diagram-pin.jpg', cap: 'Multi-sided term & definition popover on diagram pins' }
    ]
  },
  {
    title: 'Making Quizlet Search Smarter',
    year: '2023 – 2025',
    studyId: 'quizlet-search',
    category: 'quizlet',
    categoryLabel: 'Quizlet · Search & Discovery',
    desc: 'Analyzed terabytes of student search behavior to identify ranking gaps and lead evaluation improvements, contributing to a +20% improvement in content relevance and a +25% lift in search adoption.',
    tags: ['BigQuery', 'SQL', 'Ranking', 'Product Analytics'],
    shots: [
      { src: 'assets/shots/shot-quizlet-search-results.jpg', cap: 'Ranked study set & textbook discovery results (+20% relevance)' },
      { src: 'assets/shots/shot-quizlet-search-typeahead.jpg', cap: 'Query autocomplete & suggestion ranking (+25% search adoption)' }
    ]
  },
  {
    title: 'Study Behavior Segmentation',
    year: '2024',
    category: 'quizlet',
    categoryLabel: 'Quizlet · Data Science',
    desc: 'Built an ML model classifying learners by study habits, revealing how early study patterns predict long-term retention and informing learner engagement strategy.',
    tags: ['Machine Learning', 'BigQuery', 'Data Analysis']
  },
  {
    title: 'Fortune 500 AI Analytics Dashboard',
    year: '2024',
    category: 'earlier',
    categoryLabel: 'Publicis Sapient · Product Management',
    desc: 'Led product delivery and UX design (40+ concepts, 95% on-time milestone delivery) for an enterprise AI analytics platform featuring a natural-language executive chatbot that improved BI efficiency by 15%.',
    tags: ['Product Management', 'GenAI', 'Figma', 'Roadmapping']
  },
  {
    title: 'PhishSense: AI Phishing Detection',
    year: '2024 – 2025',
    studyId: 'phishsense',
    category: 'security',
    categoryLabel: 'CU Denver Research · EUReCA Grant',
    desc: 'Awarded the EUReCA Research Grant for co-developing a Gmail add-on that scans incoming messages for phishing signals, explains its reasoning in plain English, and generates a personal email threat dashboard.',
    tags: ['JavaScript', 'Gmail API', 'Cybersecurity', 'AI Explanations'],
    link: { label: 'GitHub', href: 'https://github.com/deveyn-hainey/phishsense' },
    shots: [
      { src: 'assets/photo-eureca.jpg', cap: 'Presenting PhishSense research at CU Denver EUReCA' }
    ]
  },
  {
    title: 'Predicting Customer Churn',
    year: '2024',
    category: 'earlier',
    categoryLabel: 'AI / ML · Academic',
    desc: 'Built a neural network to predict which banking customers were likely to churn, surfacing early risk indicators to support proactive retention.',
    tags: ['Neural Networks', 'Python', 'Data Science']
  },
  {
    title: 'Data Clustering for Course Content',
    year: '2024',
    category: 'earlier',
    categoryLabel: 'NLP · Data Science',
    desc: 'Applied K-Means clustering, sentence embeddings, and fuzzy matching to organize course materials more accurately for search and recommendations.',
    tags: ['Clustering', 'Python', 'NLP', 'Embeddings']
  },
  {
    title: 'Car Rental Database System',
    year: '2023',
    category: 'earlier',
    categoryLabel: 'Database Systems',
    desc: 'Designed and implemented a complete relational database system from scratch, covering ER modeling, schema normalization, SQL queries, and statistical reporting.',
    tags: ['SQL', 'Database Design', 'Data Analysis']
  },
  {
    title: 'Computer Networking Client-Server',
    year: '2023',
    category: 'earlier',
    categoryLabel: 'Systems Programming',
    desc: 'Built client-server file transfer software from scratch in C, implementing TCP and UDP socket communication protocols.',
    tags: ['C', 'Networking', 'TCP/UDP']
  },
  {
    title: 'Smart Resume Booth Prototype',
    year: '2023',
    category: 'earlier',
    categoryLabel: 'Product Design',
    desc: 'Designed and prototyped a smart campus resume kiosk complete with a 3D-printed hardware enclosure and companion app concept, presented to university leadership.',
    tags: ['Product Design', '3D Printing', 'UX/UI', 'Figma']
  },
  {
    title: '360° VR Employee Training Platform',
    year: '2020',
    category: 'earlier',
    categoryLabel: 'Lockheed Martin · Software Engineering',
    desc: 'Led development and executive demonstrations for a 360° VR onboarding experience, securing buy-in from five leadership stakeholders and improving enterprise workflow usability by 76%.',
    tags: ['VR', 'Product Development', 'Usability']
  }
];

/** Projects grid filters, shared by the Projects window/tab and the full page. */
export const PROJECT_FILTERS = [
  { key: 'all', label: `All (${ALL_PROJECTS.length})` },
  { key: 'studies', label: `Case Studies (${ALL_PROJECTS.filter(p => p.studyId).length})` },
  { key: 'ai', label: 'AI &amp; Data' },
  { key: 'security', label: 'Full-Stack &amp; Security' },
  { key: 'quizlet', label: 'Quizlet' },
  { key: 'earlier', label: 'Earlier' }
];
