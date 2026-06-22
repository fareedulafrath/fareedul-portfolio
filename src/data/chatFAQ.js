export const FAQ_DATA = [
  {
    keywords: ['project', 'built', 'build', 'work', 'portfolio'],
    answer:
      "Fareedul has built 5 AI systems: FinTrust (LLM Security for banking), HairSenseAI (CNN — 90% accuracy), CrashX (YOLOv8 accident detection + WhatsApp alerts), BFSI AI Assistant (3-tier RAG pipeline), and CivicSense AI (Smart city pothole/garbage/sewage detection with ward-level dashboard). Every project solves a real-world problem.",
  },
  {
    keywords: ['intern', 'internship', 'experience', 'company'],
    answer:
      "Fareedul completed 2 industry internships: AI Engineer at AtumX Innovations (Dec 2024 – Jan 2025) training ML models for real-world deployment, and Software Intern at Headers Software Solutions (Jun – Jul 2025) delivering a live biometric attendance system for a client with full SDLC exposure.",
  },
  {
    keywords: ['hackathon', 'award', 'win', 'competition', 'prize'],
    answer:
      "Fareedul has 6 competition achievements: SIH 2023 Grand Finalist (Ministry of Education & AICTE), 1st Place SPECTRON 2K25 (IEEE & IEI), 2nd Place PRECISION+ 2K25 National Symposium, and Special Honor at Yuva AI-Thon VIT Chennai (IBM Z backed).",
  },
  {
    keywords: ['skill', 'tech', 'technology', 'stack', 'language', 'framework'],
    answer:
      "Core skills: Python, PyTorch, TensorFlow, CNN, YOLOv8, OpenCV (Computer Vision), LLM Integration, RAG Systems, Prompt Engineering, AI Security (GenAI), FastAPI, MongoDB, Streamlit, REST APIs, AWS, SQL, Git & GitHub. Specialized in building end-to-end AI pipelines from model to deployment.",
  },
  {
    keywords: ['available', 'join', 'start', 'hire', 'immediate', 'ready'],
    answer:
      "Yes! Fareedul is immediately available and actively seeking his first AI/ML opportunity. He can join within 15 days. Based in Chennai — open to on-site, hybrid and remote roles across Chennai, Bangalore, Hyderabad or fully remote.",
  },
  {
    keywords: ['contact', 'reach', 'email', 'connect', 'message'],
    answer:
      "Reach Fareedul at fareedulafr@gmail.com or LinkedIn at linkedin.com/in/fareedulafrath. He typically responds within 24 hours. You can also use the contact form on this page!",
  },
  {
    keywords: ['education', 'college', 'degree', 'study', 'graduate'],
    answer:
      "B.Tech in Artificial Intelligence & Data Science from BS Abdur Rahman Crescent Institute of Science and Technology, Chennai — graduating May 2026. HSC board topper in German with 88% overall score.",
  },
  {
    keywords: ['different', 'unique', 'special', 'stand out', 'why', 'better'],
    answer:
      "Unlike most freshers who show Jupyter notebooks, Fareedul builds complete systems with real APIs and real results: an LLM security sandbox for banks, a healthcare AI with 90% accuracy, a real-time accident detector with WhatsApp alerts, and a smart city civic monitoring system with GPS ward mapping — all as a 2026 fresher.",
  },
  {
    keywords: ['location', 'where', 'city', 'based', 'remote', 'relocate'],
    answer:
      "Based in Chennai, Tamil Nadu, India. Open to Chennai, Bangalore, Hyderabad or fully remote roles. Also open to relocation for the right opportunity.",
  },
  {
    keywords: ['salary', 'ctc', 'compensation', 'pay'],
    answer:
      "Fareedul is open to discussing compensation based on the role. Please reach out at fareedulafr@gmail.com to discuss further.",
  },
  {
    keywords: ['civic', 'civicsense', 'city', 'pothole', 'garbage', 'municipal'],
    answer:
      "CivicSense AI is Fareedul's smart city project — a YOLOv8-powered patrol system that detects potholes, garbage dumps and sewage overflow from a camera-mounted vehicle. Issues are GPS geo-tagged by ward, severity-classified (High/Medium/Low) and displayed on a live Folium ward map dashboard for municipal officials. Built entirely on a free stack — runs on a laptop.",
  },
  {
    keywords: ['why hire', 'hire', 'why should we hire', 'why you', 'strength', 'advantage'],
    answer:
      "Fareedul brings end-to-end AI engineering capability. Unlike many fresh graduates who focus only on model development, he builds complete systems including AI models, APIs, dashboards, deployment workflows, security layers and user-facing applications.",
  },
  {
    keywords: ['end to end', 'builder', 'full system', 'complete system'],
    answer:
      "Fareedul does not stop at model training. His projects include complete AI systems such as FinTrust (LLM Security Sandbox), HairSenseAI (CNN + FastAPI + MongoDB), CrashX (YOLOv8 + WhatsApp Alerts) and CivicSense AI (GPS-enabled Smart City Monitoring Dashboard).",
  },
  {
    keywords: ['problem solver', 'real world', 'real problem'],
    answer:
      "Every project in Fareedul's portfolio solves a practical problem: healthcare diagnostics, banking AI security, road safety monitoring and smart city infrastructure management.",
  },
  {
    keywords: ['team', 'teamwork', 'internship', 'industry ready'],
    answer:
      "Fareedul completed two industry internships and worked with real development workflows, SDLC practices, debugging, optimization and deployment-oriented projects.",
  },
  {
    keywords: ['growth', 'learning', 'future', 'currently building'],
    answer:
      "Fareedul continuously explores emerging AI technologies including AI Agents, LLM Security, RAG Systems, Computer Vision and Generative AI. He actively builds projects beyond academic requirements.",
  },
  {
    keywords: ['fintrust', 'security', 'banking', 'llm', 'prompt injection'],
    answer:
      "FinTrust is Fareedul's flagship AI Security Sandbox for Banking LLMs. It implements a 4-stage pipeline: Regex threat detection → Risk scoring (0–100) → ALLOW/WARN/BLOCK engine → Secure LLM gateway. It scans 70+ threat patterns across 5 attack categories in real-time.",
  },
  {
    keywords: ['hairsense', 'hair', 'cnn', 'healthcare'],
    answer:
      "HairSenseAI uses a dual-prediction engine: a CNN image classifier achieving 90% accuracy with sub-300ms inference, plus a Random Forest symptom quiz. Built with PyTorch, FastAPI, MongoDB and Streamlit for a complete healthcare AI pipeline.",
  },
  {
    keywords: ['crashx', 'accident', 'yolo', 'whatsapp', 'detection'],
    answer:
      "CrashX is a real-time road accident detection system using YOLOv8 at 30FPS. When an accident is detected, it triggers automated WhatsApp alerts via Twilio, captures GPS coordinates for severity scoring, and backs up evidence to Google Drive — all within 20 seconds.",
  },
];

export const SUGGESTED_CHIPS = [
  "What projects has he built?",
  "Tell me about his internships",
  "What hackathons has he won?",
  "What makes him different?",
  "Is he available immediately?",
  "Tell me about CivicSense AI",
  "How to contact him?",
];

export const getResponse = (userMessage) => {
  const msg = userMessage.toLowerCase();
  for (const faq of FAQ_DATA) {
    if (faq.keywords.some((keyword) => msg.includes(keyword))) {
      return faq.answer;
    }
  }
  return "Great question! For more details please reach out to Fareedul at fareedulafr@gmail.com or use the contact form below. He responds within 24 hours!";
};
