export const ACHIEVEMENTS = [
  {
    id: 'industry',
    icon: '💼',
    title: 'Industry Exposure',
    color: '#6366F1',
    items: [
      {
        title: 'AI Intern — AtumX Innovations',
        detail: 'Dec 2024 – Jan 2025 · Chennai',
        sub: 'ML model training & deployment',
      },
      {
        title: 'Software Intern — Headers Software',
        detail: 'Jun 2025 – Jul 2025 · Chennai',
        sub: 'Live client project · Full SDLC',
      },
    ],
  },
  {
    id: 'competition',
    icon: '🏆',
    title: 'Competition Record',
    color: '#F59E0B',
    items: [
      {
        title: 'SIH 2023 — Grand Finale',
        detail: 'Ministry of Education · AICTE',
      },
      {
        title: 'SPECTRON 2K25 — 1st Place',
        detail: 'IEEE & IEI Association',
      },
      {
        title: 'PRECISION+ 2K25 — 2nd Place',
        detail: 'National Level Symposium',
      },
      {
        title: 'Yuva AI-Thon — Special Honor',
        detail: 'VIT Chennai · IBM Z',
      },
    ],
  },
  {
    id: 'learning',
    icon: '📜',
    title: 'Verified Learning',
    color: '#10B981',
    items: [
      {
        title: 'Deep Learning Fundamentals',
        detail: 'IBM Cognitive Class · 2025',
      },
      {
        title: 'Applied Data Science with Python',
        detail: 'IBM Skills Network',
      },
      {
        title: 'PHP & MySQL Training',
        detail: 'IIT Bombay Spoken Tutorial · 2025',
      },
    ],
  },
  {
    id: 'numbers',
    icon: '⚡',
    title: 'By The Numbers',
    color: '#06B6D4',
    items: [
      { title: '5+ AI Systems Built' },
      { title: '2 Industry Internships' },
      { title: '6 Competition Awards' },
      { title: '90%+ Model Accuracy' },
      { title: '70+ Threat Patterns Engineered' },
      { title: 'Sub-300ms Inference Time' },
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: 'fintrust',
    tag: 'AI Security',
    tagColor: '#EF4444',
    title: 'FinTrust',
    problem: 'Banking LLMs had zero defense against prompt injection attacks.',
    approach: 'Layered 4-stage pipeline architecture.',
    built: 'Regex detector → Risk scorer (0–100) → ALLOW/WARN/BLOCK engine → Secure LLM gateway',
    results: 'Blocked majority of attacks across 5 categories, 70+ threat patterns engineered.',
    learned: 'AI security needs multiple defense layers — no single filter is enough.',
  },
  {
    id: 'hairsense',
    tag: 'Healthcare AI',
    tagColor: '#10B981',
    title: 'HairSenseAI',
    problem: 'No accessible early hair loss detection tool existed for everyday users.',
    approach: 'Dual prediction — image classification + symptom quiz.',
    built: 'CNN (90% accuracy) + Random Forest + FastAPI backend + MongoDB history',
    results: 'Sub-300ms inference · Full prediction history · Accessible UI via Streamlit',
    learned: 'Healthcare AI needs explainability + speed — black-box models don\'t work here.',
  },
  {
    id: 'crashx',
    tag: 'Computer Vision',
    tagColor: '#F59E0B',
    title: 'CrashX',
    problem: 'Road accidents were detected too late for emergency response.',
    approach: 'Real-time multi-camera monitoring pipeline.',
    built: 'YOLOv8 at 30FPS + Twilio WhatsApp alerts + Google Drive evidence backup',
    results: 'Alert triggered under 20 seconds · GPS severity scoring · Multi-camera support',
    learned: 'Real-time systems need robust fallback layers — alerts must never fail silently.',
  },
  {
    id: 'bfsi',
    tag: 'LLM Application',
    tagColor: '#8B5CF6',
    title: 'BFSI AI Assistant',
    problem: 'Call centers gave inconsistent, sometimes hallucinated AI responses.',
    approach: '3-tier intelligent query routing.',
    built: 'Dataset similarity match → Fine-tuned TinyLlama (LoRA) → ChromaDB RAG',
    results: 'Compliance guardrails prevent financial hallucinations · PII detection built-in',
    learned: 'LLM apps need guardrails before features — safety is a foundation, not a feature.',
  },
  {
    id: 'civicsense',
    tag: 'Smart City AI',
    tagColor: '#06B6D4',
    title: 'CivicSense AI',
    problem: 'Tamil Nadu civic issues detected only after complaints or slow manual inspections.',
    approach: 'AI patrol vehicle with real-time detection.',
    built: 'YOLOv8 on DroidCam feed → Severity classifier → GPS geo-tagging → Live Streamlit dashboard → Folium ward map with color-coded issue pins',
    results: '3 civic issue classes detected in real-time · Ward-level severity map for officials · 100% free stack — runs on a laptop',
    learned: 'Real-world civic AI needs offline-first design since city areas lack connectivity.',
    architecture: [
      'Phone Camera (DroidCam USB)',
      'OpenCV reads live frames',
      'YOLOv8 detects: pothole / garbage / sewage',
      'Severity: High (>75%) / Medium (50–75%) / Low (<50%)',
      'GPS tagged → detections.csv → Dashboard live update',
    ],
  },
];
