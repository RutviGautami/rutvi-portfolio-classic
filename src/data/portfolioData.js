export const PROFILE = {
  name: "Rutvi Gautami",
  role: "Software, ML & Data Engineer",
  institution: "Darshan University · B.Tech CSE '28",
  cgpa: "8.64 / 10",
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

/**
 * Seven doors following the architectural colonnade hierarchy:
 * Roman numeral I-VII, mineral tone, poetic couplet, and curated sub-exhibits.
 */
export const DOORS = [
  {
    id: "systems",
    episode: "I",
    shortTitle: "Systems",
    title: "Architecture & Systems",
    subtitle: "ASP.NET Core 10 · Express 5 · SQL Server",
    tone: "#d9a25e",
    mode: "foundry",
    poeticLines: [
      "Contracts strike at the gateway;",
      "every stateful tier answers in calibrated symmetry."
    ],
    stages: [
      { roman: "I.", label: "THE UNFOLDING", desc: "REST controllers lock cleanly around token rotation and validation filters." },
      { roman: "II.", label: "ASCENT", desc: "Service layers elevate typed DTOs and transactional SQL schemas." },
      { roman: "III.", label: "CONVERGENCE", desc: "Role-tiered dashboards reconcile allocation, faculty oversight, and telemetry." },
      { roman: "IV.", label: "RELEASE", desc: "Resilient APIs hold steady under load and audit boundaries." }
    ],
    itemCountLabel: "2 spaces",
    projectIds: ["spms", "smms"]
  },
  {
    id: "intelligence",
    episode: "II",
    shortTitle: "Cause",
    subtitle: "ML Pipelines · Spectral AI · LLM Engines",
    tone: "#c8845a",
    mode: "bells",
    poeticLines: [
      "Fifty-seven frequencies stir close at hand;",
      "distant classifiers answer with ninety-one percent certainty."
    ],
    stages: [
      { roman: "I.", label: "THE SIGNAL", desc: "MFCCs and Chroma STFT slice raw audio into harmonic mathematics." },
      { roman: "II.", label: "BENCHMARK", desc: "Seven classifiers compete; RBF SVM isolates boundaries cleanly." },
      { roman: "III.", label: "CITATIONS", desc: "PDF and PPTX parsers ground every LLM answer to exact slides." },
      { roman: "IV.", label: "RESONANCE", desc: "FastAPI microservices turn static models into live instruments." }
    ],
    itemCountLabel: "2 spaces",
    projectIds: ["beatsync", "mcqhub"]
  },
  {
    id: "polar",
    episode: "III",
    shortTitle: "Field",
    subtitle: "Polaris SIH · Arctic GIS & RAG",
    tone: "#6ea5a6",
    mode: "observatory",
    poeticLines: [
      "Across twin poles where wind shifts overhead,",
      "instruments chart atmospheric drift with verbatim evidence."
    ],
    stages: [
      { roman: "I.", label: "COORDINATES", desc: "Leaflet maps link Bharati, Maitri, Himadri, and Himansh stations." },
      { roman: "II.", label: "TELEMETRY", desc: "Siple-Passel wind chill and 3h pressure tendencies update live." },
      { roman: "III.", label: "RETRIEVAL", desc: "PyPDF2 cosine search cites official polar reports page by page." },
      { roman: "IV.", label: "HORIZON", desc: "Bilingual public outreach bridges field researchers and citizens." }
    ],
    itemCountLabel: "2 spaces",
    projectIds: ["polaris", "techfest"]
  },
  {
    id: "evidence",
    episode: "IV",
    shortTitle: "Measure",
    subtitle: "SQL Window Queries · RFM · SciPy EDA",
    tone: "#a193c9",
    mode: "monoliths",
    poeticLines: [
      "What SQL ranks inside a single window",
      "reshapes decisions before the surface is even drawn."
    ],
    stages: [
      { roman: "I.", label: "PARTITION", desc: "CTEs, LAG, and DENSE_RANK slice 2,178 orders and ₹65.19L revenue." },
      { roman: "II.", label: "IMPUTATION", desc: "652 clinical anomalies are repaired before a single claim is trusted." },
      { roman: "III.", label: "SIGNIFICANCE", desc: "Welch and Mann-Whitney p-values anchor every hypothesis." },
      { roman: "IV.", label: "CLUSTERS", desc: "RFM tiers and K-Means centroids reveal Pareto revenue concentration." }
    ],
    itemCountLabel: "2 spaces",
    projectIds: ["retail-analytics", "statistical-eda"]
  },
  {
    id: "roles",
    episode: "V",
    shortTitle: "Scale",
    subtitle: "Five Engineering Tracks · Career Lens",
    tone: "#94b07c",
    mode: "prism",
    poeticLines: [
      "One craft inspected from five architectural angles:",
      "algorithms, APIs, neural inference, and SQL precision."
    ],
    stages: [
      { roman: "I.", label: "SOFTWARE", desc: "Modular OOP, DSA mastery, HackerRank #1 contest rank, C/Java/Python." },
      { roman: "II.", label: "FULL-STACK", desc: "End-to-end delivery from ASP.NET & Express down to React motion." },
      { roman: "III.", label: "ML & AI", desc: "Systematic classifier evaluation, FastAPI serving, and cited RAG." },
      { roman: "IV.", label: "DATA & SQL", desc: "Teaching Assistant rigor in T-SQL paired with SciPy & K-Means." }
    ],
    itemCountLabel: "5 tracks",
    projectIds: ["spms", "beatsync", "retail-analytics"]
  },
  {
    id: "chronicle",
    episode: "VI",
    shortTitle: "Time",
    subtitle: "Darshan University · TA Mentorship · 8.64 CGPA",
    tone: "#bdb39f",
    mode: "helix",
    poeticLines: [
      "Shadows arrive ahead of mastery;",
      "twelve months of teaching turn fundamentals into stone."
    ],
    stages: [
      { roman: "I.", label: "T-SQL TA", desc: "Six months guiding undergraduates through queries, joins, and procedures." },
      { roman: "II.", label: "DSA-I TA", desc: "Six months tracing recursion, pointers, trees, and runtime complexity." },
      { roman: "III.", label: "PEDIGREE", desc: "B.Tech CSE '28 maintaining an 8.64 CGPA alongside live shipping." },
      { roman: "IV.", label: "AMBASSADOR", desc: "TechFest College Ambassador championing creative technical culture." }
    ],
    itemCountLabel: "4 records",
    projectIds: ["spms", "smms"]
  },
  {
    id: "threshold",
    episode: "VII",
    shortTitle: "Paths",
    subtitle: "Connect · GitHub · LeetCode · Resume",
    tone: "#7193cc",
    mode: "colonnade",
    poeticLines: [
      "Open the threshold toward new collaborations;",
      "every coordinate below leads directly to the work."
    ],
    stages: [
      { roman: "I.", label: "DIRECT MAIL", desc: "rutvigautami1@gmail.com — open to Software, ML & Data roles." },
      { roman: "II.", label: "REPOSITORIES", desc: "Public source code, live dashboards, and reproducible analytics on GitHub." },
      { roman: "III.", label: "COMPETITIVE", desc: "Active problem-solving across LeetCode, Codeforces, and HackerRank." },
      { roman: "IV.", label: "DEPARTURE", desc: "Return to the Colonnade or open any space in Field Notes." }
    ],
    itemCountLabel: "5 links",
    projectIds: ["spms", "beatsync", "polaris", "retail-analytics"]
  }
];

export const PROJECTS = [
  {
    id: "spms",
    doorId: "systems",
    code: "01",
    title: "Student Project Management System (SPMS)",
    shortName: "SPMS Architecture",
    subtitle: "Enterprise Full-Stack Web App",
    category: "Full-Stack",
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
    architecture: "React 18 SPA -> Axios Interceptor (Refresh Rotation) -> ASP.NET Core 10 -> FluentValidation -> EF Core -> SQL Server"
  },
  {
    id: "smms",
    doorId: "systems",
    code: "02",
    title: "Student Mentoring Management System (SMMS)",
    shortName: "SMMS Portal",
    subtitle: "Multi-Role Mentoring & Reporting Portal",
    category: "Full-Stack",
    badge: "Express 5 + React + SQL",
    repoUrl: "https://github.com/RutviGautami/SMMS-FullStack",
    stack: ["React", "React Router", "Bootstrap 5", "Node.js", "Express.js", "PostgreSQL / SQL"],
    summary:
      "Multi-role Admin, Mentor, and Student portal for mentor allocation, CSV bulk student import, session scheduling, bidirectional feedback, and CSV/PDF reporting.",
    highlights: [
      "Built REST endpoints in Express.js for mentors, students, mentor assignment, CSV bulk import, sessions, feedback, reminders, and summary metrics.",
      "Created role-tailored React dashboards with offline local fallback, department summaries, and one-click CSV & Print-PDF report export."
    ],
    architecture: "React Client -> Express.js REST API -> SQL Relational Store -> CSV / PDF Reports"
  },
  {
    id: "beatsync",
    doorId: "intelligence",
    code: "03",
    title: "BeatSync AI — Music Genre Classification",
    shortName: "BeatSync Observatory",
    subtitle: "ML Spectral Audio Pipeline & Web App",
    category: "AI & ML",
    badge: "91.34% SVM Accuracy",
    repoUrl: "https://github.com/RutviGautami/BeatSync-AI",
    stack: ["Python", "FastAPI", "Scikit-learn", "Librosa", "NumPy", "React 19", "Framer Motion", "Web Audio API"],
    summary:
      "End-to-end machine learning audio classifier trained on 57 spectral features across 10 GTZAN genres, benchmarking 7 models and serving real-time inference via FastAPI.",
    highlights: [
      "Benchmarked 7 classifiers (SVC RBF, KNN, MLP, Random Forest, Gradient Boosting, Logistic Regression, Decision Tree), reaching 91.34% accuracy with SVM RBF.",
      "Extracted 57 spectral features (MFCCs, Chroma STFT, Spectral Centroid, Bandwidth, Rolloff, Zero-Crossing Rate, RMS) via Librosa and serialized scaler + model to best_model.pkl.",
      "Built a kinetic React 19 + Framer Motion frontend featuring waveform visualizers, genre radar charts, and Web Audio API fallback."
    ],
    architecture: "Audio / Web Audio Synth -> FastAPI (/api/predict) -> Librosa 57-Feature Extractor -> StandardScaler + SVM RBF -> React UI"
  },
  {
    id: "mcqhub",
    doorId: "intelligence",
    code: "04",
    title: "MCQ Hub AI — Exam & Study Generator",
    shortName: "MCQ Lexicon",
    subtitle: "In-Browser Document Parser & LLM Engine",
    category: "AI & ML",
    badge: "React 19 + PDF.js + JSZip",
    repoUrl: "https://github.com/RutviGautami/MCQ-Hub-AI",
    liveUrl: "https://rutvigautami.github.io/MCQ-Hub-AI/",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "PDF.js", "JSZip", "Gemini API", "OpenAI API"],
    summary:
      "Interactive AI exam platform that parses PDF and PPTX slides directly in the browser to extract topics and generate slide-cited MCQs with 5 study modes.",
    highlights: [
      "Built client-side PDF.js and JSZip PPTX XML parsers with live extraction progress and automatic topic detection.",
      "Engineered a multi-provider AI generator (Gemini, OpenAI, fallback) using few-shot prompting for slide-title citations and distractor analysis.",
      "Shipped Practice, Typeform Quiz, Timed Exam, Flashcards, and AI Chat modes with localStorage history and JSON/CSV/PDF export."
    ],
    architecture: "Browser PDF / PPTX -> PDF.js / JSZip Parser -> Multi-Provider Prompt Engine -> 5 Study Modes + Export"
  },
  {
    id: "polaris",
    doorId: "polar",
    code: "05",
    title: "POLARIS — Polar Science & Knowledge Portal",
    shortName: "Polaris Polar Hub",
    subtitle: "Smart India Hackathon 2026 (SIH26063)",
    category: "AI & ML",
    badge: "SIH 2026 · Team AUTOMINDS",
    repoUrl: "https://github.com/RutviGautami/sih-polar-science-hub",
    stack: ["React 18", "Leaflet GIS", "Recharts", "Node.js", "Express", "MongoDB", "Python FastAPI", "PyPDF2", "Gemini 1.5 Flash (RAG)"],
    summary:
      "Integrated Polar Science Outreach, Knowledge Repository & Media Portal for MoES featuring dual-pole GIS mapping, weather risk telemetry, and page-cited RAG AI.",
    highlights: [
      "Built a dual-pole Leaflet GIS observatory explorer (Bharati, Maitri, Himadri, Himansh) paired with Recharts telemetry computing Siple-Passel wind chill and 3h pressure-tendency alerts.",
      "Integrated a Python FastAPI RAG microservice (PyPDF2, in-memory cosine vector cache, Gemini 1.5 Flash) answering queries with verbatim NCPOR page-level citations.",
      "Implemented JWT RBAC, quarantined admin curator approval workflows, and a bilingual English/Hindi UI."
    ],
    architecture: "React 18 + Leaflet GIS -> Node.js/Express + MongoDB -> Python FastAPI RAG (PyPDF2 + Cosine Cache + Gemini)"
  },
  {
    id: "techfest",
    doorId: "polar",
    code: "06",
    title: "TechFest Interactive Web & 3D Suite",
    shortName: "TechFest Pavilion",
    subtitle: "High-Motion Event & Creative Web Builds",
    category: "Creative Web",
    badge: "TechFest Portfolio",
    externalUrl: "https://drive.google.com/drive/folders/18NwYG5ozi4XSRpTpFOR3gVWNyF49DBDa?usp=sharing",
    stack: ["Interactive Web", "3D Showcase", "Parallax Motion", "Landing Page Design"],
    summary:
      "Collection of animated TechFest web experiences — techfest-official, techfest-3d, cyborg-landing-page, and parallax-odyssey — built with scroll and motion choreography.",
    highlights: [
      "Designed and shipped the techfest-official, techfest-3d, cyborg-landing-page, and parallax-odyssey interactive showcases.",
      "Awarded a College Ambassador Offer Letter from TechFest for campus representation and outreach leadership."
    ],
    architecture: "Motion Choreography -> 3D Canvas & Scroll Mechanics -> TechFest Showcase Suite"
  },
  {
    id: "retail-analytics",
    doorId: "evidence",
    code: "07",
    title: "Retail Revenue, RFM & Customer Analytics",
    shortName: "Retail Evidence Court",
    subtitle: "SQL Window Analytics + K-Means Segmentation",
    category: "Data Analytics",
    badge: "SQLite + Python RFM + Dashboard",
    repoUrl: "https://github.com/RutviGautami/Retail-Customer-Analytics",
    liveUrl: "https://rutvigautami.github.io/Retail-Customer-Analytics/",
    stack: ["SQLite (CTEs, LAG, DENSE_RANK)", "Python Pandas", "Scikit-learn K-Means", "Seaborn", "Chart.js"],
    summary:
      "Analyzed 2,178 orders (₹65.19L revenue) across 650 customers using SQLite window queries, quartile RFM scoring (80.62% repeat buyer rate), and K-Means clustering.",
    highlights: [
      "Wrote SQLite CTEs with LAG() month-over-month growth, DENSE_RANK() category rankings, regional margin aggregation, and discount-impact tracking.",
      "Built quartile RFM segmentation identifying 177 Champions driving ₹33.08L revenue (46.33% Pareto share) plus K-Means (K=5) clustering on Mall Customers.",
      "Automated Seaborn visual outputs and deployed a live Chart.js KPI dashboard backed by computed JSON telemetry."
    ],
    architecture: "Normalized SQLite DB -> SQL CTEs & Window Functions -> Pandas RFM & K-Means -> Live Chart.js Dashboard"
  },
  {
    id: "statistical-eda",
    doorId: "evidence",
    code: "08",
    title: "Clinical & Education Statistical EDA Suite",
    shortName: "Hypothesis Chamber",
    subtitle: "Hypothesis Testing & Risk Stratification",
    category: "Data Analytics",
    badge: "Pandas + SciPy + SQLite",
    repoUrl: "https://github.com/RutviGautami/Statistical-EDA-Analytics",
    liveUrl: "https://rutvigautami.github.io/Statistical-EDA-Analytics/",
    stack: ["Python Pandas", "SciPy Stats", "SQLite CASE/CTEs", "Seaborn Heatmaps", "Chart.js"],
    summary:
      "End-to-end statistical EDA across 2,793 real records (heart.csv, diabetes.csv, StudentsPerformance.csv) featuring 652 anomaly imputations, SQL risk bands, and SciPy p-value testing.",
    highlights: [
      "Cleaned 652 biologically impossible zero values across 768 clinical diabetes records using group-median imputation before SQLite risk stratification.",
      "Verified statistical significance via SciPy: Diabetic glucose (142.3 vs 110.6 mg/dL, p=8.30e-42), heart thalach delta (p=4.79e-43), and +7.63 pt test-prep uplift (p=4.43e-17).",
      "Generated cardiovascular correlation heatmaps and interactive score distribution web charts."
    ],
    architecture: "Raw CSVs -> Group-Median Imputation -> SQLite Risk Queries -> SciPy Hypothesis Tests -> Live Chart.js Report"
  }
];

export const TARGET_ROLES = [
  {
    id: "swe",
    label: "Software Engineer",
    code: "Track I · Software Engineering",
    headline: "Modular, resilient systems built on strong algorithmic foundations.",
    pitch:
      "Rooted in Data Structures & Algorithms (C, Java, Python), OOP, and competitive programming — strengthened by 6 months mentoring undergraduates in Data Structures labs.",
    proofPoints: [
      "1st Position in a competitive HackerRank coding contest; active on LeetCode & Codeforces.",
      "6 months as Teaching Assistant guiding students on pointers, recursion, trees, and complexity.",
      "Shipped multi-layered SPMS (ASP.NET Core + React) and SMMS (Express + SQL + React) systems."
    ],
    tools: ["DSA (C / Java / Python)", "OOP", "ASP.NET Core", "Node.js", "React", "Git & GitHub"],
    targetDoor: "systems"
  },
  {
    id: "ml",
    label: "ML & AI Engineer",
    code: "Track II · Machine Learning & AI",
    headline: "From spectral audio features & model benchmarking to live FastAPI inference.",
    pitch:
      "Built applied ML classifiers and Retrieval-Augmented Generation (RAG) systems — evaluating multiple algorithms systematically and delivering interactive AI interfaces.",
    proofPoints: [
      "BeatSync AI: Extracted 57 spectral features via Librosa across 10 GTZAN genres, benchmarked 7 models, and reached 91.34% accuracy with an RBF SVM.",
      "POLARIS (SIH 2026): Integrated a Python FastAPI RAG service returning verbatim NCPOR page-level citations.",
      "MCQ Hub AI: Built browser-native PDF/PPTX topic parsing and multi-provider LLM quiz pipelines."
    ],
    tools: ["Python", "Scikit-learn", "Librosa", "FastAPI", "PyPDF2", "Pandas", "RAG / LLM APIs"],
    targetDoor: "intelligence"
  },
  {
    id: "data",
    label: "Data & SQL Analyst",
    code: "Track III · Data & Analytics",
    headline: "Turning SQL queries, statistical tests, and customer metrics into decisions.",
    pitch:
      "Uniting 6 months of T-SQL Teaching Assistant mentorship with SQLite window functions, SciPy hypothesis testing, Pandas RFM segmentation, and live Chart.js dashboards.",
    proofPoints: [
      "Retail Analytics: Queried 2,178 orders (₹65.19L revenue) with SQL CTEs/LAG/DENSE_RANK and built quartile RFM + K-Means segments.",
      "Statistical EDA Suite: Imputed 652 clinical anomalies across 2,793 real records and ran Welch & Mann-Whitney tests (p < 1e-16).",
      "6 months as T-SQL Teaching Assistant guiding students across joins, constraints, procedures, triggers, and cursors."
    ],
    tools: ["SQL (T-SQL / SQLite)", "Python Pandas", "SciPy Stats", "RFM & K-Means", "Chart.js & Recharts", "Seaborn"],
    targetDoor: "evidence"
  },
  {
    id: "fullstack",
    label: "Full-Stack Developer",
    code: "Track IV · Full-Stack Systems",
    headline: "Owning every layer — from REST security contracts down to React choreography.",
    pitch:
      "Fluent across both C#/.NET and Node.js/Express backends paired with expressive React, Tailwind CSS, Framer Motion, and client-side document engines.",
    proofPoints: [
      "SPMS: 12 REST API controllers in ASP.NET Core 10, FluentValidation filters, JWT refresh rotation, and React dashboards.",
      "SMMS: Express REST API backing Admin, Mentor, and Student portals with CSV bulk import & reporting.",
      "Deployed React applications spanning MCQ Hub AI and high-motion interactive showcases."
    ],
    tools: ["React 18/19", "Tailwind CSS", "Framer Motion", "Node.js / Express", "ASP.NET Core 10", "JWT Auth"],
    targetDoor: "systems"
  },
  {
    id: "backend",
    label: "Backend & API Engineer",
    code: "Track V · Backend Architecture",
    headline: "Clean validation filters, structured DTOs, RBAC security & persistence.",
    pitch:
      "Focused on predictable API contracts, global exception middleware, token security, and reliable SQL/NoSQL data modeling across scalable services.",
    proofPoints: [
      "Engineered standardized ApiResponse DTOs, ValidationFilter, GlobalExceptionFilter, and OpenAPI/Scalar docs in ASP.NET Core 10.",
      "Structured Express modular APIs paired with relational and document persistence.",
      "Built Python FastAPI inference & RAG microservices alongside Node/MongoDB services."
    ],
    tools: ["ASP.NET Core 10", "EF Core", "Express 5", "FastAPI", "JWT + Refresh Tokens", "REST / OpenAPI"],
    targetDoor: "systems"
  }
];

export const EXPERIENCE = [
  {
    role: "Teaching Assistant (TA) — T-SQL",
    org: "Darshan University",
    duration: "6 Months",
    points: [
      "Assisted undergraduate students during T-SQL lab sessions with complex queries, joins, debugging errors, and relational database design."
    ]
  },
  {
    role: "Teaching Assistant (TA) — Data Structures - I",
    org: "Darshan University",
    duration: "6 Months",
    points: [
      "Guided students in Data Structures - I labs with implementing core data structures, tracing recursion/pointers, and resolving logic bugs."
    ]
  },
  {
    role: "College Ambassador (Offer Letter Recipient)",
    org: "TechFest",
    duration: "Campus Leadership",
    points: [
      "Selected as TechFest College Ambassador to represent the festival on campus and drive student technical participation."
    ]
  },
  {
    role: "Competitive Programming — 1st Place Contest Winner",
    org: "HackerRank · LeetCode · Codeforces",
    duration: "Ongoing",
    points: [
      "Secured 1st Position in competitive coding contest on HackerRank; actively practicing algorithmic problem solving across platforms."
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
    items: ["ASP.NET Core 10", "EF Core", "Node.js", "Express.js", "FastAPI", "Scikit-learn", "Librosa", "Pandas", "SciPy", "PyPDF2", "RAG / LLM APIs"]
  },
  {
    group: "Databases & CS Core",
    items: ["SQL Server", "PostgreSQL", "SQLite", "MongoDB", "Data Structures & Algorithms", "OOP", "DBMS", "Computer Networks", "Git & GitHub"]
  }
];
