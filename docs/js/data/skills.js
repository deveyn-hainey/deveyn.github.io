/* ==========================================================================
   Skills data: the 18 orbiting skills and their constellation threads
   ========================================================================== */

export const SKILLS_DATA = [
  {
    id: 'python',
    name: 'Python',
    short: 'Python',
    category: 'ai',
    categoryLabel: 'AI & ML · Core Language',
    size: 1.18,
    tone: 'coral',
    spec: { id: 'sk-py', c1: '#ff7043', c2: '#e11d48', dot: '#7f1d1d', face: 'happy' },
    learned: 'Started with Computer Science fundamentals at CU Denver, then deepened in high-throughput production ML services at Quizlet and AI engineering at bet365.',
    used: 'Built and profiled a 60M-user study inference service (cutting large-set asyncio tail latency by >50%), multi-sided diagram card generators, computer-vision workers, and signal intelligence pipelines.',
    tools: ['Python', 'asyncio', 'Pydantic', 'pytest', 'pyinstrument'],
    studies: [
      { id: 'quizlet-diagrams-latency', label: 'Diagrams & Latency' },
      { id: 'coach-rules', label: 'Coach Rules' },
      { id: 'signalmap', label: 'SignalMap' }
    ]
  },
  {
    id: 'llms-eval',
    name: 'LLMs & Evaluation',
    short: 'LLMs & Eval',
    category: 'ai',
    categoryLabel: 'AI & ML · Evaluation',
    size: 1.22,
    tone: 'mango',
    spec: { id: 'sk-llm', c1: '#fde047', c2: '#ea580c', dot: '#7c2d12', face: 'curious' },
    learned: 'Learned through rigorous production model evaluation at Quizlet: LLM-as-judge rubrics, Cohen\'s kappa agreement checks, 95% confidence intervals, and SME validation pipelines.',
    used: 'Lifted AI written grading agreement from κ 0.44 to 0.58 (+33% relative) and evaluated 5,200+ AI study distractors across 9 sources, unlocking +228M newly eligible terms/month.',
    tools: ['LLM-as-Judge', 'Cohen\'s κ', 'OpenAI Evals', 'Stratified A/B', 'Rubric Design'],
    studies: [
      { id: 'quizlet-ai', label: 'Quizlet AI' },
      { id: 'quizlet-quality', label: 'AI Question Quality' }
    ]
  },
  {
    id: 'vllm-gpus',
    name: 'vLLM & Cloud GPUs',
    short: 'vLLM & GPUs',
    category: 'ai',
    categoryLabel: 'AI & ML · Serving',
    size: 1.06,
    tone: 'cobalt',
    spec: { id: 'sk-vllm', c1: '#22d3ee', c2: '#1d4ed8', dot: '#1e1b4b', face: 'wink' },
    learned: 'Learned hands-on while owning Quizlet\'s self-hosted grading architecture migration across NVIDIA GPU classes, quantization formats, and real production traffic modeling.',
    used: 'Benchmarked quantized 32B and smaller dense/MoE models under Poisson and burst traffic patterns with 30-day variance-to-mean analysis, hitting 68ms p95 peak latency.',
    tools: ['vLLM', 'AWQ Quantization', 'NVIDIA GPUs', 'Poisson Load Modeling'],
    studies: [
      { id: 'quizlet-ai', label: 'Quizlet AI' }
    ]
  },
  {
    id: 'bigquery',
    name: 'BigQuery & BQML',
    short: 'BigQuery',
    category: 'systems',
    categoryLabel: 'Data & Analytics',
    size: 1.14,
    tone: 'emerald',
    spec: { id: 'sk-bq', c1: '#86efac', c2: '#0f766e', dot: '#064e3b', face: 'chill' },
    learned: 'Scaled from CU Denver data science coursework to analyzing terabytes of student behavior and retention metrics across three years at Quizlet.',
    used: 'Modeled 373M terms/month for distractor retention & eligibility studies, built BQML learner frequency segmentation, and logged PhishSense inbox threat telemetry.',
    tools: ['BigQuery', 'BQML', 'Retention Modeling', 'Cohort Analysis'],
    studies: [
      { id: 'quizlet-quality', label: 'AI Question Quality' },
      { id: 'quizlet-search', label: 'Quizlet Search' },
      { id: 'phishsense', label: 'PhishSense' }
    ]
  },
  {
    id: 'sql',
    name: 'SQL & Data Modeling',
    short: 'SQL',
    category: 'systems',
    categoryLabel: 'Data & Analytics',
    size: 0.96,
    tone: 'emerald',
    spec: { id: 'sk-sql', c1: '#6ee7b7', c2: '#0d9488', dot: '#064e3b', face: 'happy' },
    learned: 'Learned in CU Denver relational database systems and Udacity SQL, then used daily for search ranking, experimentation, and analytics.',
    used: 'Powered terabyte-scale search behavior analysis (+20% content relevance, +25% search adoption, +40% textbook discovery), plus SQLite and Cloudflare D1 app schemas.',
    tools: ['SQL', 'SQLite', 'Cloudflare D1', 'Schema Design', 'Spanner'],
    studies: [
      { id: 'quizlet-search', label: 'Quizlet Search' },
      { id: 'signalmap', label: 'SignalMap' }
    ]
  },
  {
    id: 'fastapi',
    name: 'FastAPI & Async',
    short: 'FastAPI',
    category: 'systems',
    categoryLabel: 'Backend & Systems',
    size: 1.04,
    tone: 'cobalt',
    spec: { id: 'sk-fa', c1: '#38bdf8', c2: '#2563eb', dot: '#1e1b4b', face: 'curious' },
    learned: 'Sharpened on Quizlet\'s high-traffic Python study service and used across my 2026 ML and analytics backends.',
    used: 'Eliminated asyncio event-loop blocking with raw-bytes passthrough (>50% lower large-set tail latency) and built async REST APIs for Coach Rules, SignalMap, and Odds Lab.',
    tools: ['FastAPI', 'Gunicorn', 'asyncio', 'orjson', 'REST APIs'],
    studies: [
      { id: 'quizlet-diagrams-latency', label: 'Diagrams & Latency' },
      { id: 'coach-rules', label: 'Coach Rules' }
    ]
  },
  {
    id: 'react',
    name: 'React',
    short: 'React',
    category: 'product',
    categoryLabel: 'Frontend & UI',
    size: 1.12,
    tone: 'violet',
    spec: { id: 'sk-react', c1: '#f0abfc', c2: '#6d28d9', dot: '#3b0764', face: 'happy' },
    learned: 'Honed by shipping complete interactive AI, analytics, and security web applications from scratch across 2026.',
    used: 'Built Money Vault\'s encrypted finance app, SignalMap\'s 3D tone & theme dashboard, Game Explainer\'s interactive rules library, and Coach Rules\' coaching workbench.',
    tools: ['React', 'Next.js', 'Vite', 'Recharts', 'Interactive UI'],
    studies: [
      { id: 'money-vault', label: 'Money Vault' },
      { id: 'signalmap', label: 'SignalMap' },
      { id: 'game-explainer', label: 'Game Explainer' }
    ]
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    short: 'TypeScript',
    category: 'product',
    categoryLabel: 'Frontend & Full-Stack',
    size: 1.0,
    tone: 'violet',
    spec: { id: 'sk-ts', c1: '#c4b5fd', c2: '#4f46e5', dot: '#1e1b4b', face: 'chill' },
    learned: 'Adopted across full-stack React, Next.js, and Cloudflare Worker projects to keep crypto, API contracts, and UI state rock-solid.',
    used: 'Powers Money Vault\'s typed Web Crypto envelope & Worker sync, Game Explainer\'s factual rule schemas, and Coach Rules\' 2D/3D tactical state.',
    tools: ['TypeScript', 'Web Crypto API', 'Typed Schemas', 'Cloudflare Workers'],
    studies: [
      { id: 'money-vault', label: 'Money Vault' },
      { id: 'game-explainer', label: 'Game Explainer' },
      { id: 'coach-rules', label: 'Coach Rules' }
    ]
  },
  {
    id: 'computer-vision',
    name: 'YOLO & Computer Vision',
    short: 'Vision AI',
    category: 'ai',
    categoryLabel: 'AI & ML · Vision',
    size: 1.15,
    tone: 'emerald',
    spec: { id: 'sk-cv', c1: '#86efac', c2: '#059669', dot: '#064e3b', face: 'curious' },
    learned: 'Learned through deep applied experimentation turning messy non-broadcast soccer match video into calibrated 2D pitch geometry and 3D player motion.',
    used: 'Built SoccerVision Analytics and Coach Rules with YOLOv8n + YOLO11s-pose via ONNX Runtime, BoT-SORT ReID tracking, SigLIP kit clustering, 29-keypoint homography, and NVIDIA 3D pose fitting.',
    tools: ['YOLO', 'ONNX Runtime', 'BoT-SORT', 'SigLIP', 'Homography', '3D Pose'],
    studies: [
      { id: 'coach-rules', label: 'Coach Rules' }
    ]
  },
  {
    id: 'threejs-3d',
    name: 'Three.js & 3D Web',
    short: 'Three.js 3D',
    category: 'product',
    categoryLabel: 'Creative & Spatial UI',
    size: 1.12,
    tone: 'violet',
    spec: { id: 'sk-3d', c1: '#e879f9', c2: '#7c3aed', dot: '#3b0764', face: 'wink' },
    learned: 'Started with 360° VR onboarding at Lockheed Martin and grew into browser-native Three.js worlds to make AI and sports systems spatially legible.',
    used: 'Built Agent Office\'s 4-floor isometric cutaway studio with pathfinding and auto-camera director, plus Coach Rules\' frame-locked 3D pitch view.',
    tools: ['Three.js', 'Isometric 3D', 'Pathfinding', '360° VR', 'Canvas'],
    studies: [
      { id: 'agent-office', label: 'Agent Office' },
      { id: 'coach-rules', label: 'Coach Rules' }
    ]
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes & GKE',
    short: 'Kubernetes',
    category: 'systems',
    categoryLabel: 'Infra & Scale',
    size: 0.94,
    tone: 'cobalt',
    spec: { id: 'sk-k8s', c1: '#60a5fa', c2: '#1d4ed8', dot: '#1e1b4b', face: 'sleepy' },
    learned: 'Learned operating and scaling high-traffic ML inference services on Google Kubernetes Engine at Quizlet.',
    used: 'Tuned HPA scaling policies and resource budgets from real traffic curves, supported production boot-time incident triage, and planned GPU serving topologies.',
    tools: ['GKE', 'Kubernetes', 'Helm', 'HPA Tuning', 'GCP'],
    studies: [
      { id: 'quizlet-diagrams-latency', label: 'Diagrams & Latency' },
      { id: 'quizlet-ai', label: 'Quizlet AI' }
    ]
  },
  {
    id: 'datadog',
    name: 'Datadog & SLOs',
    short: 'Datadog',
    category: 'systems',
    categoryLabel: 'Observability & Perf',
    size: 0.92,
    tone: 'coral',
    spec: { id: 'sk-dd', c1: '#fb7185', c2: '#be123c', dot: '#881337', face: 'wink' },
    learned: 'Learned profiling live production latency traces and building actionable alert suites at Quizlet.',
    used: 'Isolated asyncio event-loop spikes with APM traces, built investigation notebooks, and designed tiered page-vs-warn SLO monitors grounded in 9-day live traffic data.',
    tools: ['Datadog APM', 'SLOs & Monitors', 'Notebooks', 'pyinstrument'],
    studies: [
      { id: 'quizlet-diagrams-latency', label: 'Diagrams & Latency' }
    ]
  },
  {
    id: 'dbt-airflow',
    name: 'dbt & Airflow',
    short: 'dbt & Airflow',
    category: 'systems',
    categoryLabel: 'Data Engineering',
    size: 0.96,
    tone: 'coral',
    spec: { id: 'sk-dbt', c1: '#fb923c', c2: '#c2410c', dot: '#7c2d12', face: 'chill' },
    learned: 'Learned maintaining production analytics models and experimentation backfills across Quizlet\'s search and recommendation teams.',
    used: 'Built dbt models, Airflow backfills, and health-metric dashboards powering new recommendation surfaces and search A/B tests.',
    tools: ['dbt', 'Airflow', 'GrowthBook', 'Periscope', 'Terraform'],
    studies: [
      { id: 'quizlet-search', label: 'Quizlet Search' }
    ]
  },
  {
    id: 'web-crypto',
    name: 'Web Crypto & Security',
    short: 'Web Crypto',
    category: 'systems',
    categoryLabel: 'Cybersecurity',
    size: 1.08,
    tone: 'emerald',
    spec: { id: 'sk-sec', c1: '#34d399', c2: '#047857', dot: '#064e3b', face: 'happy' },
    learned: 'Grounded in my CU Denver Cybersecurity Certificate, CompTIA Security+, and EUReCA undergraduate security research grant.',
    used: 'Architected Money Vault\'s zero-knowledge browser AES-256-GCM + 600,000-iteration PBKDF2-SHA256 encryption (4 KiB padded blocks) and co-developed PhishSense.',
    tools: ['AES-256-GCM', 'PBKDF2-SHA256', 'Zero Trust JWT', 'CompTIA Security+'],
    studies: [
      { id: 'money-vault', label: 'Money Vault' },
      { id: 'phishsense', label: 'PhishSense' }
    ]
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Edge',
    short: 'Cloudflare',
    category: 'product',
    categoryLabel: 'Edge & Full-Stack',
    size: 0.98,
    tone: 'mango',
    spec: { id: 'sk-cf', c1: '#fbbf24', c2: '#d97706', dot: '#78350f', face: 'curious' },
    learned: 'Learned by deploying lean, fast, zero-bloat personal and client tools directly on Cloudflare edge runtimes.',
    used: 'Built Money Vault\'s versioned Cloudflare Workers + D1 sync API (50 encrypted rollback snapshots) and a Denver athletic club commission portal behind Zero Trust auth.',
    tools: ['Cloudflare Workers', 'Cloudflare D1', 'Zero Trust', 'Edge APIs'],
    studies: [
      { id: 'money-vault', label: 'Money Vault' }
    ]
  },
  {
    id: 'claude-gemini',
    name: 'Claude & Gemini APIs',
    short: 'Claude & Gemini',
    category: 'ai',
    categoryLabel: 'AI & ML · Guardrails',
    size: 1.1,
    tone: 'mango',
    spec: { id: 'sk-cg', c1: '#fde047', c2: '#f97316', dot: '#7c2d12', face: 'happy' },
    learned: 'Built multi-vendor LLM serving and guardrailed assistant workflows across Quizlet, bet365, and personal AI products.',
    used: 'Shipped multi-vendor OpenAI + Gemini explanation and distractor pipelines at Quizlet, and built a strictly scoped non-advisory Claude tutor across 12 games in Game Explainer.',
    tools: ['Claude API', 'Gemini', 'OpenAI', 'Prompt Guardrails', 'Structured Output'],
    studies: [
      { id: 'game-explainer', label: 'Game Explainer' },
      { id: 'quizlet-quality', label: 'AI Question Quality' }
    ]
  },
  {
    id: 'product-ux',
    name: 'Product & UX Design',
    short: 'Product & UX',
    category: 'product',
    categoryLabel: 'Product Strategy',
    size: 1.06,
    tone: 'coral',
    spec: { id: 'sk-pm', c1: '#fda4af', c2: '#e11d48', dot: '#881337', face: 'chill' },
    learned: 'Built through my SAFe 6.0 POPM certification, Publicis Sapient Product Management internship, and bridging ML + product at Quizlet and bet365.',
    used: 'Designed 40+ GenAI analytics concepts (95% on-time delivery), created Fieldwork\'s honest opt-in personalization prototype, and authored cross-team ML source-of-truth docs.',
    tools: ['Product Strategy', 'Figma', 'SAFe 6.0 POPM', 'User Studies', 'Prototyping'],
    studies: [
      { id: 'fieldwork', label: 'Fieldwork' },
      { id: 'game-explainer', label: 'Game Explainer' },
      { id: 'quizlet-diagrams-latency', label: 'Diagrams & Latency' }
    ]
  },
  {
    id: 'vertex-ai',
    name: 'Vertex AI & Search',
    short: 'Vertex AI',
    category: 'ai',
    categoryLabel: 'Cloud AI · Search',
    size: 0.96,
    tone: 'violet',
    spec: { id: 'sk-vx', c1: '#a78bfa', c2: '#4338ca', dot: '#1e1b4b', face: 'wink' },
    learned: 'Earned the GCP GenAI for Developers credential and worked directly on Vertex AI Search and Vertex AI reasoning pipelines.',
    used: 'Led debugging on a 34M-document Vertex AI Search migration at Quizlet and powered plain-English phishing explanations inside CU Denver\'s EUReCA-funded PhishSense Gmail add-on.',
    tools: ['Vertex AI', 'Vertex AI Search', 'GCP GenAI', 'Apps Script'],
    studies: [
      { id: 'quizlet-search', label: 'Quizlet Search' },
      { id: 'phishsense', label: 'PhishSense' }
    ]
  }
];

export const SKILL_LINKS = [
  ['python', 'fastapi'],
  ['python', 'llms-eval'],
  ['llms-eval', 'vllm-gpus'],
  ['llms-eval', 'claude-gemini'],
  ['bigquery', 'sql'],
  ['bigquery', 'dbt-airflow'],
  ['react', 'typescript'],
  ['web-crypto', 'cloudflare'],
  ['computer-vision', 'threejs-3d'],
  ['kubernetes', 'datadog'],
  ['vertex-ai', 'bigquery'],
  ['product-ux', 'react']
];

/** Skills orbit filters, shared by the Skills window/tab and the full page. */
export const SKILL_FILTERS = [
  { key: 'all', label: `All (${SKILLS_DATA.length})` },
  { key: 'ai', label: 'AI &amp; ML' },
  { key: 'systems', label: 'Systems &amp; Data' },
  { key: 'product', label: 'Product &amp; 3D' }
];
