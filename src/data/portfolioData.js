export const PROFILE = {
  name: "Rutvi Gautami",
  role: "Software Engineer",
  location: "Gondal, Gujarat, India",
  email: "rutvigautami1@gmail.com",
  phone: "+91 8320325774",
  linkedin: "https://www.linkedin.com/in/RutviGautami",
  github: "https://github.com/RutviGautami",
  leetcode: "https://leetcode.com/u/Rutvi_Gautami",
  codeforces: "https://codeforces.com/profile/Rutvi_G",
  hackerrank: "https://hackerrank.com/h24010101077",
  techfestDrive: "https://drive.google.com/drive/folders/18NwYG5ozi4XSRpTpFOR3gVWNyF49DBDa?usp=sharing"
};

export const STATS = [
  { label: "B.Tech CSE CGPA", value: "8.64 / 10", accent: "text-cyan-400" },
  { label: "Teaching Assistant", value: "1 Year", accent: "text-violet-400" },
  { label: "ML Model Accuracy", value: "91.34%", accent: "text-pink-400" },
  { label: "Major Builds", value: "6+ Apps", accent: "text-emerald-400" }
];

export const PROJECTS = [
  {
    id: "spms",
    title: "Student Project Management System (SPMS)",
    subtitle: "Enterprise Full-Stack Web App",
    category: "Full-Stack",
    gradient: "from-cyan-500/20 via-blue-500/10 to-indigo-500/20",
    borderAccent: "hover:border-cyan-400/60",
    badge: "ASP.NET Core 10 + React 18",
    repoUrl: "https://github.com/RutviGautami/SPMS-FullStack",
    stack: ["C#", "ASP.NET Core 10", "EF Core", "SQL Server", "JWT + Refresh Tokens", "FluentValidation", "React 18", "Tailwind CSS", "Recharts"],
    summary:
      "Full-stack academic project and task portal backed by 12 RESTful ASP.NET Core controllers, SQL Server, JWT refresh-token rotation, and role-based analytics dashboards.",
    highlights: [
      "Engineered 12 REST API controllers with custom ValidationFilter (FluentValidation), GlobalExceptionFilter, standardized ApiResponse DTOs, and OpenAPI/Scalar docs.",
      "Implemented stateless JWT Bearer + Refresh Token rotation with automatic client-side token refresh and protected routes for Admin, Faculty, and Student tiers.",
      "Built role-specific React + Recharts dashboards tracking project allocations, task scores, and milestone progress."
    ],
    architecture: "React 18 SPA -> Axios/Fetch Interceptor (Auto Refresh Token) -> ASP.NET Core 10 API Gateway -> FluentValidation & Global Filters -> EF Core -> SQL Server"
  },
  {
    id: "beatsync",
    title: "BeatSync AI — Music Genre Classification",
    subtitle: "ML Spectral Audio Pipeline & Web App",
    category: "AI & ML",
    gradient: "from-fuchsia-500/20 via-pink-500/10 to-violet-500/20",
    borderAccent: "hover:border-pink-400/60",
    badge: "91.34% SVM Accuracy",
    repoUrl: "https://github.com/RutviGautami/BeatSync-AI",
    stack: ["Python", "FastAPI", "Scikit-learn", "Librosa", "NumPy", "React 19", "Framer Motion", "Web Audio API"],
    summary:
      "End-to-end machine learning audio classifier trained on 57 spectral features across 10 GTZAN genres, benchmarking 7 models and serving real-time inference via FastAPI.",
    highlights: [
      "Benchmarked 7 classifiers (SVC RBF, KNN, MLP, Random Forest, Gradient Boosting, Logistic Regression, Decision Tree), reaching 91.34% accuracy with SVM RBF.",
      "Extracted 57 spectral features (MFCCs, Chroma STFT, Spectral Centroid, Bandwidth, Rolloff, Zero-Crossing Rate, RMS) via Librosa and serialized the scaler + model to best_model.pkl.",
      "Built a kinetic React 19 + Framer Motion frontend featuring waveform visualizers, genre radar charts, and Web Audio API fallback."
    ],
    architecture: "Audio Upload / Web Audio Synth -> FastAPI (/api/predict) -> Librosa 57-Feature Extractor -> StandardScaler + SVM RBF (best_model.pkl) -> React 19 Radar UI"
  },
  {
    id: "polaris",
    title: "POLARIS — Polar Science & Knowledge Portal",
    subtitle: "Smart India Hackathon 2026 (SIH26063)",
    category: "AI & ML",
    gradient: "from-teal-500/20 via-cyan-500/10 to-sky-500/20",
    borderAccent: "hover:border-teal-400/60",
    badge: "SIH 2026 • Team AUTOMINDS",
    repoUrl: "https://github.com/RutviGautami/sih-polar-science-hub",
    stack: ["React 18", "Leaflet GIS", "Recharts", "Node.js", "Express", "MongoDB", "Python FastAPI", "PyPDF2", "Gemini 1.5 Flash (RAG)"],
    summary:
      "Integrated Polar Science Outreach, Knowledge Repository & Media Portal for MoES featuring dual-pole GIS mapping, weather risk telemetry, and page-cited RAG AI.",
    highlights: [
      "Built a dual-pole Leaflet GIS observatory explorer (Bharati, Maitri, Himadri, Himansh) paired with Recharts telemetry computing Siple-Passel wind chill and 3h pressure-tendency alerts.",
      "Integrated a Python FastAPI RAG microservice (PyPDF2, in-memory cosine vector cache, Gemini 1.5 Flash) answering queries strictly with verbatim NCPOR page-level citations.",
      "Implemented JWT RBAC, quarantined admin curator approval workflows, and a bilingual English/Hindi (i18n) UI."
    ],
    architecture: "React 18 + Leaflet GIS & i18n -> Node.js/Express + MongoDB (JWT RBAC) -> Python FastAPI RAG Service (PyPDF2 + Cosine Cache + Gemini 1.5 Flash)"
  },
  {
    id: "mcqhub",
    title: "MCQ Hub AI — Exam & Study Generator",
    subtitle: "In-Browser Document Parser & LLM Engine",
    category: "AI & ML",
    gradient: "from-amber-500/20 via-orange-500/10 to-rose-500/20",
    borderAccent: "hover:border-amber-400/60",
    badge: "React 19 + PDF.js + JSZip",
    repoUrl: "https://github.com/RutviGautami/MCQ-Hub-AI",
    liveUrl: "https://rutvigautami.github.io/MCQ-Hub-AI/",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "PDF.js", "JSZip", "Gemini API", "OpenAI API"],
    summary:
      "Interactive AI exam platform that parses PDF and PPTX slides directly in the browser to extract topics and generate slide-cited MCQs with 5 study modes.",
    highlights: [
      "Built client-side PDF.js (bundled .mjs worker) and JSZip PPTX XML parsers with live extraction progress and automatic topic detection.",
      "Engineered a multi-provider AI generator (Gemini, OpenAI, public fallback) using few-shot prompting for slide-title citations and distractor analysis.",
      "Shipped Practice, Typeform Quiz, Timed Exam, Flashcards, and AI Chat modes with localStorage history and JSON/CSV/Print-PDF export."
    ],
    architecture: "Browser Upload (PDF/PPTX) -> PDF.js / JSZip XML Parser -> Few-Shot Prompt Engine (Gemini / OpenAI) -> 5 Study Modes + JSON/CSV/PDF Export"
  },
  {
    id: "smms",
    title: "Student Mentoring Management System (SMMS)",
    subtitle: "Multi-Role Mentoring & Reporting Portal",
    category: "Full-Stack",
    gradient: "from-indigo-500/20 via-purple-500/10 to-blue-500/20",
    borderAccent: "hover:border-indigo-400/60",
    badge: "Express.js + React",
    repoUrl: "https://github.com/RutviGautami/SMMS-FullStack",
    stack: ["React", "React Router", "Bootstrap 5", "Node.js", "Express.js", "PostgreSQL / SQL"],
    summary:
      "Multi-role Admin, Mentor, and Student portal for mentor allocation, CSV bulk student import, session scheduling, bidirectional feedback, and CSV/PDF reporting.",
    highlights: [
      "Built REST endpoints in Express.js for mentors, students, mentor assignment, CSV bulk import, sessions, feedback, reminders, and summary metrics.",
      "Created role-tailored React dashboards with offline local fallback, department summaries, and one-click CSV & Print-PDF report export."
    ],
    architecture: "React + Bootstrap 5 Client -> Express.js REST API -> Persistent Data Store / SQL -> Live Reporting & CSV/PDF Export"
  },
  {
    id: "techfest",
    title: "TechFest Interactive Web & 3D Suite",
    subtitle: "High-Motion Event & Creative Web Builds",
    category: "Creative Web",
    gradient: "from-violet-500/20 via-cyan-500/10 to-emerald-500/20",
    borderAccent: "hover:border-emerald-400/60",
    badge: "TechFest Portfolio",
    externalUrl: "https://drive.google.com/drive/folders/18NwYG5ozi4XSRpTpFOR3gVWNyF49DBDa?usp=sharing",
    stack: ["Interactive Web", "3D Showcase", "Parallax Motion", "Landing Page Design"],
    summary:
      "Collection of animated TechFest web experiences—techfest-official, techfest-3d, cyborg-landing-page, and parallax-odyssey—built with immersive scroll and motion choreography.",
    highlights: [
      "Designed and built the techfest-official, techfest-3d, cyborg-landing-page, and parallax-odyssey showcase projects.",
      "Recognized with a College Ambassador Offer Letter from TechFest to represent the festival and lead campus outreach."
    ],
    architecture: "Interactive Motion UI -> Parallax & 3D Visuals -> Event Showcase & Campus Outreach"
  }
];

export const EXPERIENCE = [
  {
    role: "Teaching Assistant (TA) — T-SQL",
    org: "Darshan University",
    duration: "6 Months",
    points: [
      "Assisted undergraduate students during T-SQL lab sessions with writing SQL queries, debugging errors, and understanding relational database concepts."
    ]
  },
  {
    role: "Teaching Assistant (TA) — Data Structures - I",
    org: "Darshan University",
    duration: "6 Months",
    points: [
      "Guided students in Data Structures - I labs with implementing core data structures, tracing program logic, and fixing code issues."
    ]
  },
  {
    role: "College Ambassador (Offer Letter Recipient)",
    org: "TechFest",
    duration: "Campus Leadership",
    points: [
      "Selected as TechFest College Ambassador to represent the festival on campus and drive student participation."
    ]
  }
];

export const TARGET_ROLES = [
  {
    id: "swe",
    label: "Software Engineer",
    code: "ROLE.01 // SDE",
    accent: "from-cyan-400 to-blue-500",
    borderAccent: "border-cyan-400/45",
    headline: "Writing modular, debuggable systems backed by DSA and solid architecture.",
    pitch:
      "Grounded in Data Structures & Algorithms (C, Java, Python), OOP, and competitive coding — reinforced by 6 months teaching Data Structures I labs to undergraduate batches.",
    proofPoints: [
      "1st Position in a competitive HackerRank coding contest; active on LeetCode & Codeforces.",
      "6 months as Teaching Assistant mentoring students on pointer mechanics, recursion, and algorithmic complexity.",
      "Delivered multi-layered SPMS (ASP.NET Core + React) and SMMS (Express + MySQL + React) systems end-to-end."
    ],
    tools: ["DSA (C / Java / Python)", "OOP", "ASP.NET Core", "Node.js", "React", "Git & GitHub"],
    matchingCategory: "Full-Stack"
  },
  {
    id: "ml",
    label: "ML & AI Engineer",
    code: "ROLE.02 // AI-ML",
    accent: "from-fuchsia-400 to-pink-500",
    borderAccent: "border-pink-400/45",
    headline: "From raw feature extraction & model benchmarking to production FastAPI inference.",
    pitch:
      "Built applied ML classifiers and Retrieval-Augmented Generation (RAG) workflows — comparing classic ML pipelines systematically and shipping interactive inference APIs.",
    proofPoints: [
      "BeatSync AI: Extracted 57 spectral audio features via Librosa across 10 GTZAN genres, benchmarked 7 models, and reached 91.34% accuracy with an RBF SVM.",
      "POLARIS (SIH 2026): Integrated a Python FastAPI RAG service (PyPDF2 + cosine cache + Gemini 1.5 Flash) producing verbatim page-level citations.",
      "MCQ Hub AI: Engineered client-side PDF/PPTX topic extraction and multi-provider LLM quiz/flashcard pipelines."
    ],
    tools: ["Python", "Scikit-learn", "Librosa", "FastAPI", "PyPDF2", "Pandas", "RAG / LLM APIs"],
    matchingCategory: "AI & ML"
  },
  {
    id: "data",
    label: "Data & SQL Analyst",
    code: "ROLE.03 // DATA",
    accent: "from-emerald-400 to-cyan-500",
    borderAccent: "border-emerald-400/45",
    headline: "Turning relational schemas, aggregations, and telemetry into clear analytics.",
    pitch:
      "Combining deep SQL Server / T-SQL mentorship with Pandas data wrangling, MongoDB aggregation pipelines, and interactive Recharts & Leaflet GIS visualizations.",
    proofPoints: [
      "6 months as T-SQL Teaching Assistant guiding students on joins, constraints, stored procedures, triggers, UDFs, and cursors.",
      "Designed normalized multi-table relational databases in SQL Server (EF Core) & MySQL plus MongoDB aggregation & $lookup pipelines.",
      "Built role-based analytics dashboards (Recharts) and polar environmental telemetry + Siple-Passel risk alerts in POLARIS."
    ],
    tools: ["T-SQL / SQL Server", "PostgreSQL & MySQL", "MongoDB Aggregation", "Pandas", "Recharts", "Leaflet GIS"],
    matchingCategory: "AI & ML"
  },
  {
    id: "fullstack",
    label: "Full-Stack Developer",
    code: "ROLE.04 // WEB",
    accent: "from-violet-400 to-cyan-400",
    borderAccent: "border-violet-400/45",
    headline: "Owning every layer — auth & REST contracts to responsive, kinetic React UIs.",
    pitch:
      "Experienced across both C#/.NET and Node.js/Express backends paired with modern React, Tailwind CSS, Framer Motion, and client-side document engines.",
    proofPoints: [
      "SPMS: 12 REST API controllers in ASP.NET Core 10, FluentValidation filters, JWT refresh-token rotation, and React 18 dashboards.",
      "SMMS: Express 5 + MySQL REST backend with JWT + bcrypt auth connected to Admin, Mentor, and Student portals.",
      "MCQ Hub AI & TechFest Suites: Live deployed React apps with interactive Framer Motion & parallax choreography."
    ],
    tools: ["React 18/19", "Tailwind CSS", "Framer Motion", "Node.js / Express", "ASP.NET Core 10", "JWT Auth"],
    matchingCategory: "Full-Stack"
  },
  {
    id: "backend",
    label: "Backend & API Engineer",
    code: "ROLE.05 // API",
    accent: "from-amber-400 to-orange-500",
    borderAccent: "border-amber-400/45",
    headline: "Clean validation filters, structured DTOs, RBAC security, and reliable persistence.",
    pitch:
      "Focused on predictable API contracts, global error handling, role-based access control, and multi-database persistence across SQL and NoSQL stores.",
    proofPoints: [
      "Engineered standardized ApiResponse DTOs, ValidationFilter, GlobalExceptionFilter, and OpenAPI/Scalar docs in ASP.NET Core 10.",
      "Built Express 5 modular MVC APIs (models, services, routes, JWT middleware) backed by MySQL.",
      "Implemented Python FastAPI inference & RAG microservices communicating alongside Node/MongoDB backends."
    ],
    tools: ["ASP.NET Core 10", "EF Core", "Express 5", "FastAPI", "JWT + Refresh Tokens", "REST / OpenAPI"],
    matchingCategory: "Full-Stack"
  }
];

export const SKILLS = [
  {
    group: "Languages",
    items: ["C#", "Java", "Python", "JavaScript (ES6+)", "C", "SQL"]
  },
  {
    group: "Frontend & Motion",
    items: ["React 18/19", "Vite", "Tailwind CSS", "Framer Motion", "Lenis", "Bootstrap 5", "Leaflet GIS", "Recharts", "HTML5 / CSS3"]
  },
  {
    group: "Backend & AI/ML",
    items: ["ASP.NET Core 10", "EF Core", "Node.js", "Express.js", "FastAPI", "Scikit-learn", "Librosa", "Pandas", "PyPDF2", "JWT", "FluentValidation", "RAG (Gemini / OpenAI)"]
  },
  {
    group: "Databases & CS Core",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks", "Git & GitHub"]
  }
];

