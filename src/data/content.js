// src/data/content.js
// Central data store – update this to change all site content.
// Keep claims in sync with the resume: every number here should be something you can show.

// Achievement images imported directly from src/assets so Vite bundles and resolves them across all deployment platforms
import convolveImg from '../assets/achievements/convolve.png';
import convolveGlassesImg from '../assets/achievements/convolve_glasses.png';
import quantumValleyImg from '../assets/achievements/quantum_valley.png';
import paytmImg from '../assets/achievements/paytm.jpg';

// Certification images
import certHuggingFace from '../assets/certifications/huggingface_agents.png';
import certOracle from '../assets/certifications/oracle_foundations.png';
import certInfosys from '../assets/certifications/infosys_deep_learning.png';
import certCourseraAlgo from '../assets/certifications/coursera_algorithmic_toolbox.jpg';
import certNptelCV from '../assets/certifications/nptel_computer_vision.png';
import certEdx from '../assets/certifications/edx_java_oop.png';

// Project thumbnails: video posters (first frame of the Drive demo), screenshots of the live
// deployments, or a rendered architecture card where there is no visual demo (CallMate, and the
// email classifier, whose live app opens on a login form).
import thumbMasthishq from '../assets/projects/masthishq.webp';
import thumbCallmate from '../assets/projects/callmate.webp';
import thumbVeritas from '../assets/projects/veritas.webp';
import thumbVoicelab from '../assets/projects/voicelab.webp';
import thumbQuantusight from '../assets/projects/quantusight.webp';
import thumbEmailClassifier from '../assets/projects/email_classifier.webp';
import thumbMeetingPrep from '../assets/projects/meeting_prep.webp';

export const personal = {
  name: "Krishna Koushik Padigala",
  tagline: "Multi-Agent Systems · LLM Applications · Voice AI",
  pitch: "I build agentic AI systems: voice agents, multi-agent pipelines, and retrieval that holds up outside the demo.",
  proof: "1st of 8,000+ · Convolve 4.0 Pan-IIT",
  email: "koushikpadigala2@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishna-koushik-padigala-691728305/",
  github: "https://github.com/krishk2",
  resume: "/resume.pdf",
};

export const education = [
  {
    title: "Rajiv Gandhi University of Knowledge Technologies, RK Valley",
    detail: "B.Tech in Computer Science and Engineering · GPA 8.81",
    duration: "Aug 2023 – Apr 2027",
  },
  {
    title: "Siemens Professional Education",
    detail: "Scholar, 4-year Mechatronics training · SMSCP Level-1 Certified · Communication and soft-skills workshops",
    duration: "2023 – 2027",
  },
];

export const experience = [
  {
    company: "Glassdata",
    location: "Hyderabad",
    role: "Agentic AI Intern",
    duration: "Jul 2026 – Nov 2026",
    bullets: [
      "Shipped an end-to-end self-hosted WebSocket speech pipeline with sub-2s round-trip latency.",
      "Led R&D on intent classification with contrastive Siamese models, replacing cloud LLMs.",
    ],
  },
  {
    company: "Siemens Technical Services",
    location: "Bangalore",
    role: "Technical Intern",
    duration: "May 2026 – Jul 2026",
    bullets: [
      "Prototyped a Neo4j graph model of Bangalore traffic across 10 major junctions, mapping road links and congestion propagation, with a node-centrality metric to rank bottlenecks.",
      "Contributed early research on an AI agent that generates graph models of road networks.",
    ],
  },
  {
    company: "Infosys Springboard",
    location: "Remote",
    role: "AI Intern",
    duration: "Nov 2025 – Jan 2026",
    bullets: [
      "Built an email triage pipeline sorting IT support emails into 4 categories and 3 priorities with TF-IDF and logistic regression ensembles over subject and body, deployed on Streamlit.",
      "Reached 0.90 accuracy and 0.90 weighted F1 on 1,092 held-out emails, ~6ms on CPU.",
    ],
  },
];

// `featured: true` projects get the full showcase card; the rest go in the compact grid.
export const projects = [
  {
    id: "masthishq",
    thumbnail: thumbMasthishq,
    featured: true,
    year: "2026",
    title: "Masthishq",
    subtitle: "AI Memory Assistant · Convolve 4.0 Winner",
    summary:
      "Multimodal memory aid for Alzheimer's and dementia patients: recognises faces and objects, recalls the memories attached to them, and answers questions grounded in those memories.",
    description:
      "Multimodal memory aid for Alzheimer's and dementia patients. FaceNet and YOLOv8 embeddings are indexed in Qdrant, hybrid retrieval grounds the LLM's answers, and speech and vision models run directly in the browser. Built by Team Twilight; 1st place at Convolve 4.0 Pan-IIT.",
    extendedDescription:
      "Masthishq (meaning 'Brain') acts as an external memory for Alzheimer's and dementia patients. A camera feed is matched against enrolled people and objects using FaceNet face embeddings and YOLOv8 detections stored in Qdrant. Questions such as \"who is this?\" or \"where does he live?\" are answered by an LLM grounded in the patient's own memories, retrieved with hybrid search: dense vectors and BM25 fused with Reciprocal Rank Fusion. Speech-to-text, voice activity detection and image captioning run in the browser via ONNX, and caregivers get a dashboard with login, push-notification reminders and memory quizzes. Built by Team Twilight and awarded 1st place at the Convolve 4.0 Pan-IIT Hackathon.",
    highlights: [
      "Face and object recall with FaceNet and YOLOv8 embeddings indexed in Qdrant",
      "Hybrid retrieval: dense vectors and BM25 fused with Reciprocal Rank Fusion",
      "In-browser speech and vision: Whisper, Silero VAD and Florence-2 via ONNX",
      "Caregiver dashboard with JWT auth, push reminders and memory quizzes",
      "1st place at Convolve 4.0 Pan-IIT Hackathon (8,000+ participants)",
    ],
    achievementImages: [
      {
        src: convolveImg,
        label: "Stage Award",
        caption: "Convolve 4.0 Pan-IIT Hackathon — 1st Place Award Ceremony on stage (Powered by Qdrant)",
      },
      {
        src: convolveGlassesImg,
        label: "Prize: Ray-Ban Meta",
        caption: "Ray-Ban Meta Wayfarer Smart Glasses won as 1st Place Prize for Masthishq",
      },
    ],
    tags: ["FastAPI", "React", "Qdrant", "Hybrid RAG", "FaceNet", "YOLOv8", "ONNX", "Groq"],
    github: "https://huggingface.co/spaces/Krishnakkp/masthishq",
    sourceLabel: "HF Space",
    video: "https://drive.google.com/file/d/1mq36FTSPY35Hbm681oE8DaL3NUPv87A6/preview",
    demo: "https://drive.google.com/file/d/1mq36FTSPY35Hbm681oE8DaL3NUPv87A6/view?usp=sharing",
    driveFolder: "https://drive.google.com/drive/u/4/folders/1MO1aNhguOguY9YpZB4rRInw50-J_40JM",
    live: "https://masthishq-frontend.onrender.com/",
    badge: "1st Place Convolve 4.0",
  },
  {
    id: "callmate",
    thumbnail: thumbCallmate,
    featured: true,
    year: "2026",
    title: "CallMate",
    subtitle: "Real-Time AI Phone Agent",
    summary:
      "Voice agent that answers your forwarded calls, works out why the caller is calling, ranks the call by priority, and sends you a summary.",
    description:
      "Real-time voice agent that answers forwarded calls in the owner's style, triages them, and sends a summary. A streaming telephony pipeline talks to a separate reasoning service over WebSockets; deployed on Render.",
    extendedDescription:
      "CallMate answers calls you forward to it. Audio streams from Twilio into Deepgram for speech-to-text, an LLM decides what to say, and ElevenLabs speaks the reply, with barge-in detection so callers can interrupt naturally. The telephony pipeline and the reasoning service are separate deployments that talk over a versioned WebSocket contract, and the pipeline degrades gracefully when the reasoning service is cold-starting. Each call gets a hybrid priority score (relationship weight, a Redis repeat-call window, LLM-judged urgency and a spam penalty) and long-term caller memory lives in pgvector. Prompt-injection guardrails and red-team evals such as bank OTP-scam calls test how the agent behaves under hostile input.",
    highlights: [
      "Streaming voice pipeline: Twilio, Deepgram STT, LLM, ElevenLabs TTS, with barge-in",
      "Telephony and reasoning split into two services over a versioned WebSocket contract",
      "Hybrid call priority: relationship, Redis repeat-call window, LLM urgency, spam penalty",
      "pgvector caller memory, prompt-injection guardrails and red-team evals (bank OTP scams)",
    ],
    tags: ["Python", "FastAPI", "Twilio", "Deepgram", "WebSockets", "Redis", "pgvector", "Render"],
    github: "https://github.com/krishk2/CallMate",
    live: null,
    badge: "Voice AI Agent",
  },
  {
    id: "veritas",
    thumbnail: thumbVeritas,
    featured: true,
    year: "2026",
    title: "Veritas.AI",
    subtitle: "Multi-Agent Fact-Checking System",
    summary:
      "Multimodal misinformation and deepfake verification engine: a LangGraph pipeline that investigates a claim along four tracks in parallel and returns a cited verdict.",
    description:
      "Multimodal misinformation and deepfake verification engine. A LangGraph pipeline short-circuits claims it has already seen and fans new ones out to four parallel investigation tracks, fused by judge agents into a cited verdict.",
    extendedDescription:
      "Veritas.AI checks a claim, image or video. A dedup router returns cached verdicts for claims it has seen before; new claims fan out to four parallel tracks: web retrieval, source-credibility scoring, image forensics (error-level analysis, EXIF and reverse image search) and video keyframe analysis. Evidence and judge agents fuse the results into a verdict with citations. Each agent is routed to the best available LLM across Groq, NVIDIA NIM, Cloudflare and Gemini, with automatic fallback when a provider is down. Verdicts are stored in Postgres and a Neo4j provenance graph, and surfaced through a Next.js dashboard and a Chrome extension.",
    highlights: [
      "LangGraph pipeline with a dedup router and 4 parallel investigation tracks",
      "Image forensics (ELA, EXIF, reverse image search) and video keyframe analysis",
      "Per-agent LLM routing across Groq, NVIDIA NIM, Cloudflare and Gemini with fallback",
      "Verdicts stored in Postgres and a Neo4j provenance graph; Next.js dashboard + Chrome extension",
    ],
    tags: ["LangGraph", "Python", "Groq", "Gemini", "Neo4j", "Postgres", "Next.js"],
    github: "https://github.com/krishk2/Veritas.AI",
    live: "https://veritas-ai-lovat.vercel.app/",
    badge: "Multi-Agent Fact Check",
  },
  {
    id: "voicelab",
    thumbnail: thumbVoicelab,
    year: "2026",
    title: "VoiceLab: TTS & ASR",
    subtitle: "Neural Speech Synthesis & Voice Cloning",
    summary:
      "Speech synthesis and zero-shot voice cloning platform with real-time waveform visualization and GPU inference backends.",
    description:
      "Speech synthesis and zero-shot voice cloning platform with real-time audio visualization, GPU inference via Google Colab and Hugging Face backends, and a Docker deployment with MongoDB persistence and JWT authentication.",
    extendedDescription:
      "VoiceLab is a text-to-speech, speech recognition and zero-shot voice cloning platform built for quick experimentation. It features real-time WebAudio waveform visualization, GPU inference through Google Colab and Hugging Face backends, and a Docker deployment backed by MongoDB for presets and JWT-based sessions.",
    highlights: [
      "Zero-shot voice cloning from a short reference clip",
      "Real-time waveform visualization in the browser",
      "GPU inference through Google Colab and Hugging Face backends",
      "Docker deployment with MongoDB persistence and JWT auth",
    ],
    tags: ["Neural TTS", "ASR", "Voice Cloning", "Hugging Face", "Docker", "MongoDB"],
    github: "https://github.com/krishk2/VoiceLab--TTS-and-ASR",
    live: "https://voice-lab-gqcl.onrender.com",
    badge: "Speech AI",
  },
  {
    id: "quantusight",
    thumbnail: thumbQuantusight,
    year: "2026",
    title: "QuantuSight",
    subtitle: "IBM Quantum Observability & Circuit Composer",
    summary:
      "IBM Quantum job-tracking dashboard and visual circuit composer, with ML estimates for queue times and error rates. Winner, Amaravati Quantum Valley Hackathon.",
    description:
      "Observability dashboard for IBM Quantum workflows, built for the Amaravati Quantum Valley Hackathon (Winner). Tracks job execution, estimates queue times and error rates with ML models, and includes a visual circuit composer with local simulation.",
    extendedDescription:
      "QuantuSight is a monitoring dashboard for IBM Quantum jobs, built for the Amaravati Quantum Valley Hackathon, where it won. It tracks job execution across IBM Quantum backends, uses ML models to estimate queue waiting times and device error rates, and offers a visual circuit composer with local statevector simulation.",
    highlights: [
      "Live IBM Quantum job and queue monitoring",
      "ML estimates for queue time and device error rates",
      "Visual circuit composer with local statevector simulation",
      "Winner, Amaravati Quantum Valley Hackathon (₹50,000 prize)",
    ],
    achievementImages: [
      {
        src: quantumValleyImg,
        label: "Winners Stage & Trophy",
        caption: "Amaravati Quantum Valley Hackathon — Grand Finale winners on stage with trophy and ₹50,000 cheque",
      },
    ],
    tags: ["IBM Quantum", "Qiskit", "Machine Learning", "Dashboards"],
    github: "https://github.com/krishk2/quantusight",
    live: "https://quantu-sight-accelerated.onrender.com",
    badge: "Hackathon Winner",
  },
  {
    id: "email-classifier",
    thumbnail: thumbEmailClassifier,
    year: "2026",
    title: "Enterprise Email Classifier",
    subtitle: "IT Support Email Triage · Infosys Springboard",
    summary:
      "Sorts IT support emails into 4 categories and 3 priority levels. 0.90 accuracy and 0.90 weighted F1 on 1,092 held-out emails, ~6ms per email on CPU.",
    description:
      "Email triage pipeline built during the Infosys Springboard internship. TF-IDF and logistic regression models over the subject and body are ensembled by averaging their probabilities, with rule-based priority overrides. Deployed on Streamlit.",
    extendedDescription:
      "Built during the Infosys Springboard AI internship, this pipeline triages IT support emails into four categories (request, complaint, feedback, spam) and three priority levels. Separate TF-IDF and logistic regression models for the subject and the body are ensembled by averaging their probabilities, and rule-based overrides adjust priority. On 1,092 held-out emails the category model reaches 0.90 accuracy and 0.90 weighted F1, and a full category-plus-priority prediction takes about 6ms on CPU. Deployed on Streamlit with an interactive test bench.",
    highlights: [
      "4 categories and 3 priority levels from subject and body",
      "TF-IDF + logistic regression ensemble with rule-based priority overrides",
      "0.90 accuracy and 0.90 weighted F1 on 1,092 held-out emails",
      "~6ms per email on CPU; live Streamlit test bench",
    ],
    tags: ["Scikit-learn", "TF-IDF", "NLP", "Streamlit"],
    github: "https://github.com/krishk2/Enterprise-email-classifier",
    live: "https://enterprise-email-classifier.streamlit.app/",
    badge: "NLP",
  },
  {
    id: "meeting-prep",
    thumbnail: thumbMeetingPrep,
    year: "2026",
    title: "Meeting Prep Agent",
    subtitle: "Team project · Hindsight Hackathon",
    summary:
      "Sales assistant agent that writes pre-meeting briefs, extracts action items after calls, and drafts follow-up emails. Built with a team for the Hindsight Hackathon.",
    description:
      "Team project for the Hindsight Hackathon. Writes pre-meeting briefs from past interactions, extracts sentiment and action items after calls with a Groq-hosted LLM, drafts follow-up emails in Gmail, and adapts to the rep's preferences through Hindsight's memory.",
    extendedDescription:
      "A sales assistant agent built as a team for the Hindsight Hackathon. Before a scheduled call it pulls the rep's calendar and past correspondence into a short brief. After the call it extracts sentiment and action items with a Groq-hosted LLM and drafts a follow-up email in Gmail, using Hindsight's memory to adapt to how the rep writes.",
    highlights: [
      "Pre-call briefs from calendar and past correspondence",
      "Post-call action items and sentiment with a Groq-hosted LLM",
      "Follow-up drafts in Gmail that adapt via Hindsight memory",
      "Team project for the Hindsight Hackathon",
    ],
    tags: ["FastAPI", "React", "Groq", "Gmail API", "Google Calendar"],
    github: "https://github.com/Pasalavijay799/meeting-prep-agent",
    video: "https://drive.google.com/file/d/1sXt4R2UMOnmO0yUck7cl9stCuMtTe2Mk/preview",
    demo: "https://drive.google.com/file/d/1sXt4R2UMOnmO0yUck7cl9stCuMtTe2Mk/view?usp=drive_link",
    live: null,
    badge: "Hackathon",
  },
];

export const accomplishments = [
  {
    title: "1st of 8,000+ participants — Convolve 4.0 Pan-IIT Hackathon",
    detail: "Multi-Agent Systems Track · ₹1,00,000 prize · Team Twilight (Masthishq)",
    year: "2026",
    video: "https://drive.google.com/file/d/1mq36FTSPY35Hbm681oE8DaL3NUPv87A6/preview",
    folder: "https://drive.google.com/drive/u/4/folders/1MO1aNhguOguY9YpZB4rRInw50-J_40JM",
    projectTitle: "Masthishq",
    images: [
      {
        src: convolveImg,
        label: "Stage Award",
        caption: "Convolve 4.0 Pan-IIT AI/ML Hackathon — 1st Place Award Ceremony on stage (Multi-Agent Systems Track, Powered by Qdrant)",
        alt: "Convolve 4.0 Pan-IIT Hackathon Award Ceremony on stage",
      },
      {
        src: convolveGlassesImg,
        label: "Prize: Ray-Ban Meta",
        caption: "Ray-Ban Meta Wayfarer Smart Glasses — 1st Place Prize won for Masthishq AI Assistant",
        alt: "Ray-Ban Meta Smart Glasses Prize won at Convolve 4.0",
      },
    ],
  },
  {
    title: "1st Place — Amaravati Quantum Valley Hackathon",
    detail: "Job-tracking dashboard for IBM Quantum (QuantuSight) · ₹50,000 prize",
    year: "2026",
    link: "https://quantu-sight-accelerated.onrender.com",
    projectTitle: "QuantuSight",
    images: [
      {
        src: quantumValleyImg,
        label: "Winners Stage & Trophy",
        caption: "Amaravati Quantum Valley Hackathon — Grand Finale winners on stage with trophy, medals and ₹50,000 cheque (IBM Quantum)",
        alt: "Amaravati Quantum Valley Hackathon Grand Finale winners",
      },
    ],
  },
  {
    // Year not confirmed yet, so the year column is left empty.
    title: "Top 20 — Cisco thingQbator (Cohort 8)",
    detail: "SeeQuence smart glasses for the visually impaired · ₹15,000 grant",
  },
  {
    title: "Finalist among 4,000+ participants — Paytm Build for India",
    detail: "Built a voice-enabled feature navigator",
    year: "2026",
    images: [
      {
        src: paytmImg,
        label: "Hackathon Deep Work",
        caption: "Paytm Build for India Hackathon — finalist team building a voice-enabled feature navigator at the venue",
        alt: "Paytm Build for India Hackathon finalist team working",
      },
    ],
  },  {
    title: "Siemens Professional Education Scholar",
    detail: "1 of 300 selected nationwide from 7,000+ applicants · 4-year Mechatronics training",
    year: "2023",
  },
];

export const certifications = [
  {
    title: "AI Agents Course",
    issuer: "Hugging Face",
    image: certHuggingFace,
    link: "https://drive.google.com/file/d/1r3sZEb5SFfspi3hUvVbGFEzBNTKoMJrJ/view?usp=sharing",
    tag: "Multi-Agent AI",
    year: "2026",
  },
  {
    title: "Certified Foundations Associate",
    issuer: "Oracle",
    image: certOracle,
    link: "https://brm-certview.oracle.com/ords/certview/ecertificate?ssn=OC7480841&trackId=OCI25AICFA&key=368ac6692cbd8982837975065decb19dff7473d9",
    tag: "Cloud & AI",
    year: "2026",
  },
  {
    title: "Deep Learning",
    issuer: "Infosys Springboard",
    image: certInfosys,
    link: "https://drive.google.com/file/d/1fRuK5r6Fa9ZaxrqHmZzZtPD_YNf9FPUa/view",
    tag: "Deep Learning",
    year: "2026",
  },
  {
    title: "Computer Vision",
    issuer: "NPTEL",
    image: certNptelCV,
    link: "https://drive.google.com/file/d/1oqJnK2IbEaIsWKnU6uZQURp-4I8NFApv/view?usp=sharing",
    tag: "Computer Vision",
    year: "2026",
  },
  {
    title: "Algorithmic Toolbox",
    issuer: "UC San Diego · Coursera",
    image: certCourseraAlgo,
    link: "https://coursera.org/share/8b707eb2f14751233b775187a87b923c",
    tag: "Algorithms",
    year: "2026",
  },
  {
    title: "Java Programming: Object-Oriented Design",
    issuer: "Codio · edX (Verified)",
    image: certEdx,
    link: "https://courses.edx.org/certificates/1c23caa5ca2d48949183475ac66837f6",
    tag: "Object-Oriented Design",
    year: "2024",
  },
];

export const skills = {
  Languages: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "C"],
  "Agentic & LLM Systems": ["LangGraph", "CrewAI", "Multi-Agent Orchestration", "Hybrid RAG", "Prompt-Injection Guardrails", "Red-Team Evals", "Claude Code"],
  "ML, Speech & Vision": ["PyTorch", "Hugging Face", "Siamese Models", "ONNX", "Scikit-learn", "OpenCV"],
  "Backend, Data & Infra": ["FastAPI", "Node.js", "WebSockets", "PostgreSQL (pgvector)", "Redis", "Qdrant", "Neo4j", "MongoDB", "Docker", "GitHub Actions"],
};
