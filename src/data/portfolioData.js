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

export const DOORS = [
  {
    id: "roles",
    num: "01",
    dimension: "Form",
    name: "The Hall of Roles",
    subtitle: "Versatility Across Engineering Disciplines",
    accent: "from-[#ff4da6] to-[#ff8f5c]",
    borderGlow: "hover:border-[#ff5ca8]/60",
    aura: "rgba(255, 77, 166, 0.24)",
    summary: "Interactive readiness across Software Engineering, ML/AI, Data Analytics, Full-Stack, and Backend roles."
  },
  {
    id: "systems",
    num: "02",
    dimension: "Structure",
    name: "The Systems Foundry",
    subtitle: "Full-Stack & Backend Architecture",
    accent: "from-[#a855f7] to-[#6366f1]",
    borderGlow: "hover:border-[#a855f7]/60",
    aura: "rgba(168, 85, 247, 0.24)",
    summary: "ASP.NET Core 10, Express 5, SQL Server, MySQL, JWT refresh rotation, and enterprise dashboards."
  },
  {
    id: "intelligence",
    num: "03",
    dimension: "Perception",
    name: "The Intelligence Observatory",
    subtitle: "Machine Learning, Audio AI & RAG",
    accent: "from-[#f472b6] to-[#c084fc]",
    borderGlow: "hover:border-[#e879f9]/60",
    aura: "rgba(232, 121, 249, 0.24)",
    summary: "91.34% RBF SVM audio classification, page-cited FastAPI RAG, and client-side AI study tooling."
  },
  {
    id: "evidence",
    num: "04",
    dimension: "Measure",
    name: "The Evidence Engine",
    subtitle: "Data Analytics, SQL & Statistical EDA",
    accent: "from-[#34d399] to-[#22d3ee]",
    borderGlow: "hover:border-[#34d399]/60",
    aura: "rgba(52, 211, 153, 0.22)",
    summary: "SQLite window analytics, RFM segmentation, K-Means clustering, and SciPy hypothesis testing."
  },
  {
    id: "kinetic",
    num: "05",
    dimension: "Motion",
    name: "The Kinetic Lab",
    subtitle: "Creative Web, 3D & Interactive Suites",
    accent: "from-[#fb923c] to-[#facc15]",
    borderGlow: "hover:border-[#fb923c]/60",
    aura: "rgba(251, 146, 60, 0.22)",
    summary: "TechFest 3D web experiences, parallax showcases, and experimental canvas choreography."
  },
  {
    id: "chronicle",
    num: "06",
    dimension: "Time",
    name: "The Chronicle Tower",
    subtitle: "Teaching, Academics & Technical Craft",
    accent: "from-[#c084fc] to-[#ff4da6]",
    borderGlow: "hover:border-[#c084fc]/60",
    aura: "rgba(192, 132, 252, 0.24)",
    summary: "1-year T-SQL & DS Teaching Assistantship, 8.64 CGPA, HackerRank #1, and technical stack."
  },
  {
    id: "connect",
    num: "07",
    dimension: "Resonance",
    name: "The Threshold",
    subtitle: "Direct Contact, Coding Profiles & Hiring",
    accent: "from-[#ff4da6] to-[#34d399]",
    borderGlow: "hover:border-[#f472b6]/60",
    aura: "rgba(244, 114, 182, 0.24)",
    summary: "Direct email, LinkedIn, GitHub, LeetCode, Codeforces, and immediate internship availability."
  }
];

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
    gradient: "from-[#ff4da6]/20 via-[#a855f7]/12 to-[#ff8f5c]/15",
    borderAccent: "hover:border-[#ff5ca8]/60",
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
    id: "retail-analytics",
    title: "Retail Revenue, RFM & Customer Analytics",
    subtitle: "SQL Window Analytics + K-Means Segmentation",
    category: "Data Analytics",
    gradient: "from-[#ff4da6]/22 via-[#ff8f5c]/14 to-[#facc15]/14",
    borderAccent: "hover:border-[#ff8f5c]/65",
    badge: "SQLite + Python RFM + Dashboard",
    repoUrl: "https://github.com/RutviGautami/Retail-Customer-Analytics",
    liveUrl: "https://rutvigautami.github.io/Retail-Customer-Analytics/",
    stack: ["SQLite (CTEs, LAG, DENSE_RANK)", "Python Pandas", "Scikit-learn K-Means", "Seaborn", "Chart.js"],
    summary:
      "Analyzed 2,178 orders (₹65.19L revenue) across 650 customers using SQLite window queries, quartile RFM scoring (80.62% repeat buyer rate), and K-Means clustering on Mall Customers.",
    highlights: [
      "Wrote SQLite CTEs with LAG() month-over-month growth, DENSE_RANK() category product rankings, regional margin aggregation, and discount-impact tracking.",
      "Built quartile RFM segmentation identifying 177 Champions driving ₹33.08L revenue (46.33% Pareto top-20% share) plus K-Means (K=5) clustering on Mall_Customers.csv.",
      "Automated chart generation (Matplotlib/Seaborn) and deployed a live Chart.js KPI dashboard backed by computed JSON telemetry."
    ],
    architecture: "Normalized SQLite DB + Mall CSV -> SQL CTEs & Window Functions -> Pandas RFM & K-Means -> Seaborn Charts & Live Chart.js Dashboard"
  },
  {
    id: "statistical-eda",
    title: "Clinical & Education Statistical EDA Suite",
    subtitle: "Hypothesis Testing & Risk Stratification",
    category: "Data Analytics",
    gradient: "from-[#c084fc]/22 via-[#ff4da6]/14 to-[#34d399]/14",
    borderAccent: "hover:border-[#5eead4]/65",
    badge: "Pandas + SciPy + SQLite",
    repoUrl: "https://github.com/RutviGautami/Statistical-EDA-Analytics",
    liveUrl: "https://rutvigautami.github.io/Statistical-EDA-Analytics/",
    stack: ["Python Pandas", "SciPy Stats", "SQLite CASE/CTEs", "Seaborn Heatmaps", "Chart.js"],
    summary:
      "End-to-end statistical EDA across 2,793 real records (heart.csv, diabetes.csv, StudentsPerformance.csv) featuring anomaly imputation (652 zero values), SQL risk bands, and Welch/Mann-Whitney tests.",
    highlights: [
      "Cleaned 652 biologically impossible zero entries across 768 clinical diabetes records using group-median imputation before running SQLite glucose/BMI risk stratification.",
      "Verified statistical significance via SciPy: Diabetic vs Non-Diabetic glucose (142.3 vs 110.6 mg/dL, p=8.30e-42), heart rate thalach difference (p=4.79e-43), and +7.63 pt test-prep uplift (p=4.43e-17).",
      "Generated cardiovascular correlation heatmaps and exam score distribution boxplots alongside an interactive live web report."
    ],
    architecture: "Raw Clinical & Exam CSVs -> Median Anomaly Imputation -> SQLite Risk Queries -> SciPy Hypothesis Tests -> Live Chart.js Explorer"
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
    code: "Track I · Software Engineering",
    accent: "from-[#ff4da6] to-[#ff8f5c]",
    borderAccent: "border-[#ff5ca8]/45",
    headline: "Modular, resilient systems built on strong algorithmic foundations.",
    pitch:
      "Rooted in Data Structures & Algorithms (C, Java, Python), OOP, and competitive programming — strengthened by 6 months mentoring undergraduates through Data Structures labs.",
    proofPoints: [
      "1st Position in a competitive HackerRank coding contest; active on LeetCode & Codeforces.",
      "6 months as Teaching Assistant guiding students on pointers, recursion, trees, and complexity.",
      "Shipped multi-layered SPMS (ASP.NET Core + React) and SMMS (Express + MySQL + React) systems."
    ],
    tools: ["DSA (C / Java / Python)", "OOP", "ASP.NET Core", "Node.js", "React", "Git & GitHub"],
    matchingCategory: "Full-Stack"
  },
  {
    id: "ml",
    label: "ML & AI Engineer",
    code: "Track II · Machine Learning & AI",
    accent: "from-[#e879f9] to-[#ff4da6]",
    borderAccent: "border-[#e879f9]/45",
    headline: "From spectral audio features & model benchmarking to live FastAPI inference.",
    pitch:
      "Built applied ML classifiers and Retrieval-Augmented Generation (RAG) systems — evaluating multiple algorithms systematically and delivering interactive AI experiences.",
    proofPoints: [
      "BeatSync AI: Extracted 57 spectral audio features via Librosa across 10 GTZAN genres, benchmarked 7 models, and reached 91.34% accuracy with an RBF SVM.",
      "POLARIS (SIH 2026): Integrated a Python FastAPI RAG service (PyPDF2 + cosine similarity + Gemini) returning verbatim page-level citations.",
      "MCQ Hub AI: Built browser-native PDF/PPTX topic parsing and multi-provider LLM quiz pipelines."
    ],
    tools: ["Python", "Scikit-learn", "Librosa", "FastAPI", "PyPDF2", "Pandas", "RAG / LLM APIs"],
    matchingCategory: "AI & ML"
  },
  {
    id: "data",
    label: "Data & SQL Analyst",
    code: "Track III · Data & Analytics",
    accent: "from-[#ff8f5c] to-[#facc15]",
    borderAccent: "border-[#ff8f5c]/45",
    headline: "Turning SQL queries, statistical tests, and customer metrics into decisions.",
    pitch:
      "Uniting 6 months of T-SQL Teaching Assistant mentorship with SQLite window functions, SciPy hypothesis testing, Pandas RFM segmentation, and live Chart.js/Recharts dashboards.",
    proofPoints: [
      "Retail Analytics: Queried 2,178 orders (₹65.19L revenue) with SQL CTEs/LAG/DENSE_RANK and built quartile RFM + K-Means customer segments.",
      "Statistical EDA Suite: Imputed 652 clinical anomalies across 2,793 real records and ran Welch's t-test & Mann-Whitney U tests (p < 1e-16).",
      "6 months as T-SQL Teaching Assistant guiding students across joins, constraints, stored procedures, triggers, and cursors."
    ],
    tools: ["SQL (T-SQL / SQLite)", "Python Pandas", "SciPy Hypothesis Testing", "RFM & K-Means", "Chart.js & Recharts", "Seaborn"],
    matchingCategory: "Data Analytics"
  },
  {
    id: "fullstack",
    label: "Full-Stack Developer",
    code: "Track IV · Full-Stack Systems",
    accent: "from-[#c084fc] to-[#5eead4]",
    borderAccent: "border-[#c084fc]/45",
    headline: "Owning every layer — REST contracts & security to expressive React UIs.",
    pitch:
      "Fluent across both C#/.NET and Node.js/Express backends paired with expressive React, Tailwind CSS, Framer Motion, and browser document utilities.",
    proofPoints: [
      "SPMS: 12 REST API controllers in ASP.NET Core 10, FluentValidation filters, JWT refresh-token rotation, and React 18 dashboards.",
      "SMMS: Express 5 + MySQL REST API with JWT + bcrypt authentication powering Admin, Mentor, and Student portals.",
      "MCQ Hub AI & TechFest Suites: Interactive deployed React apps combining bold visual craft and practical engineering."
    ],
    tools: ["React 18/19", "Tailwind CSS", "Framer Motion", "Node.js / Express", "ASP.NET Core 10", "JWT Auth"],
    matchingCategory: "Full-Stack"
  },
  {
    id: "backend",
    label: "Backend & API Engineer",
    code: "Track V · Backend Architecture",
    accent: "from-[#f472b6] to-[#a855f7]",
    borderAccent: "border-[#f472b6]/45",
    headline: "Clean validation filters, structured DTOs, RBAC security & persistence.",
    pitch:
      "Focused on predictable API contracts, global exception middleware, token security, and reliable SQL/NoSQL data modeling across scalable services.",
    proofPoints: [
      "Engineered standardized ApiResponse DTOs, ValidationFilter, GlobalExceptionFilter, and OpenAPI/Scalar docs in ASP.NET Core 10.",
      "Structured Express 5 modular MVC APIs (models, services, routes, JWT middleware) backed by MySQL.",
      "Built Python FastAPI inference & RAG microservices communicating alongside Node/MongoDB services."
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

