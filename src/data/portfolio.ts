export type ProjectCategory = "AI & NLP" | "ML & Vision" | "Systems & Data";

export interface ProjectItem {
  slug: string;
  codeId: string;
  title: string;
  date: string;
  category: ProjectCategory;
  featured: boolean;
  tagline: string;
  problem: string;
  solution: string;
  architectureSteps: string[];
  outcomes: string[];
  techStack: string[];
  repoUrl: string;
  liveDemoUrl?: string;
  liveDemoStatus: "Live Demo" | "Source Only";
}

export interface ExperienceItem {
  id: string;
  codeId: string;
  organization: string;
  role: string;
  period: string;
  mode: string;
  status: "Upcoming" | "Completed" | "Leadership";
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface AchievementItem {
  id: string;
  codeId: string;
  title: string;
  metric: string;
  subtitle: string;
  detail: string;
  url?: string;
  accent: "gold" | "cyan" | "emerald";
}

export interface SkillGroup {
  category: string;
  codeId: string;
  items: string[];
}

export const SITE_CONFIG = {
  name: "Reddy Eswar Anush",
  monogram: "REA",
  shortTitle: "ML, Data Engineering & Software Engineer",
  heroHeadline: "Engineering reliable AI, ML, and data systems from first principles.",
  heroSummary:
    "I am Reddy Eswar Anush — an ML, Data Engineering & Software Engineer focused on translating algorithmic rigor and machine learning into practical, production-grade applications.",
  location: "India",
  college: "National Institute of Technology Agartala",
  degree: "B.Tech in Computer Science and Engineering",
  graduationWindow: "2023 – 2027 (Expected)",
  cgpa: "8.82",
  upcomingRole: {
    title: "Incoming Data Engineering Intern & SDE Trainee",
    company: "Sigmoid Analytics",
    startDate: "Starting January 2027",
    location: "Bengaluru",
  },
  resumePdfPath: "/resume/Reddy_Eswar_Anush_Resume_Redacted_PLACEHOLDER.pdf",
  formspreeEndpoint:
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "[FORMSPREE_ENDPOINT_PLACEHOLDER]",
  socials: {
    github: "https://github.com/reddyeswaranush",
    linkedin: "https://www.linkedin.com/in/reddy-eswar/",
    leetcode: "https://leetcode.com/u/eswar200/",
    codeforces: "https://codeforces.com/profile/eswaranushreddy",
  },
  // Split parts assembled only on client user interaction to prevent plain-text scraping
  contactEmailParts: {
    local: "reddyeswaranush2209",
    domain: "gmail.com",
  },
} as const;

export const MINDSET_PILLARS = [
  {
    codeId: "01 // DECOMPOSE",
    title: "Algorithmic Problem Solving",
    description:
      "I begin by understanding the problem deeply, breaking it into well-defined components, and selecting solutions that balance efficiency with practical maintainability. Competitive programming (750+ LeetCode problems, 350+ day streak) built my consistency and edge-case rigor.",
  },
  {
    codeId: "02 // TRANSLATE",
    title: "Theory to Working Systems",
    description:
      "I enjoy working at the intersection of AI/ML, Data Engineering, and Software Development—turning theoretical models into complete, usable applications backed by clean APIs, indexing pipelines, and measurable evaluation.",
  },
  {
    codeId: "03 // EVOLVE",
    title: "Toward AI/ML & Data Engineering",
    description:
      "My long-term goal is to grow as an AI/ML Engineer anchored by strong Data Science and Software Engineering fundamentals—building dependable systems that people can actually trust and use.",
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "semantic-candidate-matching-engine",
    codeId: "PRJ.01",
    title: "Semantic Candidate Matching Engine",
    date: "Jun 2026",
    category: "AI & NLP",
    featured: true,
    tagline:
      "LLM-powered semantic candidate retrieval and explainable 11-signal hybrid ranking across 100,000+ profiles.",
    problem:
      "Traditional resume screening relies heavily on exact keyword matching, causing qualified candidates to be overlooked whenever profiles express equivalent experience with different terminology.",
    solution:
      "Engineered an end-to-end NLP retrieval and ranking pipeline using 384-dimensional BAAI/bge-small-en-v1.5 embeddings and FAISS IndexFlatIP cosine similarity search. Built an 11-signal hybrid ranking engine with query-aware role detection across four role profiles, explainable score breakdowns, CSV/Excel ingestion with automatic index rebuilding, and shortlist export in Streamlit.",
    architectureSteps: [
      "Candidate CSV/Excel upload & schema validation",
      "384-dim BAAI/bge-small-en-v1.5 embedding generation",
      "FAISS IndexFlatIP cosine similarity vector retrieval",
      "Query-aware role detection & 11-signal hybrid ranking",
      "Explainable recruiter shortlist & CSV export",
    ],
    outcomes: [
      "Sub-second semantic retrieval across 100,000+ candidate profiles",
      "11-signal hybrid scoring combining semantic similarity, skills, experience, seniority, and role alignment",
      "Deployed interactive Streamlit dashboard with live shortlist generation",
    ],
    techStack: [
      "Python",
      "FAISS",
      "Sentence Transformers",
      "BGE Embeddings",
      "Streamlit",
      "Pandas",
      "NumPy",
    ],
    repoUrl: "https://github.com/reddyeswaranush/semantic-candidate-matching-engine",
    liveDemoUrl:
      "https://semantic-candidate-matching-engine-uxggpfryj2kq3kta4bxawr.streamlit.app/",
    liveDemoStatus: "Live Demo",
  },
  {
    slug: "neuro-kiosk-snn-explainability",
    codeId: "PRJ.02",
    title: "Neuro Kiosk — Edge SNN & Explainability (XAI)",
    date: "Nov 2026",
    category: "ML & Vision",
    featured: true,
    tagline:
      "Built the SpikingJelly DenseNet121 SNN explainability (XAI) engine, FastAPI /explain endpoints, React visualization panel, and architecture docs for a cloud-to-edge chest X-ray research kiosk.",
    problem:
      "Edge clinical research kiosks need offline inference when cloud connectivity drops, and spiking neural networks (SNNs) operate across timesteps—making standard single-pass CNN explainability insufficient to show which X-ray regions drove an SNN decision.",
    solution:
      "Engineered the DenseNet121 SNN explainability module (xai_service.py, test_xai_service.py, and DenseNet121_SNN_XAI.ipynb) supporting 7 SNN attribution methods across 16 timesteps (SNN-Grad2D/3D, SNN-IG2D/3D, SAM, Inverted SAM, SNN-CAM) plus pixel-deletion AUC benchmarking. Integrated /explain and /xai/health into the FastAPI edge server, built the React ExplainPanel UI, and authored the project architecture and API documentation.",
    architectureSteps: [
      "Cloud-first DenseNet121 ANN (92.31%) with 2s timeout fallback to local 16-timestep SpikingJelly SNN (88.14%)",
      "SNN XAI service supporting Grad2D/3D, IG2D/3D (50 steps), SAM, Inverted SAM & SNN-CAM",
      "Quantitative pixel-deletion faithfulness benchmarking across normal and pneumonia samples",
      "FastAPI edge endpoints (/explain, /xai/health) wired to React ExplainPanel UI (research demo only)",
    ],
    outcomes: [
      "Delivered 7 SNN explainability methods + automated pytest coverage (test_xai_service.py) for the 16-timestep DenseNet121 SNN",
      "Evaluated attribution faithfulness via pixel-deletion AUC (SNN-Grad2D -1.39 / -1.32 vs SAM +3.42 / +3.83 on reference samples)",
      "Integrated end-to-end backend explainability APIs and React visualization panel into the team's edge kiosk",
    ],
    techStack: [
      "Python",
      "PyTorch",
      "SpikingJelly (SNN)",
      "FastAPI",
      "React",
      "XAI / Attribution",
      "Pytest",
    ],
    repoUrl: "https://github.com/VidhiMittal18/neuro_kiosk",
    liveDemoStatus: "Source Only",
  },
  {
    slug: "dengue-disease-spread-prediction",
    codeId: "PRJ.03",
    title: "Dengue Disease Spread Prediction",
    date: "Dec 2025",
    category: "ML & Vision",
    featured: true,
    tagline:
      "Time-series epidemiological forecasting using climate signals, earning Top 15% among 16,000+ participants and a Scopus-indexed book chapter.",
    problem:
      "Forecasting weekly dengue case counts from noisy environmental and climatic variables helps public health teams allocate preventive resources before outbreaks escalate.",
    solution:
      "Built city-specific forecasting pipelines for San Juan and Iquitos with structured missing-value imputation, normalization, and feature engineering across 10+ climate and epidemiological indicators. Ran controlled cross-validation experiments comparing Random Forest, XGBoost, and Scikit-learn regressors.",
    architectureSteps: [
      "City-separated climate & epidemiological data ingestion",
      "Forward/backward imputation & temporal feature cleaning",
      "Feature engineering & normalization across 10+ variables",
      "Cross-validated XGBoost & Random Forest model selection",
      "Competition-validated weekly case forecasting",
    ],
    outcomes: [
      "Ranked Top 15% globally among 16,000+ participants in the DrivenData DengAI Challenge",
      "Improved challenge-provided baseline score by 5% through targeted EDA and feature engineering",
      "Accepted for publication in a forthcoming Scopus-indexed Wiley–Scrivener book chapter",
    ],
    techStack: [
      "Python",
      "XGBoost",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
    ],
    repoUrl: "https://github.com/reddyeswaranush/dengue-ml-model",
    liveDemoStatus: "Source Only",
  },
  {
    slug: "pii-redaction-tool",
    codeId: "PRJ.04",
    title: "PII Redaction Tool",
    date: "2026",
    category: "AI & NLP",
    featured: true,
    tagline:
      "Conservative hybrid NLP detector and formatting-preserving DOCX anonymizer engineered for regulatory and financial documents.",
    problem:
      "Regulatory filings such as Red Herring Prospectuses contain sensitive personal information alongside legal terminology and public institutions that naive redaction tools corrupt or strip formatting from.",
    solution:
      "Designed a conservative hybrid PII detector combining spaCy NER, Microsoft Presidio recognizers, structured regex rules, and custom legal/public-organization whitelists (protecting entities like SEBI, BSE, NSE, and RBI). Implemented run-level DOCX XML replacement with deterministic Faker mappings across paragraphs, nested tables, headers, and footers.",
    architectureSteps: [
      "Run-level DOCX parsing (body, nested tables, headers, footers)",
      "Hybrid PII detection: Regex + spaCy NER + Microsoft Presidio",
      "Legal & public-institution whitelist filtering",
      "Deterministic Faker substitution preserving font, color & hyperlinks",
      "Evaluation harness & regression test suite with pytest",
    ],
    outcomes: [
      "Achieved 0.9149 reviewed precision and 0.8958 F1 across 94 reviewed candidates (86 true positives, 242 occurrences)",
      "Maintains consistent entity mapping across repeated runs via local mapping state",
      "Preserves full Word document formatting including hyperlinks and nested tables",
    ],
    techStack: [
      "Python",
      "spaCy",
      "Microsoft Presidio",
      "python-docx",
      "Faker",
      "Pytest",
    ],
    repoUrl: "https://github.com/reddyeswaranush/PII-Redaction-Tool",
    liveDemoStatus: "Source Only",
  },
  {
    slug: "ai-document-intelligence-system",
    codeId: "PRJ.05",
    title: "AI Document Intelligence System",
    date: "2026",
    category: "AI & NLP",
    featured: true,
    tagline:
      "Multi-format OCR and LLM extraction pipeline turning scanned PDFs and identity documents into confidence-scored structured JSON.",
    problem:
      "Raw OCR output from noisy scanned PDFs, certificates, and identity cards is unstructured and brittle, making automated downstream validation unreliable.",
    solution:
      "Built an end-to-end processing pipeline combining OpenCV image preprocessing (resizing, denoising, sharpening, thresholding), EasyOCR and PyMuPDF extraction, and Groq Llama 3.3 70B structured JSON synthesis with per-field confidence scoring, automatic Aadhaar masking, and SQLite audit history.",
    architectureSteps: [
      "Validated PDF / PNG / JPG / JPEG upload",
      "OpenCV preprocessing (denoise, sharpen, threshold)",
      "EasyOCR & PyMuPDF text extraction",
      "Groq Llama 3.3 70B structured JSON & document-type detection",
      "Aadhaar masking, confidence scoring & SQLite persistence",
    ],
    outcomes: [
      "Automates extraction across resumes, degree certificates, marksheets, and Aadhaar cards",
      "Enforces privacy-first Aadhaar masking (e.g., XXXX XXXX 6737) and file validation",
      "Persists extraction records and confidence scores in SQLite for review",
    ],
    techStack: [
      "Python",
      "EasyOCR",
      "Groq API (Llama 3.3 70B)",
      "OpenCV",
      "PyMuPDF",
      "SQLite",
      "Streamlit",
    ],
    repoUrl: "https://github.com/reddyeswaranush/ai-document-intelligence-system",
    liveDemoStatus: "Source Only",
  },
  {
    slug: "industrial-predictive-maintenance",
    codeId: "PRJ.06",
    title: "AI Industrial Predictive Maintenance System",
    date: "2026",
    category: "Systems & Data",
    featured: false,
    tagline:
      "Decoupled FastAPI, SQLAlchemy, and Streamlit operations platform for industrial predictive maintenance and process optimization.",
    problem:
      "Equipment failures and process inefficiencies often remain invisible until breakdown when telemetry processing, ML inference, and operational monitoring are fragmented.",
    solution:
      "Architected a cleanly separated full-stack system featuring a FastAPI REST backend with SQLAlchemy persistence, an isolated ML feature engineering, training, and inference module, and an interactive Streamlit + Plotly operations dashboard.",
    architectureSteps: [
      "Telemetry ingestion & SQLAlchemy schema layer",
      "Feature engineering & ML inference pipeline",
      "FastAPI REST API backend services",
      "Streamlit & Plotly operations monitoring console",
    ],
    outcomes: [
      "Cleanly decouples backend API, persistence models, ML training/inference, and UI layers",
      "Provides interactive operational visualizations via Plotly inside Streamlit",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Streamlit",
      "Pandas",
      "Plotly",
    ],
    repoUrl: "https://github.com/reddyeswaranush/predictive_maintainance",
    liveDemoStatus: "Source Only",
  },
  {
    slug: "dental-caries-detection-yolov8",
    codeId: "PRJ.07",
    title: "Dental Caries Detection (YOLOv8)",
    date: "2026",
    category: "ML & Vision",
    featured: false,
    tagline:
      "High-resolution computer vision object detection pipeline highlighting carious lesions in intraoral dental imagery.",
    problem:
      "Early-stage dental caries in intraoral images can be subtle and small, requiring high-resolution visual screening support to assist clinical review.",
    solution:
      "Trained a single-class Ultralytics YOLOv8m detector at 1024×1024 resolution with COCO-pretrained weights, AdamW optimization, and mosaic augmentation for 150 epochs on Kaggle GPU.",
    architectureSteps: [
      "Roboflow intraoral dataset normalization to binary caries class",
      "1024×1024 mosaic-augmented training pipeline",
      "YOLOv8m fine-tuning (AdamW, 150 epochs)",
      "Precision-Recall, F1 & confusion matrix evaluation",
    ],
    outcomes: [
      "Achieved mAP@50 of 0.66, Precision of 0.74, and Recall of 0.59",
      "Generated visual lesion localization outputs alongside full evaluation curves",
    ],
    techStack: [
      "Python",
      "Ultralytics YOLOv8",
      "PyTorch",
      "Computer Vision",
      "Jupyter Notebook",
    ],
    repoUrl: "https://github.com/reddyeswaranush/Dental-Caries-Detection",
    liveDemoStatus: "Source Only",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sigmoid-analytics",
    codeId: "EXP.01 // UPCOMING",
    organization: "Sigmoid Analytics",
    role: "Incoming Data Engineering Intern & SDE Trainee",
    period: "Starting Jan 2027",
    mode: "Bengaluru",
    status: "Upcoming",
    summary:
      "Joining Sigmoid Analytics as a Data Engineering Intern transitioning into a Software Development Engineer Trainee role.",
    highlights: [
      "Focused on building scalable data engineering pipelines and software systems in an enterprise analytics environment.",
      "Bridges academic foundations in algorithms, Python, SQL, and applied ML into production data engineering.",
    ],
    tags: ["Data Engineering", "Software Development", "Upcoming Role"],
  },
  {
    id: "fluentgrid",
    codeId: "EXP.02 // INTERNSHIP",
    organization: "FluentGrid",
    role: "Data Analytics Intern",
    period: "Jun 2026 – Aug 2026",
    mode: "Hybrid",
    status: "Completed",
    summary:
      "Built automated Python and SQL data workflows for preprocessing, exploratory analysis, visualization, and operational reporting.",
    highlights: [
      "Developed 10+ Python applications for data preprocessing, exploratory data analysis, visualization, and reporting automation.",
      "Built Python and SQL data pipelines processing 10,000+ records, translating quantitative analysis into actionable insights while automating reporting.",
    ],
    tags: ["Python", "SQL", "Data Pipelines", "EDA", "Automation"],
  },
  {
    id: "swoc",
    codeId: "EXP.03 // OPEN SOURCE",
    organization: "Social Winter of Code (SWoC)",
    role: "Open Source Contributor",
    period: "Jan 2026 – Mar 2026",
    mode: "Remote",
    status: "Completed",
    summary:
      "Delivered production-grade pull requests across open-source machine learning and backend repositories.",
    highlights: [
      "Contributed through 5 merged pull requests involving ML pipelines, backend integrations, reusable modules, and code quality improvements.",
      "Secured Rank #29 among 4,000+ participants with 825 contribution points.",
    ],
    tags: ["Open Source", "ML Pipelines", "Backend", "Git"],
  },
  {
    id: "dsai-club",
    codeId: "EXP.04 // LEADERSHIP",
    organization: "Data Science & AI Club — NIT Agartala",
    role: "Club Lead (Position of Responsibility)",
    period: "NIT Agartala",
    mode: "On-Campus",
    status: "Leadership",
    summary:
      "Mentored peers and coordinated applied AI/ML technical initiatives across a 15-member student team.",
    highlights: [
      "Led a 15-member Data Science & AI Club, mentoring students on machine learning fundamentals and project architecture.",
      "Coordinated cross-functional technical projects with structured execution and timely delivery.",
    ],
    tags: ["Leadership", "Mentorship", "AI/ML Projects"],
  },
];

export const EDUCATION = [
  {
    institution: "National Institute of Technology Agartala",
    degree: "B.Tech — Computer Science and Engineering",
    period: "2023 – 2027 (Expected)",
    location: "Agartala, Tripura",
    metricLabel: "CGPA",
    metricValue: "8.82",
  },
  {
    institution: "Sri Venkateswara Junior College",
    degree: "Class XI & XII — Andhra Pradesh State Board",
    period: "2021 – 2023",
    location: "Visakhapatnam, Andhra Pradesh",
    metricLabel: "Score",
    metricValue: "93.8%",
  },
] as const;

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "leetcode",
    codeId: "CP.01 // LEETCODE",
    title: "LeetCode Consistency",
    metric: "750+",
    subtitle: "Problems Solved • 350+ Day Streak",
    detail:
      "Daily algorithmic problem-solving across dynamic programming, graphs, trees, and sliding-window patterns.",
    url: "https://leetcode.com/u/eswar200/",
    accent: "gold",
  },
  {
    id: "amazon-mlss",
    codeId: "ML.01 // SELECTION",
    title: "Amazon ML Summer School 2025",
    metric: "Top 3.5%",
    subtitle: "Among 85,000+ Applicants Nationwide",
    detail:
      "Selected for Amazon's intensive machine learning program covering supervised learning, deep neural networks, and probabilistic modeling.",
    accent: "cyan",
  },
  {
    id: "scopus-chapter",
    codeId: "RES.01 // PUBLICATION",
    title: "Scopus-Indexed Book Chapter",
    metric: "Accepted",
    subtitle: "Wiley–Scrivener Forthcoming Volume",
    detail:
      "Peer-reviewed chapter on Dengue Disease Spread Prediction using Machine Learning and climate/epidemiological modeling.",
    accent: "emerald",
  },
  {
    id: "qualcomm",
    codeId: "HACK.01 // FINALIST",
    title: "Qualcomm Snapdragon Multiverse",
    metric: "Top 50",
    subtitle: "Among 800+ Competing Teams",
    detail:
      "Shortlisted among the top 50 engineering teams nationwide in the Qualcomm Snapdragon Multiverse Hackathon.",
    accent: "gold",
  },
  {
    id: "codeforces",
    codeId: "CP.02 // CODEFORCES",
    title: "Codeforces Competitive Coding",
    metric: "1229",
    subtitle: "Max Rating (Pupil) • 300+ Solved",
    detail:
      "Timed contest experience sharpening implementation speed, greedy heuristics, and mathematical reasoning.",
    url: "https://codeforces.com/profile/eswaranushreddy",
    accent: "cyan",
  },
  {
    id: "swoc-rank",
    codeId: "OSS.01 // RANKING",
    title: "Social Winter of Code 2026",
    metric: "#29",
    subtitle: "Rank / 4,000+ • 825 Points • 5 Merged PRs",
    detail:
      "Recognized for consistent open-source engineering across ML pipelines and backend modules.",
    url: "https://github.com/reddyeswaranush",
    accent: "emerald",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    codeId: "SKL.01",
    category: "Languages",
    items: ["Python", "SQL", "C++", "C"],
  },
  {
    codeId: "SKL.02",
    category: "Machine Learning",
    items: [
      "Regression",
      "Classification",
      "Forecasting",
      "Segmentation",
      "Feature Engineering",
      "Model Evaluation",
      "Cross-Validation",
      "Statistical Analysis",
      "Scikit-learn",
      "XGBoost",
    ],
  },
  {
    codeId: "SKL.03",
    category: "Deep Learning & NLP",
    items: [
      "PyTorch",
      "Embeddings",
      "SentenceTransformers",
      "NLP",
      "LLMs",
      "Hugging Face",
      "Prompt Engineering",
      "EasyOCR",
      "YOLOv8",
    ],
  },
  {
    codeId: "SKL.04",
    category: "Data & Databases",
    items: [
      "EDA",
      "Statistical Testing",
      "Data Processing",
      "Pandas",
      "NumPy",
      "MySQL",
      "SQLite",
      "SQLAlchemy",
    ],
  },
  {
    codeId: "SKL.05",
    category: "Systems & ML Tooling",
    items: [
      "FAISS",
      "FastAPI",
      "Flask",
      "Streamlit",
      "OpenCV",
      "Git",
      "Jupyter Notebook",
      "Matplotlib",
      "Seaborn",
      "Plotly",
    ],
  },
];
