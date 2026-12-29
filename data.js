/* ==========================================================================
   ALL PORTFOLIO CONTENT LIVES HERE. Edit this file and the whole site updates.
   ========================================================================== */
const PORTFOLIO = {
  name: 'Parwez Khan',
  kicker: 'Open to Cloud DevOps, Data Engineering & AI/ML Roles',
  roles: [
    'AWS Cloud & DevOps Engineer',
    'AI / ML Developer',
    'Data Engineering Builder',
    'MCA Student @ KL University',
  ],
  intro:
    'MCA Student | Graduate Student at Aspire Institute &mdash; ' +
    'Aspiring Cloud & AWS DevOps Engineer | AI/ML & Python Enthusiast.',
  resume: 'https://docs.google.com/document/d/1_gSOnJ7OjCfDcYbvDDhL5v-XpKXtvp5v-xpiO29xwD0/edit?usp=drivesdk',

  stats: [
    { v: 21, s: '+', l: 'Public Repos' },
    { v: 2, s: '', l: 'Internships' },
    { v: 24, s: '', l: 'Skills' },
    { v: 9, s: '', l: 'Projects' },
  ],

  skills: [
    { label: 'PY',  name: 'Python',        desc: 'Automation agents, data crawlers & AI backends.', projects: ["EventBridge Archive & Replay","RetailSync","Log Guard","Breast Cancer Classification API","Data Engineering Challenge — B2B Marketplace Crawler","Python Mini Projects Collection","Python Voice AI Assistant"] },
    { label: 'AI',  name: 'AI / LLMs',     desc: 'Voice AI, local LLM agents & predictive models.', projects: ["Breast Cancer Classification API","Python Voice AI Assistant"] },
    { label: 'PD',  name: 'Pandas',        desc: 'Wrangling complex datasets into clean ML pipelines.', projects: ["Data Engineering Challenge — B2B Marketplace Crawler"] },
    { label: 'SK',  name: 'scikit-learn',  desc: 'Training, tuning & evaluating ML models.', projects: ["Breast Cancer Classification API"] },
    { label: 'BI',  name: 'Power BI',      desc: 'Turning raw RFM metrics into visual dashboards.', projects: [] },
    { label: 'SQL', name: 'SQL',           desc: 'Complex joins, query tuning & EXPLAIN ANALYZE.', projects: ["RetailSync","Data Engineering Challenge — B2B Marketplace Crawler"] },
    { label: 'AWS', name: 'AWS Cloud',     desc: 'EC2, IAM, S3, Lambda & EventBridge architectures.', projects: ["EventBridge Archive & Replay"] },
    { label: 'EC2', name: 'EC2 / IAM',     desc: 'Scalable cloud compute & least-privilege security.', projects: ["EventBridge Archive & Replay"] },
    { label: 'DCK', name: 'Docker',        desc: 'Containerized deployments across dev & prod.', projects: [] },
    { label: 'AZR', name: 'Azure',         desc: 'Multi-cloud services & enterprise workflows.', projects: [] },
    { label: 'LNX', name: 'Linux',         desc: 'SSH workflows, shell scripting & server ops.', projects: ["Log Guard","Grand Indian Hospital Services","Seating Plan Creator"] },
    { label: 'GIT', name: 'Git & CI',      desc: 'CI/CD pipelines, clean commits & automated checks.', projects: [] },
    { label: 'PG',  name: 'PostgreSQL',    desc: 'ACID transactions, locking & relational truth.', projects: ["RetailSync"] },
    { label: 'MDB', name: 'MongoDB',       desc: 'High-volume GPS telemetry & document stores.', projects: ["RetailSync"] },
    { label: 'EB',  name: 'EventBridge',   desc: 'Event archiving, filtering & deterministic replay.', projects: ["EventBridge Archive & Replay"] },
    { label: 'FLK', name: 'Flask / API',   desc: 'Lightweight Python web services & REST backends.', projects: ["Log Guard","Breast Cancer Classification API"] },
    { label: 'JAV', name: 'Java',          desc: 'OOP architecture, DSA & Android mobile apps.', projects: [] },
    { label: 'JS',  name: 'JavaScript',    desc: 'Interactive web UIs, Three.js & DOM craft.', projects: ["Log Guard"] },
    { label: 'AND', name: 'Android Studio',       desc: 'Native Java mobile apps in Android Studio.', projects: [] },
    { label: 'WEB', name: 'HTML / CSS', desc: 'Semantic markup, responsive layouts & browser interfaces.', projects: ["Seating Plan Creator"] },
    { label: 'RJS', name: 'React', desc: 'Component-based user interfaces with React and Vite.', projects: ["Grand Indian Hospital Services"] },
  ],

  experience: [
    {
      role: 'AI/ML Intern — Scholar Minds',
      meta: 'Remote • Dec 2025 – Mar 2026',
      title: 'Machine Learning & Data Pipelines',
      bullets: [
        'Built automated data preprocessing and model evaluation pipelines across complex datasets.',
        'Delivered iterative ML experiments focused on high predictive accuracy.',
      ],
    },
    {
      role: "AWS DevOps Intern — Reshapp's Solution",
      meta: 'Remote • May 2025 – Jul 2025',
      title: 'Cloud Infrastructure & CI/CD',
      bullets: [
        'Engineered and deployed scalable cloud infrastructure using AWS EC2 and Docker.',
        'Streamlined collaborative deployment workflows with GitHub and Jira.',
      ],
    },
  ],

  projects: [
    {
      title: 'EventBridge Archive & Replay',
      tag: 'Amazon EventBridge • AWS Lambda • S3 • IAM',
      summary: 'Event-driven AWS pipeline demonstrating custom event buses, archiving, filtering, and deterministic replay.',
      arch: 'Captures domain events on a Custom EventBridge Bus, persists snapshots into an Event Archive + S3, processes payloads via AWS Lambda under least-privilege IAM roles, and distinguishes live vs replayed events.',
      repo: 'https://github.com/pkhan08/aws-eventbridge-event-replay',
    },
    {
      title: 'RetailSync',
      tag: 'Python • Streamlit • PostgreSQL • MongoDB',
      summary: 'Real-time multi-database operational console with schema inspection, cross-engine joins, and cluster health metrics.',
      arch: 'Features URL-routed server switching (?server=srv_1 | srv_2 | srv_3), cached psycopg2 & PyMongo connection pooling, cross-engine analytical metrics, and live diagnostics.',
      repo: 'https://github.com/pkhan08/retail-sync',
    },
    {
      title: 'Log Guard',
      tag: 'Python • Flask • Linux • Grafana',
      summary: 'Linux log monitoring and alerting project with a dashboard for tracking system and application logs.',
      arch: 'Uses shell-based log collection and a Flask/Grafana monitoring workflow to surface log activity and operational signals.',
      repo: 'https://github.com/pkhan08/LogGuard-Dashboard',
    },
    {
      title: 'Breast Cancer Classification API',
      tag: 'Python • Flask • scikit-learn • Logistic Regression • REST API',
      summary: 'A Flask REST API serving a scikit-learn Logistic Regression model trained on the Breast Cancer Wisconsin dataset to classify tumors as benign or malignant.',
      arch: 'The repository documents a trained model and fitted StandardScaler saved as joblib artifacts. The Flask service exposes a GET health endpoint and a POST /predict endpoint that accepts 30 numerical features and returns the predicted class and confidence. The README includes deployment instructions for Render using Gunicorn.',
      repo: 'https://github.com/pkhan08/LogisticRegerssion-Breast_cancer_dataset',
      skills: ['Python', 'Flask / API', 'scikit-learn', 'AI / LLMs']
    },
    {
      title: 'Data Engineering Challenge — B2B Marketplace Crawler',
      tag: 'Python • Web Scraping • Data Collection • ETL • EDA',
      summary: 'A data-engineering challenge focused on collecting structured product information from B2B marketplaces such as IndiaMART or Alibaba, then exploring the resulting dataset.',
      arch: 'The project brief covers crawler or scraper implementation, selecting meaningful product categories, respectful collection practices, structured JSON/CSV output, and exploratory analysis of product attributes, price ranges, keywords, supplier regions, anomalies, and data quality. The README describes the challenge requirements; implementation details should be verified in the repository code.',
      repo: 'https://github.com/pkhan08/data-engineering-challenge',
      skills: ['Python', 'Pandas', 'SQL']
    },
    {
      title: 'Python Mini Projects Collection',
      tag: 'Python • Games • Algorithms • Automation',
      summary: 'A beginner-friendly collection of Python exercises including Mad Libs, number guessing, Hangman, Minesweeper, Tic-Tac-Toe, Sudoku solving, binary search, image processing, and Markov text generation.',
      arch: 'The repository groups independent Python scripts and small projects that demonstrate input handling, conditionals, loops, search algorithms, game logic, file and image processing, and basic text generation.',
      repo: 'https://github.com/pkhan08/Python-projects---Madlibs',
      skills: ['Python']
    },
    {
      title: 'Grand Indian Hospital Services',
      tag: 'React • Vite • JavaScript • Tailwind CSS',
      summary: 'A responsive hospital website intended to present medical services, doctor information, and appointment booking.',
      arch: 'The repository contains a React 19 application built with Vite, React Router, Tailwind CSS 4, and Lucide icons. GitHub Pages deployment is configured through a GitHub Actions workflow.',
      repo: 'https://github.com/pkhan08/grand_indian_hospital_services',
      skills: ['JavaScript', 'React']
    },
    {
      title: 'Seating Plan Creator',
      tag: 'HTML • CSS • JavaScript • Browser Storage',
      summary: 'A browser-based classroom seating chart builder with student lists, configurable rows and columns, sorting, seat swaps, blocked seats, image uploads, and export options.',
      arch: 'The standalone HTML application supports CSV input, saved plans in browser storage, JSON data import/export, and PNG export. A GitHub Pages workflow publishes the existing nested index.html.',
      repo: 'https://github.com/pkhan08/seating-arrangment-plan',
      skills: ['JavaScript', 'HTML / CSS']
    },
    {
      title: 'Python Voice AI Assistant',
      tag: 'Python • Speech Recognition • OpenAI API • Text-to-Speech',
      summary: 'A desktop voice assistant prototype that listens to spoken input, sends conversation context to an OpenAI chat model, and reads responses aloud.',
      arch: 'The current project uses SpeechRecognition, PyAudioWPatch, gTTS, playsound3, pygame, and the legacy OpenAI ChatCompletion interface. It is a local microphone/audio application rather than a web server; it needs a valid API key and a compatible desktop audio environment.',
      repo: 'https://github.com/pkhan08/python-AI',
      skills: ['Python', 'AI / LLMs']
    },
  ],

  certificates: [
    'https://github.com/user-attachments/assets/648b427e-ac7b-4348-8f3d-0e9d00335779',
    'https://github.com/user-attachments/assets/784f34bc-6fa0-4fec-b1a8-af9ca6c6f17b',
    "https://github.com/user-attachments/assets/172e5ef8-3525-4dca-bdf4-282ccc969004",
    'https://github.com/user-attachments/assets/56e10795-0e65-4a7e-92d0-2ecdd535692c',
    "https://github.com/user-attachments/assets/af3d7f87-45b2-4692-b0af-3c5b706fa29b"
  ],

  contact: {
    blurb: 'Available for remote AI/ML, Data Engineering, and Cloud DevOps roles.',
    email: 'pk08parwez@gmail.com',
    phone: '+91 8142134126',
    links: [
      { name: 'GitHub', url: 'https://github.com/pkhan08' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/parwez-khan-b43a68373/' },
      { name: 'LeetCode', url: 'https://leetcode.com/u/pkhan08/' },
      { name: 'HackerRank', url: 'https://www.hackerrank.com/profile/pk08parwez' },
      { name: 'Discord', label: 'pkhan08', url: 'https://discord.com/users/pkhan08' },
    ],
  },
};
