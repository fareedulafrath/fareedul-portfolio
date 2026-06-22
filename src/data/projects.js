export const LINKS = {
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com/fareedulafrath',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/mohamed-fareedul-afrath-a-f-017743378/',
  email: import.meta.env.VITE_EMAIL || 'fareedulafr@gmail.com',
  resume: '/resume.pdf',

  projects: {
    fintrust: import.meta.env.VITE_FINTRUST_REPO || 'https://github.com/fareedulafrath/Secure-AI-Agent-Sandbox-for-Prompt-Injection-Defense-in-Banking-Systems',
    hairsense: import.meta.env.VITE_HAIRSENSE_REPO || 'https://github.com/fareedulafrath/HairSenseAI---Hair-Health-Detection-and-Recommendation-System',
    crashx: import.meta.env.VITE_CRASHX_REPO || 'https://github.com/fareedulafrath/-CrashX-AI-Based-Accident-Detection-System-and-Alert-System',
    bfsi: import.meta.env.VITE_BFSI_REPO || 'https://github.com/fareedulafrath/BFSI-Call-Center-AI-Assistant',
    civicsense: import.meta.env.VITE_CIVICSENSE_REPO || 'COMING_SOON',
  },
};

export const PROJECTS = [
  {
    id: 'fintrust',
    tag: 'AI Security',
    tagColor: '#EF4444',
    name: 'FinTrust',
    subtitle: 'AI Security Sandbox for Banking LLMs',
    description:
      'Defends banking AI agents from prompt injection attacks using a 4-stage security pipeline scanning 70+ threat patterns across 5 attack categories with real-time ALLOW/WARN/BLOCK decisions.',
    stack: ['React', 'LLaMA 3.3', 'Supabase', 'Vercel', 'Groq'],
    github: LINKS.projects.fintrust,
    icon: '🛡️',
  },
  {
    id: 'hairsense',
    tag: 'Healthcare AI',
    tagColor: '#10B981',
    name: 'HairSenseAI',
    subtitle: 'Hair Loss Detection & Recommendation System',
    description:
      'Dual-prediction engine combining CNN image classifier (90% accuracy, sub-300ms inference) and Random Forest symptom quiz for accessible hair health assessment.',
    stack: ['Python', 'PyTorch', 'FastAPI', 'Streamlit', 'MongoDB'],
    github: LINKS.projects.hairsense,
    icon: '🧬',
  },
  {
    id: 'crashx',
    tag: 'Computer Vision',
    tagColor: '#F59E0B',
    name: 'CrashX',
    subtitle: 'Real-Time Accident Detection & Alert System',
    description:
      'Multi-camera road accident detection using YOLOv8 at 30FPS with automated WhatsApp alerts via Twilio, GPS severity scoring and Google Drive evidence backup.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Twilio', 'Google Drive'],
    github: LINKS.projects.crashx,
    icon: '🚨',
  },
  {
    id: 'bfsi',
    tag: 'LLM Application',
    tagColor: '#8B5CF6',
    name: 'BFSI AI Assistant',
    subtitle: 'Compliant 3-Tier Call Center Intelligence',
    description:
      'Intelligent routing system — dataset similarity match → LoRA fine-tuned TinyLlama → ChromaDB RAG — with PII detection and compliance guardrails preventing financial hallucinations.',
    stack: ['Python', 'TinyLlama', 'ChromaDB', 'RAG', 'FastAPI'],
    github: LINKS.projects.bfsi,
    icon: '🏦',
  },
  {
    id: 'civicsense',
    tag: 'Smart City AI',
    tagColor: '#06B6D4',
    name: 'CivicSense AI',
    subtitle: 'Smart Civic Infrastructure Monitoring System',
    description:
      'AI-powered patrol system using a camera-mounted vehicle with YOLOv8 to detect potholes, garbage dumps and sewage overflow in real-time — geo-tagged by ward with severity classification on a live municipal dashboard.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Streamlit', 'Folium', 'GPS'],
    github: LINKS.projects.civicsense,
    icon: '🏙️',
    comingSoon: true,
  },
];
