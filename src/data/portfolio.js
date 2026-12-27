// Central content for the portfolio. Edit text here; components only render it.

import imgDoomsday from "../images/earth_doom.png";
import imgOcr from "../images/ocr-medical.webp";
import imgMint from "../images/mintsage.png";
import imgDeepfake from "../images/deep2.png";
import imgNav from "../images/nav2.png";
import imgEdu from "../images/Edu-1.jpeg";
import imgBike from "../images/bike.png";
import imgYT from "../images/YT_1.png";
import imgFin from "../images/Fin-1.png";
import imgCar from "../images/car_val_1.png";
import imgLead from "../images/lead_1.png";
import imgIntent from "../images/intent.jpg.png";
import imgSalary from "../images/salary.png";
import imgHeart from "../images/reval.png";
import imgInvoice from "../images/invoice1.png";
import logoTabhi from "../images/tabhi-mark.png";
import logoWebCreations from "../images/webcreations.jpg";

import repMint from "../reports/mintsage.pdf";
import repDeepfake from "../reports/DeepFake_Report.pdf";
import repFood from "../reports/Report.pdf";
import repNav from "../reports/mini_report.pdf";

import python from "../images/python.png";
import sk from "../images/sklearn.png";
import np from "../images/np.svg";
import pd from "../images/pd.svg";
import matplotlib from "../images/matplotlib.svg";
import tf from "../images/tf.svg";
import pytorch from "../images/pytorch.svg";
import cv from "../images/ocv.svg";
import psql from "../images/psql.svg";
import mongo from "../images/mongo.svg";
import azure from "../images/azure.png";
import gcp from "../images/gcp.svg";
import aws from "../images/aws.svg";
import git from "../images/git.svg";
import fapi from "../images/FastAPI.svg";
import unity from "../images/unity.png";
import jsIcon from "../images/java-script.png";
import reactIcon from "../images/atom.png";
import java from "../images/java.svg";

export const profile = {
  name: "Vedant Ranade",
  role: "AI & Machine Learning Engineer",
  location: "Boston, MA",
  badge: "M.S. AI · Northeastern · 3.91 GPA",
  summary:
    "AI/ML engineer building agentic LLM systems, forecasting models and production ML pipelines. I ship end-to-end: data, models, evaluation and deployment.",
  email: "ranade.v@northeastern.edu",
  phone: "339-213-0435",
  github: "https://github.com/vrmaverick",
  linkedin: "https://www.linkedin.com/in/vedant-ranade-683867271/",
  instagram: "https://www.instagram.com/vedant.iso/",
  twitter: "https://twitter.com/vr_maverick",
};

export const about = {
  heading: "Hey there! I'm Vedant.",
  paragraphs: [
    "I'm pursuing my Master's in Artificial Intelligence at Northeastern University, Boston, with a concentration in Machine Learning.",
    "I'm passionate about building intelligent systems that combine creativity with data-driven insight, and I love experimenting with emerging technologies to build efficient, impactful solutions.",
    "Beyond academics, I read tech blogs, follow the latest AI research and the people shaping where the field is going.",
  ],
  interests: ["Machine Learning", "Deep Learning", "Data Analysis", "Backend Scripting", "Agentic AI", "Generative AI"],
  hobbies: ["Aquarium keeping", "Geopolitical analysis", "Chess", "Cricket"],
  closing: "Let's connect and bring innovative ideas to life!",
};

export const experiences = [
  {
    company: "Tabhi Inc.",
    logo: logoTabhi,
    monogram: "T",
    roles: [
      {
        title: "AI Engineering Intern",
        duration: "Jun 2026 – Dec 2026",
        bullets: [
          "Developed a QC agent system for a 40-person operations team overseeing $1M/day in transactions; agents auto-resolved 72% of flagged errors using scoped tool access and targeted RAG retrieval to limit context bloat.",
          "Architected an ADM dispute system tracing 500+ memos to root causes, with two adversarial agents arguing airline vs. Tabhi positions; with QC, targeted $900K/quarter in loss reduction.",
          "Optimized and deployed Rocket Trip, a patented trip-planning algorithm, through feature engineering and latency benchmarking, serving 20K searches/day at 800 ms p95 and lifting revenue 15%.",
        ],
        tags: ["Multi-Agent Systems", "Agentic RAG", "Feature Engineering", "Benchmarking"],
      },
    ],
  },
  {
    company: "Web Creations, Dombivali",
    logo: logoWebCreations,
    monogram: "W",
    roles: [
      {
        title: "Python Developer Intern",
        duration: "Jun 2025 – Jul 2025",
        bullets: [
          "Redesigned the internal management portal with AI agent-driven real-time data visualization, reducing manual reporting overhead for 4 teams across 20 weekly active users.",
          "Implemented a transformer-based 3D modelling pipeline replacing a costly solution, cutting the client's costs by ~50% and reducing development time by 20%.",
          "Optimized workflows for large data directories and proposed architectural upgrades to improve scalability.",
        ],
        tags: ["Python", "Hugging Face", "PyTorch", "GCP"],
      },
      {
        title: "Web Developer Intern",
        duration: "Dec 2023",
        bullets: [
          "Developed and maintained PHP-based backend automation and ensured efficient data management using SQL.",
          "Customized websites to evolving client requirements, improving user experience.",
          "Collaborated cross-functionally with design and development teams to accelerate project delivery and quality.",
        ],
        tags: ["Flask", "PHP", "Postgres", "Git"],
      },
    ],
  },
];

export const education = [
  {
    degree: "M.S. Artificial Intelligence",
    school: "Northeastern University, Khoury College of Computer Sciences · Boston, MA",
    duration: "Sep 2025 – Aug 2027",
    gpa: "3.91 / 4.00",
    description:
      "Concentration in Machine Learning. Foundations of AI, Linear Algebra & Probability, Algorithms, Pattern Recognition.",
    highlights: ["Industry projects incl. Personal Expense Forecasting"],
  },
  {
    degree: "B.S. Artificial Intelligence & Data Science",
    school: "University of Mumbai · Mumbai, India",
    duration: "Nov 2021 – May 2025",
    gpa: "3.74 / 4.00",
    description:
      "Algorithms, databases, web development, Deep Learning, NLP, Cloud Computing and Data Mining, focused on end-to-end ML systems and deployment.",
    highlights: [
      "Class Representative (2 yrs), relaying student concerns to faculty",
      "Student committee: technical & sponsorship",
      "Led multiple projects and a hackathon team",
    ],
  },
];

export const featuredProjects = [
  {
    title: "Mint-Sage: AI Finance Manager",
    image: imgMint,
    date: "Oct 2025 – Dec 2025",
    description:
      "MiniLM + SVM/XGBoost ensemble classifies transactions into 10 categories at 85% accuracy (+45% over single models); a decay-weighted forecasting ensemble cuts MAE 60% and feeds an LLM recommender.",
    tags: ["PyTorch", "MiniLM", "XGBoost", "Streamlit"],
    highlights: [
      "Solved the cold-start problem by integrating heterogeneous data sources with differing beta distributions; applied Cullen-Frey graphs and hypothesis testing to identify distribution families before unifying them into one forecasting pipeline.",
      "Combined MiniLM embeddings with an SVM/XGBoost ensemble to classify transactions into 10 categories at 85% accuracy, beating single-model baselines by 45%.",
      "Designed 30-day sliding-window expense forecasting with a decay-weighted ensemble (RF, Ridge, GBM), cutting MAE by 60% vs. single-model and Prophet baselines; fed forecasts to an LLM recommender.",
    ],
    github: "https://github.com/vrmaverick/Expense-Categorization",
    details: [
      { label: "Key Features", content: "Automatically categorizes raw transaction data (date, description, amount) into spending categories using ML-driven rules; per-category spend summaries and visualizations; loads CSV exports from banks/wallets for fast end-to-end analysis." },
      { label: "Tech Stack", content: "Python; Pandas and NumPy for cleaning, feature engineering and aggregation; scikit-learn for the categorization model; Jupyter/CLI scripts for the full pipeline." },
      { label: "Results", content: "Significantly reduces manual tagging; consistent labels across statement formats; extensible to new models, features or dashboards." },
    ],
  },
  {
    title: "Medical Agentic RAG Health Assistant",
    image: imgOcr,
    date: "Dec 2025 – Jan 2026",
    description:
      "Multi-agent RAG over 411K medical Q&A documents with cited answers, an OCR agent for records and prescriptions, and validation agents enforcing medical safety guardrails.",
    tags: ["LangChain", "Ollama", "FAISS", "Groq", "Firebase"],
    github: "https://github.com/vrmaverick/Chatbot/tree/main/OCR",
    highlights: [
      "Indexed 411K medical Q&A documents for a multi-agent RAG pipeline using FAISS and hybrid retrieval; answers cited their sources and fell back to a structured response for out-of-distribution queries.",
      "Engineered an OCR agent that classified uploaded images as medical records or prescriptions, then ran a 3-LLM ensemble via Groq to parse and securely store results in Firebase with user authentication.",
      "Integrated multimodal LLMs via Ollama with LangChain orchestration and validation agents enforcing medical safety guardrails; used Groq for latency-critical paths, cutting response time by 15 seconds.",
    ],
  },
  {
    title: "EduBoost: AI-Based Educational Tools",
    image: imgEdu,
    date: "Sep 2024 – May 2025",
    description:
      "Real-time handwritten-equation calculator (custom CNN, 0.023 CER on 32K samples), illustration colorization, and Transformer-based image summaries in one learning platform.",
    tags: ["TensorFlow", "OpenCV", "FastAPI", "Azure"],
    highlights: [
      "Trained a custom TensorFlow CNN for a sketch-based calculator detecting and classifying handwritten equations in real time, achieving 0.023 CER on 32K test samples and 20 img/sec throughput on CUDA-accelerated inference.",
      "Fine-tuned a Caffe colorization model using PyTorch and Transformers, retraining the last 10% of layers on illustration data and reducing inference latency by ~30% after Azure-hosted FastAPI deployment.",
    ],
    github: "https://github.com/vrmaverick/EduBoost",
    details: [
      { label: "Key Features", content: "Led AI research and fine-tuning; CNN sketch equation solver; illustration colorization; summary generation with BLIP & CLIP." },
      { label: "Tech Stack", content: "TensorFlow, ReactJS, Azure, FastAPI, Caffe, BLIP, CLIP, Firebase, MongoDB." },
      { label: "Results", content: "Scalable models deployed on Azure; real-time handwritten math solutions; full-stack deployment with authentication." },
    ],
  },
  {
    title: "!(Not)DoomsDay: Calamity AI Agent",
    image: imgDoomsday,
    description:
      "Hackathon project that forecasts natural-disaster impact per city and uses LLMs to reason about cascading risk.",
    tags: ["RAG", "Llama 3.3", "Three.js"],
    github: "https://github.com/vrmaverick/Not_doomsday",
    details: [
      { label: "Key Features", content: "Multi-hazard risk monitoring for any city: volcanoes, earthquakes, floods, forest fires, pandemics and solar flares combined into composite risk scores; interactive 3D globe and dashboard of per-city threats and cascading scenarios." },
      { label: "Tech Stack", content: "Python 3.11 pipelines; FastAPI and Flask; Groq Llama 3.3 70B with ChromaDB (176K+ documents) for cascade reasoning; Vite, Three.js, Globe.gl, GSAP and custom GLSL shaders." },
      { label: "Results", content: "Unified cross-domain risk view; end-to-end pipeline from city input to LLM cascade prediction and visualization; scenarios validated against historical disasters." },
    ],
  },
  {
    title: "Deepfake Image Detection",
    image: imgDeepfake,
    description:
      "Custom CNN deployed as a Flask app on Azure for real-time deepfake verification with an integration-ready API.",
    tags: ["CNN", "Flask", "Azure"],
    github: "https://github.com/vrmaverick/DeepFake_Detector",
    details: [
      { label: "Key Features", content: "Detects AI-generated or morphed images with a custom CNN at 92% accuracy; instant labeling with export of the labeled image." },
      { label: "Tech Stack", content: "Python, TensorFlow, Flask, Azure, PIL, OpenCV." },
      { label: "Results", content: "Scalable cloud deployment; inference < 1s per image; API designed for third-party integration." },
    ],
  },
  {
    title: "AI Drone Navigation & Obstacle Avoidance",
    image: imgNav,
    description:
      "AI navigation for simulated drones in Unity with Python control and real-time benchmarking of algorithms.",
    tags: ["Unity", "Path Planning", "Python"],
    github: "https://github.com/vrmaverick/Ai_Simulation_Unity",
    details: [
      { label: "Simulation", content: "Unity simulation with a Python TCP socket backend; obstacle avoidance and path-finding algorithms." },
      { label: "Key Features", content: "Real-time communication between simulation and AI backend; automated dashboard with SMTP notifications for parcel delivery exploration." },
      { label: "Tech Stack", content: "Unity, C#, Python, AI algorithms." },
      { label: "Results", content: "Benchmarked multiple algorithms across key performance metrics for robustness." },
    ],
  },
];

export const additionalProjects = [
  {
    title: "RentalBike: Demand Forecasting & Pricing",
    image: imgBike,
    description:
      "Ensemble model for real-time bike rental demand forecasting and dynamic pricing, fed by weather and temporal APIs.",
    tags: ["Forecasting", "scikit-learn", "Streamlit"],
    github: "https://github.com/vrmaverick/RentalBike",
    details: [
      { label: "Key Features", content: "Forecasts demand and adjusts pricing from real-time data; Streamlit dashboard for instant invoicing and UPI payment." },
      { label: "Tech Stack", content: "Python, scikit-learn, Streamlit, weather & temporal APIs." },
      { label: "Results", content: "Streamlined pricing and invoicing with real-time adjustment and payment automation." },
      { label: "Business Use", content: "Dynamic pricing and automated workflow for rental companies." },
    ],
  },
  {
    title: "YouTube Comment Intent & Sentiment",
    image: imgYT,
    description:
      "Bi-RNN model classifying YouTube comment intent, combined with sentiment analysis and live YouTube Data API ingestion.",
    tags: ["Bi-GRU / LSTM", "NLP", "TensorFlow"],
    github: "https://github.com/vrmaverick/YT_Comment_analysis",
    details: [
      { label: "Key Features", content: "Bi-RNN (GRU + LSTM) intent classification; TextBlob sentiment scores." },
      { label: "Tech Stack", content: "Python, TensorFlow/Keras, YouTube Data API, TextBlob, Pandas, NumPy." },
      { label: "Model", content: "TextVectorization, Embedding, BiGRU & BiLSTM layers; 27 intent classes." },
      { label: "Results", content: "End-to-end NLP pipeline on real YouTube data with sample results and visualizations." },
    ],
  },
  {
    title: "FinComplaints: Complaint Routing",
    image: imgFin,
    description:
      "Streamlit app that routes financial complaints to the right department with a pre-trained ML classifier.",
    tags: ["Classification", "Streamlit"],
    github: "https://github.com/vrmaverick/FinComplaints",
    details: [
      { label: "Key Features", content: "Predicts department (Credit Card, Banking, Debt, Loans, Reporting) with interactive results." },
      { label: "Tech Stack", content: "Python, Streamlit, Joblib, Pandas." },
      { label: "How It Works", content: "User inputs text; model classifies the department; instant output in the Streamlit UI." },
      { label: "Results", content: "Fast, user-friendly complaint sorting; built for the Semester 7 AI curriculum." },
    ],
  },
  {
    title: "MyOCR: Reliable OCR on Personal & Medical Documents",
    image: imgOcr,
    description: "Benchmarked Gemini, Grok and local Ollama LLMs on a curated document dataset for accuracy, latency and security trade-offs; prototyped on Streamlit.",
    github: "https://github.com/vrmaverick/Personal_Info_OCR",
    details: [
      { label: "Key Features", content: "Reproducible, comparative results across models; building a workflow for grounded, reliable extraction." },
      { label: "Tech Stack", content: "Python for data processing; Pandas for summarizing results and aggregation; Jupyter/CLI scripts for the full pipeline." },
      { label: "Results", content: "Compared the accuracy, latency and security trade-offs of different models." },
    ],
  },
  {
    title: "Car Valuation",
    image: imgCar,
    description: "ML case study comparing regression models for car price prediction, focused on regularization. Ridge: MSE 0.31, MAE 0.39, R² 0.99.",
    github: "https://github.com/vrmaverick/Car_Valuation",
  },
  {
    title: "Leader Lens",
    image: imgLead,
    description: "Leadership analytics from feedback forms (0–5 per trait) for team building and recruitment; 80% model accuracy after feature selection.",
    github: "https://github.com/vrmaverick/Leader_Lens",
  },
  {
    title: "Intent Classification (Utterances)",
    image: imgIntent,
    description: "Naive Bayes, 1D CNN, LSTM, GRU, Bi-RNN and USE+Dense compared on 7,000+ labeled utterances; bidirectional models performed best.",
    github: "https://github.com/vrmaverick/Intent_Classification",
  },
  {
    title: "SalaryMap",
    image: imgSalary,
    description: "Ridge regression salary prediction on a 3,600-entry Kaggle dataset, reducing overfitting vs. basic regression.",
    github: "https://github.com/vrmaverick/SalaryMap",
  },
  {
    title: "Heart-Health",
    image: imgHeart,
    description: "Data analysis and a reliable ML model on medical examination parameters to predict heart disease risk.",
    github: "https://github.com/vrmaverick/HeartHealth",
  },
  {
    title: "Invoice Generator",
    image: imgInvoice,
    description: "Python tool that fills an invoice template, renders a PDF and emails it to the customer automatically.",
    github: "https://github.com/vrmaverick/InvoiceGenerator",
  },
];

export const moreRepos = [
  { title: "Food Waste Management System", github: "https://github.com/vrmaverick/Food_management" },
  { title: "Sleep Tracker (Express.js)", github: "https://github.com/vrmaverick/Sleep_tracker" },
  { title: "Data Analysis with Python Libraries", github: "https://github.com/vrmaverick/Data_Analysis_ML" },
  { title: "PDF Short-Lister", github: "https://github.com/vrmaverick/PDF-ShortLister" },
  { title: "PineScript Stock Strategy for Bots", github: "https://github.com/vrmaverick/Alpha-Stock" },
  { title: "Miscellaneous Python Mini-Projects", github: "https://github.com/vrmaverick/Python_projects" },
  { title: "Shipment Bidding", github: "https://github.com/vrmaverick/Shipment_bidding" },
];

// NOTE: there is no EduBoost PDF in src/reports; it previously pointed at the DeepFake report.
export const reports = [
  { title: "MintSage: AI-based Expense Management", file: repMint },
  { title: "EduBoost: AI Tools for Educational Enhancement", file: repDeepfake },
  { title: "ML-based DeepFake Detection", file: repDeepfake },
  { title: "AI Obstacle Detection & Navigation", file: repNav },
  { title: "Food Waste Management", file: repFood },
];

export const stack = [
  { group: "GenAI & Agents", items: ["Multi-Agent Systems", "Agentic RAG", "MCP", "LangChain", "LlamaIndex", "FAISS", "Ollama", "VLM"] },
  { group: "Machine Learning", items: ["scikit-learn", "XGBoost", "OpenCV", "Hugging Face", "Keras", "Feature Engineering", "Time-Series Forecasting"] },
  { group: "Deep Learning", items: ["PyTorch", "TensorFlow", "Transformers", "CNN", "RNN", "VAE", "AWS SageMaker"] },
  { group: "Languages", items: ["Python", "JavaScript", "C", "SQL (PostgreSQL)", "R"] },
  { group: "Data & MLOps", items: ["Pandas", "NumPy", "ETL", "Docker", "FastAPI", "CI/CD", "Azure", "AWS Lambda", "Firebase", "TensorBoard", "Git"] },
  { group: "Evaluation", items: ["LLM Evaluation", "Precision / Recall / F1", "CER", "Failure Analysis", "Benchmarking", "Reproducibility"] },
];

export const skillIcons = [
  { name: "Python", icon: python },
  { name: "scikit-learn", icon: sk },
  { name: "NumPy", icon: np },
  { name: "Pandas", icon: pd },
  { name: "Matplotlib", icon: matplotlib },
  { name: "TensorFlow", icon: tf },
  { name: "PyTorch", icon: pytorch },
  { name: "OpenCV", icon: cv },
  { name: "PostgreSQL", icon: psql },
  { name: "MongoDB", icon: mongo },
  { name: "Azure", icon: azure },
  { name: "GCP", icon: gcp },
  { name: "AWS", icon: aws },
  { name: "Git", icon: git },
  { name: "FastAPI", icon: fapi },
  { name: "Unity", icon: unity },
  { name: "JavaScript", icon: jsIcon },
  { name: "React", icon: reactIcon },
  { name: "Java", icon: java },
];
