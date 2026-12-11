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
    { v: 8, s: '', l: 'Projects' },
  ],

  skills: [
    { label: 'PY',  name: 'Python',        desc: 'Automation agents, data crawlers & AI backends.' },
    { label: 'AI',  name: 'AI / LLMs',     desc: 'Voice AI, local LLM agents & predictive models.' },
    { label: 'PD',  name: 'Pandas',        desc: 'Wrangling complex datasets into clean ML pipelines.' },
    { label: 'SK',  name: 'scikit-learn',  desc: 'Training, tuning & evaluating ML models.' },
    { label: 'BI',  name: 'Power BI',      desc: 'Turning raw RFM metrics into visual dashboards.' },
    { label: 'SQL', name: 'SQL',           desc: 'Complex joins, query tuning & EXPLAIN ANALYZE.' },
    { label: 'AWS', name: 'AWS Cloud',     desc: 'EC2, IAM, S3, Lambda & EventBridge architectures.' },
    { label: 'EC2', name: 'EC2 / IAM',     desc: 'Scalable cloud compute & least-privilege security.' },
    { label: 'DCK', name: 'Docker',        desc: 'Containerized deployments across dev & prod.' },
    { label: 'AZR', name: 'Azure',         desc: 'Multi-cloud services & enterprise workflows.' },
    { label: 'LNX', name: 'Linux',         desc: 'SSH workflows, shell scripting & server ops.' },
    { label: 'GIT', name: 'Git & CI',      desc: 'CI/CD pipelines, clean commits & automated checks.' },
    { label: 'PG',  name: 'PostgreSQL',    desc: 'ACID transactions, locking & relational truth.' },
    { label: 'MDB', name: 'MongoDB',       desc: 'High-volume GPS telemetry & document stores.' },
    { label: 'EB',  name: 'EventBridge',   desc: 'Event archiving, filtering & deterministic replay.' },
    { label: 'FLK', name: 'Flask / API',   desc: 'Lightweight Python web services & REST backends.' },
    { label: 'JAV', name: 'Java',          desc: 'OOP architecture, DSA & Android mobile apps.' },
    { label: 'JS',  name: 'JavaScript',    desc: 'Interactive web UIs, Three.js & DOM craft.' },
    { label: 'AND', name: 'Android Studio',       desc: 'Native Java mobile apps in Android Studio.' },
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
      title: 'FleetMonitor',
      tag: 'Python • PostgreSQL • MongoDB',
      summary: 'Hybrid fleet-management DBMS pairing PostgreSQL ACID transactions with high-volume MongoDB GPS telemetry.',
      arch: 'Uses PostgreSQL as the relational source of truth (vehicles, drivers, routes, schedules, maintenance work orders, alerts) paired with MongoDB for high-frequency GPS logs, EXPLAIN (ANALYZE, BUFFERS) index tuning, and pessimistic/optimistic locking.',
      repo: 'https://github.com/pkhan08/FleetMonitor',
    },
    {
      title: 'RetailSync',
      tag: 'Python • Streamlit • PostgreSQL • MongoDB',
      summary: 'Real-time multi-database operational console with schema inspection, cross-engine joins, and cluster health metrics.',
      arch: 'Features URL-routed server switching (?server=srv_1 | srv_2 | srv_3), cached psycopg2 & PyMongo connection pooling, cross-engine analytical metrics, and live diagnostics.',
      repo: 'https://github.com/pkhan08/retail-sync',
    },
    {
      title: 'EventBridge Archive & Replay',
      tag: 'Amazon EventBridge • AWS Lambda • S3 • IAM',
      summary: 'Event-driven AWS pipeline demonstrating custom event buses, archiving, filtering, and deterministic replay.',
      arch: 'Captures domain events on a Custom EventBridge Bus, persists snapshots into an Event Archive + S3, processes payloads via AWS Lambda under least-privilege IAM roles, and distinguishes live vs replayed events.',
      repo: 'https://github.com/pkhan08/aws-eventbridge-event-replay',
    },
    {
      title: 'Binance Guard Agent',
      tag: 'Python • ccxt • Autonomous Safety Agent',
      summary: 'Automated financial safety audit agent for Binance API integrations (~1.15ms avg check, 8,695/10,000 SALS).',
      arch: 'Intercepts exchange execution calls to detect insufficient balances, anomalous sizing, and leaked API credential patterns before trades hit the wire.',
      repo: 'https://github.com/pkhan08/binance-guard-agent',
    },
    {
      title: 'B2B Marketplace Crawler',
      tag: 'Python • Data Engineering • Web Scraping',
      summary: 'High-scale automated B2B marketplace scraping and structured data collection pipeline.',
      arch: 'Extracts, normalizes, and structures multi-category industrial machinery, electronics, and textile product catalogs from B2B marketplaces.',
      repo: 'https://github.com/pkhan08/data-engineering-challenge',
    },
    {
      title: 'Python AI Assistant',
      tag: 'Python • ChatGPT Voice • Local LLM',
      summary: 'Neural scripts, voice-interactive ChatGPT integration, and local LLM automation agents.',
      arch: 'Combines speech-to-text, LLM reasoning, and system automation commands for hands-free developer workflows.',
      repo: 'https://github.com/pkhan08/python-AI',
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
