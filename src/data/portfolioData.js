export const PROFILE = {
  name: "Rutvi Gautami",
  role: "Software, ML & Data Engineer",
  institution: "Darshan University · B.Tech CSE '28",
  cgpa: "8.64 / 10",
  location: "Gondal, Gujarat, India",
  email: "rutvigautami1@gmail.com",
  phone: "+91 8320325774",
  linkedin: "https://www.linkedin.com/in/rutvi-g-6229153ab",
  github: "https://github.com/RutviGautami",
  leetcode: "https://leetcode.com/u/Rutvi_Gautami",
  codeforces: "https://codeforces.com/profile/Rutvi_G",
  hackerrank: "https://hackerrank.com/h24010101077",
  techfestDrive: "https://drive.google.com/drive/folders/18NwYG5ozi4XSRpTpFOR3gVWNyF49DBDa?usp=sharing"
};

export const CHAPTERS = [
  { id: "top", num: "01", label: "Overview" },
  { id: "roles", num: "02", label: "Roles" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "contact", num: "05", label: "Contact" }
];

export const STATS = [
  { label: "B.Tech CSE CGPA", value: "8.64 / 10", accent: "text-[#ff78bc]" },
  { label: "Teaching Assistant", value: "12 Months", accent: "text-[#c084fc]" },
  { label: "SVM Model Accuracy", value: "91.34%", accent: "text-[#ff8f5c]" },
  { label: "Shipped Builds", value: "8+ Apps", accent: "text-[#5eead4]" }
];

export const PROJECTS = [
  {
    id: "spms",
    code: "01",
    title: "Student Project Management System (SPMS)",
    subtitle: "Enterprise Full-Stack Web App",
    category: "Full-Stack",
    badge: "ASP.NET Core 10 + React 18",
    accentChip: "text-[#ffb3d9] border-[#ff5ca8]/35 bg-[#ff4da6]/10",
    repoUrl: "https://github.com/RutviGautami/SPMS-FullStack",
    liveUrl: "https://rutvigautami.github.io/SPMS-FullStack/",
    stack: ["C#", "ASP.NET Core 10", "EF Core", "SQL Server", "JWT + Refresh Tokens", "FluentValidation", "React 18", "Tailwind CSS", "Recharts"],
    summary:
      "Full-stack academic project and task portal backed by 12 RESTful ASP.NET Core controllers, SQL Server, JWT refresh-token rotation, and role-based analytics dashboards.",
    highlights: [
      "Engineered 12 REST API controllers with custom ValidationFilter (FluentValidation), GlobalExceptionFilter, standardized ApiResponse DTOs, and OpenAPI/Scalar docs.",
      "Implemented stateless JWT Bearer + Refresh Token rotation with automatic client-side token refresh and protected routes for Admin, Faculty, and Student tiers.",
      "Built role-specific React + Recharts dashboards tracking project allocations, task scores, and milestone progress."
    ],
    architecture: "React 18 SPA -> Axios/Fetch Interceptor -> ASP.NET Core 10 Gateway -> FluentValidation -> EF Core -> SQL Server"
  },
  {
    id: "beatsync",
    code: "02",
    title: "BeatSync AI — Music Genre Classification",
    subtitle: "ML Spectral Audio Pipeline & Web App",
    category: "AI & ML",
    badge: "91.34% SVM Accuracy",
    accentChip: "text-[#f0abfc] border-[#c084fc]/35 bg-[#a855f7]/10",
    repoUrl: "https://github.com/RutviGautami/BeatSync-AI",
    liveUrl: "https://rutvigautami.github.io/BeatSync-AI/",
    stack: ["Python", "FastAPI", "Scikit-learn", "Librosa", "NumPy", "React 19", "Framer Motion", "Web Audio API"],
    summary:
      "End-to-end machine learning audio classifier trained on 57 spectral features across 10 GTZAN genres, benchmarking 7 models and serving real-time inference via FastAPI.",
    highlights: [
      "Benchmarked 7 classifiers (SVC RBF, KNN, MLP, Random Forest, Gradient Boosting, Logistic Regression, Decision Tree), reaching 91.34% accuracy with SVM RBF.",
      "Extracted 57 spectral features (MFCCs, Chroma STFT, Spectral Centroid, Bandwidth, Rolloff, Zero-Crossing Rate, RMS) via Librosa and serialized scaler + model to best_model.pkl.",
      "Built a kinetic React 19 + Framer Motion frontend featuring waveform visualizers, genre radar charts, and Web Audio API fallback."
    ],
    architecture: "Audio / Web Audio Synth -> FastAPI (/api/predict) -> Librosa 57 Features -> StandardScaler + SVM RBF -> React UI"
  },
  {
    id: "polaris",
    code: "03",
    title: "POLARIS — Polar Science & Knowledge Portal",
    subtitle: "Smart India Hackathon 2026 (SIH26063)",
    category: "AI & ML",
    badge: "SIH 2026 · Team AUTOMINDS",
    accentChip: "text-[#99f6e4] border-[#5eead4]/35 bg-[#14b8a6]/10",
    repoUrl: "https://github.com/RutviGautami/sih-polar-science-hub",
    stack: ["React 18", "Leaflet GIS", "Recharts", "Node.js", "Express", "MongoDB", "Python FastAPI", "PyPDF2", "Gemini 1.5 Flash (RAG)"],
    summary:
      "Integrated Polar Science Outreach, Knowledge Repository & Media Portal for MoES featuring dual-pole GIS mapping, weather risk telemetry, and page-cited RAG AI.",
    highlights: [
      "Built a dual-pole Leaflet GIS observatory explorer (Bharati, Maitri, Himadri, Himansh) paired with Recharts telemetry computing Siple-Passel wind chill and 3h pressure-tendency alerts.",
      "Integrated a Python FastAPI RAG microservice (PyPDF2, in-memory cosine vector cache, Gemini 1.5 Flash) answering queries strictly with verbatim NCPOR page-level citations.",
      "Implemented JWT RBAC, quarantined admin curator approval workflows, and a bilingual English/Hindi UI."
    ],
    architecture: "React 18 + Leaflet GIS -> Node.js/Express + MongoDB (JWT RBAC) -> FastAPI RAG (PyPDF2 + Cosine Cache + Gemini)"
  },
  {
    id: "mcqhub",
    code: "04",
    title: "MCQ Hub AI — Exam & Study Generator",
    subtitle: "In-Browser Document Parser & LLM Engine",
    category: "AI & ML",
    badge: "React 19 + PDF.js + JSZip",
    accentChip: "text-[#fdba74] border-[#fb923c]/35 bg-[#f97316]/10",
    repoUrl: "https://github.com/RutviGautami/MCQ-Hub-AI",
    liveUrl: "https://rutvigautami.github.io/MCQ-Hub-AI/",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "PDF.js", "JSZip", "Gemini API", "OpenAI API"],
    summary:
      "Interactive AI exam platform that parses PDF and PPTX slides directly in the browser to extract topics and generate slide-cited MCQs with 5 study modes.",
    highlights: [
      "Built client-side PDF.js and JSZip PPTX XML parsers with live extraction progress and automatic topic detection.",
      "Engineered a multi-provider AI generator (Gemini, OpenAI, fallback) using few-shot prompting for slide-title citations and distractor analysis.",
      "Shipped Practice, Typeform Quiz, Timed Exam, Flashcards, and AI Chat modes with localStorage history and JSON/CSV/Print-PDF export."
    ],
    architecture: "Browser PDF / PPTX -> PDF.js / JSZip XML Parser -> Few-Shot Prompt Engine -> 5 Study Modes + Export"
  },
  {
    id: "retail-analytics",
    code: "05",
    title: "Retail Revenue, RFM & Customer Analytics",
    subtitle: "SQL Window Analytics + K-Means Segmentation",
    category: "Data Analytics",
    badge: "SQLite + Python RFM + Dashboard",
    accentChip: "text-[#fda4af] border-[#ff7a59]/35 bg-[#ff7a59]/10",
    repoUrl: "https://github.com/RutviGautami/Retail-Customer-Analytics",
    liveUrl: "https://rutvigautami.github.io/Retail-Customer-Analytics/",
    stack: ["SQLite (CTEs, LAG, DENSE_RANK)", "Python Pandas", "Scikit-learn K-Means", "Seaborn", "Chart.js"],
    summary:
      "Analyzed 2,178 orders (₹65.19L revenue) across 650 customers using SQLite window queries, quartile RFM scoring (80.62% repeat buyer rate), and K-Means clustering.",
    highlights: [
      "Wrote SQLite CTEs with LAG() month-over-month growth, DENSE_RANK() category product rankings, regional margin aggregation, and discount-impact tracking.",
      "Built quartile RFM segmentation identifying 177 Champions driving ₹33.08L revenue (46.33% Pareto top-20% share) plus K-Means (K=5) clustering on Mall Customers.",
      "Automated chart generation (Matplotlib/Seaborn) and deployed a live Chart.js KPI dashboard backed by computed JSON telemetry."
    ],
    architecture: "Normalized SQLite DB -> SQL CTEs & Window Functions -> Pandas RFM & K-Means -> Seaborn Charts & Live Dashboard"
  },
  {
    id: "statistical-eda",
    code: "06",
    title: "Clinical & Education Statistical EDA Suite",
    subtitle: "Hypothesis Testing & Risk Stratification",
    category: "Data Analytics",
    badge: "Pandas + SciPy + SQLite",
    accentChip: "text-[#c4b5fd] border-[#a855f7]/35 bg-[#8b5cf6]/10",
    repoUrl: "https://github.com/RutviGautami/Statistical-EDA-Analytics",
    liveUrl: "https://rutvigautami.github.io/Statistical-EDA-Analytics/",
    stack: ["Python Pandas", "SciPy Stats", "SQLite CASE/CTEs", "Seaborn Heatmaps", "Chart.js"],
    summary:
      "End-to-end statistical EDA across 2,793 real records (heart.csv, diabetes.csv, StudentsPerformance.csv) featuring 652 anomaly imputations, SQL risk bands, and Welch/Mann-Whitney tests.",
    highlights: [
      "Cleaned 652 biologically impossible zero entries across 768 clinical diabetes records using group-median imputation before running SQLite glucose/BMI risk stratification.",
      "Verified statistical significance via SciPy: Diabetic vs Non-Diabetic glucose (142.3 vs 110.6 mg/dL, p=8.30e-42), heart thalach delta (p=4.79e-43), and +7.63 pt test-prep uplift (p=4.43e-17).",
      "Generated cardiovascular correlation heatmaps and exam score distribution boxplots alongside an interactive live web report."
    ],
    architecture: "Raw Clinical & Exam CSVs -> Median Imputation -> SQLite Risk Queries -> SciPy Hypothesis Tests -> Live Chart.js Explorer"
  },
  {
    id: "smms",
    code: "07",
    title: "Student Mentoring Management System (SMMS)",
    subtitle: "Multi-Role Mentoring & Reporting Portal",
    category: "Full-Stack",
    badge: "Express.js + React + SQL",
    accentChip: "text-[#a5b4fc] border-[#818cf8]/35 bg-[#6366f1]/10",
    repoUrl: "https://github.com/RutviGautami/SMMS-FullStack",
    liveUrl: "https://rutvigautami.github.io/SMMS-FullStack/",
    stack: ["React", "React Router", "Bootstrap 5", "Node.js", "Express.js", "PostgreSQL / SQL"],
    summary:
      "Multi-role Admin, Mentor, and Student portal for mentor allocation, CSV bulk student import, session scheduling, bidirectional feedback, and CSV/PDF reporting.",
    highlights: [
      "Built REST endpoints in Express.js for mentors, students, mentor assignment, CSV bulk import, sessions, feedback, reminders, and summary metrics.",
      "Created role-tailored React dashboards with offline local fallback, department summaries, and one-click CSV & Print-PDF report export."
    ],
    architecture: "React + Bootstrap 5 Client -> Express.js REST API -> SQL Store -> Live Reporting & CSV/PDF Export"
  },
  {
    id: "techfest",
    code: "08",
    title: "TechFest Interactive Web & 3D Suite",
    subtitle: "High-Motion Event & Creative Web Builds",
    category: "Creative Web",
    badge: "TechFest Portfolio",
    accentChip: "text-[#f9a8d4] border-[#f472b6]/35 bg-[#ec4899]/10",
    externalUrl: "https://drive.google.com/drive/folders/18NwYG5ozi4XSRpTpFOR3gVWNyF49DBDa?usp=sharing",
    stack: ["Interactive Web", "3D Showcase", "Parallax Motion", "Landing Page Design"],
    summary:
      "Collection of animated TechFest web experiences — techfest-official, techfest-3d, cyborg-landing-page, and parallax-odyssey — built with scroll and motion choreography.",
    highlights: [
      "Designed and shipped the techfest-official, techfest-3d, cyborg-landing-page, and parallax-odyssey interactive showcase projects.",
      "Recognized with a College Ambassador Offer Letter from TechFest to represent the festival and drive campus outreach."
    ],
    architecture: "Interactive Motion UI -> Parallax & 3D Visuals -> Event Showcase Suite"
  }
];

export const TARGET_ROLES = [
  {
    id: "swe",
    label: "Software Engineer",
    code: "Track 01 · Software Engineering",
    gradient: "from-[#ff4da6] to-[#ff7a59]",
    headline: "Modular, resilient systems built on strong algorithmic foundations.",
    pitch:
      "Rooted in Data Structures & Algorithms (C, Java, Python), OOP, and competitive programming — strengthened by 6 months mentoring undergraduates through Data Structures labs.",
    proofPoints: [
      "1st Position in a competitive HackerRank coding contest; active on LeetCode & Codeforces.",
      "6 months as Teaching Assistant guiding students on pointers, recursion, trees, and complexity.",
      "Shipped multi-layered SPMS (ASP.NET Core + React) and SMMS (Express + SQL + React) systems."
    ],
    tools: ["DSA (C / Java / Python)", "OOP", "ASP.NET Core", "Node.js", "React", "Git & GitHub"],
    matchingCategory: "Full-Stack"
  },
  {
    id: "ml",
    label: "ML & AI Engineer",
    code: "Track 02 · Machine Learning & AI",
    gradient: "from-[#c084fc] to-[#ff4da6]",
    headline: "From spectral audio features & model benchmarking to live FastAPI inference.",
    pitch:
      "Built applied ML classifiers and Retrieval-Augmented Generation (RAG) systems — evaluating multiple algorithms systematically and delivering interactive AI interfaces.",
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
    code: "Track 03 · Data & Analytics",
    gradient: "from-[#ff7a59] to-[#fbbf24]",
    headline: "Turning SQL queries, statistical tests, and customer metrics into decisions.",
    pitch:
      "Uniting 6 months of T-SQL Teaching Assistant mentorship with SQLite window functions, SciPy hypothesis testing, Pandas RFM segmentation, and live Chart.js dashboards.",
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
    code: "Track 04 · Full-Stack Systems",
    gradient: "from-[#a855f7] to-[#5eead4]",
    headline: "Owning every layer — REST contracts & security to expressive React UIs.",
    pitch:
      "Fluent across both C#/.NET and Node.js/Express backends paired with expressive React, Tailwind CSS, Framer Motion, and client-side document tools.",
    proofPoints: [
      "SPMS: 12 REST API controllers in ASP.NET Core 10, FluentValidation filters, JWT refresh-token rotation, and React 18 dashboards.",
      "SMMS: Express + SQL REST API powering Admin, Mentor, and Student portals with CSV bulk import.",
      "MCQ Hub AI & TechFest Suites: Interactive deployed React apps combining visual craft and practical engineering."
    ],
    tools: ["React 18/19", "Tailwind CSS", "Framer Motion", "Node.js / Express", "ASP.NET Core 10", "JWT Auth"],
    matchingCategory: "Full-Stack"
  },
  {
    id: "backend",
    label: "Backend & API Engineer",
    code: "Track 05 · Backend Architecture",
    gradient: "from-[#ec4899] to-[#8b5cf6]",
    headline: "Clean validation filters, structured DTOs, RBAC security & persistence.",
    pitch:
      "Focused on predictable API contracts, global exception middleware, token security, and reliable SQL/NoSQL data modeling across scalable services.",
    proofPoints: [
      "Engineered standardized ApiResponse DTOs, ValidationFilter, GlobalExceptionFilter, and OpenAPI/Scalar docs in ASP.NET Core 10.",
      "Structured Express modular APIs backed by relational persistence and RBAC controls.",
      "Built Python FastAPI inference & RAG microservices communicating alongside Node/MongoDB services."
    ],
    tools: ["ASP.NET Core 10", "EF Core", "Express 5", "FastAPI", "JWT + Refresh Tokens", "REST / OpenAPI"],
    matchingCategory: "Full-Stack"
  }
];

export const EXPERIENCE = [
  {
    role: "Teaching Assistant (TA) — T-SQL",
    org: "Darshan University",
    duration: "6 Months",
    points: [
      "Assisted undergraduate students during T-SQL lab sessions with writing SQL queries, debugging errors, and relational database modeling."
    ]
  },
  {
    role: "Teaching Assistant (TA) — Data Structures - I",
    org: "Darshan University",
    duration: "6 Months",
    points: [
      "Guided students in Data Structures - I labs with implementing core data structures, tracing recursion/pointers, and fixing logic issues."
    ]
  },
  {
    role: "College Ambassador (Offer Letter Recipient)",
    org: "TechFest",
    duration: "Campus Leadership",
    points: [
      "Selected as TechFest College Ambassador to represent the festival on campus and lead student participation."
    ]
  }
];

export const SKILLS = [
  {
    group: "Languages",
    items: ["C#", "Java", "Python", "JavaScript (ES6+)", "C", "SQL"]
  },
  {
    group: "Frontend & Interactive",
    items: ["React 18/19", "Vite", "Tailwind CSS", "Framer Motion", "Leaflet GIS", "Recharts", "Chart.js", "HTML5 / CSS3"]
  },
  {
    group: "Backend & AI / ML",
    items: ["ASP.NET Core 10", "EF Core", "Node.js", "Express.js", "FastAPI", "Scikit-learn", "Librosa", "Pandas", "SciPy", "PyPDF2", "RAG (Gemini / OpenAI)"]
  },
  {
    group: "Databases & CS Core",
    items: ["SQL Server", "PostgreSQL", "SQLite", "MongoDB", "Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks", "Git & GitHub"]
  }
];
